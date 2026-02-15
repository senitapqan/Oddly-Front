import {
  Filter,
  MapPin,
  Phone,
  ShieldCheck,
  CalendarRange,
  List,
} from "lucide-react"

const features = [
  {
    icon: List,
    title: "Listing Management",
    description:
      "Restaurants create, edit, and archive organic waste listings specifying waste type, volume, and pickup frequency.",
  },
  {
    icon: Filter,
    title: "Smart Filtering",
    description:
      "Farmers filter available offers by district, waste category, and volume to find exactly what they need.",
  },
  {
    icon: MapPin,
    title: "District-Based Search",
    description:
      "All listings are organized by geographic district so farmers can focus on nearby sources and minimize transport.",
  },
  {
    icon: Phone,
    title: "Direct Contact",
    description:
      "No in-app chat or payment systems. Farmers see the restaurant's phone number and negotiate everything directly.",
  },
  {
    icon: CalendarRange,
    title: "Frequency & Scheduling",
    description:
      "Listings include pickup frequency -- daily, weekly, or custom -- so farmers can plan their collection schedule.",
  },
  {
    icon: ShieldCheck,
    title: "Role-Based Accounts",
    description:
      "Separate registration for restaurants and farmers ensures each side sees only the tools and views relevant to them.",
  },
]

export function Features() {
  return (
    <section
      id="for-restaurants"
      className="relative py-24 md:py-32"
      style={{
        background:
          "linear-gradient(180deg, hsl(140 20% 97%) 0%, hsl(140 18% 94%) 50%, hsl(140 20% 97%) 100%)",
      }}
    >
      <div className="mx-auto max-w-6xl px-6">
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.15em] text-primary">
            Platform Features
          </p>
          <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Built for simplicity, designed for real use
          </h2>
          <p className="mt-4 text-pretty text-lg leading-relaxed text-muted-foreground">
            No overengineered logistics. No payment processing. Just a clean,
            focused tool that connects supply with demand.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon
            return (
              <div
                key={feature.title}
                className="group rounded-2xl border border-border/60 bg-card p-7 shadow-sm transition-all hover:shadow-md hover:border-primary/30"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 text-lg font-semibold tracking-tight text-foreground">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {feature.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
