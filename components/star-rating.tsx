"use client"

import { Star } from "lucide-react"
import { cn } from "@/lib/utils"

// Display-only stars
export function StarDisplay({ value, max = 5, size = "sm" }: { value: number; max?: number; size?: "sm" | "md" | "lg" }) {
  const sizeClass = { sm: "h-3.5 w-3.5", md: "h-4 w-4", lg: "h-5 w-5" }[size]
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: max }, (_, i) => (
        <Star
          key={i}
          className={cn(
            sizeClass,
            i < value ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground/30"
          )}
        />
      ))}
    </div>
  )
}

// Interactive star input
export function StarInput({ value, onChange, size = "md" }: { value: number; onChange: (v: number) => void; size?: "sm" | "md" | "lg" }) {
  const sizeClass = { sm: "h-5 w-5", md: "h-6 w-6", lg: "h-8 w-8" }[size]
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((n) => (
        <button key={n} type="button" onClick={() => onChange(n)} aria-label={`Rate ${n} out of 5`} className="transition-transform hover:scale-110">
          <Star
            className={cn(
              sizeClass,
              n <= value ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground"
            )}
          />
        </button>
      ))}
    </div>
  )
}
