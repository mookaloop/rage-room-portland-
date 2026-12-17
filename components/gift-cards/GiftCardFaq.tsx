import { ArrowUpRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { GIFT_CARD_URL, giftCardFaqs } from "@/lib/gift-cards"
import { businessContact } from "@/lib/locations"

export default function GiftCardFaq() {
  return (
    <section className="py-16 md:py-24" aria-labelledby="gift-faq-heading">
      <div className="container mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 md:grid-cols-5">
        <div className="md:col-span-2">
          <p className="mb-3 text-sm font-bold uppercase tracking-widest text-secondary">Gift card FAQ</p>
          <h2 id="gift-faq-heading" className="text-balance font-serif text-4xl font-black uppercase md:text-5xl">
            Good to know
          </h2>
          <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
            Questions about a gift card? Call or text us at{" "}
            <a href={businessContact.phoneHref} className="font-bold text-secondary hover:underline">
              {businessContact.phone}
            </a>
            .
          </p>
          <Button asChild size="lg" className="mt-8 font-black uppercase tracking-wider">
            <a href={GIFT_CARD_URL} target="_blank" rel="noreferrer">
              Buy a gift card
              <ArrowUpRight data-icon="inline-end" aria-hidden="true" />
              <span className="sr-only">(opens Square in a new tab)</span>
            </a>
          </Button>
        </div>

        <dl className="flex flex-col gap-4 md:col-span-3">
          {giftCardFaqs.map(({ q, a }) => (
            <div key={q} className="rounded-xl border border-border bg-card p-6">
              <dt className="font-serif text-lg font-black uppercase">{q}</dt>
              <dd className="mt-2 text-sm leading-relaxed text-muted-foreground">{a}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
