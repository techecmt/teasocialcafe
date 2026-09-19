/**
 * Form funnel events for GTM.
 *
 * Every form on the site pushes the same four events, so one pair of GTM
 * triggers covers all of them and a new form is tracked the moment it calls
 * `trackForm` — no container edit needed.
 *
 * The funnel is deliberately four steps rather than just "submitted":
 *
 *   start    the sheet opened — someone intended to book
 *   submit   it sent, and the café has it in the inbox
 *   error    it failed to send, and the visitor was shown an apology
 *   abandon  the sheet closed with a started-but-unsent form
 *
 * `error` is the one that earns its keep. Submissions previously reported
 * only their successes, so a form that had quietly stopped delivering looked
 * exactly like a form nobody was using. Now the two are distinguishable, and
 * a spike in `site_form_error` is an alert worth wiring up in GA4.
 *
 * Names are prefixed `site_` on purpose. GA4's Enhanced Measurement collects
 * its own `form_start` and `form_submit` for any form it detects, and reusing
 * those names would blend hand-sent events with auto-collected ones in the
 * same report, with no way to tell them apart afterwards.
 */

type DataLayerWindow = Window & { dataLayer?: Record<string, unknown>[] };

/** Matches the form keys the /api/booking route accepts. */
export type FormId = "table" | "birthday" | "events" | "corporate" | "catering";

export type FormStep = "start" | "submit" | "error" | "abandon";

const EVENT_NAMES: Record<FormStep, string> = {
  start: "site_form_start",
  submit: "site_form_submit",
  error: "site_form_error",
  abandon: "site_form_abandon",
};

export function trackForm(args: {
  form: FormId;
  step: FormStep;
  /** Human label — matches the subject line the café sees in the inbox. */
  name: string;
  /**
   * Extra dimensions for this submission: party size, organisation, occasion.
   * Register any you want to report on as custom dimensions in GA4, otherwise
   * they ride along on the event and are visible in DebugView but not in the
   * standard reports.
   */
  detail?: Record<string, string | number>;
}) {
  if (typeof window === "undefined") return;
  const w = window as DataLayerWindow;
  // Created if GTM has not loaded yet — it is production-only (see
  // app/layout.tsx), so in development this is a harmless no-op array.
  w.dataLayer = w.dataLayer ?? [];
  w.dataLayer.push({
    event: EVENT_NAMES[args.step],
    form_id: args.form,
    form_name: args.name,
    form_step: args.step,
    form_location: window.location.pathname,
    ...args.detail,
  });
}
