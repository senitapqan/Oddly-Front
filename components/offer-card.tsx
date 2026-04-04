import Link from "next/link"
import { format } from "date-fns"
import { MapPin, Clock, ImageIcon, User, Sparkles } from "lucide-react"
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { Offer, OfferStatus } from "@/lib/types"

const statusVariant: Record<OfferStatus, "default" | "secondary" | "destructive" | "outline"> = {
  OPEN: "default",
  RESERVED: "secondary",
  IN_PROGRESS: "secondary",
  COMPLETED: "outline",
  CANCELLED: "destructive",
}

export function OfferCard({ offer }: { offer: Offer }) {
  const photos = offer.photos ?? []
  const photo = photos[0]

  return (
    <Link href={`/offers/${offer.id}`}>
      <Card className="group h-full overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-2 border-border/50">
        {/* Photo */}
        <div className="relative aspect-[16/10] bg-gradient-to-br from-primary/10 to-accent/10">
          {photo ? (
            <img
              src={photo}
              alt={offer.description}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-muted-foreground">
              <ImageIcon className="h-10 w-10" />
            </div>
          )}
          <Badge
            variant={statusVariant[offer.status]}
            className="absolute top-2 right-2 flex items-center gap-1"
          >
            {offer.status === "OPEN" && <Sparkles className="h-3 w-3" />}
            {offer.status}
          </Badge>
        </div>

        <CardHeader className="pb-2">
          <p className="line-clamp-2 text-sm font-medium leading-snug group-hover:text-primary transition-colors">
            {offer.description}
          </p>
        </CardHeader>

        <CardContent className="pb-2 space-y-1.5">
          {offer.pickup_from && offer.pickup_to && (
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <Clock className="h-3.5 w-3.5 shrink-0" />
              <span>
                {format(new Date(offer.pickup_from), "MMM d, HH:mm")} &ndash;{" "}
                {format(new Date(offer.pickup_to), "HH:mm")}
              </span>
            </div>
          )}
          {offer.location_url && (
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <MapPin className="h-3.5 w-3.5 shrink-0" />
              <span className="truncate">Location available</span>
            </div>
          )}
          {offer.owner?.name && (
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <User className="h-3.5 w-3.5 shrink-0" />
              <span className="truncate">{offer.owner.name}</span>
            </div>
          )}
        </CardContent>

        <CardFooter className="text-xs text-muted-foreground border-t border-border/50 pt-3 mt-3">
          {format(new Date(offer.created_at), "MMM d, yyyy")}
        </CardFooter>
      </Card>
    </Link>
  )
}
