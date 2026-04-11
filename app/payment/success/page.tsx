"use client"

import { useEffect, useState, Suspense } from "react"
import { useSearchParams } from "next/navigation"
import Link from "next/link"
import { CheckCircle2, XCircle, Loader2 } from "lucide-react"
import { apiGet } from "@/lib/api"
import { Button } from "@/components/ui/button"

function PaymentSuccessContent() {
  const searchParams = useSearchParams()
  const sessionId = searchParams.get("session_id")
  const [status, setStatus] = useState<"loading" | "success" | "failed">("loading")

  useEffect(() => {
    if (!sessionId) {
      setStatus("failed")
      return
    }
    apiGet(`/payments/verify?session_id=${sessionId}`)
      .then(() => setStatus("success"))
      .catch(() => setStatus("failed"))
  }, [sessionId])

  return (
    <div
      className="flex min-h-screen items-center justify-center px-4 py-12"
      style={{ background: "linear-gradient(145deg, hsl(140 25% 94%) 0%, hsl(150 20% 96%) 50%, hsl(140 15% 98%) 100%)" }}
    >
      <div className="w-full max-w-sm text-center">
        {status === "loading" && (
          <>
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10">
              <Loader2 className="h-8 w-8 text-primary animate-spin" />
            </div>
            <h1 className="text-xl font-bold text-foreground mb-2">Verifying payment…</h1>
            <p className="text-muted-foreground text-sm">Please wait a moment</p>
          </>
        )}

        {status === "success" && (
          <>
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-md">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <h1 className="text-2xl font-bold text-foreground mb-2">Payment Successful!</h1>
            <p className="text-muted-foreground text-sm mb-6">
              Your reservation is confirmed and paid. The restaurant will be notified.
            </p>
            <div className="rounded-2xl bg-card shadow-xl border border-border/40 p-6 space-y-3">
              <Link href="/dashboard/reservations">
                <Button className="rounded-xl w-full">View My Reservations</Button>
              </Link>
              <Link href="/dashboard/browse">
                <Button variant="outline" className="rounded-xl w-full">Browse More Offers</Button>
              </Link>
            </div>
          </>
        )}

        {status === "failed" && (
          <>
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-destructive/10">
              <XCircle className="h-8 w-8 text-destructive" />
            </div>
            <h1 className="text-2xl font-bold text-foreground mb-2">Payment Failed</h1>
            <p className="text-muted-foreground text-sm mb-6">
              Something went wrong. Your reservation was not charged.
            </p>
            <div className="rounded-2xl bg-card shadow-xl border border-border/40 p-6 space-y-3">
              <Link href="/dashboard/reservations">
                <Button className="rounded-xl w-full">Back to Reservations</Button>
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

export default function PaymentSuccessPage() {
  return (
    <Suspense>
      <PaymentSuccessContent />
    </Suspense>
  )
}
