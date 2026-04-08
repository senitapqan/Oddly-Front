"use client"

import type { ReactNode } from "react"
import { AuthGuard } from "@/components/auth-guard"
import { DashboardNav, MobileDashboardNav } from "@/components/dashboard-nav"
import { Navbar } from "@/components/navbar"

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <AuthGuard>
      {/* overflow-hidden MUST NOT be on this root div — it clips position:fixed children (bottom nav) on iOS Safari */}
      <div className="relative min-h-screen">
        {/* Decorative blur circles — overflow contained inside this child div */}
        <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
          <div className="absolute -top-24 -left-24 h-96 w-96 rounded-full bg-primary/15 blur-3xl" />
          <div className="absolute top-1/3 -right-32 h-80 w-80 rounded-full bg-accent/15 blur-3xl" />
          <div className="absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
        </div>

        <Navbar />

        {/* Main layout: sidebar (desktop) + content */}
        <div className="relative z-10 mx-auto flex max-w-6xl gap-5 px-4 pt-20 pb-4 md:px-6 md:pt-24 md:pb-10">
          {/* Sidebar — desktop only */}
          <div className="hidden w-48 shrink-0 md:block">
            <div className="sticky top-24 border-r border-border/40 bg-card/50 backdrop-blur-sm rounded-xl p-2">
              <DashboardNav />
            </div>
          </div>

          {/* Page content — pb-24 on mobile makes room for the fixed bottom nav */}
          <main className="min-w-0 flex-1 pb-24 md:pb-0">
            {children}
          </main>
        </div>

        {/* Mobile bottom navigation */}
        <MobileDashboardNav />
      </div>
    </AuthGuard>
  )
}
