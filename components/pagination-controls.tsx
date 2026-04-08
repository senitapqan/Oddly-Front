"use client"

import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight } from "lucide-react"

interface PaginationControlsProps {
  page: number
  pages: number
  onPageChange: (page: number) => void
  total?: number
  limit?: number
}

export function PaginationControls({
  page,
  pages,
  onPageChange,
  total,
  limit,
}: PaginationControlsProps) {
  if (pages <= 1) return null

  const from = limit ? (page - 1) * limit + 1 : null
  const to = limit && total ? Math.min(page * limit, total) : null

  return (
    <div className="flex flex-col items-center gap-2 pt-6">
      {from !== null && to !== null && total !== undefined && (
        <p className="text-xs text-muted-foreground">
          Showing {from}–{to} of {total}
        </p>
      )}
      <div className="flex items-center gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={() => onPageChange(page - 1)}
          disabled={page <= 1}
        >
          <ChevronLeft className="h-4 w-4" />
        </Button>

        {Array.from({ length: pages }, (_, i) => i + 1).map((p) => (
          <Button
            key={p}
            variant={p === page ? "default" : "outline"}
            size="sm"
            onClick={() => onPageChange(p)}
            className="min-w-[36px]"
          >
            {p}
          </Button>
        ))}

        <Button
          variant="outline"
          size="sm"
          onClick={() => onPageChange(page + 1)}
          disabled={page >= pages}
        >
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  )
}
