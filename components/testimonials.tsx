import { Quote } from "lucide-react"

const testimonials = [
  {
    quote:
      "We used to pay for waste removal three times a week. Now a local farmer picks it up for free -- and our kitchen waste actually gets a second life.",
    name: "Elena Voronova",
    role: "Manager, Cafe Basil",
    initials: "EV",
  },
  {
    quote:
      "I found three restaurants within 10 km of my farm. The vegetable scraps go straight to feed, and the savings over a month are very real.",
    name: "Andrey Kuzmich",
    role: "Owner, Sunrise Farm",
    initials: "AK",
  },
  {
    quote:
      "The interface is dead simple. I post a listing in under two minutes, and within a day I usually get a call from a farmer. No complexities.",
    name: "Dmitry Lavrov",
    role: "Chef, Trattoria Vostok",
    initials: "DL",
  },
]

export function Testimonials() {
  return (
    <section
      id="testimonials"
      className="py-24 md:py-32"
      style={{
        background:
          "linear-gradient(180deg, hsl(140 20% 97%) 0%, hsl(140 18% 94%) 50%, hsl(140 20% 97%) 100%)",
      }}
    >
      <div className="mx-auto max-w-6xl px-6">
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.15em] text-primary">
            Stories
          </p>
          <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Already working in practice
          </h2>
          <p className="mt-4 text-pretty text-lg leading-relaxed text-muted-foreground">
            Restaurants save money, farmers get affordable feed, and the environment benefits.
          </p>
        </div>

        {/* Testimonial Cards */}
        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {testimonials.map((item) => (
            <div
              key={item.name}
              className="flex flex-col rounded-2xl border border-border/60 bg-card p-8 shadow-sm transition-all hover:shadow-md"
            >
              <Quote className="h-8 w-8 text-primary/30" />
              <blockquote className="mt-4 flex-1 text-base leading-relaxed text-foreground">
                {`"${item.quote}"`}
              </blockquote>
              <div className="mt-6 flex items-center gap-3 border-t border-border/50 pt-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
                  {item.initials}
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    {item.name}
                  </p>
                  <p className="text-sm text-muted-foreground">{item.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
