"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { useAuth } from "@/lib/auth-context"
import {
  Package,
  CalendarCheck,
  Star,
  UserCog,
  PlusCircle,
  Recycle,
  ChevronRight,
  Leaf,
} from "lucide-react"

export function DashboardNav() {
  const { user } = useAuth()
  const pathname = usePathname()

  if (!user) return null

  const isRestaurant = user.role === "RESTAURANT"

  const links = isRestaurant
    ? [
        {
          href: "/dashboard/browse",
          label: "Browse Offers",
          icon: Recycle,
        },
        {
          href: "/dashboard/offers",
          label: "My Offers",
          icon: Package,
        },
        {
          href: "/dashboard/offers/new",
          label: "New Offer",
          icon: PlusCircle,
        },
        {
          href: "/dashboard/reservations",
          label: "Reservations",
          icon: CalendarCheck,
        },
        {
          href: "/dashboard/reviews",
          label: "Reviews",
          icon: Star,
        },
        {
          href: "/dashboard/profile",
          label: "Profile",
          icon: UserCog,
        },
      ]
    : [
        {
          href: "/dashboard/browse",
          label: "Browse Offers",
          icon: Package,
        },
        {
          href: "/dashboard/reservations",
          label: "My Reservations",
          icon: CalendarCheck,
        },
        {
          href: "/dashboard/reviews",
          label: "Reviews",
          icon: Star,
        },
        {
          href: "/dashboard/profile",
          label: "Profile",
          icon: UserCog,
        },
      ]

  return (
    <aside className="flex flex-col gap-1">
      <Link
        href="/dashboard"
        className="flex items-center gap-2 px-3 py-2 mb-4"
      >
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
          <Recycle className="h-4 w-4" />
        </div>
        <span className="font-bold">Dashboard</span>
      </Link>

      {links.map((link) => {
        const active = pathname === link.href || pathname.startsWith(link.href + "/")
        return (
          <Link
            key={link.href}
            href={link.href}
            className={cn(
              "group flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-colors",
              active
                ? "bg-primary text-primary-foreground shadow-md"
                : "text-muted-foreground hover:text-foreground hover:bg-secondary",
            )}
          >
            <link.icon className="h-5 w-5 transition-transform duration-200 group-hover:scale-110" />
            {link.label}
            {active && <ChevronRight className="ml-auto h-4 w-4" />}
          </Link>
        )
      })}

      {/* Eco info box */}
      <div className="mt-6 p-4 rounded-2xl bg-gradient-to-br from-primary/10 to-accent/10 border border-border/50">
        <div className="flex items-center gap-2 mb-2">
          <Leaf className="h-4 w-4 text-primary" />
          <span className="text-xs font-semibold">Eco Impact</span>
        </div>
        <p className="text-xs text-muted-foreground leading-relaxed">
          Every offer helps reduce food waste and supports sustainable farming.
        </p>
      </div>
    </aside>
  )
}
