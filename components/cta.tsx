import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Check } from "lucide-react"

const plans = [
  {
    name: "Farmer",
    price: "Free",
    description: "Browse and contact restaurants at no cost.",
    features: [
      "Unlimited listing browsing",
      "Filter by district & waste type",
      "View contact phone numbers",
      "Create a farmer profile",
    ],
    cta: "Sign Up Free",
    highlighted: false,
  },
  {
    name: "Restaurant",
    price: "Subscription",
    description: "Post waste offers and get discovered by local farms.",
    features: [
      "Unlimited active listings",
      "Listing management dashboard",
      "Unlimited reservations",
      "Email notifications",
    ],
    cta: "Start Posting",
    highlighted: true,
  },
]

export function CTA() {
  return (
    <section id="pricing" className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.15em] text-primary">
            Pricing
          </p>
          <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Free for farmers. Affordable for restaurants.
          </h2>
          <p className="mt-4 text-pretty text-lg leading-relaxed text-muted-foreground">
            Farmers browse and connect at zero cost. Restaurants get a B2B
            subscription with unlimited listings and priority features.
          </p>
        </div>

        {/* Pricing cards */}
        <div className="mt-16 grid gap-8 md:grid-cols-2 md:max-w-3xl md:mx-auto">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`flex flex-col rounded-2xl border p-8 shadow-sm transition-all hover:shadow-md ${
                plan.highlighted
                  ? "border-primary/40 bg-card ring-2 ring-primary/10"
                  : "border-border/60 bg-card"
              }`}
            >
              <p className="text-sm font-semibold uppercase tracking-wider text-primary">
                {plan.name}
              </p>
              <p className="mt-3 text-3xl font-bold tracking-tight text-foreground">
                {plan.price}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {plan.description}
              </p>
              <ul className="mt-6 flex flex-1 flex-col gap-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" />
                    <span className="text-sm text-foreground">{feature}</span>
                  </li>
                ))}
              </ul>
              <Link href="/register">
                <Button
                  size="lg"
                  variant={plan.highlighted ? "default" : "outline"}
                  className="mt-8 w-full rounded-full text-base"
                >
                  {plan.cta}
                  <ArrowRight className="ml-1 h-4 w-4" />
                </Button>
              </Link>
            </div>
          ))}
        </div>

        {/* Bottom note */}
        <p className="mt-10 text-center text-sm text-muted-foreground">
          Freemium tier available for restaurants with limited monthly listings.
          No credit card required to start.
        </p>
      </div>
    </section>
  )
}
