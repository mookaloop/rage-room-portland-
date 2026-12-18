import Image from "next/image"
import { GIFT_CARD_IMAGE } from "@/lib/gift-cards"

export default function GiftCardVisual() {
  return (
    <figure className="flex flex-col items-center gap-4">
      <div className="relative w-full max-w-md">
        <div
          aria-hidden="true"
          className="absolute inset-0 translate-x-4 translate-y-4 rotate-6 rounded-2xl border border-secondary/40 bg-card"
        />
        <div className="relative flex aspect-[1.586/1] w-full -rotate-3 items-center overflow-hidden rounded-2xl border border-primary/50 bg-gift-card shadow-[0_0_60px_-10px_hsl(142_71%_45%_/_0.55)] transition-transform duration-500 hover:rotate-0">
          <Image
            src={GIFT_CARD_IMAGE}
            alt="Rage Room Portland gift card featuring the Celtic Axe crest with crossed axes, evergreen trees, Mount Hood, and a Portland bridge"
            width={392}
            height={400}
            className="h-full w-auto"
            priority
          />
          <div className="flex h-full flex-1 flex-col justify-between py-5 pr-5 text-right">
            <p className="font-serif text-xs font-bold uppercase tracking-widest text-secondary">Portland, OR</p>
            <div>
              <p className="font-serif text-3xl font-black uppercase leading-none text-foreground sm:text-4xl">Gift</p>
              <p className="font-serif text-3xl font-black uppercase leading-none text-primary sm:text-4xl">Card</p>
            </div>
            <p className="text-xs font-semibold leading-snug text-muted-foreground">Rage Room · Axe Throwing</p>
          </div>
        </div>
      </div>
      <figcaption className="pt-4 text-xs font-bold uppercase tracking-widest text-muted-foreground">
        Available as an e-gift card or a physical card
      </figcaption>
    </figure>
  )
}
