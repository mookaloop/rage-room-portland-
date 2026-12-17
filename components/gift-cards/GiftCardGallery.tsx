import Image from "next/image"

export default function GiftCardGallery() {
  return (
    <section className="py-16 md:py-24" aria-labelledby="gallery-heading">
      <div className="container mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-10 md:grid-cols-5">
          <div className="md:col-span-2">
            <p className="mb-3 text-sm font-bold uppercase tracking-widest text-secondary">Made for groups</p>
            <h2 id="gallery-heading" className="text-balance font-serif text-4xl font-black uppercase md:text-5xl">
              Gift a night out they&apos;ll talk about
            </h2>
            <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
              Birthdays, holiday gifts, bachelor and bachelorette parties, team rewards, or a stressful week — a gift
              card turns into an outing with friends, coworkers, or family. Load enough for the whole crew and let them
              book a session together.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 md:col-span-3">
            <div className="relative aspect-[4/5] overflow-hidden rounded-xl">
              <Image
                src="/images/group-axe-throwing-stickmen.jpeg"
                alt="Group of seven friends holding axes and a Celtic Axe banner in the axe throwing lanes at Stickmen Brewery in Tualatin"
                fill
                sizes="(min-width: 768px) 30vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="relative mt-12 aspect-[4/5] overflow-hidden rounded-xl">
              <Image
                src="/images/group-rage-room-jumpsuits.jpeg"
                alt="Group in blue protective jumpsuits and face shields celebrating inside a Rage Room Portland smash room"
                fill
                sizes="(min-width: 768px) 30vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
