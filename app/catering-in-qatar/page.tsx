import type { Metadata } from "next";
import Image, { getImageProps } from "next/image";
import Link from "next/link";
import {
  Briefcase,
  Coffee,
  Presentation,
  PartyPopper,
  ClipboardList,
  ChefHat,
  Truck,
  UtensilsCrossed,
  MapPin,
  Phone,
  Mail,
  ArrowRight,
} from "lucide-react";
import Reveal from "../components/Reveal";
import FrameText from "../components/FrameText";
import CateringForm from "../components/CateringForm";
import DriftWall from "@/components/DriftWall";
import FaqAccordion, { type Faq } from "../events-planning-in-qatar/FaqAccordion";
import { CATERING_MENU, CATERING_PATH, CATERING_PHOTOS, CATERING_UPDATED } from "@/lib/catering";
import { SITE_URL, BUSINESS, BUSINESS_ID, KEYWORDS, jsonLdGraph } from "@/lib/seo";

/* -------------------------------------------------------------------------- */
/* SEO                                                                        */
/* -------------------------------------------------------------------------- */

const OG_IMAGE = CATERING_PHOTOS[0];

export const metadata: Metadata = {
  // `absolute` bypasses the layout's "%s | Tea Social Cafe" template so the
  // brand isn't appended twice.
  title: { absolute: "Catering Services in Qatar | Corporate Catering Doha | Tea Social Cafe" },
  description:
    "Corporate and event catering in Doha, Qatar from Tea Social Cafe. Fresh sandwiches, pastries, savoury bites, fruit cups, desserts and juices, as a full buffet setup or drop-off delivery. Request a quote today.",
  keywords: [...KEYWORDS.catering],
  alternates: { canonical: CATERING_PATH },
  openGraph: {
    title: "Catering Services in Qatar | Tea Social Cafe",
    description:
      "Office breakfasts, meetings, conferences and private parties catered across Doha. Buffet setup or drop-off delivery.",
    url: CATERING_PATH,
    type: "website",
    images: [{ url: OG_IMAGE.src, width: 900, height: 1600, alt: OG_IMAGE.alt }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Catering Services in Qatar | Tea Social Cafe",
    description:
      "Corporate and event catering across Doha. Fresh sandwiches, pastries, desserts and juices. Request a quote today.",
    images: [OG_IMAGE.src],
  },
};

/* -------------------------------------------------------------------------- */
/* Content data                                                               */
/* -------------------------------------------------------------------------- */

const occasions = [
  { icon: Coffee, title: "Office Breakfasts", desc: "Croissants, muffins, fruit cups and fresh juice to start the day right." },
  { icon: Briefcase, title: "Corporate Meetings", desc: "Boxed sandwiches and grab-and-go bites that keep the agenda moving." },
  { icon: Presentation, title: "Conferences & Seminars", desc: "Buffet spreads sized for full rooms, with labelled platters for every break." },
  { icon: PartyPopper, title: "Private Parties", desc: "Sliders, tarts and savoury bites for birthdays, gatherings and celebrations." },
];

// One photo per menu category, in the same order as CATERING_MENU.
const menuPhotos = [
  "/catering/15.jpeg",
  "/catering/21.jpeg",
  "/catering/27.jpeg",
  "/catering/9.jpeg",
  "/catering/16.jpeg",
  "/catering/2.jpeg",
];

// DriftWall renders a plain <img> and clones each tile several times per
// column, so hand it an optimised URL sized to the tile rather than the
// full-size 900×1600 original.
const driftItems = CATERING_PHOTOS.map((p) => ({
  image: getImageProps({ src: p.src, alt: p.alt, width: 170, height: 300 }).props.src,
  title: p.alt,
}));

const steps = [
  { icon: ClipboardList, title: "Tell Us About Your Event", desc: "Share your date, headcount, location and what you'd like on the menu." },
  { icon: ChefHat, title: "Get Your Menu & Quote", desc: "We put together a menu that fits your event and budget." },
  { icon: Truck, title: "Fresh on the Day", desc: "Everything is prepared fresh and delivered to your venue." },
  { icon: UtensilsCrossed, title: "Set Up & Served", desc: "Choose a full buffet setup with stands and labels, or a simple drop-off." },
];

/* Key facts, shown as a table near the top of the page. A short table of
   plain facts is the passage search engines and AI answers quote most easily,
   so keep every row true and specific. */
const facts: { label: string; value: string }[] = [
  { label: "Service area", value: "Doha and nearby areas in Qatar" },
  { label: "Occasions", value: "Office breakfasts, corporate meetings, conferences & seminars, private parties" },
  { label: "Service styles", value: "Full buffet setup (stands, domes, labelled platters) or drop-off delivery" },
  { label: "Menu", value: "Sandwiches & wraps, pastries, savoury bites, fruit & salad cups, desserts, fresh juices" },
  { label: "Dietary needs", value: "Vegetarian, allergy and other requirements planned on request" },
  { label: "Kitchen", value: "Tea Social Cafe, Mirage Residence, Street 880, Doha" },
  { label: "Quotes", value: "Online form on this page or +974 5585 0343" },
];

const faqs: Faq[] = [
  {
    q: "Who provides corporate catering in Doha?",
    a: "Tea Social Cafe provides corporate catering across Doha from its kitchen at Mirage Residence. We cater office breakfasts, meetings, conferences and seminars with sandwiches, pastries, savoury bites, fruit cups, desserts and fresh juices, as a full buffet setup or a drop-off delivery.",
  },
  {
    q: "Where in Qatar do you provide catering?",
    a: "We cater events across Doha and nearby areas. Put your event location in the enquiry form and we'll confirm delivery for your area.",
  },
  {
    q: "What can we order for catering?",
    a: "Our spreads include sandwiches and wraps, croissants and pastries, savoury bites like mini burgers and samosas, fruit and salad cups, desserts such as fruit tarts, muffins and mahalabiya, and fresh juices. We tailor the menu to each event.",
  },
  {
    q: "Do you set up the buffet or just deliver?",
    a: "Both. Choose a full buffet setup with stands, domes and labelled platters, or a drop-off delivery packed and ready to serve.",
  },
  {
    q: "Do you cater office breakfasts in Doha?",
    a: "Yes. Office breakfasts are one of our most requested spreads: butter croissants, cinnamon rolls, muffins, fruit cups, yoghurt parfaits and fresh juice, delivered to your office ready for the team.",
  },
  {
    q: "Can you add bubble tea or coffee to a catering order?",
    a: "Yes. Alongside fresh juices, we can add our bubble tea and specialty coffee to your catering on request. Mention it in the enquiry form.",
  },
  {
    q: "Can you cater for dietary requirements?",
    a: "Yes. Tell us about any vegetarian, allergy or other dietary needs in the enquiry form and we'll plan the menu around them.",
  },
  {
    q: "How far in advance should we book catering?",
    a: "The earlier the better, especially for larger groups. Send your enquiry as soon as you have a date and we'll confirm availability.",
  },
  {
    q: "How do I get a catering quote?",
    a: "Fill in the catering form on this page, or call us on +974 5585 0343. We'll come back to you with a menu and a quote.",
  },
];

/* JSON-LD: the page's catering Service, its FAQs and the breadcrumb trail.
   The café's LocalBusiness node is emitted site-wide from the root layout. */
const jsonLd = jsonLdGraph([
  {
    "@type": "Service",
    name: "Catering Services in Qatar",
    serviceType: "Corporate & event catering",
    description:
      "Corporate and event catering in Doha, Qatar: sandwiches, pastries, savoury bites, fruit cups, desserts and juices, as a full buffet setup or drop-off delivery.",
    provider: { "@id": BUSINESS_ID },
    areaServed: [
      { "@type": "City", name: "Doha" },
      { "@type": "AdministrativeArea", name: "Qatar" },
    ],
    image: CATERING_PHOTOS.slice(0, 6).map((p) => `${SITE_URL}${p.src}`),
    url: `${SITE_URL}${CATERING_PATH}`,
    availableChannel: {
      "@type": "ServiceChannel",
      serviceUrl: `${SITE_URL}${CATERING_PATH}#quote`,
      servicePhone: BUSINESS.telephone,
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Catering menu",
      itemListElement: CATERING_MENU.map((m) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: `${m.title} catering`, description: m.desc },
      })),
    },
  },
  {
    "@type": "WebPage",
    "@id": `${SITE_URL}${CATERING_PATH}#webpage`,
    url: `${SITE_URL}${CATERING_PATH}`,
    name: "Catering Services in Qatar",
    inLanguage: "en",
    dateModified: CATERING_UPDATED,
    about: { "@id": BUSINESS_ID },
    primaryImageOfPage: `${SITE_URL}${OG_IMAGE.src}`,
  },
  {
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  },
  {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: "Catering Services in Qatar", item: `${SITE_URL}${CATERING_PATH}` },
    ],
  },
]);

