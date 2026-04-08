"use client"

import { useEffect, useState } from "react"
import { useParams } from "next/navigation"
import { toast } from "sonner"
import { Loader2, Package } from "lucide-react"
import { apiGet } from "@/lib/api"
import type { Offer } from "@/lib/types"
import { OfferForm } from "@/components/offer-form"
import { RoleGuard } from "@/components/auth-guard"

export default function EditOfferPage() {
  const { id } = useParams<{ id: string }>()
  const [offer, setOffer] = useState<Offer | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    apiGet<Offer>(`/offers/${id}`)
      .then(setOffer)
      .catch(() => toast.error("Failed to load offer"))
      .finally(() => setLoading(false))
  }, [id])

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    )
  }

  if (!offer) {
    return (
      <div className="py-20 text-center text-muted-foreground">
        Offer not found.
      </div>
    )
  }

  return (
    <RoleGuard role="RESTAURANT">
      <div>
        <div className="rounded-2xl bg-gradient-to-br from-primary/20 via-primary/10 to-accent/10 p-5 mb-5">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
              <Package className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h1 className="text-xl font-bold md:text-2xl">Edit Offer</h1>
              <p className="text-muted-foreground text-sm mt-0.5">Update your listing details</p>
            </div>
          </div>
        </div>
        <div className="max-w-2xl">
          <OfferForm offer={offer} />
        </div>
      </div>
    </RoleGuard>
  )
}
