import { NextRequest, NextResponse } from "next/server"

const EVENT_NAME_PATTERN = /^[a-z][a-z0-9_]{1,39}$/
const MAX_PATH_LENGTH = 2048
const MAX_PROPS_LENGTH = 8192
const MAX_PROPS_DEPTH = 5
const RESERVED_EVENT_NAMES = new Set(["purchase", "refund", "checkout_started", "checkout_completed"])

type SiteEvent = {
  id: string
  name: string
  path: string
  props: string
  occurred_at: string
  sid: string
}

function jsonError(message: string, status: number) {
  return NextResponse.json({ error: message }, { status })
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value)
}

function sanitizeString(value: unknown, maxLength: number): string | null {
  if (typeof value !== "string") return null
  const normalized = value.replace(/[\u0000-\u001f\u007f]/g, "").trim()
  if (!normalized || normalized.length > maxLength) return null
  return normalized
}

function sanitizeProps(value: unknown, depth = 0): unknown {
  if (depth > MAX_PROPS_DEPTH) return undefined
  if (value === null || typeof value === "number" || typeof value === "boolean") return value
  if (typeof value === "string") return value.replace(/[\u0000-\u001f\u007f]/g, "").slice(0, 1024)
  if (Array.isArray(value)) {
    return value.slice(0, 100).map((item) => sanitizeProps(item, depth + 1)).filter((item) => item !== undefined)
  }
  if (isRecord(value)) {
    const sanitized: Record<string, unknown> = {}
    for (const [key, item] of Object.entries(value).slice(0, 100)) {
      if (!/^[a-zA-Z0-9_.-]{1,100}$/.test(key)) continue
      const cleanItem = sanitizeProps(item, depth + 1)
      if (cleanItem !== undefined) sanitized[key] = cleanItem
    }
    return sanitized
  }
  return undefined
}

function generateEventId(): string {
  const bytes = new Uint8Array(8)
  crypto.getRandomValues(bytes)
  return `evt_${Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("")}`
}

function getDb(): D1Database | undefined {
  return (globalThis as typeof globalThis & { DB?: D1Database }).DB
}

function parseEvent(body: unknown): Omit<SiteEvent, "id" | "occurred_at"> | null {
  if (!isRecord(body)) return null

  const name = sanitizeString(body.name, 40)
  const path = sanitizeString(body.path, MAX_PATH_LENGTH)
  if (!name || !path || !EVENT_NAME_PATTERN.test(name) || RESERVED_EVENT_NAMES.has(name)) return null

  const props = body.props === undefined ? {} : body.props
  if (props !== null && !isRecord(props) && !Array.isArray(props)) return null
  const sanitizedProps = sanitizeProps(props)
  if (sanitizedProps === undefined) return null
  const propsJson = JSON.stringify(sanitizedProps)
  if (propsJson.length > MAX_PROPS_LENGTH) return null

  const sid = sanitizeString(body.sid, 32)
  if (body.sid !== undefined && body.sid !== null && !sid) return null

  return { name, path, props: propsJson, sid: sid ?? "" }
}

async function insertEvent(db: D1Database, event: SiteEvent) {
  const result = await db.prepare(
    "INSERT INTO shipsite_events (id, name, path, props, occurred_at, sid) VALUES (?, ?, ?, ?, ?, ?)"
  ).bind(event.id, event.name, event.path, event.props, event.occurred_at, event.sid).run()

  if (!result.success) throw new Error("D1 insert failed")
}

export async function POST(request: NextRequest) {
  let body: unknown
  try {
    body = await request.json()
  } catch {
    return jsonError("Invalid JSON body", 400)
  }

  const event = parseEvent(body)
  if (!event) return jsonError("Invalid event payload", 400)

  const id = generateEventId()
  const occurredAt = new Date().toISOString()
  const db = getDb()

  if (!db) return NextResponse.json({ success: true, id, stored: false }, { status: 202 })

  try {
    await insertEvent(db, { ...event, id, occurred_at: occurredAt })
    return NextResponse.json({ success: true, id, stored: true }, { status: 201 })
  } catch (error) {
    console.error("Failed to record site event", error)
    return NextResponse.json({ success: true, id, stored: false }, { status: 202 })
  }
}

export { POST as POST_ }