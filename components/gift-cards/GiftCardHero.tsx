import { ArrowUpRight, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"
import { GIFT_CARD_URL } from "@/lib/gift-cards"
import GiftCardVisual from "@/components/gift-cards/GiftCardVisual"

export default function GiftCardHero() {
  return (
    <section className="overflow-hidden border-b border-border py-16 md:py-24">
      <div className="container mx-auto grid max-w-6xl items-center gap-16 px-4 sm:px-6 md:grid-cols-2">
        <div>
          <p className="mb-4 text-sm font-bold uppercase tracking-widest text-secondary">Portland Gift Cards</p>
          <h1 className="text-balance font-serif text-5xl font-black uppercase leading-none md:text-6xl lg:text-7xl">
            Rage Room &amp; Axe Throwing Gift Cards in <span className="text-primary">Portland</span>
          </h1>
          <p className="mt-6 max-w-lg text-pretty text-lg leading-relaxed text-muted-foreground">
            The gift for anyone who could use a good smash. Rage Room Portland gift cards work for rage rooms, axe
            throwing, or both — and they&apos;re valid at every one of our Portland-area locations.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button asChild size="lg" className="font-black uppercase tracking-wider">
              <a href={GIFT_CARD_URL} target="_blank" rel="noreferrer">
                Buy an e-gift card
                <ArrowUpRight data-icon="inline-end" aria-hidden="true" />
                <span className="sr-only">(opens Square in a new tab)</span>
              </a>
            </Button>
            <Button asChild variant="outline" size="lg" className="font-black uppercase tracking-wider">
              <a href="#locations">
                <MapPin data-icon="inline-start" aria-hidden="true" />
                Buy in person
              </a>
            </Button>
          </div>
        </div>
        <GiftCardVisual />
      </div>
    </section>
  )
}
