"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { useAuth } from "@/lib/auth-context"
import type { Role } from "@/lib/types"
import {
  Package,
  CalendarCheck,
  Star,
  UserCog,
  PlusCircle,
  Recycle,
  ChevronRight,
  Leaf,
  Search,
} from "lucide-react"

export function getDashboardLinks(role: Role) {
  if (role === "RESTAURANT") {
    return [
      { href: "/dashboard/offers", label: "My Offers", icon: Package },
      { href: "/dashboard/offers/new", label: "New Offer", icon: PlusCircle },
      { href: "/dashboard/reservations", label: "Reservations", icon: CalendarCheck },
      { href: "/dashboard/reviews", label: "Reviews", icon: Star },
      { href: "/dashboard/profile", label: "Profile", icon: UserCog },
    ]
  }
  return [
    { href: "/dashboard/browse", label: "Browse", icon: Search },
    { href: "/dashboard/reservations", label: "My Reservations", icon: CalendarCheck },
    { href: "/dashboard/reviews", label: "Reviews", icon: Star },
    { href: "/dashboard/profile", label: "Profile", icon: UserCog },
  ]
}

export function DashboardNav() {
  const { user } = useAuth()
  const pathname = usePathname()

  if (!user) return null

  const links = getDashboardLinks(user.role)

  return (
    <aside className="flex flex-col gap-0.5">
      <Link
        href="/dashboard"
        className="flex items-center gap-2 px-2 py-2 mb-3"
      >
        <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary text-primary-foreground">
          <Recycle className="h-3.5 w-3.5" />
        </div>
        <span className="font-bold text-sm">Dashboard</span>
      </Link>

      {links.map((link) => {
        const active = pathname === link.href || pathname.startsWith(link.href + "/")
        return (
          <Link
            key={link.href}
            href={link.href}
            className={cn(
              "group flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium transition-colors",
              active
                ? "bg-primary text-primary-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground hover:bg-secondary",
            )}
          >
            <link.icon className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:scale-110" />
            {link.label}
            {active && <ChevronRight className="ml-auto h-3.5 w-3.5" />}
          </Link>
        )
      })}

      <div className="mt-4 p-3 rounded-xl bg-gradient-to-br from-primary/10 to-accent/10 border border-border/50">
        <div className="flex items-center gap-1.5 mb-1">
          <Leaf className="h-3.5 w-3.5 text-primary" />
          <span className="text-xs font-semibold">Eco Impact</span>
        </div>
        <p className="text-xs text-muted-foreground leading-relaxed">
          Every offer helps reduce food waste and supports sustainable farming.
        </p>
      </div>
    </aside>
  )
}

/** Bottom tab bar for mobile — shown only on md:hidden */
export function MobileDashboardNav() {
  const { user } = useAuth()
  const pathname = usePathname()

  if (!user) return null

  // Limit to 4-5 key items for the bottom bar
  const allLinks = getDashboardLinks(user.role)
  const mobileLinks = allLinks.filter(
    (l) => l.href !== "/dashboard/offers/new",
  )

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-[100] border-t border-border/60 bg-background/98 backdrop-blur-xl md:hidden pb-safe">
      <div className="flex items-center justify-around px-1 pt-1.5 pb-2">
        {mobileLinks.map((link) => {
          const active = pathname === link.href || pathname.startsWith(link.href + "/")
          return (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "flex flex-col items-center gap-0.5 px-2 py-1 rounded-lg transition-colors min-w-0 flex-1",
                active ? "text-primary" : "text-muted-foreground",
              )}
            >
              <link.icon
                className={cn(
                  "h-5 w-5 shrink-0 transition-transform",
                  active && "scale-110",
                )}
              />
              <span className="text-[10px] font-medium truncate">{link.label}</span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
