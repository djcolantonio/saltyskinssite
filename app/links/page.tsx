import Image from "next/image";
import Link from "next/link";

const links = [
  {
    href: "/private-clients",
    label: "Book a Private Session",
    sub: "One-on-one yoga with Marci",
    icon: <CalendarIcon />,
  },
  {
    href: "/",
    label: "Join the Community",
    sub: "Subscribe for our next retreats",
    icon: <MailIcon />,
  },
  {
    href: "/shop",
    label: "Shop the Collection",
    sub: "New hoodies, tees & long sleeves",
    icon: <BagIcon />,
  },
];

export default function LinksPage() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-ink px-5 pb-16 pt-12 text-center text-cream">
      <style>{`
        @keyframes ss-rise { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: none; } }
        @keyframes ss-shimmer { 0% { transform: translateX(-120%) skewX(-20deg); } 60%, 100% { transform: translateX(260%) skewX(-20deg); } }
        @keyframes ss-glow { 0%, 100% { box-shadow: 0 0 0 0 rgba(201,168,118,0.45); } 50% { box-shadow: 0 0 28px 4px rgba(201,168,118,0.35); } }
        @keyframes ss-drift { from { transform: scale(1.08); } to { transform: scale(1.18) translateY(-2%); } }
        @keyframes ss-spin { to { transform: rotate(360deg); } }
        .ss-rise { opacity: 0; animation: ss-rise 0.7s cubic-bezier(.2,.7,.2,1) forwards; }
        .ss-shimmer::after { content: ""; position: absolute; inset: 0; width: 40%; background: linear-gradient(90deg, transparent, rgba(255,255,255,0.45), transparent); animation: ss-shimmer 3.2s ease-in-out infinite; }
        .ss-glow { animation: ss-glow 2.8s ease-in-out infinite; }
        .ss-drift { animation: ss-drift 18s ease-in-out infinite alternate; }
        .ss-ring { animation: ss-spin 14s linear infinite; }
        @media (prefers-reduced-motion: reduce) { .ss-rise, .ss-shimmer::after, .ss-glow, .ss-drift, .ss-ring { animation: none; opacity: 1; } }
      `}</style>

      {/* Backdrop: glowing color washes + faint zellige tile pattern */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 90% 50% at 50% 0%, rgba(201,168,118,0.28) 0%, transparent 65%), radial-gradient(ellipse 70% 60% at 0% 100%, rgba(47,74,74,0.85) 0%, transparent 60%), radial-gradient(ellipse 60% 50% at 100% 70%, rgba(181,96,60,0.22) 0%, transparent 60%)",
        }}
      />
      <ZelligePattern className="pointer-events-none absolute inset-0 h-full w-full text-sand/[0.07]" />

      <div className="relative z-10 mx-auto flex w-full max-w-md flex-col items-center">
        {/* Monogram with a slowly turning gold ring */}
        <div className="ss-rise relative mb-5 h-24 w-24" style={{ animationDelay: "0ms" }}>
          <div
            className="ss-ring absolute inset-0 rounded-full"
            style={{ background: "conic-gradient(from 0deg, #C9A876, #F6E7C8, #B58F5C, #2F4A4A, #C9A876)" }}
          />
          <div className="absolute inset-[3px] flex items-center justify-center rounded-full bg-ink">
            <span className="font-serif text-3xl font-light tracking-widest text-sand">MC</span>
          </div>
        </div>
        <p className="ss-rise label-caps mb-1 text-sand" style={{ animationDelay: "80ms" }}>
          Salty Skins
        </p>
        <h1 className="ss-rise font-serif text-4xl font-light" style={{ animationDelay: "140ms" }}>
          <span className="italic text-sand">Marci</span> Cat
        </h1>
        <p className="ss-rise mt-2 text-xs uppercase tracking-widest2 text-cream/60" style={{ animationDelay: "200ms" }}>
          Yoga &middot; Retreats &middot; Wellness
        </p>

        {/* Featured: Morocco */}
        <div className="ss-rise mt-9 w-full" style={{ animationDelay: "280ms" }}>
          <Link
            href="/morocco"
            className="group relative block overflow-hidden rounded-t-[999px] border border-sand/60 p-1.5 shadow-[0_20px_60px_-20px_rgba(201,168,118,0.55)]"
          >
            <div className="relative aspect-[4/5] overflow-hidden rounded-t-[999px]">
              <Image
                src="/images/morocco/camels-sunset.jpg"
                alt="Camel caravan crossing the dunes at sunset in Morocco"
                fill
                priority
                sizes="(max-width: 480px) 100vw, 448px"
                className="ss-drift object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
              <span className="absolute left-1/2 top-[16%] -translate-x-1/2 whitespace-nowrap rounded-full bg-sand px-4 py-1.5 text-[10px] font-medium uppercase tracking-widest2 text-ink shadow-lg">
                New Retreat &middot; May 2027
              </span>
              <div className="absolute inset-x-0 bottom-0 px-6 pb-7">
                <h2 className="font-serif text-5xl font-light leading-none">Morocco</h2>
                <p className="mt-2 font-serif text-xl italic text-sand">Where the desert meets the sea</p>
                <p className="mx-auto mt-3 max-w-xs text-xs leading-relaxed text-cream/80">
                  Surf, rooftop yoga, and handcrafted Moroccan rooms in Tamraght. Mint tea, dunes, fire-pit nights.
                </p>
                <span className="mt-5 inline-flex items-center gap-2 text-xs uppercase tracking-widest2 text-cream transition-colors group-hover:text-sand">
                  Read about the retreat
                  <span className="transition-transform group-hover:translate-x-1">&rarr;</span>
                </span>
              </div>
            </div>
          </Link>
        </div>

        <div className="ss-rise mt-4 w-full" style={{ animationDelay: "360ms" }}>
          <Link
            href="/application"
            className="ss-shimmer ss-glow relative flex w-full items-center justify-center gap-3 overflow-hidden bg-gradient-to-r from-sandDark via-[#E3C796] to-sandDark px-6 py-5 text-ink transition-transform active:scale-[0.98]"
          >
            <StarIcon />
            <span className="text-sm font-medium uppercase tracking-widest2">Apply for Morocco</span>
            <StarIcon />
          </Link>
          <p className="mt-2 text-[11px] uppercase tracking-widest2 text-cream/50">Limited spots</p>
        </div>

        <div className="ss-rise my-9 flex items-center gap-3 text-sand/60" style={{ animationDelay: "440ms" }}>
          <span className="h-px w-10 bg-current" />
          <StarIcon />
          <span className="h-px w-10 bg-current" />
        </div>

        <div className="flex w-full flex-col gap-3">
          {links.map((link, i) => (
            <Link
              key={link.href}
              href={link.href}
              className="ss-rise group flex items-center gap-4 border border-cream/15 bg-white/[0.05] px-5 py-4 text-left backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:border-sand/60 hover:bg-sand/10 hover:shadow-[0_10px_30px_-12px_rgba(201,168,118,0.5)]"
              style={{ animationDelay: `${520 + i * 80}ms` }}
            >
              <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-t-full bg-sand/15 text-sand transition-colors group-hover:bg-sand group-hover:text-ink">
                {link.icon}
              </span>
              <span className="flex-1">
                <span className="block text-sm text-cream">{link.label}</span>
                <span className="mt-0.5 block text-xs text-cream/50">{link.sub}</span>
              </span>
              <span className="text-lg text-sand/50 transition-transform group-hover:translate-x-1 group-hover:text-sand">
                &rsaquo;
              </span>
            </Link>
          ))}
        </div>

        <p className="ss-rise mt-12 text-[11px] uppercase tracking-widest2 text-cream/40" style={{ animationDelay: "800ms" }}>
          <a href="https://saltyskinsyoga.com" className="transition-colors hover:text-sand">
            saltyskinsyoga.com
          </a>
        </p>
      </div>
    </section>
  );
}

function ZelligePattern({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={className}>
      <defs>
        <pattern id="links-zellige" width="56" height="56" patternUnits="userSpaceOnUse">
          <g fill="none" stroke="currentColor" strokeWidth="1">
            <rect x="16" y="16" width="24" height="24" />
            <rect x="16" y="16" width="24" height="24" transform="rotate(45 28 28)" />
            <circle cx="28" cy="28" r="4" />
            <path d="M0 0l8 8M56 0l-8 8M0 56l8-8M56 56l-8-8" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#links-zellige)" />
    </svg>
  );
}

function StarIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" className="h-4 w-4">
      <rect x="6" y="6" width="12" height="12" />
      <rect x="6" y="6" width="12" height="12" transform="rotate(45 12 12)" />
    </svg>
  );
}

function CalendarIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="10" x2="21" y2="10" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
      <polyline points="22,6 12,13 2,6" />
    </svg>
  );
}

function BagIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
      <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
      <line x1="3" y1="6" x2="21" y2="6" />
      <path d="M16 10a4 4 0 0 1-8 0" />
    </svg>
  );
}
