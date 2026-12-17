import { ArrowUpRight, Mail, Store } from "lucide-react"
import { Button } from "@/components/ui/button"
import { GIFT_CARD_URL } from "@/lib/gift-cards"

export default function GiftCardPurchaseOptions() {
  return (
    <section className="border-y border-border bg-card/40 py-16 md:py-24" aria-labelledby="buy-heading">
      <div className="container mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-12 max-w-2xl">
          <p className="mb-3 text-sm font-bold uppercase tracking-widest text-secondary">How to buy</p>
          <h2 id="buy-heading" className="text-balance font-serif text-4xl font-black uppercase md:text-5xl">
            Two ways to get a gift card
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <article className="flex flex-col rounded-xl border border-primary/50 bg-card p-8">
            <Mail className="mb-6 size-8 text-primary" aria-hidden="true" />
            <h3 className="font-serif text-3xl font-black uppercase">Online e-gift card</h3>
            <p className="mt-3 flex-1 text-pretty leading-relaxed text-muted-foreground">
              Buy online any time, day or night. The e-gift card is delivered by email, so you can send it straight to
              the recipient or print it out — ideal for last-minute birthdays and holidays.
            </p>
            <Button asChild size="lg" className="mt-8 self-start font-black uppercase tracking-wider">
              <a href={GIFT_CARD_URL} target="_blank" rel="noreferrer">
                Buy an e-gift card
                <ArrowUpRight data-icon="inline-end" aria-hidden="true" />
                <span className="sr-only">(opens Square in a new tab)</span>
              </a>
            </Button>
          </article>

          <article className="flex flex-col rounded-xl border border-border bg-card p-8">
            <Store className="mb-6 size-8 text-secondary" aria-hidden="true" />
            <h3 className="font-serif text-3xl font-black uppercase">Physical gift card</h3>
            <p className="mt-3 flex-1 text-pretty leading-relaxed text-muted-foreground">
              Prefer something to wrap? Pick up a physical gift card in person at any of our Portland locations during
              open hours. Just ask a staff member at the rage room.
            </p>
            <Button asChild size="lg" variant="outline" className="mt-8 self-start font-black uppercase tracking-wider">
              <a href="#locations">See locations &amp; hours</a>
            </Button>
          </article>
        </div>
      </div>
    </section>
  )
}
