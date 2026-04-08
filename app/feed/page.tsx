"use client"

import { Suspense, useEffect, useState, useCallback, useRef } from "react"
import { useSearchParams } from "next/navigation"
import { apiGet } from "@/lib/api"
import { useGeolocation } from "@/hooks/use-geolocation"
import type { Offer, PaginatedResponse } from "@/lib/types"
import { OfferCard } from "@/components/offer-card"
import { PaginationControls } from "@/components/pagination-controls"
import { Navbar } from "@/components/navbar"
import { Skeleton } from "@/components/ui/skeleton"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { toast } from "sonner"
import { Search } from "lucide-react"

const DEFAULT_LIMIT = 12

export default function FeedPage() {
  return (
    <Suspense>
      <FeedContent />
    </Suspense>
  )
}

function FeedContent() {
  const searchParams = useSearchParams()
  const limitParam = searchParams.get("limit")
  const limit = limitParam ? Math.min(Math.max(Number(limitParam), 1), 100) || DEFAULT_LIMIT : DEFAULT_LIMIT

  const [data, setData] = useState<PaginatedResponse<Offer> | null>(null)
  const [page, setPage] = useState(1)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)
  const [search, setSearch] = useState("")
  const [debouncedSearch, setDebouncedSearch] = useState("")
  const { coords } = useGeolocation()

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(search), 400)
    return () => clearTimeout(timer)
  }, [search])

  const prevSearchRef = useRef(debouncedSearch)
  useEffect(() => {
    if (prevSearchRef.current !== debouncedSearch) {
      prevSearchRef.current = debouncedSearch
      setPage(1)
    }
  }, [debouncedSearch])

  const fetchOffers = useCallback(async (p: number) => {
    setLoading(true)
    setError(false)
    try {
      let url = `/feed?page=${p}&limit=${limit}`
      if (coords) {
        url += `&lat=${coords.lat}&lng=${coords.lng}`
      }
      if (debouncedSearch.trim()) {
        url += `&q=${encodeURIComponent(debouncedSearch.trim())}`
      }
      const res = await apiGet<PaginatedResponse<Offer>>(url)
      setData(res)
    } catch {
      setError(true)
      toast.error("Failed to load offers")
    } finally {
      setLoading(false)
    }
  }, [limit, coords, debouncedSearch])

  // Fetch immediately — don't wait for geolocation
  useEffect(() => {
    fetchOffers(page)
  }, [page, fetchOffers])

  const pages = data ? Math.ceil(data.total / data.limit) : 0

  return (
    <div className="min-h-screen" style={{ background: "linear-gradient(145deg, hsl(140 25% 94%) 0%, hsl(150 20% 96%) 50%, hsl(140 15% 98%) 100%)" }}>
      <Navbar />
      <main className="mx-auto max-w-6xl px-4 pt-20 pb-10 md:px-6">
        <div className="rounded-2xl bg-gradient-to-br from-primary/20 via-primary/10 to-accent/10 p-5 mb-5">
          <h1 className="text-xl font-bold md:text-2xl">Available Offers</h1>
          <p className="text-muted-foreground text-sm mt-1">Browse surplus food from restaurants near you</p>
        </div>

        <div className="relative mb-5">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search offers..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 rounded-xl h-10"
            aria-label="Search offers"
          />
        </div>

        {error && !loading ? (
          <div className="py-16 text-center">
            <p className="text-destructive mb-4 text-sm">Failed to load offers. Please try again.</p>
            <Button variant="outline" size="sm" onClick={() => fetchOffers(page)}>Retry</Button>
          </div>
        ) : loading ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="space-y-2">
                <Skeleton className="aspect-[16/10] w-full rounded-lg" />
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-3 w-1/2" />
              </div>
            ))}
          </div>
        ) : data && data.items.length > 0 ? (
          <>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {data.items.map((offer) => (
                <OfferCard key={offer.id} offer={offer} />
              ))}
            </div>
            <PaginationControls
              page={data.page}
              pages={pages}
              onPageChange={setPage}
              total={data.total}
              limit={data.limit}
            />
          </>
        ) : (
          <div className="py-16 text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10">
              <Search className="h-8 w-8 text-primary" />
            </div>
            <h3 className="text-base font-semibold mb-2">No offers found</h3>
            <p className="text-muted-foreground text-sm">
              {debouncedSearch ? "Try a different search term." : "Check back later — new offers appear regularly!"}
            </p>
          </div>
        )}
      </main>
    </div>
  )
}
