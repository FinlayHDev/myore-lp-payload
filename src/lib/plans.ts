/**
 * What the pricing page sells, in one place.
 *
 * The prices are display copy. What a person is actually charged is the Stripe price behind each
 * plan's lookup key in the app (`apps/api/src/auth/billing.ts` in ai-personal-app), and the
 * checkout there shows the same numbers (`apps/web/src/lib/checkout.ts`). Change all three
 * together.
 */

export type PlanId = "free" | "pro" | "business";
export type Period = "monthly" | "yearly";

/** Where the checkout lives. Overridable for staging. */
export const APP_URL = (process.env.NEXT_PUBLIC_APP_URL || "https://dash.myore.app").replace(/\/+$/, "");

export const TRIAL_DAYS = 14;
/** Yearly is ten months' price for twelve. */
export const YEARLY_MONTHS_CHARGED = 10;

export type Plan = {
  id: PlanId;
  name: string;
  /** Who it's for, in one line. */
  forWho: string;
  monthly: number;
  cta: string;
  /** Feature lines. A `lead` is set in bold before the rest of the line. */
  features: ReadonlyArray<{ lead?: string; text: string }>;
};

export const PLANS: ReadonlyArray<Plan> = [
  {
    id: "free",
    name: "Free",
    forWho: "If you just want somewhere better than Apple Notes.",
    monthly: 0,
    cta: "Sign up free",
    features: [
      { text: "Type a note and it finds the dates, names and phone numbers" },
      { text: "Swipe through your notes to decide what’s urgent" },
      { text: "A Today list, so you can see if you’ve taken on too much" },
      { text: "Separate hubs for home and work" },
    ],
  },
  {
    id: "pro",
    name: "Pro",
    forWho: "If you work for yourself and do your own paperwork.",
    monthly: 9,
    cta: "Try Pro for two weeks",
    features: [
      { text: "Everything on the free plan" },
      { lead: "Receipts:", text: "take a photo and it fills in the shop, the total and the date" },
      { lead: "Email:", text: "forward one and it becomes a task" },
      { lead: "Calendar:", text: "it warns you when you’re double-booked" },
      { text: "We’re building mileage and invoice reminders next. You’ll get those too" },
    ],
  },
  {
    id: "business",
    name: "Business",
    forWho: "If there are a few of you.",
    monthly: 18,
    cta: "Try Business for two weeks",
    features: [
      { text: "Everything in Pro" },
      { text: "Storage for all your receipts and paperwork" },
      { text: "Hubs you can share with the people you work with" },
      { text: "See when someone’s free without seeing what they’re doing" },
    ],
  },
];

/** `£9`, or `£7.50` when there are pence. */
export function gbp(amount: number): string {
  return `£${Number.isInteger(amount) ? amount : amount.toFixed(2)}`;
}

/** The monthly figure to show: a yearly payment spread over twelve months. */
export function perMonth(plan: Plan, period: Period): number {
  return period === "yearly" ? Math.round((plan.monthly * YEARLY_MONTHS_CHARGED * 100) / 12) / 100 : plan.monthly;
}

/** The line under the price. */
export function billedLine(plan: Plan, period: Period): string {
  if (plan.monthly === 0) return "No time limit";
  if (period === "monthly") return "Billed every month";
  return `${gbp(plan.monthly * YEARLY_MONTHS_CHARGED)} for the year, saving ${gbp(plan.monthly * (12 - YEARLY_MONTHS_CHARGED))}`;
}

/** The app's checkout, starting on this plan and period. */
export function checkoutHref(plan: PlanId, period: Period = "monthly"): string {
  return `${APP_URL}/checkout?${new URLSearchParams({ plan, period }).toString()}`;
}
