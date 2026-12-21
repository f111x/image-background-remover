import type { ReactNode } from "react"

export default function CzechGuideLayout({ children }: { children: ReactNode }) {
  return <div lang="cs">{children}</div>
}
