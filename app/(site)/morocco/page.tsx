import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Morocco Retreat, May 2027 | Salty Skins",
  description:
    "Surf, movement, and ritual on Morocco's Atlantic coast. A week at Wave Chaser Surfhouse in Tamraght with handcrafted Moroccan rooms, rooftop sunsets, secret breaks, and the dunes beyond.",
  openGraph: {
    title: "Morocco: Where the Desert Meets the Sea | Salty Skins",
    description:
      "A Salty Skins retreat in Tamraght, Morocco. Surf, yoga, rooftop sunsets, and Moroccan soul.",
    images: [
      {
        url: "https://saltyskinsyoga.com/images/morocco/hero-golden-hour.jpg",
        alt: "Golden hour over the Moroccan coast",
      },
    ],
  },
};

const IMG = "/images/morocco";

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

const HOUSE_FEATURES = [
  { icon: "sun", title: "Rooftop with a View", body: "Sunrise practice, sunset gatherings, and the whole bay laid out below you." },
  { icon: "wave", title: "Ocean Around the Corner", body: "Minutes from Taghazout Bay's legendary breaks. Fall asleep to the Atlantic." },
  { icon: "bowl", title: "Homemade Moroccan Kitchen", body: "An open kitchen at the heart of the house, serving fresh breakfasts and slow, shared dinners." },
  { icon: "fire", title: "Fire-Pit Nights", body: "Bonfires, Gnawa rhythms, and stories under a sky full of stars." },
  { icon: "dumbbell", title: "Surfer's Mini Gym", body: "A small but mighty space for strength, mobility, and recovery." },
  { icon: "laptop", title: "Coworking Space", body: "Sunlit, quiet, with fast Wi-Fi, for when the world needs you for an hour." },
  { icon: "phone", title: "Call-Friendly Room", body: "A dedicated private space for calls home, without distraction." },
  { icon: "sofa", title: "Moroccan Salon", body: "A traditional lounge of low cushions, carved niches, and long conversations." },
];

const IN_EVERY_ROOM = [
  "Private bathroom",
  "100% Moroccan style & handcrafted details",
  "Soft linens & fresh towels",
  "Cozy bedding",
  "Air conditioning",
  "Personal locker",
  "Daily cleaning",
  "Fast Wi-Fi",
];

const ROOMS = [
  { name: "Private Room", count: "6 rooms", img: "room-private.jpg", body: "Arched cedar doors and lantern light. A sanctuary for solo souls or couples who value their quiet." },
  { name: "Double Room", count: "6 rooms", img: "room-double.jpg", body: "Woven textiles and warm plaster walls for friends or partners sharing the journey." },
  { name: "Triple Room", count: "2 rooms", img: "room-triple.jpg", body: "Room for your little tribe, with a mix of privacy and togetherness." },
];

const RHYTHM = [
  { time: "Sunrise", title: "Rooftop Movement", body: "Wake with the call of the sea. Yoga and breath on the rooftop as the light spills over Tamraght." },
  { time: "Morning", title: "Moroccan Breakfast", body: "Msemen, honey, olives, fresh bread, mint tea poured from height. Fuel for the water." },
  { time: "Late Morning", title: "Into the Ocean", body: "Surf coaching for every level at breaks chosen for the day's swell, from gentle rollers to point breaks." },
  { time: "Afternoon", title: "Beach Lunch & Free Time", body: "Eat with sand on your feet. Then surf, nap, wander the village, or explore the souk." },
  { time: "Golden Hour", title: "Sunset Practice", body: "Slow, restorative movement as the sky turns saffron and the Atlantic goes gold." },
  { time: "Evening", title: "Dinner & Fire", body: "A traditional Moroccan feast, then music, fire, and stars on the terrace." },
];

const BREAKS = [
  { name: "Banana Point", level: "Intermediate & advanced", body: "A long, peeling right at the mouth of the river. The local favourite." },
  { name: "Anza", level: "Beginner friendly", body: "A playground for first waves and growing confidence." },
  { name: "Imsouane Bay", level: "All levels", body: "One of the longest waves in Africa, and a dreamy day trip up the coast." },
  { name: "La Source", level: "Intermediate", body: "A point-break dream fed by a freshwater spring." },
  { name: "Mystery", level: "Intermediate", body: "The hidden treasure of Taghazout Bay." },
  { name: "Killer Point", level: "Advanced", body: "The beast of the Moroccan coast, named for the orcas once seen offshore." },
];

