import Link from "next/link"
import { ArrowUpRight, Gift } from "lucide-react"
import { GIFT_CARD_URL } from "@/lib/gift-cards"

export default function GiftCardBanner() {
  return (
    <div className="bg-secondary text-secondary-foreground">
      <div className="container mx-auto flex min-h-10 flex-wrap items-center justify-center gap-x-4 gap-y-1 px-4 py-2 text-center text-sm sm:px-6">
        <p className="flex items-center gap-2 font-bold">
          <Gift className="size-4 shrink-0" aria-hidden="true" />
          <span className="sm:hidden">Rage room &amp; axe throwing gift cards</span>
          <span className="hidden sm:inline">Give the gift of rage — gift cards for rage rooms &amp; axe throwing at every Portland location</span>
        </p>
        <div className="flex items-center gap-4">
          <a
            href={GIFT_CARD_URL}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1 font-black uppercase tracking-wider underline decoration-2 underline-offset-4 transition-opacity hover:opacity-80"
          >
            Buy a gift card
            <ArrowUpRight className="size-4" aria-hidden="true" />
            <span className="sr-only">(opens Square in a new tab)</span>
          </a>
          <Link href="/gift-cards" className="font-bold underline-offset-4 hover:underline">
            Details
          </Link>
        </div>
      </div>
    </div>
  )
}
