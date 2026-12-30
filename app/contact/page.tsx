import type { Metadata } from "next"
import ContactClient from "./ContactClient"
import SiteHeader from "@/components/SiteHeader"

export const metadata: Metadata = {
  title: "Contact | Rage Room Portland",
  description:
    "Contact Rage Room Portland at (971) 895-9145. Addresses, hours, directions, waivers, and booking links for our Southeast Portland (Hopworks), St. Johns (StormBreaker), and Tualatin (Stickmen) rage rooms.",
  alternates: { canonical: "/contact" },
}

export default function ContactPage() {
  return (
    <>
      <SiteHeader />
      <ContactClient />
    </>
  )
}
