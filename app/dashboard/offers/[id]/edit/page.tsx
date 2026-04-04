"use client"

import { useEffect, useState } from "react"
import { useParams } from "next/navigation"
import { toast } from "sonner"
import { Loader2 } from "lucide-react"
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
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary/20 via-primary/10 to-accent/10 p-8 mb-8">
          <h1 className="text-3xl font-bold">Edit Offer</h1>
          <p className="text-muted-foreground mt-2">Update your listing details</p>
        </div>
        <div className="max-w-2xl">
          <OfferForm offer={offer} />
        </div>
      </div>
    </RoleGuard>
  )
}
