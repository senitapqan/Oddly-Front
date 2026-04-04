"use client"

import type { ReactNode } from "react"
import { AuthGuard } from "@/components/auth-guard"
import { DashboardNav } from "@/components/dashboard-nav"
import { Navbar } from "@/components/navbar"

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <AuthGuard>
      <div className="relative min-h-screen overflow-hidden">
        {/* Decorative blur circles */}
        <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
          <div className="absolute -top-24 -left-24 h-96 w-96 rounded-full bg-primary/20 blur-3xl" />
          <div className="absolute top-1/3 -right-32 h-80 w-80 rounded-full bg-accent/20 blur-3xl" />
          <div className="absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
        </div>

        <Navbar />
        <div className="relative z-10 mx-auto flex max-w-6xl gap-6 px-6 pt-24 pb-12">
          <div className="hidden w-56 shrink-0 md:block">
            <div className="sticky top-24 border-r border-border/50 bg-card/50 backdrop-blur-sm rounded-2xl p-3">
              <DashboardNav />
            </div>
          </div>
          <main className="min-w-0 flex-1 p-6 md:p-8">{children}</main>
        </div>
      </div>
    </AuthGuard>
  )
}
