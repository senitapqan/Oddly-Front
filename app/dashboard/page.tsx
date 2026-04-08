"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/lib/auth-context"

export default function DashboardPage() {
  const { user, loading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (loading) return
    if (!user) {
      router.replace("/login")
      return
    }
    if (user.role === "RESTAURANT") {
      router.replace("/dashboard/offers")
    } else {
      router.replace("/dashboard/reservations")
    }
  }, [user, loading, router])

  return null
}
