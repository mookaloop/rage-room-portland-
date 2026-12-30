import type { Metadata } from "next"
import ClientPage from "./ClientPage"
import FAQSchema from "@/components/schema/FAQSchema"
import ServiceSchema from "@/components/schema/ServiceSchema"
import { OrganizationSchema } from "@/components/schema/JsonLd"

export const metadata: Metadata = {
  title: "Rage Room Portland | Southeast Portland & Tualatin Locations",
  description: "Book a private rage room in Portland at our Southeast Portland or Tualatin location. Smash bottles, electronics, and stress—then add axe throwing if you want more.",
  alternates: { canonical: "/" },
  openGraph: { title: "Rage Room Portland | Southeast Portland & Tualatin", description: "Choose Southeast Portland or Tualatin and book Portland's rage room experience. Axe throwing is available as an optional bonus.", url: "/", images: [{ url: "https://rageroomportland.co/images/group-rage-room-jumpsuits.jpeg", width: 640, height: 532, alt: "Group in blue jumpsuits posing with a sledgehammer and shovel in front of the Celtic Rage Room Portland wall" }] },
  twitter: { card: "summary_large_image", title: "Rage Room Portland | Southeast Portland & Tualatin", description: "Choose Southeast Portland or Tualatin and book Portland's rage room experience. Axe throwing is available as an optional bonus.", images: ["https://rageroomportland.co/images/group-rage-room-jumpsuits.jpeg"] },
}

export default function Home() { return <><OrganizationSchema /><FAQSchema /><ServiceSchema /><ClientPage /></> }
