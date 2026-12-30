import type { Metadata } from "next"
import GlassRecyclingClient from "./GlassRecyclingClient"

export const metadata: Metadata = {
  title: "Glass Hound — Recycle Glass. Rescue Dogs.",
  description:
    "Glass Hound gives Portland bars free glass-bottle pickup: totes delivered, weekly truck pickup, glass recycled through Rage Room Portland, donations back to Oregon Dog Rescue.",
  alternates: { canonical: "/glass-recycling" },
}

export default function GlassRecyclingPage() {
  return <GlassRecyclingClient />
}
