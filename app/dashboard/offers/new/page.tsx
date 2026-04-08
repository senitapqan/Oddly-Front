"use client"

import { PlusCircle } from "lucide-react"
import { OfferForm } from "@/components/offer-form"
import { RoleGuard } from "@/components/auth-guard"

export default function NewOfferPage() {
  return (
    <RoleGuard role="RESTAURANT">
      <div>
        <div className="rounded-2xl bg-gradient-to-br from-primary/20 via-primary/10 to-accent/10 p-5 mb-5">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
              <PlusCircle className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h1 className="text-xl font-bold md:text-2xl">Create New Offer</h1>
              <p className="text-muted-foreground text-sm mt-0.5">Share your surplus food with farmers</p>
            </div>
          </div>
        </div>
        <div className="max-w-2xl">
          <OfferForm />
        </div>
      </div>
    </RoleGuard>
  )
}
