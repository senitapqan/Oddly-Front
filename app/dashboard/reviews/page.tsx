"use client"

import { useEffect, useState, useCallback } from "react"
import { format } from "date-fns"
import { toast } from "sonner"
import { Star } from "lucide-react"
import Link from "next/link"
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

  useEffect(() => {
    fetchData()
  }, [fetchData])

  if (loading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-32 w-full" />
        <Skeleton className="h-32 w-full" />
      </div>
    )
  }

  return (
    <div>
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-accent/30 via-accent/20 to-primary/10 p-8 mb-8">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10">
            <Star className="h-6 w-6 text-primary" />
          </div>
          <div>
            <h1 className="text-3xl font-bold">Reviews</h1>
            <p className="text-muted-foreground mt-1">See what others think about you</p>
          </div>
        </div>
      </div>

      {ratingData && (
        <Card className="mb-6 rounded-3xl">
          <CardContent className="flex items-center gap-6 p-8">
            <div className="text-center">
              <div className="text-5xl font-bold">
                {ratingData.average_rating?.toFixed(1) ?? "---"}
              </div>
              <div className="flex justify-center mt-2">
                {[1, 2, 3, 4, 5].map((n) => (
                  <Star
                    key={n}
                    className={`h-5 w-5 ${
                      n <= (ratingData.average_rating ?? 0)
                        ? "fill-yellow-400 text-yellow-400"
                        : "text-muted-foreground"
                    }`}
                  />
                ))}
              </div>
              <div className="text-sm text-muted-foreground mt-2">
                {ratingData.total_reviews} review{ratingData.total_reviews !== 1 ? "s" : ""}
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      <p className="text-sm text-muted-foreground mb-4">
        You can leave reviews from the{" "}
        <a href="/dashboard/reservations" className="text-primary hover:underline">
          Reservations
        </a>{" "}
        page after a reservation is completed.
      </p>

      {ratingData && ratingData.reviews.length > 0 ? (
        <div className="space-y-4">
          {ratingData.reviews.map((review) => (
            <Card key={review.id} className="hover:shadow-md transition-all duration-300">
              <CardContent className="p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="flex">
                      {[1, 2, 3, 4, 5].map((n) => (
                        <Star
                          key={n}
                          className={`h-4 w-4 ${
                            n <= review.rating
                              ? "fill-yellow-400 text-yellow-400"
                              : "text-muted-foreground"
                          }`}
                        />
                      ))}
                    </div>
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
                    className="block text-sm text-primary hover:underline line-clamp-1"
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
          <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-3xl bg-primary/10">
            <Star className="h-10 w-10 text-primary" />
          </div>
          <h3 className="text-lg font-semibold mb-2">No reviews yet</h3>
          <p className="text-muted-foreground">
            Complete reservations to start collecting reviews.
          </p>
        </div>
      )}
    </div>
  )
}
