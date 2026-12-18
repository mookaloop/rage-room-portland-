import Link from "next/link"
import { ArrowRight, MapPin } from "lucide-react"
import { locationList } from "@/lib/locations"
import { breweryHosts } from "@/lib/gift-cards"

export default function GiftCardLocations() {
  return (
    <section id="locations" className="scroll-mt-32 border-y border-border bg-card/40 py-16 md:py-24" aria-labelledby="locations-heading">
      <div className="container mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-12 max-w-2xl">
          <p className="mb-3 text-sm font-bold uppercase tracking-widest text-secondary">Where to use it</p>
          <h2 id="locations-heading" className="text-balance font-serif text-4xl font-black uppercase md:text-5xl">
            Valid at every Portland location
          </h2>
          <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
            Redeem your gift card at any of our three locations — and stop by during open hours to buy a physical card
            in person.
          </p>
        </div>

        <ul className="grid gap-6 md:grid-cols-3">
          {locationList.map((location) => (
            <li key={location.slug}>
              <Link
                href={`/locations/${location.slug}`}
                className="group flex h-full flex-col rounded-xl border border-border bg-card p-6 transition-colors hover:border-primary/60"
              >
                <p className="text-xs font-bold uppercase tracking-widest text-secondary">
                  Inside {breweryHosts[location.slug]}
                </p>
                <h3 className="mt-2 font-serif text-2xl font-black uppercase">{location.shortName}</h3>
                <p className="mt-3 flex flex-1 items-start gap-2 text-sm leading-relaxed text-muted-foreground">
                  <MapPin className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                  {location.address}
                </p>
                <span className="mt-6 flex items-center gap-2 text-sm font-bold text-primary">
                  Hours &amp; booking
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
