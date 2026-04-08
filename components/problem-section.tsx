import { Banknote, Trash2, SearchX, ShoppingCart, Warehouse, AlertCircle } from "lucide-react"

const restaurantProblems = [
  {
    icon: Banknote,
    text: "Paying for costly waste removal services",
  },
  {
    icon: Trash2,
    text: "No systematic way to redistribute organic waste",
  },
  {
    icon: AlertCircle,
    text: "No digital tools for waste tracking or accounting",
  },
]

const farmerProblems = [
  {
    icon: ShoppingCart,
    text: "Rising costs of animal feed and fertilizers",
  },
  {
    icon: Warehouse,
    text: "Seasonal feed shortages with no alternatives",
  },
  {
    icon: SearchX,
    text: "No way to discover nearby free organic resources",
  },
]

export function ProblemSection() {
  return (
    <section
      className="py-20 md:py-28"
      style={{ background: "linear-gradient(180deg, hsl(140 20% 97%) 0%, hsl(140 18% 94%) 50%, hsl(140 20% 97%) 100%)" }}
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.15em] text-primary">
            The Problem
          </p>
          <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Two industries, one shared problem
          </h2>
          <p className="mt-4 text-pretty text-lg leading-relaxed text-muted-foreground">
            Restaurants pay to throw away what farmers desperately need.
            There is no digital bridge between them -- until now.
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-2">
          {/* Restaurant side */}
          <div className="rounded-2xl border border-border/60 bg-card p-8 shadow-sm">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-destructive/10 text-destructive">
              <Trash2 className="h-6 w-6" />
            </div>
            <h3 className="mt-5 text-xl font-semibold tracking-tight text-foreground">
              For Restaurants & Cafes
            </h3>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
              Food service businesses generate organic waste daily with no efficient redistribution channel.
            </p>
            <ul className="mt-6 flex flex-col gap-4">
              {restaurantProblems.map((item) => {
                const Icon = item.icon
                return (
                  <li key={item.text} className="flex items-start gap-3">
                    <div className="mt-0.5 flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-lg bg-destructive/10 text-destructive">
                      <Icon className="h-3.5 w-3.5" />
                    </div>
                    <span className="text-sm text-foreground leading-relaxed">{item.text}</span>
                  </li>
                )
              })}
            </ul>
          </div>

          {/* Farmer side */}
          <div className="rounded-2xl border border-border/60 bg-card p-8 shadow-sm">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/20 text-accent-foreground">
              <ShoppingCart className="h-6 w-6" />
            </div>
            <h3 className="mt-5 text-xl font-semibold tracking-tight text-foreground">
              For Farmers & Private Farms
            </h3>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
              Small-scale livestock owners struggle with feed costs and have no way to source affordable organic alternatives.
            </p>
            <ul className="mt-6 flex flex-col gap-4">
              {farmerProblems.map((item) => {
                const Icon = item.icon
                return (
                  <li key={item.text} className="flex items-start gap-3">
                    <div className="mt-0.5 flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-lg bg-accent/20 text-accent-foreground">
                      <Icon className="h-3.5 w-3.5" />
                    </div>
                    <span className="text-sm text-foreground leading-relaxed">{item.text}</span>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
