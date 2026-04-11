"use client"

import { useEffect, useState, useCallback } from "react"
import Link from "next/link"
import Image from "next/image"
import { format } from "date-fns"
import { toast } from "sonner"
import { Loader2, Clock, MapPin, Phone, ImageIcon, Star, CalendarCheck } from "lucide-react"
import { StarInput } from "@/components/star-rating"
import { apiGet, apiPost, ApiError } from "@/lib/api"
import { useAuth } from "@/lib/auth-context"
import type { Reservation, ReservationStatus, PaginatedResponse } from "@/lib/types"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { PaginationControls } from "@/components/pagination-controls"
import { Skeleton } from "@/components/ui/skeleton"
import { Textarea } from "@/components/ui/textarea"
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
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

const TABS: { value: ReservationStatus | "ALL"; label: string }[] = [
  { value: "ALL", label: "All" },
  { value: "ACTIVE", label: "Active" },
  { value: "COMPLETED", label: "Completed" },
  { value: "CANCELLED", label: "Cancelled" },
]

function StatusBadge({ status }: { status: ReservationStatus }) {
  const styles: Record<ReservationStatus, string> = {
    ACTIVE: "bg-primary/15 text-primary border border-primary/30 text-[11px] font-medium px-2 py-0.5 rounded-md",
    COMPLETED: "bg-green-500/15 text-green-700 border border-green-500/30 text-[11px] font-medium px-2 py-0.5 rounded-md",
    CANCELLED: "bg-destructive/15 text-destructive border border-destructive/30 text-[11px] font-medium px-2 py-0.5 rounded-md",
  }
  const labels: Record<ReservationStatus, string> = {
    ACTIVE: "Active",
    COMPLETED: "Completed",
    CANCELLED: "Cancelled",
  }
  return <span className={styles[status]}>{labels[status]}</span>
}


const LIMIT = 10

