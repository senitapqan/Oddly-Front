"use client"

import { Suspense, useState, useEffect } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { toast } from "sonner"
import { ShieldCheck, Loader2 } from "lucide-react"
import { apiPost, ApiError } from "@/lib/api"
import type { AuthResponse } from "@/lib/types"
import { useAuth } from "@/lib/auth-context"
import { Button } from "@/components/ui/button"
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp"

export default function VerifyPage() {
  return (
    <Suspense>
      <VerifyContent />
    </Suspense>
  )
}

function VerifyContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const email = searchParams.get("email") ?? ""
  const { updateUser } = useAuth()

  const [code, setCode] = useState("")
  const [loading, setLoading] = useState(false)
  const [resending, setResending] = useState(false)
  const [cooldown, setCooldown] = useState(60)

  useEffect(() => {
    if (cooldown <= 0) return
    const timer = setInterval(() => {
      setCooldown((c) => {
        if (c <= 1) {
          clearInterval(timer)
          return 0
        }
        return c - 1
      })
    }, 1000)
    return () => clearInterval(timer)
  }, [cooldown])

  async function onVerify() {
    if (code.length !== 6) return
    setLoading(true)
    try {
      const res = await apiPost<AuthResponse>("/auth/verify", { email, code })
      localStorage.setItem("token", res.access_token)
      updateUser(res.user)
      toast.success("Email verified!")
      router.push("/dashboard")
    } catch (err) {
      toast.error(err instanceof ApiError ? err.detail : "Verification failed")
    } finally {
      setLoading(false)
    }
  }

  async function onResend() {
    setResending(true)
    try {
      await apiPost("/auth/resend-verify", { email })
      toast.success("New code sent to your email")
      setCooldown(60)
    } catch (err) {
      toast.error(err instanceof ApiError ? err.detail : "Failed to resend code")
    } finally {
      setResending(false)
    }
  }

  return (
    <div
      className="flex min-h-screen items-center justify-center px-4 py-12"
      style={{ background: "linear-gradient(145deg, hsl(140 25% 94%) 0%, hsl(150 20% 96%) 50%, hsl(140 15% 98%) 100%)" }}
    >
      <div className="w-full max-w-sm">
        {/* Logo */}
        <div className="mb-6 flex flex-col items-center gap-2">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-md">
            <ShieldCheck className="h-6 w-6" />
          </div>
          <span className="text-lg font-bold tracking-tight">Oddly</span>
        </div>

        <div className="mb-5 text-center">
          <h1 className="text-2xl font-bold text-foreground">Verify your email</h1>
          <p className="text-muted-foreground text-sm mt-1">
            We sent a 6-digit code to <strong>{email}</strong>
          </p>
        </div>

        <div className="rounded-2xl bg-card shadow-xl border border-border/40 p-6 space-y-6">
          <div className="flex justify-center">
            <InputOTP maxLength={6} value={code} onChange={setCode} autoFocus>
              <InputOTPGroup>
                <InputOTPSlot index={0} />
                <InputOTPSlot index={1} />
                <InputOTPSlot index={2} />
                <InputOTPSlot index={3} />
                <InputOTPSlot index={4} />
                <InputOTPSlot index={5} />
              </InputOTPGroup>
            </InputOTP>
          </div>

          <Button
            className="rounded-xl w-full"
            onClick={onVerify}
            disabled={code.length !== 6 || loading}
          >
            {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Verify Email
          </Button>

          <p className="text-center text-sm text-muted-foreground">
            Didn&apos;t receive the code?{" "}
            <button
              onClick={onResend}
              disabled={resending || cooldown > 0}
              className="text-primary hover:underline disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {cooldown > 0 ? `Resend in ${cooldown}s` : resending ? "Sending..." : "Resend"}
            </button>
          </p>
        </div>
      </div>
    </div>
  )
}
