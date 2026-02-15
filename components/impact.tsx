const stats = [
  { value: "40%", label: "Restaurant Waste Reduction", sublabel: "average reported by early partners" },
  { value: "3x", label: "Lower Feed Costs", sublabel: "compared to commercial feed" },
  { value: "0 \u20BD", label: "Platform Fee", sublabel: "free to browse for farmers" },
  { value: "5 min", label: "To Post a Listing", sublabel: "register and publish" },
]

export function Impact() {
  return (
    <section id="for-farmers" className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="overflow-hidden rounded-3xl border border-border/60 bg-primary p-10 shadow-xl md:p-16">
          {/* Header */}
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.15em] text-primary-foreground/70">
              Why It Matters
            </p>
            <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight text-primary-foreground sm:text-4xl">
              Less waste. Cheaper feed. Stronger communities.
            </h2>
            <p className="mt-4 text-pretty text-lg leading-relaxed text-primary-foreground/80">
              Every listing on Oddly diverts organic waste from landfills
              and puts it to productive use on local farms.
            </p>
          </div>

          {/* Stats Grid */}
          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-4xl font-bold tracking-tight text-primary-foreground md:text-5xl">
                  {stat.value}
                </p>
                <p className="mt-2 text-base font-semibold text-primary-foreground/90">
                  {stat.label}
                </p>
                <p className="mt-0.5 text-sm text-primary-foreground/60">
                  {stat.sublabel}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
