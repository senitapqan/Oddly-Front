"use client"

import { useEffect, useState, useCallback } from "react"
import { useParams, useRouter } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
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
  Link as LinkIcon,
  Banknote,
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

const STATUS_LABELS: Record<string, string> = {
  OPEN: "Available",
  RESERVED: "Reserved",
  IN_PROGRESS: "In Progress",
  COMPLETED: "Completed",
  CANCELLED: "Cancelled",
}

export default function OfferDetailPage() {
  const { id } = useParams<{ id: string }>()
  const { user } = useAuth()
  const router = useRouter()
  const [offer, setOffer] = useState<Offer | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)
  const [actionLoading, setActionLoading] = useState(false)
  const [ownerRating, setOwnerRating] = useState<UserRatingResponse | null>(null)

  const fetchOffer = useCallback(() => {
    setLoading(true)
    setError(false)
    apiGet<Offer>(`/offers/${id}`)
      .then((o) => {
        setOffer(o)
        if (o.owner_id) {
          apiGet<UserRatingResponse>(`/reviews/user/${o.owner_id}`)
            .then(setOwnerRating)
            .catch(() => {})
        }
      })
      .catch(() => {
        setError(true)
        toast.error("Failed to load offer")
      })
      .finally(() => setLoading(false))
  }, [id])

  useEffect(() => {
    fetchOffer()
  }, [fetchOffer])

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
  const isFarmer = user?.role === "FARMER"
  const photos = offer?.photos ?? []

  // Smart back link: dashboard users return to browse, public users return to feed
  const backHref = user ? "/dashboard/browse" : "/feed"
  const backLabel = user ? "Browse" : "Feed"

  return (
    <div className="min-h-screen" style={{ background: "linear-gradient(145deg, hsl(140 25% 94%) 0%, hsl(150 20% 96%) 50%, hsl(140 15% 98%) 100%)" }}>
      <Navbar />
      <main className="mx-auto max-w-3xl px-4 pt-20 pb-10 md:px-6">
        <Link
          href={backHref}
          className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-5"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to {backLabel}
        </Link>

        {loading ? (
          <div className="space-y-3">
            <Skeleton className="aspect-video w-full rounded-xl" />
            <Skeleton className="h-7 w-2/3" />
            <Skeleton className="h-4 w-1/2" />
          </div>
        ) : error ? (
          <div className="py-16 text-center">
            <p className="text-sm text-muted-foreground mb-4">Failed to load offer. Please try again.</p>
            <Button variant="outline" size="sm" onClick={fetchOffer}>Retry</Button>
          </div>
        ) : !offer ? (
          <div className="py-16 text-center text-muted-foreground text-sm">
            Offer not found.
          </div>
        ) : (
          <div className="space-y-5">
            {/* Photos */}
            {photos.length > 0 ? (
              <div className="grid gap-2">
                <div className="relative aspect-video overflow-hidden rounded-xl bg-gradient-to-br from-primary/10 to-accent/10">
                  <Image
                    src={photos[0]}
                    alt={offer.description}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 768px"
                    priority
                  />
                </div>
                {photos.length > 1 && (
                  <div className="grid grid-cols-4 gap-2">
                    {photos.slice(1).map((photo, i) => (
                      <div
                        key={i}
                        className="relative aspect-square overflow-hidden rounded-lg bg-gradient-to-br from-primary/10 to-accent/10"
                      >
                        <Image
                          src={photo}
                          alt=""
                          fill
                          className="object-cover"
                          sizes="25vw"
                        />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <div className="flex h-40 items-center justify-center rounded-xl bg-gradient-to-br from-primary/10 to-accent/10 text-primary/40">
                <ImageIcon className="h-8 w-8" />
              </div>
            )}

            {/* Title + Status */}
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary/20 via-primary/10 to-accent/10 p-5">
              <div className="flex items-start justify-between gap-3">
                <h1 className="text-xl font-bold md:text-2xl">{offer.description}</h1>
                <Badge
                  className="shrink-0 px-2.5 py-1 text-xs rounded-full"
                  variant={
                    offer.status === "OPEN"
                      ? "default"
                      : offer.status === "CANCELLED"
                        ? "destructive"
                        : "secondary"
                  }
                >
                  {STATUS_LABELS[offer.status] ?? offer.status}
                </Badge>
              </div>
            </div>

            {/* Details card */}
            <Card className="rounded-xl shadow-sm border-border/50 bg-gradient-to-br from-card via-card to-primary/5">
              <CardContent className="grid gap-3 p-4 sm:grid-cols-2">
                {offer.pickup_from && offer.pickup_to && (
                  <div className="flex items-center gap-2 text-sm">
                    <Clock className="h-4 w-4 text-muted-foreground shrink-0" />
                    <div>
                      <div className="font-medium text-xs text-muted-foreground mb-0.5">Pickup Window</div>
                      <div className="text-sm">
                        {format(new Date(offer.pickup_from), "MMM d, yyyy HH:mm")}{" "}
                        &ndash;{" "}
                        {format(new Date(offer.pickup_to), "HH:mm")}
                      </div>
                    </div>
                  </div>
                )}
                {offer.location_url && (
                  <div className="flex items-center gap-2 text-sm">
                    <MapPin className="h-4 w-4 text-muted-foreground shrink-0" />
                    <div>
                      <div className="font-medium text-xs text-muted-foreground mb-0.5">Location</div>
                      <a
                        href={offer.location_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary hover:underline text-sm"
                      >
                        View on map
                      </a>
                    </div>
                  </div>
                )}
                {offer.owner?.name && (
                  <div className="flex items-center gap-2 text-sm">
                    <UserIcon className="h-4 w-4 text-muted-foreground shrink-0" />
                    <div>
                      <div className="font-medium text-xs text-muted-foreground mb-0.5">Restaurant</div>
                      <div className="flex items-center gap-2">
                        <span>{offer.owner.name}</span>
                        {ownerRating && ownerRating.total_reviews > 0 && (
                          <span className="inline-flex items-center gap-0.5 text-xs text-muted-foreground">
                            <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                            {ownerRating.average_rating?.toFixed(1)}
                            ({ownerRating.total_reviews})
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                )}
                {offer.owner?.phone_number && (
                  <div className="flex items-center gap-2 text-sm">
                    <Phone className="h-4 w-4 text-muted-foreground shrink-0" />
                    <div>
                      <div className="font-medium text-xs text-muted-foreground mb-0.5">Contact</div>
                      <a
                        href={`tel:${offer.owner.phone_number}`}
                        className="text-primary hover:underline"
                      >
                        {offer.owner.phone_number}
                      </a>
                    </div>
                  </div>
                )}
                {offer.price != null ? (
                  <div className="flex items-center gap-2 text-sm">
                    <Banknote className="h-4 w-4 text-muted-foreground shrink-0" />
                    <div>
                      <div className="font-medium text-xs text-muted-foreground mb-0.5">Price</div>
                      <div className="font-semibold text-primary">
                        {Math.round(offer.price * 1.08).toLocaleString()} ₸
                        <span className="ml-1.5 text-xs font-normal text-muted-foreground">
                          (incl. 8% service fee)
                        </span>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center gap-2 text-sm">
                    <Banknote className="h-4 w-4 text-muted-foreground shrink-0" />
                    <div>
                      <div className="font-medium text-xs text-muted-foreground mb-0.5">Price</div>
                      <div className="text-sm font-medium text-green-600">Free</div>
                    </div>
                  </div>
                )}
                <div className="text-xs text-muted-foreground sm:col-span-2">
                  Posted {format(new Date(offer.created_at), "MMM d, yyyy")}
                </div>
              </CardContent>
            </Card>

            {/* Actions */}
            <div className="rounded-xl border border-border/50 bg-gradient-to-br from-card to-primary/5 p-4">
            <div className="flex gap-3 flex-wrap items-center">
              <Button
                variant="outline"
                size="sm"
                className="rounded-xl gap-1.5"
                onClick={() =>
                  navigator.clipboard
                    .writeText(window.location.href)
                    .then(() => toast.success("Link copied!"))
                }
              >
                <LinkIcon className="h-3.5 w-3.5" />
                Copy Link
              </Button>
              {isOwner && offer.status === "OPEN" && (
                <>
                  <Link href={`/dashboard/offers/${offer.id}/edit`}>
                    <Button variant="outline" size="sm" className="rounded-xl">Edit Offer</Button>
                  </Link>
                  <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <Button variant="destructive" size="sm" className="rounded-xl" disabled={actionLoading}>
                        {actionLoading && <Loader2 className="mr-2 h-3.5 w-3.5 animate-spin" />}
                        Cancel Offer
                      </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>Cancel this offer?</AlertDialogTitle>
                        <AlertDialogDescription>
                          This will remove the offer from the feed. This cannot be undone.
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
              {/* Only farmers (non-owners) can reserve */}
              {!isOwner && isFarmer && offer.status === "OPEN" && (
                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button size="sm" className="rounded-xl" disabled={actionLoading}>
                      {actionLoading && <Loader2 className="mr-2 h-3.5 w-3.5 animate-spin" />}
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
              {/* Prompt non-logged-in users to sign in */}
              {!user && offer.status === "OPEN" && (
                <Link href="/login">
                  <Button size="sm" className="rounded-xl">Sign in to Reserve</Button>
                </Link>
              )}
            </div>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
