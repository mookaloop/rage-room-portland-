"use client"

import Link from "next/link"
import { ChevronDown, FileText, MapPin, Menu, MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { locations } from "@/lib/locations"
import GiftCardBanner from "@/components/GiftCardBanner"

const links = [
  { href: "/locations/st-johns", label: "Hopworks Brewery" },
  { href: "/locations/stormbreaker", label: "StormBreaker Brewing" },
  { href: "/locations/tualatin", label: "Stickmen Brewery" },
  { href: "/how-it-works", label: "How It Works" },
  { href: "/parties-events", label: "Team-Building Parties" },
  { href: "/glass-recycling", label: "Recycling" },
  { href: "/contact", label: "Contact" },
]

const waivers = [
  { label: "Hopworks Brewery Waiver", url: locations["st-johns"].waiverUrl },
  { label: "StormBreaker Brewing Waiver", url: locations["stormbreaker"].waiverUrl },
  { label: "Stickmen Brewery Waiver", url: locations["tualatin"].waiverUrl },
]


function TextUsLink({ className = "" }: { className?: string }) {
  return (
    <a
      href="sms:+19718959145?&body=Hi!%20I%20have%20a%20question%20about%20Rage%20Room%20Portland."
      aria-label="Text us for quick answers at (971) 895-9145"
      title="Text us for quick answers: (971) 895-9145"
      className={`group flex min-h-11 min-w-11 shrink-0 flex-col items-center justify-center rounded-md px-1 py-1 leading-none transition-colors hover:bg-primary/10 ${className}`}
    >
      <MessageCircle className="size-5 text-primary transition-transform group-hover:scale-110" aria-hidden="true" />
      <span className="mt-0.5 font-serif text-[13px] font-black italic tracking-wide text-primary">Text us</span>
      <span className="mt-0.5 hidden text-[9px] font-bold uppercase tracking-wider text-muted-foreground min-[480px]:block lg:hidden 2xl:block">
        for quick answers
      </span>
      <span className="mt-0.5 hidden text-[10px] font-semibold text-muted-foreground 2xl:block">(971) 895-9145</span>
    </a>
  )
}

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur">
      <GiftCardBanner />
      <div className="container mx-auto flex h-16 items-center justify-between gap-4 px-4 sm:px-6">
        <Link href="/" className="font-serif text-xl font-black uppercase tracking-wider text-foreground transition-all duration-300 hover:[text-shadow:0_0_12px_hsl(142_71%_45%_/_0.8)] sm:text-2xl">
          Rage Room <span className="text-primary">Portland</span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-4 lg:flex xl:gap-5" aria-label="Primary navigation">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="whitespace-nowrap text-[13px] font-bold text-muted-foreground transition-colors hover:text-foreground xl:text-sm">
              {link.label}
            </Link>
          ))}

          <TextUsLink />

          {/* Waiver dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="flex items-center gap-1 text-sm font-bold text-secondary transition-colors hover:text-secondary/80">
                <FileText className="size-4" aria-hidden="true" />
                Sign Waiver
                <ChevronDown className="size-3.5" aria-hidden="true" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-52 border-secondary/30 bg-card">
              {waivers.map((w) => (
                <DropdownMenuItem key={w.label} asChild>
                  <a href={w.url} target="_blank" rel="noreferrer" className="cursor-pointer font-semibold">
                    {w.label}
                  </a>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          <Button asChild>
            <Link href="/book"><MapPin data-icon="inline-start" />Choose &amp; Book</Link>
          </Button>
        </nav>

        {/* Mobile nav */}
        <div className="flex items-center gap-3 lg:hidden">
          <TextUsLink />
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" size="icon" className="lg:hidden" aria-label="Open navigation">
              <Menu />
            </Button>
          </SheetTrigger>
          <SheetContent className="bg-background text-foreground">
            <SheetTitle className="font-serif text-primary">Rage Room Portland</SheetTitle>
            <nav className="mt-8 flex flex-col gap-2" aria-label="Mobile navigation">
              {links.map((link) => (
                <SheetClose asChild key={link.href}>
                  <Link href={link.href} className="border-b border-border py-4 text-lg font-bold">{link.label}</Link>
                </SheetClose>
              ))}

              {/* Waiver links in mobile */}
              <p className="pt-4 text-xs font-black uppercase tracking-widest text-secondary">Sign Waiver</p>
              {waivers.map((w) => (
                <a
                  key={w.label}
                  href={w.url}
                  target="_blank"
                  rel="noreferrer"
                  className="border-b border-border py-4 text-lg font-bold text-secondary"
                >
                  {w.label}
                </a>
              ))}

              <SheetClose asChild>
                <Button asChild className="mt-4">
                  <Link href="/book">Choose a location &amp; book</Link>
                </Button>
              </SheetClose>
            </nav>
          </SheetContent>
        </Sheet>
        </div>
      </div>
    </header>
  )
}
