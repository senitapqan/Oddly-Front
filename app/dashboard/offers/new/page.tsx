"use client"

import { OfferForm } from "@/components/offer-form"
import { RoleGuard } from "@/components/auth-guard"

export default function NewOfferPage() {
  return (
    <RoleGuard role="RESTAURANT">
      <div>
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary/20 via-primary/10 to-accent/10 p-8 mb-8">
          <h1 className="text-3xl font-bold">Create New Offer</h1>
          <p className="text-muted-foreground mt-2">Share your surplus food with farmers</p>
        </div>
        <div className="max-w-2xl">
          <OfferForm />
        </div>
      </div>
    </RoleGuard>
  )
}
