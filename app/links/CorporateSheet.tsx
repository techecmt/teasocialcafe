"use client";

import {
  AlertCircle,
  BadgeCheck,
  Building2,
  Check,
  ChevronRight,
  Loader2,
  Mail,
  Phone,
  Send,
  User,
} from "lucide-react";
import { useState } from "react";
import { BUSINESS } from "@/lib/seo";
import { submitBooking } from "@/lib/bookings";
import { cardBase, cardIdle } from "./cardStyles";
import { chipClass, fieldClass, labelClass } from "./formStyles";
import Sheet, { SHEET_BG } from "./Sheet";
import { trackForm } from "@/lib/analytics";
import { trackLinkClick } from "./track";

/**
 * Corporate Privilege Programme enrolment, taken in-page.
 *
 * The partnership is with the Qatar Airways Group, which is a family of
 * companies rather than one employer — ground services, duty free and the
 * airport operator all carry their own staff IDs. Asking which one someone
 * works for is the difference between a list the café can actually segment
 * and a pile of names with no organisation attached.
 *
 * Only name, WhatsApp and email are collected. The discount is redeemed by
 * showing a physical staff ID at the counter, so there is no reason to take
 * an ID number here — storing staff numbers would be a liability the offer
 * does not need.
 */

/** Qatar Airways Group companies, plus room for the ones we haven't met yet. */
const ORGANISATIONS = [
  "Qatar Airways",
  "Qatar Aviation Services",
  "Qatar Duty Free",
  "Hamad International Airport",
  "Qatar Executive",
  "Discover Qatar",
  "Other",
];

const PERKS = [
  "20% off all dine-in and takeaway orders",
  "25% off group bookings of 10 guests or more",
  "Priority on corporate catering and event hosting",
];