export default function ReservationsPage() {
  const { user } = useAuth()
  const [status, setStatus] = useState<ReservationStatus | "ALL">("ALL")
  const [page, setPage] = useState(1)
  const [data, setData] = useState<PaginatedResponse<Reservation> | null>(null)
  const [loading, setLoading] = useState(true)
  const [actionId, setActionId] = useState<string | null>(null)
  const [payingId, setPayingId] = useState<string | null>(null)

  const [reviewReservation, setReviewReservation] = useState<Reservation | null>(null)
  const [rating, setRating] = useState(5)
  const [comment, setComment] = useState("")
  const [submittingReview, setSubmittingReview] = useState(false)

  const isRestaurant = user?.role === "RESTAURANT"

  const fetchReservations = useCallback(async () => {
    setLoading(true)
    try {
      const params = new URLSearchParams({ page: String(page), limit: String(LIMIT) })
      if (status !== "ALL") params.set("status", status)
      const endpoint = isRestaurant ? "/reservations/incoming" : "/reservations/my"
      const res = await apiGet<PaginatedResponse<Reservation>>(`${endpoint}?${params.toString()}`)
      setData(res)
    } catch {
      toast.error("Failed to load reservations")
    } finally {
      setLoading(false)
    }
  }, [status, page, isRestaurant])

  useEffect(() => { fetchReservations() }, [fetchReservations])

  const pages = data ? Math.ceil(data.total / data.limit) : 0

  async function handleComplete(id: string) {
    setActionId(id)
    try {
      await apiPost(`/reservations/${id}/complete`)
      toast.success("Reservation completed!")
      fetchReservations()
    } catch (err) {
      toast.error(err instanceof ApiError ? err.detail : "Failed to complete")
    } finally {
      setActionId(null)
    }
  }

  async function handleCancel(id: string) {
    setActionId(id)
    try {
      await apiPost(`/reservations/${id}/cancel`)
      toast.success("Reservation cancelled")
      fetchReservations()
    } catch (err) {
      toast.error(err instanceof ApiError ? err.detail : "Failed to cancel")
    } finally {
      setActionId(null)
    }
  }

  async function handlePay(id: string) {
    setPayingId(id)
    try {
      const res = await apiPost<{ checkout_url: string }>(`/reservations/${id}/checkout`)
      window.location.href = res.checkout_url
    } catch (err) {
      toast.error(err instanceof ApiError ? err.detail : "Failed to start payment")
      setPayingId(null)
    }
  }

  async function handleSubmitReview() {
    if (!reviewReservation) return
    setSubmittingReview(true)
    try {
      await apiPost("/reviews", {
        reservation_id: reviewReservation.id,
        rating,
        comment: comment || null,
      })
      toast.success("Review submitted!")
      setReviewReservation(null)
      setComment("")
      setRating(5)
      fetchReservations()
    } catch (err) {
      toast.error(err instanceof ApiError ? err.detail : "Failed to submit review")
    } finally {
      setSubmittingReview(false)
    }
  }

  return (
    <div>
      <div className="rounded-2xl bg-gradient-to-br from-accent/30 via-accent/20 to-primary/10 p-5 mb-5">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
            <CalendarCheck className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h1 className="text-xl font-bold md:text-2xl">
              {isRestaurant ? "Incoming Reservations" : "My Reservations"}
            </h1>
            <p className="text-muted-foreground text-sm mt-0.5">Track and manage your food pickups</p>
          </div>
        </div>
      </div>

      <Tabs
        value={status}
        onValueChange={(v) => { setStatus(v as ReservationStatus | "ALL"); setPage(1) }}
        className="mb-5"
      >
        <TabsList className="bg-secondary/50 p-1 rounded-2xl">
          {TABS.map((t) => (
            <TabsTrigger key={t.value} value={t.value} className="rounded-xl text-xs px-3">
              {t.label}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>

      {loading ? (
        <div className="grid md:grid-cols-2 gap-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-32 w-full rounded-lg" />
          ))}
        </div>
      ) : data && data.items.length > 0 ? (
        <>
          <div className="grid md:grid-cols-2 gap-4">
            {data.items.map((res) => {
              const photo = res.offer?.photos?.[0]
              return (
                <Card key={res.id} className="hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
                  <CardContent className="p-3">
                    <div className="flex gap-3">
                      {/* Offer photo */}
                      <Link href={`/offers/${res.offer_id}`} className="shrink-0">
                        {photo ? (
                          <div className="relative h-20 w-20 rounded-lg overflow-hidden">
                            <Image src={photo} alt="" fill className="object-cover" sizes="80px" />
                          </div>
                        ) : (
                          <div className="flex h-20 w-20 items-center justify-center rounded-lg bg-gradient-to-br from-primary/10 to-accent/10">
                            <ImageIcon className="h-7 w-7 text-muted-foreground" />
                          </div>
                        )}
                      </Link>

                      {/* Info */}
                      <div className="min-w-0 flex-1 space-y-1.5">
                        <div className="flex items-center gap-2 flex-wrap">
                          <StatusBadge status={res.status} />
                          <span className="text-xs text-muted-foreground">
                            {format(new Date(res.created_at), "MMM d, yyyy")}
                          </span>
                        </div>

                        {res.offer && (
                          <Link
                            href={`/offers/${res.offer_id}`}
                            className="block text-sm font-medium hover:underline line-clamp-2"
                          >
                            {res.offer.description}
                          </Link>
                        )}

                        {res.offer?.pickup_from && res.offer?.pickup_to && (
                          <div className="flex items-center gap-1 text-xs text-muted-foreground">
                            <Clock className="h-3 w-3" />
                            {format(new Date(res.offer.pickup_from), "MMM d, HH:mm")}
                            {" – "}
                            {format(new Date(res.offer.pickup_to), "HH:mm")}
                          </div>
                        )}

                        {res.counterparty && (
                          <div className="flex items-center gap-2 text-xs">
                            <span className="font-medium">
                              {res.counterparty.name ?? (isRestaurant ? "Farmer" : "Restaurant")}
                            </span>
                            <a
                              href={`tel:${res.counterparty.phone_number}`}
                              className="inline-flex items-center gap-0.5 text-primary hover:underline"
                            >
                              <Phone className="h-3 w-3" />
                              {res.counterparty.phone_number}
                            </a>
                          </div>
                        )}

                        {res.offer?.location_url && (
                          <a
                            href={res.offer.location_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs text-primary hover:underline"
                          >
                            <MapPin className="h-3 w-3" />
                            View on map
                          </a>
                        )}
                      </div>

                      {/* Actions */}
                      <div className="flex shrink-0 flex-col gap-1.5 items-end">
                        {res.status === "ACTIVE" && isRestaurant && (
                          <AlertDialog>
                            <AlertDialogTrigger asChild>
                              <Button size="sm" className="text-xs h-7 px-2.5" disabled={actionId === res.id}>
                                {actionId === res.id && <Loader2 className="mr-1 h-3 w-3 animate-spin" />}
                                Complete
                              </Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                              <AlertDialogHeader>
                                <AlertDialogTitle>Confirm Pickup Completion</AlertDialogTitle>
                                <AlertDialogDescription>
                                  This confirms the farmer picked up the food. Both parties can leave reviews after.
                                </AlertDialogDescription>
                              </AlertDialogHeader>
                              <AlertDialogFooter>
                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                <AlertDialogAction onClick={() => handleComplete(res.id)}>
                                  Confirm
                                </AlertDialogAction>
                              </AlertDialogFooter>
                            </AlertDialogContent>
                          </AlertDialog>
                        )}
                        {res.status === "ACTIVE" && !isRestaurant && (
                          <AlertDialog>
                            <AlertDialogTrigger asChild>
                              <Button
                                size="sm"
                                variant="destructive"
                                className="text-xs h-7 px-2.5"
                                disabled={actionId === res.id}
                              >
                                {actionId === res.id && <Loader2 className="mr-1 h-3 w-3 animate-spin" />}
                                Cancel
                              </Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                              <AlertDialogHeader>
                                <AlertDialogTitle>Cancel Reservation?</AlertDialogTitle>
                                <AlertDialogDescription>
                                  The offer will become available to other farmers again.
                                </AlertDialogDescription>
                              </AlertDialogHeader>
                              <AlertDialogFooter>
                                <AlertDialogCancel>Keep</AlertDialogCancel>
                                <AlertDialogAction
                                  className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                                  onClick={() => handleCancel(res.id)}
                                >
                                  Cancel Reservation
                                </AlertDialogAction>
                              </AlertDialogFooter>
                            </AlertDialogContent>
                          </AlertDialog>
                        )}
                        {res.status === "ACTIVE" && !isRestaurant && res.payment_status === "UNPAID" && res.offer?.price != null && (
                          <Button
                            size="sm"
                            className="text-xs h-7 px-2.5 bg-primary"
                            disabled={payingId === res.id}
                            onClick={() => handlePay(res.id)}
                          >
                            {payingId === res.id && <Loader2 className="mr-1 h-3 w-3 animate-spin" />}
                            Pay {Math.round(res.offer.price * 1.08).toLocaleString()} ₸
                          </Button>
                        )}
                        {res.status === "ACTIVE" && !isRestaurant && res.payment_status === "PAID" && (
                          <span className="text-xs font-medium text-green-600">Paid</span>
                        )}
                        {res.status === "COMPLETED" && !res.has_reviewed && (
                          <Button
                            size="sm"
                            variant="outline"
                            className="text-xs h-7 px-2.5"
                            onClick={() => { setReviewReservation(res); setRating(5); setComment("") }}
                          >
                            <Star className="mr-1 h-3 w-3" />
                            Review
                          </Button>
                        )}
                        {res.status === "COMPLETED" && res.has_reviewed && (
                          <span className="text-xs text-muted-foreground">Reviewed</span>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
          <PaginationControls page={data.page} pages={pages} onPageChange={setPage} total={data.total} limit={data.limit} />
        </>
      ) : (
        <div className="py-16 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10">
            <CalendarCheck className="h-8 w-8 text-primary" />
          </div>
          <h3 className="text-base font-semibold mb-2">No reservations yet</h3>
          <p className="text-muted-foreground text-sm">
            {isRestaurant
              ? "Reservations from farmers will appear here."
              : "Browse offers and reserve surplus food to get started!"}
          </p>
        </div>
      )}

      {/* Review Dialog */}
      <Dialog
        open={!!reviewReservation}
        onOpenChange={(open) => { if (!open) setReviewReservation(null) }}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Leave a Review</DialogTitle>
          </DialogHeader>
          {reviewReservation && (
            <div className="space-y-4 pt-2">
              <div className="text-sm text-muted-foreground">
                Reviewing{" "}
                <span className="font-medium text-foreground">
                  {reviewReservation.counterparty?.name ?? (isRestaurant ? "Farmer" : "Restaurant")}
                </span>
              </div>
              {reviewReservation.offer && (
                <p className="text-sm text-muted-foreground line-clamp-2">
                  {reviewReservation.offer.description}
                </p>
              )}
              <StarInput value={rating} onChange={setRating} />
              <Textarea
                placeholder="Write a comment (optional)"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                rows={3}
              />
              <Button onClick={handleSubmitReview} disabled={submittingReview} className="w-full">
                {submittingReview && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Submit Review
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
