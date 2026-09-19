import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import Reveal from "./Reveal";
import FrameText from "./FrameText";
import { CATERING_MENU, CATERING_PATH, CATERING_PHOTOS } from "@/lib/catering";

// Five photos in a staggered collage — the first five of the shared list are
// the strongest shots, picked so no two neighbours show the same dish.
const collage = CATERING_PHOTOS.slice(0, 5);

export default function CateringSection() {
  return (
    <section id="catering" className="relative overflow-hidden py-20 md:py-24">
      <div className="absolute inset-0 -z-10 bg-linear-to-b from-[#f7efe6] to-white dark:from-zinc-900 dark:to-black" />
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 md:grid-cols-[1fr_1.15fr] md:gap-16">
        {/* Copy column */}
        <div>
          <span className="font-subheading text-xs text-(--brand) dark:text-(--brand-accent)">Now catering across Qatar</span>
          <FrameText
            as="h2"
            text="Catering Services in Qatar"
            className="font-heading mt-2 block text-3xl leading-tight md:text-4xl"
          />
          <span className="heading-accent" />
          <p className="mt-5 max-w-lg text-zinc-600 dark:text-zinc-400">
            From office breakfasts to conferences and private parties, we bring the Tea Social Cafe kitchen to you —
            fresh sandwiches, pastries, savoury bites, fruit cups and desserts, set up and ready to serve.
          </p>

          <ul className="mt-6 grid gap-x-6 gap-y-3 sm:grid-cols-2">
            {CATERING_MENU.map((m) => (
              <li key={m.title} className="flex items-start gap-2 text-sm">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-(--brand) dark:text-(--brand-accent)" />
                <span className="font-medium">{m.title}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href={`${CATERING_PATH}#quote`}
              className="hover-lift inline-flex items-center gap-2 rounded-full bg-(--brand) px-6 py-3 font-semibold text-white"
            >
              Get a Catering Quote <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href={CATERING_PATH}
              className="rounded-full border border-black/15 px-6 py-3 font-medium transition-colors hover:bg-black/5 dark:border-white/20 dark:hover:bg-white/10"
            >
              See Our Spreads
            </Link>
          </div>
        </div>

        {/* Photo collage: three columns, the middle one nudged down so the
            portrait shots stagger instead of lining up in a flat grid. */}
        <div className="grid grid-cols-3 gap-3 sm:gap-4">
          {[collage.slice(0, 2), collage.slice(2, 3), collage.slice(3, 5)].map((col, c) => (
            <div key={c} className={`flex flex-col gap-3 sm:gap-4 ${c === 1 ? "justify-center" : ""}`}>
              {col.map((p, i) => (
                <Reveal key={p.src} delay={((c + i) % 4) as 0 | 1 | 2 | 3}>
                  <div
                    className={`group relative overflow-hidden rounded-2xl shadow-lg shadow-black/10 ${
                      c === 1 ? "aspect-9/16" : "aspect-3/4"
                    }`}
                  >
                    <Image
                      src={p.src}
                      alt={p.alt}
                      fill
                      sizes="(min-width: 768px) 20vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                </Reveal>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
