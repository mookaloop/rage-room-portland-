import type { Metadata } from "next"
import SiteHeader from "@/components/SiteHeader"
import { JsonLd } from "@/components/schema/JsonLd"
import GiftCardHero from "@/components/gift-cards/GiftCardHero"
import GiftCardCoverage from "@/components/gift-cards/GiftCardCoverage"
import GiftCardPurchaseOptions from "@/components/gift-cards/GiftCardPurchaseOptions"
import GiftCardGallery from "@/components/gift-cards/GiftCardGallery"
import GiftCardLocations from "@/components/gift-cards/GiftCardLocations"
import GiftCardFaq from "@/components/gift-cards/GiftCardFaq"
import { GIFT_CARD_IMAGE, GIFT_CARD_URL, giftCardFaqs } from "@/lib/gift-cards"
import { locationList } from "@/lib/locations"

const siteUrl = "https://rageroomportland.co"
const pageUrl = `${siteUrl}/gift-cards`
const title = "Portland Gift Cards for Rage Rooms & Axe Throwing"
const description =
  "Buy a Rage Room Portland gift card for rage rooms, axe throwing, or both. Valid at all Portland-area locations. Get an e-gift card online or a physical card in person."

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "Portland gift cards",
    "gift card Portland",
    "rage room gift card",
    "axe throwing gift card Portland",
    "experience gift Portland",
    "Rage Room Portland gift card",
  ],
  alternates: { canonical: "/gift-cards" },
  openGraph: {
    title: `${title} | Rage Room Portland`,
    description,
    url: "/gift-cards",
    type: "website",
    images: [{ url: GIFT_CARD_IMAGE, width: 392, height: 400, alt: "Rage Room Portland gift card" }],
  },
  twitter: {
    card: "summary",
    title: `${title} | Rage Room Portland`,
    description,
    images: [GIFT_CARD_IMAGE],
  },
}

const webPageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": `${pageUrl}#webpage`,
  url: pageUrl,
  name: title,
  description,
  primaryImageOfPage: `${siteUrl}${GIFT_CARD_IMAGE}`,
  about: { "@id": `${siteUrl}/#organization` },
  potentialAction: { "@type": "BuyAction", target: GIFT_CARD_URL },
  mentions: locationList.map((location) => ({
    "@type": "LocalBusiness",
    "@id": `${siteUrl}/locations/${location.slug}#business`,
    name: `Rage Room Portland — ${location.shortName}`,
  })),
}

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
    { "@type": "ListItem", position: 2, name: "Gift Cards", item: pageUrl },
  ],
}

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: giftCardFaqs.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
}

export default function GiftCardsPage() {
  return (
    <>
      <JsonLd data={webPageSchema} />
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={faqSchema} />
      <SiteHeader />
      <main className="bg-background text-foreground">
        <GiftCardHero />
        <GiftCardCoverage />
        <GiftCardPurchaseOptions />
        <GiftCardGallery />
        <GiftCardLocations />
        <GiftCardFaq />
      </main>
    </>
  )
}
