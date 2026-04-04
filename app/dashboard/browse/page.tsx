"use client"

import { useEffect, useState, useCallback, useRef } from "react"
import { apiGet } from "@/lib/api"
import { useGeolocation } from "@/hooks/use-geolocation"
import type { Offer, PaginatedResponse } from "@/lib/types"
import { OfferCard } from "@/components/offer-card"
import { PaginationControls } from "@/components/pagination-controls"
import { Skeleton } from "@/components/ui/skeleton"
import { Button } from "@/components/ui/button"
import { toast } from "sonner"
import { Search } from "lucide-react"

const LIMIT = 12

export default function BrowseOffersPage() {
  const [page, setPage] = useState(1)
  const [data, setData] = useState<PaginatedResponse<Offer> | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)
  const [search, setSearch] = useState("")
  const [debouncedSearch, setDebouncedSearch] = useState("")
  const { coords, resolved: geoResolved } = useGeolocation()

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search)
    }, 400)
    return () => clearTimeout(timer)
  }, [search])

  const prevSearchRef = useRef(debouncedSearch)
  useEffect(() => {
    if (prevSearchRef.current !== debouncedSearch) {
      prevSearchRef.current = debouncedSearch
      setPage(1)
    }
  }, [debouncedSearch])

  const fetchOffers = useCallback(async () => {
    setLoading(true)
    setError(false)
    try {
      let url = `/feed?page=${page}&limit=${LIMIT}`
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
  }, [page, coords, debouncedSearch])

  useEffect(() => {
    if (geoResolved) {
      fetchOffers()
    }
  }, [fetchOffers, geoResolved])

  const pages = data ? Math.ceil(data.total / data.limit) : 0

  return (
    <div>
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary/20 via-primary/10 to-accent/10 p-8 mb-8">
        <h1 className="text-3xl font-bold">Browse Offers</h1>
        <p className="text-muted-foreground mt-2">Find surplus food from restaurants near you</p>
      </div>

      <div className="relative mb-6">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <input
          type="text"
          placeholder="Search offers..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full h-12 pl-12 pr-4 rounded-2xl border border-border/50 bg-card shadow-sm focus:outline-none focus:ring-2 focus:ring-ring/50 text-sm"
        />
      </div>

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
        <div className="py-20 text-center text-muted-foreground">
          No offers available at the moment. Check back later!
        </div>
      )}
    </div>
  )
}
