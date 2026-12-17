import { Axe, Ban, Hammer, Swords } from "lucide-react"

const experiences = [
  {
    icon: Hammer,
    title: "Rage Rooms",
    price: "From $35",
    desc: "A private rage suite stocked with bottles, electronics, and glass to smash — all gear included.",
  },
  {
    icon: Axe,
    title: "Axe Throwing",
    price: "From $25",
    desc: "Guided axe throwing lanes with a coach, safety briefing, and equipment provided.",
  },
  {
    icon: Swords,
    title: "Rage + Axe Combo",
    price: "From $45",
    desc: "Can't pick? The combo starts in the rage room and finishes on the axe lanes.",
  },
]

export default function GiftCardCoverage() {
  return (
    <section className="py-16 md:py-24" aria-labelledby="coverage-heading">
      <div className="container mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-12 max-w-2xl">
          <p className="mb-3 text-sm font-bold uppercase tracking-widest text-secondary">What it covers</p>
          <h2 id="coverage-heading" className="text-balance font-serif text-4xl font-black uppercase md:text-5xl">
            Rage rooms, axe throwing, or both
          </h2>
          <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
            Your recipient picks the experience. Use the balance on a single session, a combo, or split it across a few
            visits.
          </p>
        </div>

        <ul className="grid gap-6 md:grid-cols-3">
          {experiences.map(({ icon: Icon, title, price, desc }) => (
            <li key={title} className="rounded-xl border border-border bg-card p-6">
              <div className="mb-6 flex items-center justify-between">
                <div className="flex size-12 items-center justify-center rounded-full bg-primary/15">
                  <Icon className="size-6 text-primary" aria-hidden="true" />
                </div>
                <span className="text-sm font-bold text-secondary">{price}</span>
              </div>
              <h3 className="mb-2 font-serif text-2xl font-black uppercase">{title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{desc}</p>
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-col gap-4 rounded-xl border border-secondary/50 bg-secondary/10 p-6 sm:flex-row sm:items-start">
          <Ban className="size-6 shrink-0 text-secondary" aria-hidden="true" />
          <div>
            <h3 className="font-serif text-xl font-black uppercase">Not valid for food or drink</h3>
            <p className="mt-2 text-pretty text-sm leading-relaxed text-muted-foreground">
              Our rage rooms are hosted inside partner breweries, and each brewery runs its own kitchen and bar. Since
              we don&apos;t operate the food and drink, Rage Room Portland gift cards can only be used for rage room and
              axe throwing experiences.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
