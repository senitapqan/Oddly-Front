import Link from "next/link"
import Image from "next/image"
import { format } from "date-fns"
import { Clock, ImageIcon, User, Banknote } from "lucide-react"
import {
  Card,
  CardContent,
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

const statusClassName: Record<OfferStatus, string> = {
  OPEN: "",
  RESERVED: "bg-amber-100 text-amber-700 border-amber-300",
  IN_PROGRESS: "bg-blue-100 text-blue-700 border-blue-300",
  COMPLETED: "",
  CANCELLED: "",
}

const STATUS_LABELS: Record<OfferStatus, string> = {
  OPEN: "Available",
  RESERVED: "Reserved",
  IN_PROGRESS: "In Progress",
  COMPLETED: "Completed",
  CANCELLED: "Cancelled",
}

export function OfferCard({ offer }: { offer: Offer }) {
  const photos = offer.photos ?? []
  const photo = photos[0]

  return (
    <Link href={`/offers/${offer.id}`}>
      <Card className="group h-full overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1 border-border/50">
        {/* Photo */}
        <div className="relative aspect-[16/10] bg-gradient-to-br from-primary/10 to-accent/10">
          {photo ? (
            <Image
              src={photo}
              alt={offer.description}
              fill
              className="object-cover"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-muted-foreground">
              <ImageIcon className="h-8 w-8" />
            </div>
          )}
          <Badge
            variant={statusVariant[offer.status]}
            className={`absolute top-2 right-2 text-[11px] px-2 py-0.5 ${statusClassName[offer.status]}`}
          >
            {STATUS_LABELS[offer.status]}
          </Badge>
        </div>

        <CardHeader className="pb-1.5 pt-3 px-3">
          <p className="line-clamp-2 text-sm font-medium leading-snug group-hover:text-primary transition-colors">
            {offer.description}
          </p>
        </CardHeader>

        <CardContent className="pb-3 px-3 space-y-1.5">
          {offer.pickup_from && offer.pickup_to && (
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <Clock className="h-3 w-3 shrink-0" />
              <span>
                {format(new Date(offer.pickup_from), "MMM d, HH:mm")} &ndash;{" "}
                {format(new Date(offer.pickup_to), "HH:mm")}
              </span>
            </div>
          )}
          {offer.owner?.name && (
            <div className="flex items-center gap-1 text-xs text-muted-foreground min-w-0">
              <User className="h-3 w-3 shrink-0" />
              <span className="truncate">{offer.owner.name}</span>
            </div>
          )}
          {offer.price != null ? (
            <div className="flex items-center gap-1 text-xs font-medium text-primary">
              <Banknote className="h-3 w-3 shrink-0" />
              {Math.round(offer.price * 1.08).toLocaleString()} ₸
            </div>
          ) : (
            <div className="text-xs text-green-600 font-medium">Free</div>
          )}
        </CardContent>
      </Card>
    </Link>
  )
}
