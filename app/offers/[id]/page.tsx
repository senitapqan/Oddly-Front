"use client"

import { useEffect, useState } from "react"
import { useParams, useRouter } from "next/navigation"
import Link from "next/link"
import { format } from "date-fns"
import { toast } from "sonner"
import {
  ArrowLeft,
  MapPin,
  Clock,
  ImageIcon,
  Loader2,
  Phone,
  Star,
  User as UserIcon,
} from "lucide-react"
import { apiGet, apiPost, ApiError } from "@/lib/api"
import { useAuth } from "@/lib/auth-context"
import type { Offer, UserRatingResponse } from "@/lib/types"
import { Navbar } from "@/components/navbar"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"

export default function OfferDetailPage() {
  const { id } = useParams<{ id: string }>()
  const { user } = useAuth()
  const router = useRouter()
  const [offer, setOffer] = useState<Offer | null>(null)
  const [loading, setLoading] = useState(true)
  const [actionLoading, setActionLoading] = useState(false)
  const [ownerRating, setOwnerRating] = useState<UserRatingResponse | null>(null)

  useEffect(() => {
    apiGet<Offer>(`/offers/${id}`)
      .then((o) => {
        setOffer(o)
        if (o.owner_id) {
          apiGet<UserRatingResponse>(`/reviews/user/${o.owner_id}`)
            .then(setOwnerRating)
            .catch(() => {})
        }
      })
      .catch(() => toast.error("Failed to load offer"))
      .finally(() => setLoading(false))
  }, [id])

  async function handleReserve() {
    if (!user) {
      router.push("/login")
      return
    }
    setActionLoading(true)
    try {
      await apiPost("/reservations", { offer_id: id })
      toast.success("Reservation created!")
      router.push("/dashboard/reservations")
    } catch (err) {
      toast.error(err instanceof ApiError ? err.detail : "Failed to reserve")
    } finally {
      setActionLoading(false)
    }
  }

  async function handleCancel() {
    setActionLoading(true)
    try {
      await apiPost(`/offers/${id}/cancel`)
      toast.success("Offer cancelled")
      router.push("/dashboard/offers")
    } catch (err) {
      toast.error(err instanceof ApiError ? err.detail : "Failed to cancel")
    } finally {
      setActionLoading(false)
    }
  }

  const isOwner = user && offer && user.id === offer.owner_id
  const photos = offer?.photos ?? []

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="mx-auto max-w-3xl px-6 pt-24 pb-12">
        <Link
          href="/feed"
          className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-6"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to feed
        </Link>

        {loading ? (
          <div className="space-y-4">
            <Skeleton className="aspect-video w-full rounded-lg" />
            <Skeleton className="h-8 w-2/3" />
            <Skeleton className="h-4 w-1/2" />
          </div>
        ) : !offer ? (
          <div className="py-20 text-center text-muted-foreground">
            Offer not found.
          </div>
        ) : (
          <div className="space-y-6">
            {/* Photos */}
            {photos.length > 0 ? (
              <div className="grid gap-2">
                <div className="aspect-video overflow-hidden rounded-2xl bg-muted">
                  <img
                    src={photos[0]}
                    alt={offer.description}
                    className="h-full w-full object-cover"
                  />
                </div>
                {photos.length > 1 && (
                  <div className="grid grid-cols-4 gap-2">
                    {photos.slice(1).map((photo, i) => (
                      <div
                        key={i}
                        className="aspect-square overflow-hidden rounded-2xl bg-muted"
                      >
                        <img
                          src={photo}
                          alt=""
                          className="h-full w-full object-cover"
                        />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <div className="flex aspect-video items-center justify-center rounded-2xl bg-muted text-muted-foreground">
                <ImageIcon className="h-16 w-16" />
              </div>
            )}

            {/* Details */}
            <div className="flex items-start justify-between gap-4">
              <h1 className="text-2xl font-bold">{offer.description}</h1>
              <Badge
                className="px-3 py-1 text-sm rounded-full"
                variant={
                  offer.status === "OPEN"
                    ? "default"
                    : offer.status === "CANCELLED"
                      ? "destructive"
                      : "secondary"
                }
              >
                {offer.status}
              </Badge>
            </div>

            <Card className="rounded-2xl shadow-sm border-border/50">
              <CardContent className="grid gap-3 p-4 sm:grid-cols-2">
                {offer.pickup_from && offer.pickup_to && (
                  <div className="flex items-center gap-2 text-sm">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    <div>
                      <div className="font-medium">Pickup Window</div>
                      <div className="text-muted-foreground">
                        {format(new Date(offer.pickup_from), "MMM d, yyyy HH:mm")}{" "}
                        &ndash;{" "}
                        {format(new Date(offer.pickup_to), "MMM d, yyyy HH:mm")}
                      </div>
                    </div>
                  </div>
                )}
                {offer.location_url && (
                  <div className="flex items-center gap-2 text-sm">
                    <MapPin className="h-4 w-4 text-muted-foreground" />
                    <a
                      href={offer.location_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:underline"
                    >
                      View on map
                    </a>
                  </div>
                )}
                {offer.owner?.name && (
                  <div className="flex items-center gap-2 text-sm">
                    <UserIcon className="h-4 w-4 text-muted-foreground" />
                    <div>
                      <div className="font-medium">Restaurant</div>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        {offer.owner.name}
                        {ownerRating && ownerRating.total_reviews > 0 && (
                          <span className="inline-flex items-center gap-0.5 text-xs">
                            <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                            {ownerRating.average_rating?.toFixed(1)}
                            <span className="text-muted-foreground">
                              ({ownerRating.total_reviews})
                            </span>
                          </span>
                        )}
                        {ownerRating && ownerRating.total_reviews === 0 && (
                          <span className="text-xs text-muted-foreground">No reviews yet</span>
                        )}
                      </div>
                    </div>
                  </div>
                )}
                {offer.owner?.phone_number && (
                  <div className="flex items-center gap-2 text-sm">
                    <Phone className="h-4 w-4 text-muted-foreground" />
                    <div>
                      <div className="font-medium">Phone</div>
                      <a
                        href={`tel:${offer.owner.phone_number}`}
                        className="text-primary hover:underline"
                      >
                        {offer.owner.phone_number}
                      </a>
                    </div>
                  </div>
                )}
                <div className="text-xs text-muted-foreground sm:col-span-2">
                  Posted {format(new Date(offer.created_at), "MMM d, yyyy")}
                </div>
              </CardContent>
            </Card>

            {/* Actions */}
            <div className="flex gap-3">
              {isOwner && offer.status === "OPEN" && (
                <>
                  <Link href={`/dashboard/offers/${offer.id}/edit`}>
                    <Button variant="outline" className="rounded-xl">Edit Offer</Button>
                  </Link>
                  <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <Button variant="destructive" className="rounded-xl" disabled={actionLoading}>
                        {actionLoading && (
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        )}
                        Cancel Offer
                      </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>Cancel this offer?</AlertDialogTitle>
                        <AlertDialogDescription>
                          This will remove the offer from the feed. This action cannot be undone.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>Keep</AlertDialogCancel>
                        <AlertDialogAction
                          className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                          onClick={handleCancel}
                        >
                          Cancel Offer
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                </>
              )}
              {!isOwner && offer.status === "OPEN" && (
                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button className="rounded-xl" disabled={actionLoading}>
                      {actionLoading && (
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      )}
                      Reserve This Offer
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>Reserve this offer?</AlertDialogTitle>
                      <AlertDialogDescription>
                        You commit to picking up the food at the specified time and location.
                        You can cancel the reservation later if needed.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Cancel</AlertDialogCancel>
                      <AlertDialogAction onClick={handleReserve}>
                        Confirm Reservation
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
