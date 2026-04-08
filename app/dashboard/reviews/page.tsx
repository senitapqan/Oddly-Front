"use client"

import { useEffect, useState, useCallback } from "react"
import { format } from "date-fns"
import { toast } from "sonner"
import { Star } from "lucide-react"
import Link from "next/link"
import { StarDisplay } from "@/components/star-rating"
import { apiGet } from "@/lib/api"
import { useAuth } from "@/lib/auth-context"
import type { UserRatingResponse } from "@/lib/types"
import { Card, CardContent } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"

export default function ReviewsPage() {
  const { user } = useAuth()
  const [ratingData, setRatingData] = useState<UserRatingResponse | null>(null)
  const [loading, setLoading] = useState(true)

  const fetchData = useCallback(async () => {
    if (!user) return
    setLoading(true)
    try {
      const reviews = await apiGet<UserRatingResponse>(`/reviews/user/${user.id}`)
      setRatingData(reviews)
    } catch {
      toast.error("Failed to load reviews")
    } finally {
      setLoading(false)
    }
  }, [user])

  useEffect(() => { fetchData() }, [fetchData])

  if (loading) {
    return (
      <div className="space-y-3">
        <Skeleton className="h-7 w-36" />
        <Skeleton className="h-24 w-full" />
        <Skeleton className="h-24 w-full" />
      </div>
    )
  }

  return (
    <div>
      <div className="rounded-2xl bg-gradient-to-br from-accent/30 via-accent/20 to-primary/10 p-5 mb-5">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
            <Star className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h1 className="text-xl font-bold md:text-2xl">Reviews</h1>
            <p className="text-muted-foreground text-sm mt-0.5">See what others think about you</p>
          </div>
        </div>
      </div>

      {ratingData && (
        <Card className="mb-5 rounded-2xl">
          <CardContent className="flex items-center gap-5 p-5">
            <div className="text-center">
              <div className="text-4xl font-bold">
                {ratingData.average_rating?.toFixed(1) ?? "—"}
              </div>
              <div className="flex justify-center mt-1.5">
                <StarDisplay value={Math.round(ratingData.average_rating ?? 0)} size="md" />
              </div>
              <div className="text-xs text-muted-foreground mt-1">
                {ratingData.total_reviews} review{ratingData.total_reviews !== 1 ? "s" : ""}
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      <p className="text-xs text-muted-foreground mb-4">
        Leave reviews from the{" "}
        <Link href="/dashboard/reservations" className="text-primary hover:underline">
          Reservations
        </Link>{" "}
        page after a reservation is completed.
      </p>

      {ratingData && ratingData.reviews.length > 0 ? (
        <div className="space-y-3">
          {ratingData.reviews.map((review) => (
            <Card key={review.id} className="hover:shadow-sm hover:-translate-y-0.5 transition-all duration-200">
              <CardContent className="p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <StarDisplay value={review.rating} size="sm" />
                    <span className="text-sm font-medium">
                      {review.author_name ?? "Anonymous"}
                    </span>
                  </div>
                  <span className="text-xs text-muted-foreground">
                    {format(new Date(review.created_at), "MMM d, yyyy")}
                  </span>
                </div>
                {review.offer && (
                  <Link
                    href={`/offers/${review.offer.id}`}
                    className="block text-xs text-primary hover:underline line-clamp-1"
                  >
                    {review.offer.description}
                  </Link>
                )}
                {review.comment && (
                  <p className="text-sm text-muted-foreground">{review.comment}</p>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <div className="py-12 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10">
            <Star className="h-8 w-8 text-primary" />
          </div>
          <h3 className="text-base font-semibold mb-2">No reviews yet</h3>
          <p className="text-muted-foreground text-sm">
            Complete reservations to start collecting reviews.
          </p>
        </div>
      )}
    </div>
  )
}