const EXPERIENCES = [
  { name: "Agadir Souk", img: "souk.jpg", body: "Lose yourself in alleys of spice, hand-woven rugs, and colour." },
  { name: "Paradise Valley", img: "paradise-valley.jpg", body: "Palm-lined gorges and turquoise rock pools in the Atlas foothills." },
  { name: "Timlalin Dunes", img: "sandboarding.jpg", body: "Sandboard golden dunes where the Sahara meets the sea." },
  { name: "Moroccan Cooking Class", img: "cooking-class.jpg", body: "Learn the secrets of tagine, spice, and slow food." },
  { name: "Horseback on the Beach", img: "horse-beach.jpg", body: "Ride the shoreline into a blazing Atlantic sunset." },
  { name: "Gnawa Night", img: "gnawa.jpg", body: "Trance rhythms and ancient song at the surfhouse." },
  { name: "Camel Ride", img: "camels-sunset.jpg", body: "The iconic slow walk through the dunes at dusk." },
  { name: "Agadir Marina", img: "marina.jpg", body: "Blue fishing boats, sea air, and the working harbour." },
];

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export default function MoroccoRetreatPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative flex min-h-[78svh] items-center overflow-hidden text-white md:min-h-[calc(100vh-86px)]">
        <Image
          src={`${IMG}/hero-golden-hour.jpg`}
          alt="Golden hour over the cliffs and beach of Morocco's Atlantic coast"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/40 to-ink/10" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/70 via-ink/30 to-transparent" />
        <div className="relative z-10 mx-auto w-full max-w-6xl px-6 py-14 md:py-24">
          <p className="label-caps text-sand">Salty Skins Retreats &middot; May 2027</p>
          <h1 className="mt-4 font-serif text-6xl font-light leading-[0.95] md:text-8xl">
            Morocco
          </h1>
          <p className="mt-4 font-serif text-3xl font-light italic text-sand md:text-4xl">
            Where the desert meets the sea
          </p>
          <p className="mt-6 max-w-xl text-base font-light text-white/80 md:mt-8 md:text-lg">
            A week of surf, movement, and ritual in Tamraght, a fishing village
            on the Atlantic coast just north of Agadir. Handcrafted rooms. Rooftop sunsets. Mint tea
            and salt water. Come home to yourself.
          </p>
          <div className="mt-8 flex flex-wrap gap-4 md:mt-10">
            <Link href="/application" className="btn-solid">
              Apply for Morocco
            </Link>
            <a href="#the-house" className="inline-block border border-white/60 px-6 py-3 text-xs uppercase tracking-widest2 text-white transition-colors hover:border-sand hover:text-sand">
              Explore the Retreat
            </a>
          </div>
        </div>
      </section>

      {/* Quick facts */}
      <section className="border-b border-sand/30 bg-cream">
        <dl className="mx-auto grid max-w-6xl grid-cols-2 divide-sand/30 px-6 text-center md:grid-cols-4 md:divide-x">
          <Fact label="Where" value="Tamraght, Morocco" />
          <Fact label="Stay" value="Wave Chaser Surfhouse" />
          <Fact label="When" value="May 2027" />
          <Fact label="Fly into" value="Agadir (AGA)" />
        </dl>
      </section>

      {/* Intro */}
      <section className="mx-auto grid max-w-6xl items-center gap-14 px-6 py-24 md:grid-cols-2 md:py-32">
        <div>
          <p className="label-caps mb-4">The Invitation</p>
          <h2 className="font-serif text-4xl font-light leading-tight md:text-5xl">
            Salt on your skin.
            <br />
            <span className="italic">Spice in the air.</span>
          </h2>
          <p className="mt-8 text-ink/80">
            Morocco wakes up every sense. Waves roll in long and slow along the
            coast. Saffron light pours over the cliffs at dusk. The call to
            prayer drifts across the rooftops, and the smell of tagine finds
            you before dinner is called.
          </p>
          <p className="mt-4 text-ink/80">
            We&rsquo;re bringing the Salty Skins rhythm of movement, ritual, and
            connection to one of the most soulful corners of the Atlantic. You
            can come to surf, to stretch, or simply to rest. Whichever it is,
            you&rsquo;ll leave a little more you.
          </p>
          <ZelligeDivider className="mt-10 text-sandDark" />
        </div>
        <div className="relative mx-auto w-full max-w-md">
          <ArchImage src={`${IMG}/tamraght-village.jpg`} alt="The village of Tamraght glowing in afternoon light" className="aspect-[4/5]" />
          <div className="absolute -bottom-8 -left-6 hidden w-40 border-4 border-cream md:block">
            <div className="relative aspect-square">
              <Image src={`${IMG}/surf-turn.jpg`} alt="Surfer carving a wave in Taghazout Bay" fill className="object-cover" sizes="160px" />
            </div>
          </div>
        </div>
      </section>

      {/* The House */}
      <section id="the-house" className="scroll-mt-10 bg-sandLight py-24 md:py-32">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <p className="label-caps mb-4">Our Home for the Week</p>
            <h2 className="font-serif text-4xl font-light md:text-5xl">
              Wave Chaser <span className="italic">Surfhouse</span>
            </h2>
            <p className="mt-6 text-ink/80">
              Two sisters from Tamraght, Faty and Meryam, turned their childhood
              home into a surfhouse. They built it entirely in traditional
              Moroccan style, with carved cedar doors, keyhole arches, tadelakt
              walls, and hand-laid tile. Meryam has surfed this coast her whole
              life and knows every secret break. Faty is the warm heart of the
              house. Guests don&rsquo;t stay as visitors here. They become family.
            </p>
          </div>

          <div className="mt-16 grid gap-4 md:grid-cols-3 md:grid-rows-2">
            <PhotoTile src={`${IMG}/rooftop.jpg`} alt="Sunlit rooftop terrace with low Moroccan seating" className="aspect-[4/5] md:row-span-2 md:aspect-auto" label="The Rooftop" />
            <PhotoTile src={`${IMG}/salon.jpg`} alt="Traditional Moroccan salon with carved niches and floor cushions" className="aspect-[4/3]" label="The Salon" />
            <PhotoTile src={`${IMG}/call-room.jpg`} alt="Private glass-walled call room" className="aspect-[4/3]" label="Call-Friendly Room" />
            <PhotoTile src={`${IMG}/firepit.jpg`} alt="Fire pit glowing at night" className="aspect-[4/3]" label="Fire-Pit Nights" />
            <PhotoTile src={`${IMG}/gym.jpg`} alt="Mini gym with weights and training equipment" className="aspect-[4/3]" label="Mini Gym" />
          </div>

          <div className="mx-auto mt-20 max-w-2xl text-center">
            <p className="label-caps mb-3">Inside the House</p>
            <h3 className="font-serif text-3xl font-light md:text-4xl">
              Everything You Need, <span className="italic">Nothing You Don&rsquo;t</span>
            </h3>
          </div>
          <div className="mt-12 grid gap-px border border-sand/40 bg-sand/40 sm:grid-cols-2 lg:grid-cols-4">
            {HOUSE_FEATURES.map((f, i) => (
              <div key={f.title} className="group relative bg-cream/70 p-8 transition-colors duration-300 hover:bg-cream md:p-9">
                <span className="absolute right-6 top-6 font-serif text-sm italic text-sandDark/60">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="flex h-16 w-14 items-center justify-center rounded-t-full bg-sea text-cream transition-colors duration-300 group-hover:bg-sandDark">
                  <FeatureIcon name={f.icon} />
                </div>
                <h4 className="mt-7 font-serif text-2xl leading-tight text-ink">{f.title}</h4>
                <span aria-hidden="true" className="mt-4 block h-px w-8 bg-sand" />
                <p className="mt-4 text-sm leading-relaxed text-ink/70">{f.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Rooms */}
      <section className="mx-auto max-w-6xl px-6 py-24 md:py-32">
        <div className="mx-auto max-w-2xl text-center">
          <p className="label-caps mb-4">Sleep Well, Surf Better</p>
          <h2 className="font-serif text-4xl font-light md:text-5xl">
            Rooms Made <span className="italic">by Hand</span>
          </h2>
          <p className="mt-6 text-ink/80">
            Every room was designed as if the sisters were building it for
            themselves, and every one has its own character.
          </p>
        </div>
        <div className="mx-auto mt-16 grid max-w-5xl gap-10 sm:grid-cols-3">
          {ROOMS.map((r) => (
            <div key={r.name}>
              <ArchImage src={`${IMG}/${r.img}`} alt={`${r.name} at Wave Chaser Surfhouse`} className="aspect-[3/4]" sizes="(min-width: 640px) 33vw, 100vw" />
              <p className="label-caps mt-6">{r.count}</p>
              <h3 className="mt-1 font-serif text-2xl">{r.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/70">{r.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 border border-sand/40 bg-cream p-8 md:p-10">
          <p className="label-caps text-center">In Every Room</p>
          <ul className="mt-6 grid gap-x-8 gap-y-3 text-sm text-ink/80 sm:grid-cols-2 lg:grid-cols-4">
            {IN_EVERY_ROOM.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-sand" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Daily rhythm */}
      <section className="relative overflow-hidden bg-ink py-24 text-cream md:py-32">
        <ZelligePattern className="pointer-events-none absolute inset-0 h-full w-full text-sand/[0.06]" />
        <div className="relative mx-auto max-w-6xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <p className="label-caps mb-4">A Day in Morocco</p>
            <h2 className="font-serif text-4xl font-light md:text-5xl">
              Live the <span className="italic text-sand">Rhythm</span>
            </h2>
            <p className="mt-6 text-cream/60">
              Every day follows the tide and the sun. Show up for all of it or
              only some of it. The rhythm holds you either way.
            </p>
          </div>
          <ol className="mt-16 grid gap-px overflow-hidden border border-cream/10 bg-cream/10 md:grid-cols-3">
            {RHYTHM.map((step, i) => (
              <li key={step.title} className="bg-ink p-8 md:p-10">
                <p className="text-xs tracking-widest2 text-sand">
                  {String(i + 1).padStart(2, "0")} &middot; {step.time.toUpperCase()}
                </p>
                <h3 className="mt-3 font-serif text-2xl">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-cream/65">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Surf */}
      <section className="grid md:grid-cols-2">
        <div className="relative min-h-[420px]">
          <Image src={`${IMG}/surf-glass.jpg`} alt="Surfer on a glassy green wave" fill className="object-cover" sizes="(min-width: 768px) 50vw, 100vw" />
        </div>
        <div className="bg-sea px-6 py-20 text-white md:px-14 md:py-28">
          <p className="label-caps text-sand">The Waves</p>
          <h2 className="mt-4 font-serif text-4xl font-light md:text-5xl">
            Taghazout <span className="italic">Bay</span>
          </h2>
          <p className="mt-6 text-white/75">
            This is one of the most celebrated surf coasts on earth, with long
            right-hand point breaks, warm Atlantic light, and waves for every
            level. Local guides who grew up on these breaks pick the spot each
            day based on the swell, and boards and wetsuits are on hand.
          </p>
          <ul className="mt-10 space-y-5">
            {BREAKS.map((b) => (
              <li key={b.name} className="border-b border-white/10 pb-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-serif text-2xl">{b.name}</h3>
                  <span className="text-xs uppercase tracking-widest2 text-sand">{b.level}</span>
                </div>
                <p className="mt-1 text-sm text-white/65">{b.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Surf strip */}
      <section className="grid grid-cols-3">
        {["bay-lines.jpg", "surf-longboard.jpg", "sandboard-dunes.jpg"].map((src) => (
          <div key={src} className="relative aspect-[4/3]">
            <Image src={`${IMG}/${src}`} alt="" fill className="object-cover" sizes="33vw" />
          </div>
        ))}
      </section>

      {/* Experiences */}
      <section className="mx-auto max-w-6xl px-6 py-24 md:py-32">
        <div className="mx-auto max-w-2xl text-center">
          <p className="label-caps mb-4">Beyond the Waves</p>
          <h2 className="font-serif text-4xl font-light md:text-5xl">
            Feel <span className="italic">Morocco</span>
          </h2>
          <p className="mt-6 text-ink/80">
            The adventures you can add to the week: desert, valley, market,
            and music.
          </p>
        </div>
        <div className="mt-16 grid grid-cols-2 gap-4 md:grid-cols-4">
          {EXPERIENCES.map((e) => (
            <div key={e.name} className="group relative aspect-[3/4] overflow-hidden">
              <Image src={`${IMG}/${e.img}`} alt={e.name} fill className="object-cover transition-transform duration-700 group-hover:scale-105" sizes="(min-width: 768px) 25vw, 50vw" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                <h3 className="font-serif text-xl leading-tight md:text-2xl">{e.name}</h3>
                <p className="mt-1 text-xs leading-relaxed text-white/75 md:text-sm">{e.body}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Table / food */}
      <section className="bg-sandLight py-24 md:py-28">
        <div className="mx-auto grid max-w-6xl items-center gap-14 px-6 md:grid-cols-2">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-t-full">
            <Image src={`${IMG}/dining.jpg`} alt="Dining table set in a handcrafted Moroccan room" fill className="object-cover" sizes="(min-width: 768px) 50vw, 100vw" />
          </div>
          <div>
            <p className="label-caps mb-4">The Moroccan Table</p>
            <h2 className="font-serif text-4xl font-light md:text-5xl">
              Nourished, <span className="italic">Slowly</span>
            </h2>
            <p className="mt-6 text-ink/80">
              Food is how Morocco says welcome. Mornings bring warm bread, honey,
              and mint tea. Afternoons mean a picnic on the beach, and the
              evenings are long Moroccan dinners of tagine, couscous, and spice,
              with vegan and vegetarian options every night. Each week ends with
              a celebration barbecue on the rooftop.
            </p>
            <ul className="mt-8 grid grid-cols-2 gap-4 text-sm text-ink/80">
              {["Moroccan breakfasts", "Beach picnic lunches", "Traditional dinners", "Rooftop BBQ"].map((x) => (
                <li key={x} className="flex items-center gap-3">
                  <span aria-hidden="true" className="h-1.5 w-1.5 rotate-45 bg-sandDark" />
                  {x}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Quote */}
      <section className="bg-cream py-24 text-center">
        <div className="mx-auto max-w-3xl px-6">
          <ZelligeDivider className="mx-auto text-sandDark" />
          <blockquote className="mt-10 font-serif text-3xl font-light italic leading-snug text-ink md:text-4xl">
            Come for the waves. Stay for the sunsets, the tea, the fire, the
            people, and the version of you that shows up here.
          </blockquote>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden py-32 text-center text-white">
        <Image src={`${IMG}/camels-sunset.jpg`} alt="Camel caravan silhouetted against a desert sunset" fill className="object-cover" sizes="100vw" />
        <div className="absolute inset-0 bg-ink/65" />
        <div className="relative mx-auto max-w-2xl px-6">
          <p className="label-caps text-sand">Limited Spots &middot; May 2027</p>
          <h2 className="mt-4 font-serif text-5xl font-light md:text-6xl">
            Morocco is <span className="italic text-sand">calling</span>
          </h2>
          <p className="mx-auto mt-6 max-w-lg text-white/80">
            We gather in May 2027 and spots are limited. Apply now to hold your
            place. We will reach out personally with pricing and every detail
            before you commit.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link href="/application" className="btn-solid">
              Apply for Morocco
            </Link>
            <Link href="/contact" className="inline-block border border-white/60 px-6 py-3 text-xs uppercase tracking-widest2 text-white transition-colors hover:border-sand hover:text-sand">
              Ask a Question
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Pieces                                                              */
/* ------------------------------------------------------------------ */

function Fact({ label, value }: { label: string; value: string }) {
  return (
    <div className="px-4 py-8">
      <dt className="label-caps">{label}</dt>
      <dd className="mt-2 font-serif text-xl text-ink md:text-2xl">{value}</dd>
    </div>
  );
}

/** Image framed as a Moroccan keyhole arch, echoing the surfhouse doorways. */
function ArchImage({
  src,
  alt,
  className = "",
  sizes = "(min-width: 768px) 40vw, 100vw",
}: {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
}) {
  return (
    <div className={`relative w-full overflow-hidden rounded-t-full border border-sand/40 p-2 ${className}`}>
      <div className="relative h-full w-full overflow-hidden rounded-t-full">
        <Image src={src} alt={alt} fill className="object-cover" sizes={sizes} />
      </div>
    </div>
  );
}

function PhotoTile({ src, alt, label, className = "" }: { src: string; alt: string; label: string; className?: string }) {
  return (
    <div className={`group relative overflow-hidden ${className}`}>
      <Image src={src} alt={alt} fill className="object-cover transition-transform duration-700 group-hover:scale-105" sizes="(min-width: 768px) 33vw, 100vw" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink/70 to-transparent" />
      <p className="absolute bottom-4 left-5 text-xs uppercase tracking-widest2 text-white">{label}</p>
    </div>
  );
}

/** Eight-point star divider, a nod to zellige tilework. */
function ZelligeDivider({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`flex items-center gap-3 ${className}`}>
      <span className="h-px w-12 bg-current opacity-50" />
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1">
        <rect x="5" y="5" width="14" height="14" />
        <rect x="5" y="5" width="14" height="14" transform="rotate(45 12 12)" />
        <circle cx="12" cy="12" r="2" />
      </svg>
      <span className="h-px w-12 bg-current opacity-50" />
    </div>
  );
}

function ZelligePattern({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={className}>
      <defs>
        <pattern id="zellige" width="56" height="56" patternUnits="userSpaceOnUse">
          <g fill="none" stroke="currentColor" strokeWidth="1">
            <rect x="16" y="16" width="24" height="24" />
            <rect x="16" y="16" width="24" height="24" transform="rotate(45 28 28)" />
            <circle cx="28" cy="28" r="4" />
            <path d="M0 0l8 8M56 0l-8 8M0 56l8-8M56 56l-8-8" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#zellige)" />
    </svg>
  );
}

function FeatureIcon({ name }: { name: string }) {
  const common = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.4,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    className: "h-7 w-7",
  };
  switch (name) {
    case "sun":
      return (
        <svg {...common}>
          <path d="M3 17h18M7 17a5 5 0 0 1 10 0M12 6v2M5.6 9.6l1.4 1.4M18.4 9.6 17 11" />
        </svg>
      );
    case "wave":
      return (
        <svg {...common}>
          <path d="M3 13c2.5-5 5-5 7 0s4.5 5 7 0 3-3 4-3M3 18c2-2 4-2 6 0s4 2 6 0 4-2 6 0" />
        </svg>
      );
    case "bowl":
      return (
        <svg {...common}>
          <path d="M3 13h18a9 9 0 0 1-18 0zM12 4l0 4M8 9c0-2 1.5-3 4-3s4 1 4 3" />
        </svg>
      );
    case "fire":
      return (
        <svg {...common}>
          <path d="M12 3c1.6 2.4-.8 3.4-.8 5.4a2.8 2.8 0 0 0 5.6 0c0-.9-.4-1.7-.8-2.4 1.3 1.3 2.2 3.1 2.2 5.2a6.2 6.2 0 1 1-12.4 0c0-2.7 1.3-4.6 2.7-5.9C9.6 4.6 10.7 3.9 12 3z" />
        </svg>
      );
    case "dumbbell":
      return (
        <svg {...common}>
          <path d="M6 7v10M3 9v6M18 7v10M21 9v6M6 12h12" />
        </svg>
      );
    case "laptop":
      return (
        <svg {...common}>
          <rect x="4" y="5" width="16" height="10" rx="1" />
          <path d="M2 19h20" />
        </svg>
      );
    case "phone":
      return (
        <svg {...common}>
          <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <path d="M3 18v-5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v5M3 18h18M6 11V8a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v3" />
        </svg>
      );
  }
}