/* -------------------------------------------------------------------------- */
/* Page                                                                       */
/* -------------------------------------------------------------------------- */

export default function CateringPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />

      {/* ---------------------------------------------------------------- Hero */}
      <section className="relative isolate -mt-[72px] flex min-h-[78svh] items-center overflow-hidden pt-[72px]">
        <div className="absolute inset-0 -z-10">
          <Image src="/catering/21.jpeg" alt="" fill priority sizes="100vw" className="object-cover" />
          <div className="absolute inset-0 bg-linear-to-br from-[#062b2a]/90 via-[#0e1413]/75 to-black/85" />
        </div>

        <div className="mx-auto flex w-full max-w-5xl flex-col items-center gap-6 px-4 py-20 text-center text-white">
          <Reveal>
            <span className="font-subheading inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs ring-1 ring-white/20 backdrop-blur-sm">
              <MapPin className="h-3.5 w-3.5" /> Doha, Qatar
            </span>
          </Reveal>
          <FrameText
            as="h1"
            text="Catering Services in Qatar"
            splitBy="char"
            stagger={18}
            className="font-heading text-balance text-4xl leading-[1.08] [text-shadow:0_2px_24px_rgba(0,0,0,0.55)] sm:text-5xl md:text-7xl"
          />
          <Reveal delay={2}>
            <p className="max-w-2xl text-base text-white/85 sm:text-lg [text-shadow:0_1px_12px_rgba(0,0,0,0.5)]">
              Fresh sandwiches, pastries, savoury bites and desserts from the Tea Social Cafe kitchen, catered for your
              office, conference or celebration anywhere in Doha.
            </p>
          </Reveal>
          <Reveal delay={3}>
            <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
              <a href="#quote" className="hover-lift inline-flex items-center gap-2 rounded-full bg-(--brand-accent) px-6 py-3 font-semibold text-[#073231]">
                Get a Quote <ArrowRight className="h-4 w-4" />
              </a>
              <a href="#gallery" className="rounded-full border border-white/30 bg-white/5 px-6 py-3 font-medium backdrop-blur-sm hover:bg-white/15">
                See Our Spreads
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ------------------------------------------------------- Answer block */}
      {/* A plain, self-contained summary high on the page: who caters, what,
          where and how to book. Search engines and AI answers quote this kind
          of passage directly, so keep it factual. */}
      <section className="mx-auto max-w-6xl px-4 pt-20">
        <div className="grid items-start gap-10 lg:grid-cols-2">
          <div>
            <h2 className="font-subheading text-xl md:text-2xl">Corporate and event catering in Doha</h2>
            <span className="heading-accent" />
            <p className="mt-5 text-zinc-700 dark:text-zinc-300">
              Tea Social Cafe is a café at Mirage Residence in Doha that caters offices and events across Qatar. Our
              kitchen prepares every spread fresh on the day: boxed sandwiches and wraps, butter croissants and pastries,
              savoury bites like mini burgers and samosas, fruit and salad cups, desserts such as fruit tarts and
              mahalabiya, and fresh juices.
            </p>
            <p className="mt-4 text-zinc-700 dark:text-zinc-300">
              You can choose a full buffet setup, with stands, domes and labelled platters, or a drop-off delivery packed
              and ready to serve. We cater office breakfasts, corporate meetings, conferences, seminars and private
              parties, and we plan each menu around your headcount, budget and dietary needs. To book, send your date,
              headcount and location through the <a href="#quote" className="text-(--brand) underline dark:text-(--brand-accent)">catering form</a> or
              call <a href="tel:+97455850343" className="text-(--brand) underline dark:text-(--brand-accent)">+974 5585 0343</a>.
            </p>
            <p className="mt-4 text-sm text-zinc-600 dark:text-zinc-400">
              Would you rather host at the café? See our{" "}
              <Link href="/events-planning-in-qatar" className="underline">event packages in Doha</Link>, or read our{" "}
              <Link href="/blog/hi-tea-culture-in-qatar" className="underline">guide to hi-tea in Qatar</Link>.
            </p>
          </div>
          <div className="overflow-hidden rounded-2xl border border-black/5 bg-white shadow-sm dark:border-white/10 dark:bg-zinc-950">
            <table className="w-full text-left text-sm">
              <caption className="sr-only">Tea Social Cafe catering at a glance</caption>
              <tbody className="divide-y divide-black/5 dark:divide-white/10">
                {facts.map((f) => (
                  <tr key={f.label}>
                    <th scope="row" className="w-36 bg-(--brand)/5 px-4 py-3 align-top font-semibold text-zinc-900 dark:bg-white/5 dark:text-zinc-100">
                      {f.label}
                    </th>
                    <td className="px-4 py-3 text-zinc-600 dark:text-zinc-400">{f.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ----------------------------------------------------------- Occasions */}
      <section className="mx-auto max-w-6xl px-4 py-20">
        <div className="text-center">
          <FrameText as="h2" text="What Events Do We Cater?" className="font-subheading block text-xl md:text-2xl" />
          <span className="heading-accent mx-auto" />
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {occasions.map((o, i) => (
            <Reveal key={o.title} delay={(i % 3) as 0 | 1 | 2 | 3}>
              <div className="hover-lift h-full rounded-2xl border border-black/5 bg-white p-6 text-center shadow-sm dark:border-white/10 dark:bg-zinc-950">
                <div className="brew-float mx-auto grid h-16 w-16 place-items-center rounded-full bg-(--brand) text-white shadow-lg shadow-(--brand)/30" style={{ animationDelay: `${i * 0.3}s` }}>
                  <o.icon className="h-8 w-8" strokeWidth={1.5} />
                </div>
                <h3 className="font-heading mt-4 text-lg">{o.title}</h3>
                <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">{o.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------------------------------------------------------------- Menu */}
      <section className="relative overflow-hidden py-20">
        <div className="absolute inset-0 -z-10 bg-linear-to-b from-[#f7efe6] to-white dark:from-zinc-900 dark:to-black" />
        <div className="mx-auto max-w-6xl px-4">
          <div className="text-center">
            <FrameText as="h2" text="What's on Our Catering Menu?" className="font-subheading block text-xl md:text-2xl" />
            <span className="heading-accent mx-auto" />
            <p className="mx-auto mt-4 max-w-2xl text-sm text-zinc-600 dark:text-zinc-400">
              Mix and match from our catering favourites. Every spread is built around your event.
            </p>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {CATERING_MENU.map((m, i) => (
              <Reveal key={m.title} delay={(i % 3) as 0 | 1 | 2 | 3}>
                <div className="hover-lift group h-full overflow-hidden rounded-2xl border border-black/5 bg-white shadow-sm dark:border-white/10 dark:bg-zinc-950">
                  <div className="relative aspect-4/3 overflow-hidden">
                    <Image
                      src={menuPhotos[i]}
                      alt={`${m.title} from Tea Social Cafe catering`}
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-x-0 bottom-0 h-1 bg-linear-to-r from-(--brand) to-(--brand-accent)" />
                  </div>
                  <div className="p-5">
                    <h3 className="font-heading text-lg">{m.title}</h3>
                    <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">{m.desc}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------- Gallery */}
      {/* A dark band, because the wall's dimmed resting tiles read as washed
          out against the page's light background. */}
      <section id="gallery" className="relative scroll-mt-16 overflow-hidden bg-[#0e1413] py-20 text-white">
        <div className="mx-auto max-w-6xl px-4 text-center">
          <FrameText as="h2" text="Recent Catering Spreads" className="font-subheading block text-xl md:text-2xl" />
          <span className="heading-accent mx-auto" />
          <p className="mx-auto mt-4 max-w-2xl text-sm text-white/65">
            Real setups from our recent corporate catering in Doha. Hover or tap a photo to bring it forward.
          </p>
        </div>
        <div className="mt-6 h-[560px] md:h-[680px]">
          <DriftWall
            items={driftItems}
            columns={9}
            tileWidth={170}
            tileHeight={300}
            gap={18}
            tilt={16}
            turn={-14}
            perspective={1200}
            depth={120}
            speed={36}
            direction="up"
            variance={0.45}
            parallax={0.6}
            lift={64}
            fade={0.3}
            dim={1}
            overlayColor="#0e1413"
            overlayOpacity={0}
            ariaLabel="Photos of Tea Social Cafe catering spreads"
            // 26 small thumbnails, each cloned per column: loading them up
            // front avoids blank tiles drifting into view.
            imageLoading="eager"
          />
        </div>
      </section>

      {/* -------------------------------------------------------- How it works */}
      <section className="bg-linear-to-r from-(--brand) to-[#062b2a] py-16 text-white">
        <div className="mx-auto max-w-6xl px-4">
          <div className="text-center">
            <FrameText as="h2" text="How Does Catering Booking Work?" className="font-subheading block text-xl md:text-2xl" />
            <span className="heading-accent mx-auto" />
          </div>
          <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <Reveal key={s.title} delay={(i % 3) as 0 | 1 | 2 | 3}>
                <li className="flex flex-col items-center text-center">
                  <div className="relative grid h-16 w-16 place-items-center rounded-full bg-white/10 ring-1 ring-white/25">
                    <s.icon className="h-7 w-7 text-(--brand-accent)" strokeWidth={1.5} />
                    <span className="absolute -right-1 -top-1 grid h-6 w-6 place-items-center rounded-full bg-(--brand-accent) text-xs font-bold text-[#073231]">
                      {i + 1}
                    </span>
                  </div>
                  <h3 className="font-heading mt-4 text-lg">{s.title}</h3>
                  <p className="mt-2 text-sm text-white/75">{s.desc}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------------------------------------------------------------- Form */}
      <CateringForm />

      {/* ----------------------------------------------------------------- FAQ */}
      <section className="mx-auto max-w-6xl px-4 py-20">
        <div className="text-center">
          <FrameText as="h2" text="Catering in Qatar: FAQs" className="font-subheading block text-xl md:text-2xl" />
          <span className="heading-accent mx-auto" />
        </div>
        <div className="mt-10">
          <FaqAccordion items={faqs} />
        </div>
        <p className="mt-6 text-center text-xs text-zinc-500 dark:text-zinc-400">
          Last updated{" "}
          <time dateTime={CATERING_UPDATED}>
            {new Date(CATERING_UPDATED).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}
          </time>
        </p>
      </section>

      {/* ------------------------------------------------------------ CTA band */}
      <section className="mx-auto max-w-6xl px-4 pb-24">
        <div className="relative overflow-hidden rounded-3xl bg-linear-to-r from-(--brand) to-[#062b2a] p-8 text-center text-white md:p-12">
          <h2 className="font-heading text-2xl md:text-3xl">Planning catering in Qatar?</h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-white/80">
            Send us your date and headcount and we&apos;ll put together a fresh spread for your team or guests.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <a href="#quote" className="hover-lift inline-flex items-center gap-2 rounded-full bg-(--brand-accent) px-6 py-3 font-semibold text-[#073231]">
              <UtensilsCrossed className="h-4 w-4" /> Request a Quote
            </a>
            <a href="tel:+97455850343" className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/5 px-6 py-3 font-medium hover:bg-white/15">
              <Phone className="h-4 w-4" /> +974 5585 0343
            </a>
            <a href="mailto:info@teasocialcafe-qa.com" className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/5 px-6 py-3 font-medium hover:bg-white/15">
              <Mail className="h-4 w-4" /> Email Us
            </a>
          </div>
          <Link href="/" className="mt-6 inline-block text-xs text-white/60 underline hover:text-white">
            ← Back to home
          </Link>
        </div>
      </section>
    </>
  );
}
