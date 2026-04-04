"use client"

import { Suspense, useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { toast } from "sonner"
import { ShieldCheck, Loader2 } from "lucide-react"
import { apiPost, ApiError } from "@/lib/api"
import type { AuthResponse } from "@/lib/types"
import { useAuth } from "@/lib/auth-context"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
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
    } catch (err) {
      toast.error(err instanceof ApiError ? err.detail : "Failed to resend code")
    } finally {
      setResending(false)
    }
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center px-4 py-12">
      <div className="absolute -z-10 w-[400px] h-[400px] bg-primary/5 rounded-full blur-3xl" />
      <Card className="w-full max-w-md rounded-3xl shadow-lg border-border/50">
        <CardHeader className="text-center">
          <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <ShieldCheck className="h-6 w-6" />
          </div>
          <CardTitle className="text-2xl">Verify your email</CardTitle>
          <CardDescription>
            We sent a 6-digit code to <strong>{email}</strong>
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex justify-center">
            <InputOTP maxLength={6} value={code} onChange={setCode}>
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
            Verify
          </Button>

          <p className="text-center text-sm text-muted-foreground">
            Didn&apos;t receive the code?{" "}
            <button
              onClick={onResend}
              disabled={resending}
              className="text-primary hover:underline disabled:opacity-50"
            >
              {resending ? "Sending..." : "Resend"}
            </button>
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
