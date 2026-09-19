"use client";
import { useRef, useState } from "react";
import {
  Briefcase,
  Coffee,
  Presentation,
  PartyPopper,
  Sparkles,
  Truck,
  UtensilsCrossed,
  CalendarDays,
  Send,
  CheckCircle2,
  Loader2,
  AlertCircle,
} from "lucide-react";
import FrameText from "./FrameText";
import { submitBooking } from "@/lib/bookings";
import { trackForm } from "@/lib/analytics";
import { CATERING_MENU } from "@/lib/catering";

const occasions = [
  { label: "Office Breakfast", icon: Coffee },
  { label: "Corporate Meeting", icon: Briefcase },
  { label: "Conference / Seminar", icon: Presentation },
  { label: "Private Party", icon: PartyPopper },
  { label: "Others", icon: Sparkles },
];

const serviceStyles = [
  { label: "Full Buffet Setup", icon: UtensilsCrossed, hint: "Stands, domes and labelled platters" },
  { label: "Drop-off Delivery", icon: Truck, hint: "Packed and delivered, ready to serve" },
];

export default function CateringForm() {
  const [occasion, setOccasion] = useState("Office Breakfast");
  const [other, setOther] = useState("");
  const [service, setService] = useState(serviceStyles[0].label);
  const [menu, setMenu] = useState<string[]>([]);
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [guests, setGuests] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [location, setLocation] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  // Honeypot — real users never tick this; bots that fill every field do.
  const [botcheck, setBotcheck] = useState(false);

  const needsOther = occasion === "Others";

  const toggleMenu = (item: string) =>
    setMenu((m) => (m.includes(item) ? m.filter((x) => x !== item) : [...m, item]));

  /**
   * Like the event form, this one is always on screen, so the first focus
   * into any field stands in for "opened". Guarded by a ref so tabbing
   * between fields reports one start, not one per field.
   */
  const started = useRef(false);
  const handleFirstInteraction = () => {
    if (started.current) return;
    started.current = true;
    trackForm({ form: "catering", step: "start", name: "Catering enquiry" });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;

    const occasionLabel = needsOther ? `Others — ${other.trim() || "(unspecified)"}` : occasion;

    setSubmitting(true);
    setError("");

    try {
      await submitBooking("catering", {
        subject: `Catering enquiry — ${occasionLabel} for ${guests} guests${company.trim() ? ` (${company.trim()})` : ""}`,
        from_name: "Tea Social Cafe website",
        botcheck,
        name,
        company: company.trim() || "Not provided",
        email,
        phone,
        guests,
        occasion: occasionLabel,
        service_style: service,
        menu_interests: menu.length ? menu.join(", ") : "Open to suggestions",
        event_date: date,
        serving_time: time || "Not specified",
        location,
        message: message.trim() || "No additional details",
      });
      trackForm({
        form: "catering",
        step: "submit",
        name: "Catering enquiry",
        detail: { guests, occasion: occasionLabel, service_style: service, event_date: date },
      });
      setSent(true);
    } catch {
      trackForm({ form: "catering", step: "error", name: "Catering enquiry" });
      setError(
        "We couldn't send your enquiry just now. Please try again, or call us on +974 5585 0343.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  const fieldClass =
    "w-full border-0 border-b border-white/25 bg-transparent py-2 text-white placeholder-white/35 outline-none transition-colors focus:border-(--brand-accent)";
  const labelClass = "font-subheading mb-1 block text-[11px] text-white/60";
  const chipClass = (active: boolean) =>
    `flex items-center gap-2 rounded-full border px-4 py-2 text-sm transition ${
      active
        ? "border-(--brand-accent) bg-(--brand-accent)/15 text-white"
        : "border-white/20 text-white/70 hover:border-white/45 hover:text-white"
    }`;

  return (
    <section id="quote" className="relative scroll-mt-16 overflow-hidden bg-[#0e1413] py-14 text-white md:py-20">
      <div
        className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full opacity-20 blur-3xl"
        style={{ background: "radial-gradient(circle, var(--brand-accent), transparent 70%)" }}
      />
      <div className="mx-auto max-w-3xl px-4">
        <FrameText
          as="h2"
          text="Request a Catering Quote"
          className="font-heading block text-2xl leading-tight sm:text-3xl md:text-4xl"
        />
        <p className="mt-4 max-w-xl text-sm text-white/65">
          Tell us about your event and what you&apos;d like on the table. Our team will come back to you with a menu
          and a quote.
        </p>

        {sent ? (
          <div
            role="status"
            className="mt-8 flex items-center gap-3 rounded-2xl border border-(--brand-accent)/40 bg-(--brand-accent)/10 p-5"
          >
            <CheckCircle2 className="h-7 w-7 shrink-0 text-(--brand-accent)" />
            <p className="text-sm text-white/85">
              Thanks {name.split(" ")[0] || "so much"}! Your catering enquiry has reached our team. We&apos;ll be in
              touch shortly with a menu and a quote.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} onFocus={handleFirstInteraction} className="mt-8 space-y-6">
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label htmlFor="ct-name" className={labelClass}>Name *</label>
                <input id="ct-name" required value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" className={fieldClass} />
              </div>
              <div>
                <label htmlFor="ct-company" className={labelClass}>Company</label>
                <input id="ct-company" value={company} onChange={(e) => setCompany(e.target.value)} placeholder="Organisation (optional)" className={fieldClass} />
              </div>
              <div>
                <label htmlFor="ct-email" className={labelClass}>Email Address *</label>
                <input id="ct-email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@email.com" className={fieldClass} />
              </div>
              <div>
                <label htmlFor="ct-phone" className={labelClass}>Phone *</label>
                <input id="ct-phone" type="tel" required value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+974 …" className={fieldClass} />
              </div>
            </div>

            {/* Occasion chips */}
            <div>
              <span className={labelClass}>Occasion</span>
              <div className="flex flex-wrap gap-2">
                {occasions.map((o) => (
                  <button
                    key={o.label}
                    type="button"
                    onClick={() => setOccasion(o.label)}
                    aria-pressed={occasion === o.label}
                    className={chipClass(occasion === o.label)}
                  >
                    <o.icon className="h-4 w-4" />
                    {o.label}
                  </button>
                ))}
              </div>
              {needsOther && (
                <input
                  required
                  value={other}
                  onChange={(e) => setOther(e.target.value)}
                  placeholder="Please describe your event"
                  className={fieldClass + " mt-3"}
                />
              )}
            </div>

            {/* Service style */}
            <div>
              <span className={labelClass}>Service Style</span>
              <div className="grid gap-3 sm:grid-cols-2">
                {serviceStyles.map((s) => {
                  const active = service === s.label;
                  return (
                    <button
                      key={s.label}
                      type="button"
                      onClick={() => setService(s.label)}
                      aria-pressed={active}
                      className={`flex items-start gap-3 rounded-2xl border p-4 text-left transition ${
                        active
                          ? "border-(--brand-accent) bg-(--brand-accent)/10"
                          : "border-white/15 hover:border-white/40"
                      }`}
                    >
                      <s.icon className={`mt-0.5 h-5 w-5 shrink-0 ${active ? "text-(--brand-accent)" : "text-white/60"}`} />
                      <span>
                        <span className="block text-sm font-semibold">{s.label}</span>
                        <span className="block text-xs text-white/55">{s.hint}</span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Menu interests: multi-select */}
            <div>
              <span className={labelClass}>What would you like on the menu? (pick any)</span>
              <div className="flex flex-wrap gap-2">
                {CATERING_MENU.map((m) => (
                  <button
                    key={m.title}
                    type="button"
                    onClick={() => toggleMenu(m.title)}
                    aria-pressed={menu.includes(m.title)}
                    className={chipClass(menu.includes(m.title))}
                  >
                    {m.title}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid gap-6 sm:grid-cols-3">
              <div>
                <label htmlFor="ct-guests" className={labelClass}>Number of Guests *</label>
                <input
                  id="ct-guests"
                  type="number"
                  inputMode="numeric"
                  min={1}
                  required
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                  placeholder="e.g. 50"
                  className={fieldClass}
                />
              </div>
              <div>
                <label htmlFor="ct-date" className={`${labelClass} flex items-center gap-1.5`}>
                  <CalendarDays className="h-3.5 w-3.5" /> Event Date *
                </label>
                <input id="ct-date" type="date" required value={date} onChange={(e) => setDate(e.target.value)} className={`${fieldClass} scheme-dark`} />
              </div>
              <div>
                <label htmlFor="ct-time" className={labelClass}>Serving Time</label>
                <input id="ct-time" type="time" value={time} onChange={(e) => setTime(e.target.value)} className={`${fieldClass} scheme-dark`} />
              </div>
            </div>

            <div>
              <label htmlFor="ct-location" className={labelClass}>Event Location *</label>
              <input
                id="ct-location"
                required
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Area / building, e.g. West Bay, Lusail, Al Sadd"
                className={fieldClass}
              />
            </div>

            <div>
              <label htmlFor="ct-message" className={labelClass}>Anything else we should know?</label>
              <textarea
                id="ct-message"
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Dietary needs, budget per head, setup access…"
                className={`${fieldClass} resize-y`}
              />
            </div>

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
              <p role="alert" className="flex items-start gap-2 text-sm text-red-300">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              aria-busy={submitting}
              className="hover-lift inline-flex items-center gap-2 rounded-full bg-(--brand-accent) px-6 py-3 font-semibold text-[#073231] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
              {submitting ? "Sending…" : "Request a Quote"}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
