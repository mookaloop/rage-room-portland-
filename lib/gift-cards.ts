import type { LocationSlug } from "@/lib/locations"

export const GIFT_CARD_URL = "https://squareup.com/gift/RE69XCSJNRQA5/order"

export const GIFT_CARD_IMAGE = "/images/rage-room-portland-gift-card-emblem.png"

export const breweryHosts: Record<LocationSlug, string> = {
  "st-johns": "Hopworks Brewery",
  stormbreaker: "StormBreaker Brewing",
  tualatin: "Stickmen Brewery",
}

export const giftCardFaqs = [
  {
    q: "What can a Rage Room Portland gift card be used for?",
    a: "Gift cards can be used for a rage room session, axe throwing, or both with our Rage Room + Axe Throwing combo. Use the balance on one visit or spread it across several.",
  },
  {
    q: "Can I use a gift card for food or drinks?",
    a: "No. Our locations are inside partner breweries — Hopworks Brewery, StormBreaker Brewing, and Stickmen Brewery — and each brewery runs its own food and drink service. Because we don't operate the food and drink, our gift cards can only be used for rage room and axe throwing experiences.",
  },
  {
    q: "Which locations accept Rage Room Portland gift cards?",
    a: "Gift cards are valid at all of our Portland-area locations: Southeast Portland (inside Hopworks Brewery), St. Johns (inside StormBreaker Brewing), and Tualatin (inside Stickmen Brewery).",
  },
  {
    q: "How do I buy a gift card?",
    a: "Buy an e-gift card online any time and it's delivered by email — perfect for last-minute gifts. You can also purchase a physical gift card in person at any of our locations during open hours.",
  },
  {
    q: "Is a gift card a good group gift?",
    a: "Yes. Gift cards work for birthdays, holidays, team outings, and date nights. Load enough for a group and they can book a session together at any location.",
  },
]
