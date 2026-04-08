import { ClipboardList, Search, Phone } from "lucide-react"

const restaurantSteps = [
  {
    number: "01",
    icon: ClipboardList,
    title: "Create a listing",
    description:
      "Enter the waste type, estimated volume, district, pickup frequency, and your contact phone number.",
  },
  {
    number: "02",
    icon: Search,
    title: "Get discovered",
    description:
      "Your listing becomes visible to local farmers who browse and filter by district, type, and volume.",
  },
  {
    number: "03",
    icon: Phone,
    title: "Receive calls",
    description:
      "Interested farmers contact you directly by phone. You agree on pickup details between yourselves.",
  },
]

const farmerSteps = [
  {
    number: "01",
    icon: Search,
    title: "Browse listings",
    description:
      "Explore available organic waste offers from restaurants, cafes, and canteens in your area.",
  },
  {
    number: "02",
    icon: ClipboardList,
    title: "Filter & compare",
    description:
      "Narrow results by district, waste type, and volume to find exactly what fits your livestock or compost needs.",
  },
  {
    number: "03",
    icon: Phone,
    title: "Call directly",
    description:
      "View the restaurant's phone number and reach out. All communication and logistics happen between you two.",
  },
]

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="py-24 md:py-32"
      style={{ background: "linear-gradient(180deg, hsl(140 20% 97%) 0%, hsl(140 18% 94%) 50%, hsl(140 20% 97%) 100%)" }}
    >
      <div className="mx-auto max-w-6xl px-6">
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.15em] text-primary">
            How It Works
          </p>
          <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Simple for both sides
          </h2>
          <p className="mt-4 text-pretty text-lg leading-relaxed text-muted-foreground">
            Whether you produce organic waste or need it -- the process is
            straightforward. No middlemen, no logistics fees. Just a
            direct connection.
          </p>
        </div>

        <div className="mt-16 grid gap-12 lg:grid-cols-2">
          {/* Restaurant flow */}
          <div>
            <div className="mb-8 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-semibold text-primary">
              <span className="h-2 w-2 rounded-full bg-primary" />
              Restaurant Flow
            </div>
            <div className="flex flex-col gap-6">
              {restaurantSteps.map((step) => {
                const Icon = step.icon
                return (
                  <div
                    key={step.number}
                    className="group flex gap-4 rounded-2xl border border-border/60 bg-card p-6 shadow-sm transition-all hover:shadow-md hover:border-primary/30"
                  >
                    <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-bold text-primary/40">{step.number}</span>
                        <h3 className="text-lg font-semibold tracking-tight text-foreground">{step.title}</h3>
                      </div>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{step.description}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Farmer flow */}
          <div>
            <div className="mb-8 inline-flex items-center gap-2 rounded-full bg-accent/20 px-4 py-1.5 text-sm font-semibold text-accent-foreground">
              <span className="h-2 w-2 rounded-full bg-accent" />
              Farmer Flow
            </div>
            <div className="flex flex-col gap-6">
              {farmerSteps.map((step) => {
                const Icon = step.icon
                return (
                  <div
                    key={step.number}
                    className="group flex gap-4 rounded-2xl border border-border/60 bg-card p-6 shadow-sm transition-all hover:shadow-md hover:border-accent/40"
                  >
                    <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-accent/15 text-accent-foreground transition-colors group-hover:bg-accent group-hover:text-accent-foreground">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-bold text-accent/50">{step.number}</span>
                        <h3 className="text-lg font-semibold tracking-tight text-foreground">{step.title}</h3>
                      </div>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{step.description}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
