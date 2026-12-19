import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-20">
      <div className="h-[3px] bg-linear-to-r from-(--brand) via-(--brand-accent) to-(--brand)" />
      <div className="mx-auto grid max-w-6xl gap-6 px-4 py-10 md:grid-cols-3">
        <div>
          <h3 className="font-heading mb-3 text-lg text-(--brand) dark:text-(--brand-accent)">Tea Social Cafe</h3>
          <h4 className="mb-2 text-sm font-semibold tracking-wider text-zinc-600 dark:text-zinc-300">About</h4>
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            Tea Social Cafe serves authentic bubble tea, specialty coffee, and fresh snacks in the heart of Doha.
          </p>
          <ul className="mt-3 space-y-1 text-sm text-zinc-600 dark:text-zinc-400">
            <li><Link className="underline hover:text-black dark:hover:text-white" href="/catering-in-qatar">Catering services in Qatar</Link></li>
            <li><Link className="underline hover:text-black dark:hover:text-white" href="/events-planning-in-qatar">Event planning in Doha</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="mb-2 text-sm font-semibold tracking-wider text-zinc-600 dark:text-zinc-300">Contact</h4>
          <ul className="text-sm text-zinc-600 dark:text-zinc-400 space-y-1">
            <li>Phone: <a className="underline hover:text-black dark:hover:text-white" href="tel:+97455850343">+974 5585 0343</a></li>
            <li>Email: <a className="underline hover:text-black dark:hover:text-white" href="mailto:info@teasocialcafe-qa.com">info@teasocialcafe-qa.com</a></li>
            <li>Address: Building 8, Street 880, Mirage Residence, Doha, Qatar</li>
          </ul>
        </div>
        <div>
          <h4 className="mb-2 text-sm font-semibold tracking-wider text-zinc-600 dark:text-zinc-300">Find Us</h4>
          <a
            className="hover-lift inline-block rounded-lg bg-(--brand) px-4 py-2 text-white"
            href="https://maps.google.com/?q=Building%208%2C%20Street%20880%2C%20Mirage%20Residence%2C%20Doha%2C%20Qatar"
            target="_blank"
            rel="noreferrer"
          >
            Open in Google Maps
          </a>
        </div>
      </div>
      <div className="border-t border-black/5 dark:border-white/10 py-4 text-center text-xs text-zinc-500 dark:text-zinc-400">
        © {new Date().getFullYear()} Tea Social Cafe. All rights reserved.
      </div>
    </footer>
  );
}
