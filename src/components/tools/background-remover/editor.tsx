"use client"

import type React from "react"
import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Upload, ImageIcon, Download, Loader2, Coins, LogIn } from "lucide-react"
import { SignInDialog } from "./sign-in-dialog"
import { useLanguage } from "@/lib/i18n"
import { useSupabaseUser } from "@/hooks/use-supabase-user"
import { track } from "@vercel/analytics"
import { trackToolExport, trackToolResult, trackToolUse } from "@/lib/analytics"

type BackgroundRemoverPage = "home" | "background-remover"

/** Mirrors the upload validation: only such a file is really usable for /api/remove-bg. */
function isProcessableFile(candidate: File | null): candidate is File {
  if (!candidate) return false
  if (!candidate.type.match(/^image\/(jpeg|png|webp)$/)) return false
  if (candidate.size <= 0) return false
  if (candidate.size > 10 * 1024 * 1024) return false
  return true
}

export function BackgroundRemoverEditor({ page }: { page: BackgroundRemoverPage }) {
  const { user, loading } = useSupabaseUser()
  const [showSignIn, setShowSignIn] = useState(false)
  const [uploadedImage, setUploadedImage] = useState<string | null>(null)
  const [resultImage, setResultImage] = useState<string | null>(null)
  const [isProcessing, setIsProcessing] = useState(false)
  const [file, setFile] = useState<File | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [credits, setCredits] = useState<number | null>(null)
  const [isSubscriber, setIsSubscriber] = useState(false)
  const { t } = useLanguage()
  // Guards so the funnel step is reported exactly once per real submission.
  const isSubmittingRef = useRef(false)
  const hasReportedUseRef = useRef(false)

  useEffect(() => {
    if (user) {
      fetch("/api/user/credits")
        .then((res) => res.ok ? res.json() : null)
        .then((data) => {
          if (data) {
            setCredits(data.credits)
            setIsSubscriber(data.isSubscriber ?? false)
          }
        })
        .catch(() => {})
    } else {
      setCredits(null)
      setIsSubscriber(false)
    }
  }, [user])

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0]
    if (!selectedFile) return

    if (!selectedFile.type.match(/^image\/(jpeg|png|webp)$/)) {
      setError(t("error_invalid_type"))
      return
    }

    if (selectedFile.size > 10 * 1024 * 1024) {
      setError(t("error_file_too_large"))
      return
    }

    setError(null)
    track("background_remover_upload", { type: selectedFile.type, size: selectedFile.size })
    setFile(selectedFile)
    setResultImage(null)

    const reader = new FileReader()
    reader.onloadend = () => {
      setUploadedImage(reader.result as string)
    }
    reader.readAsDataURL(selectedFile)
  }

  const handleRemoveBackground = async () => {
    if (!file) {
      setError(t("error_no_image"))
      return
    }

    if (loading) {
      return
    }

    // Allow guest users to try the tool (they will see a watermark notice)
    // For now, we show sign-in dialog for guests but still allow them to proceed
    if (!user) {
      // Guest user - allow trial with watermark
      setShowSignIn(true)
      // Continue processing for guests (they just won't get credits deducted)
    }

    // One submission at a time: re-entrant clicks must never double count the funnel step.
    if (isSubmittingRef.current) return
    isSubmittingRef.current = true
    hasReportedUseRef.current = false

    setIsProcessing(true)
    track("background_remover_generate")
    setError(null)
    setResultImage(null)

    try {
      const formData = new FormData()
      formData.append("image_file", file)

      // Record the use step once per actual submission, immediately before the request.
      // Only a processable file counts; the one-shot guard keeps re-renders and repeated
      // state updates from reporting the same submission twice.
      if (!hasReportedUseRef.current && isProcessableFile(file)) {
        hasReportedUseRef.current = true
        trackToolUse("background-remover", { page })
      }
      const response = await fetch("/api/remove-bg", {
        method: "POST",
        body: formData,
      })

      // Only read JSON on error (response.json() consumes the body stream)
      let data: Record<string, any> = {}
      if (!response.ok) {
        data = await response.json().catch(() => ({}))
        
        if (data.code === "UNAUTHORIZED") {
          setShowSignIn(true)
          setIsProcessing(false)
          return
        }
        if (data.code === "INSUFFICIENT_CREDITS") {
          setError("You have no credits left. Each image uses 1 credit; processing has stopped. Please sign in or choose a plan to continue.")
          setIsProcessing(false)
          return
        }
        const errorMsg = data.details ? `${data.error}: ${data.details}` : (data.error || t("error_processing"))
        throw new Error(errorMsg)
      }

      const contentType = response.headers.get("content-type")?.toLowerCase() || ""
      if (!contentType.startsWith("image/")) {
        throw new Error(t("error_processing"))
      }

      const blob = await response.blob()
      if (blob.size === 0) {
        throw new Error(t("error_processing"))
      }

      const resultUrl = URL.createObjectURL(blob)
      setResultImage(resultUrl)
      track("background_remover_success")
      trackToolResult("background-remover", {
        page,
        status: response.headers.get("X-Is-Guest") === "true" ? "watermarked" : "ready",
      })
      
      const creditsRemaining = response.headers.get("X-Credits-Remaining")
      if (creditsRemaining) {
        setCredits(parseInt(creditsRemaining))
      } else {
        const creditsRes = await fetch("/api/user/credits")
        if (creditsRes.ok) {
          const creditsData = await creditsRes.json()
          setCredits(creditsData.credits)
        }
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : t("error_processing"))
    } finally {
      isSubmittingRef.current = false
      setIsProcessing(false)
    }
  }

  const handleDownload = () => {
    if (!resultImage) return
    track("background_remover_download")
    trackToolExport("background-remover", { page })
    const link = document.createElement("a")
    link.href = resultImage
    link.download = `background-removed-${Date.now()}.png`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  const handleReset = () => {
    setUploadedImage(null)
    setResultImage(null)
    setFile(null)
    setError(null)
  }

  return (
    <>
      <section id="editor" className="py-20 px-4 bg-secondary/30">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <span className="text-primary font-semibold text-sm uppercase tracking-wide">{t("bg_editor_section")}</span>
            <h2 className="text-4xl md:text-5xl font-bold mt-2 mb-4">{t("bg_editor_title")}</h2>
            <p className="text-muted-foreground text-lg font-normal max-w-2xl mx-auto">
              {t("bg_editor_subtitle")}
            </p>
            <h3 className="text-2xl md:text-3xl font-bold mt-6 mb-3">{t("upload_to_start")}</h3>
          </div>

          {/* Credits / Guest Notice Display */}
          <div className="flex justify-center mb-6">
            {!loading && user && credits !== null ? (
              <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium ${
                credits > 0 
                  ? "bg-yellow-500/20 text-yellow-400" 
                  : "bg-red-500/20 text-red-400"
              }`}>
                <Coins className="w-4 h-4" />
                <span>{credits} credits available</span>
              </div>
            ) : !loading && !user ? (
              <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-purple-500/20 text-purple-300 text-sm">
                <span>👋 Each image uses 1 credit · <button onClick={() => setShowSignIn(true)} className="underline hover:text-purple-200">{t("login")} to use your account balance</button></span>
              </div>
            ) : null}
          </div>

          {error && (
            <div className="bg-destructive/10 text-destructive text-center py-3 px-4 rounded-lg mb-6 max-w-xl mx-auto">
              {error}
            </div>
          )}

          <div className="grid md:grid-cols-2 gap-6">
            {/* Upload Card */}
            <Card className="p-6">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Upload className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-bold text-lg">{t("upload_image")}</h3>
              </div>

              <div className="space-y-4">
                <div>
                  <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary/50 transition-colors cursor-pointer bg-muted/30">
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      onChange={handleImageUpload}
                      className="hidden"
                      id="image-upload"
                    />
                    <label htmlFor="image-upload" className="cursor-pointer">
                      <Upload className="w-8 h-8 mx-auto mb-2 text-muted-foreground" />
                      <p className="text-sm text-muted-foreground">{t("click_or_drag")}</p>
                      <p className="text-xs text-muted-foreground mt-1">{t("supported_formats")}</p>
                    </label>
                  </div>
                </div>

                {uploadedImage && (
                  <div className="relative rounded-lg overflow-hidden bg-gray-100 dark:bg-gray-800 p-4">
                    <img src={uploadedImage} alt="Uploaded" className="w-full h-auto max-h-64 object-contain rounded-lg" />
                  </div>
                )}

                <Button
                  onClick={handleRemoveBackground}
                  disabled={!file || isProcessing || loading}
                  className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-bold text-lg py-6 rounded-xl"
                >
                  {isProcessing ? (
                    <>
                      <Loader2 className="w-6 h-6 mr-3 animate-spin" />
                      {t("processing")}
                    </>
                  ) : !user ? (
                    <>
                      <Upload className="w-6 h-6 mr-3" />
                      {t("remove_bg")} (Guest)
                    </>
                  ) : (
                    `✨ ${t("remove_bg")}`
                  )}
                </Button>

                {uploadedImage && (
                  <Button onClick={handleReset} variant="outline" className="w-full">
                    {t("reset")}
                  </Button>
                )}
              </div>
            </Card>

            {/* Result Card */}
            <Card className="p-6">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <ImageIcon className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-bold text-lg">{t("result")}</h3>
              </div>

              <div className="border-2 border-dashed border-border rounded-lg aspect-square flex items-center justify-center bg-muted/30 overflow-hidden">
                {isProcessing ? (
                  <div className="text-center">
                    <Loader2 className="w-16 h-16 mx-auto mb-4 text-primary animate-spin" />
                    <p className="text-sm text-muted-foreground font-medium">{t("processing")}</p>
                    <p className="text-xs text-muted-foreground mt-1">...</p>
                  </div>
                ) : resultImage ? (
                  <div className="w-full h-full flex flex-col">
                    <div className="flex-1 p-4" style={{ background: "repeating-conic-gradient(#808080 0% 25%, transparent 0% 50%) 50% / 16px 16px" }}>
                      <img src={resultImage} alt="Result" className="w-full h-full object-contain" />
                    </div>
                  </div>
                ) : uploadedImage ? (
                  <div className="text-center p-8">
                    <ImageIcon className="w-16 h-16 mx-auto mb-4 text-muted-foreground/50" />
                    <p className="text-sm text-muted-foreground font-medium">{t("ready_to_process")}</p>
                    <p className="text-xs text-muted-foreground mt-1">{t("click_to_process")}</p>
                  </div>
                ) : (
                  <div className="text-center">
                    <ImageIcon className="w-16 h-16 mx-auto mb-4 text-muted-foreground/50" />
                    <p className="text-sm text-muted-foreground font-medium">{t("no_image")}</p>
                    <p className="text-xs text-muted-foreground mt-1">{t("upload_to_start")}</p>
                  </div>
                )}
              </div>

              {resultImage && (
                <Button onClick={handleDownload} className="w-full mt-4 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-semibold py-3 rounded-lg">
                  <Download className="w-5 h-5 mr-2" />
                  {t("download_result")}
                </Button>
              )}

              {/* Watermark status */}
              {resultImage && (
                <div className={`mt-3 text-center text-xs px-3 py-2 rounded-lg ${
                  !user
                    ? "bg-yellow-500/10 text-yellow-400"
                    : isSubscriber
                    ? "bg-green-500/10 text-green-400"
                    : "bg-blue-500/10 text-blue-400"
                }`}>
                  {t(!user ? "watermark_free" : isSubscriber ? "watermark_paid" : "watermark_logged_in")}
                </div>
              )}
            </Card>
          </div>
        </div>
      </section>

      <SignInDialog isOpen={showSignIn} onClose={() => setShowSignIn(false)} />
    </>
  )
}
