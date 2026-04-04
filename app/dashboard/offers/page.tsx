"use client"

import { useEffect, useState, useCallback } from "react"
import Link from "next/link"
import { PlusCircle, Package } from "lucide-react"
import { apiGet } from "@/lib/api"
import type { Offer, OfferStatus, PaginatedResponse } from "@/lib/types"
import { OfferCard } from "@/components/offer-card"
import { PaginationControls } from "@/components/pagination-controls"
import { Button } from "@/components/ui/button"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Skeleton } from "@/components/ui/skeleton"
import { toast } from "sonner"

const TABS: { value: OfferStatus | "ALL"; label: string }[] = [
  { value: "ALL", label: "All" },
  { value: "OPEN", label: "Open" },
  { value: "RESERVED", label: "Reserved" },
  { value: "COMPLETED", label: "Completed" },
  { value: "CANCELLED", label: "Cancelled" },
]

const LIMIT = 12

export default function MyOffersPage() {
  const [status, setStatus] = useState<OfferStatus | "ALL">("ALL")
  const [page, setPage] = useState(1)
  const [data, setData] = useState<PaginatedResponse<Offer> | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  const fetchOffers = useCallback(async () => {
    setLoading(true)
    setError(false)
    try {
      const params = new URLSearchParams({
        page: String(page),
        limit: String(LIMIT),
      })
      if (status !== "ALL") params.set("status", status)
      const res = await apiGet<PaginatedResponse<Offer>>(
        `/offers/my?${params.toString()}`,
      )
      setData(res)
    } catch {
      setError(true)
      toast.error("Failed to load offers")
    } finally {
      setLoading(false)
    }
  }, [status, page])

  useEffect(() => {
    fetchOffers()
  }, [fetchOffers])

  const pages = data ? Math.ceil(data.total / data.limit) : 0

  function handleTabChange(val: string) {
    setStatus(val as OfferStatus | "ALL")
    setPage(1)
  }

  return (
    <div>
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary/20 via-primary/10 to-accent/10 p-8 mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">My Offers</h1>
            <p className="text-muted-foreground mt-2">Manage your surplus food listings</p>
          </div>
          <Link href="/dashboard/offers/new">
            <Button className="gap-2 rounded-full">
              <PlusCircle className="h-4 w-4" />
              New Offer
            </Button>
          </Link>
        </div>
      </div>

      <Tabs value={status} onValueChange={handleTabChange} className="mb-6">
        <TabsList className="bg-secondary/50 p-1 rounded-2xl">
          {TABS.map((t) => (
            <TabsTrigger key={t.value} value={t.value} className="rounded-xl">
              {t.label}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>

      {error && !loading ? (
        <div className="py-20 text-center">
          <p className="text-destructive mb-4">Failed to load offers. Please try again.</p>
          <Button variant="outline" onClick={fetchOffers}>Retry</Button>
        </div>
      ) : loading ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="space-y-3">
              <Skeleton className="aspect-[16/10] w-full rounded-lg" />
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-3 w-1/2" />
            </div>
          ))}
        </div>
      ) : data && data.items.length > 0 ? (
        <>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {data.items.map((offer) => (
              <OfferCard key={offer.id} offer={offer} />
            ))}
          </div>
          <PaginationControls
            page={data.page}
            pages={pages}
            onPageChange={setPage}
          />
        </>
      ) : (
        <div className="py-20 text-center">
          <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-3xl bg-primary/10">
            <Package className="h-10 w-10 text-primary" />
          </div>
          <h3 className="text-lg font-semibold mb-2">No offers yet</h3>
          <p className="text-muted-foreground mb-6">
            Start sharing your surplus food and help reduce waste!
          </p>
          <Link href="/dashboard/offers/new">
            <Button className="gap-2 rounded-full">
              <PlusCircle className="h-4 w-4" />
              Create Offer
            </Button>
          </Link>
        </div>
      )}
    </div>
  )
}