export default function CorporateSheet() {
  const [open, setOpen] = useState(false);
  const [organisation, setOrganisation] = useState(ORGANISATIONS[0]);
  const [otherOrg, setOtherOrg] = useState("");
  const [name, setName] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  // Honeypot — real users never tick this; bots that fill every field do.
  const [botcheck, setBotcheck] = useState(false);

  const isOther = organisation === "Other";
  // What we actually report: "Other" on its own tells the café nothing.
  const employer = isOther ? otherOrg.trim() : organisation;

  const handleOpen = () => {
    // Two events on purpose: the card click keeps this comparable with every
    // other card on the page, the form start opens the enrolment funnel.
    trackLinkClick({
      title: "Corporate Privilege Programme",
      group: "Corporate",
      href: "/links#corporate-privilege",
    });
    trackForm({ form: "corporate", step: "start", name: "Corporate enrolment" });
    setOpen(true);
  };

  /** Closing a filled-in-but-unsent form is the signal that it asked too much. */
  const handleClose = () => {
    if (!sent && !submitting) {
      trackForm({ form: "corporate", step: "abandon", name: "Corporate enrolment" });
    }
    setOpen(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;

    setSubmitting(true);
    setError("");

    try {
      await submitBooking("corporate", {
        subject: `Corporate privilege enrolment — ${name} (${employer})`,
        from_name: "Tea Social Cafe — links page",
        botcheck,
        name,
        organisation: employer,
        whatsapp,
        email,
      });

      // The organisation is the whole point of this funnel: it says which
      // Group company the partnership is actually reaching.
      trackForm({
        form: "corporate",
        step: "submit",
        name: "Corporate enrolment",
        detail: { organisation: employer },
      });
      setSent(true);
    } catch {
      trackForm({ form: "corporate", step: "error", name: "Corporate enrolment" });
      setError(
        `We couldn't send your enrolment just now. Please try again, or call us on ${BUSINESS.telephone}.`,
      );
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappFollowUp = `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(
    `Hi Tea Social Cafe! I just enrolled in the Corporate Privilege Programme. Name: ${name} (${employer})`,
  )}`;

  return (
    <>
      {/* Trigger — a link card with a gold hairline, so it reads as a perk
          rather than as another booking action. */}
      <button
        type="button"
        onClick={handleOpen}
        className={`${cardBase} ${cardIdle} border-(--brand-accent)/45`}
      >
        <span
          className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-(--brand-accent)/15 text-(--brand-accent)"
          aria-hidden
        >
          <BadgeCheck className="h-5 w-5" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block leading-snug font-semibold">
            Corporate Privilege Programme
          </span>
          <span className="mt-0.5 block text-xs text-white/65">
            Qatar Airways Group &amp; partners — up to 25% off
          </span>
        </span>
        <ChevronRight
          className="h-4 w-4 shrink-0 opacity-50 transition group-hover:translate-x-0.5 group-hover:opacity-90"
          aria-hidden
        />
      </button>

      <Sheet
        open={open}
        onClose={handleClose}
        titleId="corporate-title"
        title="Corporate Privilege"
        subtitle={
          sent ? "You're enrolled" : "For the Qatar Airways Group family."
        }
        decoration={
          <div
            aria-hidden
            className="pointer-events-none absolute -top-24 -right-16 h-56 w-56 rounded-full opacity-25 blur-3xl"
            style={{
              background:
                "radial-gradient(circle, var(--brand-accent), transparent 70%)",
            }}
          />
        }
      >
        {sent ? (
          <div className="relative px-5 pb-[calc(1.5rem+env(safe-area-inset-bottom))]">
            <div className="rounded-2xl border border-(--brand-accent)/40 bg-(--brand-accent)/10 p-5 text-center">
              <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-(--brand-accent) text-[#062b2a]">
                <Check className="h-6 w-6" strokeWidth={3} />
              </span>
              <p className="mt-4 text-[15px] font-semibold">
                Welcome aboard, {name.split(" ")[0] || "friend"}.
              </p>
              <p className="mt-1 text-sm text-white/70">{employer}</p>
              <p className="mt-3 text-xs text-white/55">
                Your enrolment is with our team. Show your staff ID at the
                counter and your discount applies from your very next visit —
                there&apos;s nothing to wait for.
              </p>
            </div>
            <a
              href={whatsappFollowUp}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 flex h-12 items-center justify-center gap-2 rounded-xl bg-(--brand-accent) text-sm font-semibold text-[#062b2a] transition hover:brightness-105 active:scale-[0.98]"
            >
              <Phone className="h-4 w-4" />
              Say hello on WhatsApp
            </a>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="mt-2 h-12 w-full rounded-xl border border-white/15 text-sm text-white/75 transition hover:bg-white/10"
            >
              Back to links
            </button>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="relative space-y-5 overflow-y-auto px-5 pb-[calc(1.5rem+env(safe-area-inset-bottom))]"
          >
            {/* What they're signing up for, before we ask for anything. */}
            <ul className="space-y-2 rounded-2xl border border-(--brand-accent)/25 bg-(--brand-accent)/5 p-4">
              {PERKS.map((perk) => (
                <li key={perk} className="flex items-start gap-2.5 text-[13px] text-white/80">
                  <Check
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-(--brand-accent)"
                    strokeWidth={3}
                    aria-hidden
                  />
                  {perk}
                </li>
              ))}
            </ul>

            {/* Organisation */}
            <div>
              <span className={labelClass}>
                <Building2 className="h-3.5 w-3.5" /> Where do you work? *
              </span>
              <div className="flex flex-wrap gap-2">
                {ORGANISATIONS.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setOrganisation(item)}
                    aria-pressed={organisation === item}
                    className={chipClass(organisation === item)}
                  >
                    {item}
                  </button>
                ))}
              </div>
              {isOther && (
                <input
                  required
                  value={otherOrg}
                  onChange={(e) => setOtherOrg(e.target.value)}
                  placeholder="Your company or department"
                  aria-label="Your company or department"
                  className={`${fieldClass} mt-2`}
                />
              )}
            </div>

            {/* Who they are */}
            <div className="space-y-3">
              <div>
                <label htmlFor="cp-name" className={labelClass}>
                  <User className="h-3.5 w-3.5" /> Full name *
                </label>
                <input
                  id="cp-name"
                  required
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="As it appears on your staff ID"
                  className={fieldClass}
                />
              </div>
              <div>
                <label htmlFor="cp-whatsapp" className={labelClass}>
                  <Phone className="h-3.5 w-3.5" /> WhatsApp number *
                </label>
                <input
                  id="cp-whatsapp"
                  type="tel"
                  required
                  autoComplete="tel"
                  inputMode="tel"
                  value={whatsapp}
                  onChange={(e) => setWhatsapp(e.target.value)}
                  placeholder="+974 …"
                  className={fieldClass}
                />
                <p className="mt-1.5 text-xs text-white/45">
                  How we send your offers — we keep it to the good ones.
                </p>
              </div>
              <div>
                <label htmlFor="cp-email" className={labelClass}>
                  <Mail className="h-3.5 w-3.5" /> Email *
                </label>
                <input
                  id="cp-email"
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@email.com"
                  className={fieldClass}
                />
              </div>
            </div>

            <p className="text-xs leading-relaxed text-white/45">
              Present a valid staff ID at the counter to redeem. Discounts
              can&apos;t be combined with other promotions unless agreed in
              advance. Offer valid 1 September 2026 – 31 August 2027.
            </p>

            {/* Honeypot: hidden from users and assistive tech, catnip for bots. */}
            <input
              type="checkbox"
              name="botcheck"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              checked={botcheck}
              onChange={(e) => setBotcheck(e.target.checked)}
              className="hidden"
            />

            {error && (
              <p
                role="alert"
                className="flex items-start gap-2 text-sm text-red-300"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                {error}
              </p>
            )}

            <div
              className={`sticky bottom-0 -mx-5 border-t border-white/10 ${SHEET_BG} px-5 pt-3 pb-1 backdrop-blur-xl`}
            >
              <button
                type="submit"
                disabled={submitting}
                aria-busy={submitting}
                className="flex h-13 w-full items-center justify-center gap-2 rounded-xl bg-(--brand-accent) text-[15px] font-semibold text-[#062b2a] transition hover:brightness-105 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {submitting ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Send className="h-4 w-4" />
                )}
                {submitting ? "Enrolling…" : "Enrol Me"}
              </button>
            </div>
          </form>
        )}
      </Sheet>
    </>
  );
}
