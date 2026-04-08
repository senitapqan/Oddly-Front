import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, UtensilsCrossed, Tractor } from "lucide-react"

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Soft green gradient background */}
      <div
        className="absolute inset-0 -z-10"
        style={{
          background:
            "linear-gradient(180deg, hsl(140 30% 92%) 0%, hsl(150 25% 88%) 30%, hsl(140 20% 95%) 60%, hsl(140 20% 97%) 100%)",
        }}
      />
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 -z-10 w-[1000px] h-[600px] opacity-40"
        style={{
          background:
            "radial-gradient(ellipse at center, hsl(158 30% 80%) 0%, transparent 70%)",
        }}
      />

      <div className="mx-auto flex max-w-4xl flex-col items-center px-6 pb-16 pt-28 text-center md:pb-28 md:pt-48">
        {/* Tag line */}
        <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-card/80 backdrop-blur-sm px-5 py-2 text-sm font-medium text-primary shadow-sm">
          <span className="flex h-2 w-2 rounded-full bg-accent" />
          Digital marketplace for organic waste redistribution
        </div>

        {/* Headline */}
        <h1 className="text-balance text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl">
          Your food waste
          <br className="hidden sm:block" />
          <span className="text-primary"> is someone{"'"}s resource</span>
        </h1>

        {/* Subtitle */}
        <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground md:text-xl">
          Oddly connects restaurants that produce organic waste with farmers who
          need affordable feed. Post a listing, browse offers by district and type,
          and connect directly by phone.
        </p>

        {/* CTA Buttons */}
        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
          <Link href="/register">
            <Button size="lg" className="rounded-full px-8 text-base shadow-lg shadow-primary/20">
              <UtensilsCrossed className="mr-2 h-4 w-4" />
              I Have Waste to Offer
            </Button>
          </Link>
          <Link href="/feed">
            <Button
              variant="outline"
              size="lg"
              className="rounded-full px-8 text-base bg-card/60 backdrop-blur-sm"
            >
              <Tractor className="mr-2 h-4 w-4" />
              I Need Feed Resources
            </Button>
          </Link>
        </div>

        {/* Quick value props */}
        <div className="mt-14 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-muted-foreground">
          <span className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            Free to browse listings
          </span>
          <span className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            Direct phone contact
          </span>
          <span className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            Filter by district & waste type
          </span>
        </div>
      </div>

      {/* Product Preview — hidden on very small screens to avoid horizontal overflow */}
      <div className="mx-auto max-w-5xl px-4 pb-16 hidden sm:block md:px-6 md:pb-24">
        <div className="overflow-hidden rounded-2xl border border-border/60 bg-card shadow-xl shadow-primary/5">
          {/* Browser-like header */}
          <div className="flex items-center gap-2 border-b border-border/50 bg-secondary/50 px-4 py-3">
            <div className="flex gap-1.5">
              <span className="h-3 w-3 rounded-full bg-muted-foreground/20" />
              <span className="h-3 w-3 rounded-full bg-muted-foreground/20" />
              <span className="h-3 w-3 rounded-full bg-muted-foreground/20" />
            </div>
            <div className="ml-4 flex-1 rounded-md bg-background/80 px-3 py-1 text-xs text-muted-foreground">
              oddly.app/listings
            </div>
          </div>
          {/* Mock listing board */}
          <div className="p-6 md:p-8">
            {/* Filter bar */}
            <div className="mb-6 flex flex-wrap items-center gap-3">
              <div className="rounded-full bg-primary/10 px-4 py-1.5 text-xs font-semibold text-primary">All Types</div>
              <div className="rounded-full bg-secondary px-4 py-1.5 text-xs font-medium text-muted-foreground">Vegetable scraps</div>
              <div className="rounded-full bg-secondary px-4 py-1.5 text-xs font-medium text-muted-foreground">Bread & bakery</div>
              <div className="rounded-full bg-secondary px-4 py-1.5 text-xs font-medium text-muted-foreground">Fruit peels</div>
              <div className="rounded-full bg-secondary px-4 py-1.5 text-xs font-medium text-muted-foreground">Mixed organic</div>
              <div className="ml-auto hidden rounded-lg border border-border/60 px-3 py-1.5 text-xs text-muted-foreground sm:block">
                District: All
              </div>
            </div>

            {/* Mock listing rows */}
            <div className="flex flex-col gap-3">
              {[
                { type: "Vegetable scraps", restaurant: "Trattoria Milano", district: "Central", volume: "~40 kg/week", frequency: "Mon, Wed, Fri", color: "bg-primary" },
                { type: "Bread & bakery surplus", restaurant: "Boulangerie Lac", district: "Riverside", volume: "~15 kg/week", frequency: "Daily", color: "bg-accent" },
                { type: "Fruit peels & pulp", restaurant: "Juice Lab", district: "East Side", volume: "~25 kg/week", frequency: "Tue, Thu, Sat", color: "bg-chart-4" },
              ].map((listing) => (
                <div
                  key={listing.restaurant}
                  className="group flex flex-col gap-3 rounded-xl border border-border/40 bg-background p-4 transition-all hover:border-primary/30 hover:shadow-sm sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex items-start gap-3 sm:items-center">
                    <span className={`mt-1 h-2.5 w-2.5 flex-shrink-0 rounded-full ${listing.color} sm:mt-0`} />
                    <div>
                      <p className="font-semibold text-foreground text-sm">{listing.type}</p>
                      <p className="text-xs text-muted-foreground">{listing.restaurant} &middot; {listing.district}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 pl-5 sm:pl-0">
                    <span className="text-xs text-muted-foreground">{listing.volume}</span>
                    <span className="hidden text-xs text-muted-foreground sm:inline">{listing.frequency}</span>
                    <span className="rounded-lg bg-primary/10 px-3 py-1 text-xs font-semibold text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                      View Contact
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
