"use client";

import { useState } from "react";
import { billedLine, checkoutHref, gbp, perMonth, PLANS, type Period, type Plan, type PlanId } from "@/lib/plans";
import { cn } from "@/lib/utils";

/**
 * The billing toggle and the three plans.
 *
 * Side by side on a wide screen, with Pro standing forward. Below 880px the three become tabs
 * over one card, so a phone shows one plan at a time instead of three long cards; Pro is the
 * tab that starts open. Every button carries the chosen plan and period into the checkout.
 */
export function PlanPicker({ intro }: { intro: React.ReactNode }) {
  const [period, setPeriod] = useState<Period>("monthly");
  const [tab, setTab] = useState<PlanId>("pro");

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-7">
        {intro}
        <div
          role="group"
          aria-label="Billing period"
          className="flex w-full rounded-lg border border-white/20 bg-[#0b142c] p-1 sm:w-auto"
        >
          {(["monthly", "yearly"] as const).map((value) => (
            <button
              key={value}
              type="button"
              aria-pressed={period === value}
              onClick={() => setPeriod(value)}
              className={cn(
                "min-h-11 flex-1 rounded-[5px] px-3 text-[15px] font-medium whitespace-nowrap transition-colors sm:px-5",
                period === value ? "bg-white text-ink" : "text-white hover:text-[#ffb23f]",
              )}
            >
              {value === "monthly" ? "Monthly" : "Yearly, 2 months free"}
            </button>
          ))}
        </div>
      </div>

      <div role="group" aria-label="Choose a plan" className="mt-6 grid grid-cols-3 gap-px overflow-hidden rounded-t-[10px] min-[881px]:hidden">
        {PLANS.map((plan) => {
          const selected = tab === plan.id;
          return (
            <button
              key={plan.id}
              type="button"
              aria-pressed={selected}
              onClick={() => setTab(plan.id)}
              className={cn(
                "min-h-16 px-1 py-2 text-base leading-tight font-medium",
                selected ? (plan.id === "pro" ? "bg-[#1a2850] text-white" : "bg-white text-ink") : "bg-[#0b142c] text-[#f4f6fa]",
              )}
            >
              {plan.name}
              <span className="block text-[15px] font-normal">{gbp(perMonth(plan, period))}</span>
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 overflow-visible rounded-b-[10px] bg-white text-ink shadow-[0_50px_90px_-30px_rgba(2,5,14,.75)] min-[881px]:mt-[72px] min-[881px]:grid-cols-3 min-[881px]:rounded-[10px]">
        {PLANS.map((plan) => (
          <PlanCard key={plan.id} plan={plan} period={period} hiddenOnPhone={tab !== plan.id} />
        ))}
      </div>
    </>
  );
}

function PlanCard({ plan, period, hiddenOnPhone }: { plan: Plan; period: Period; hiddenOnPhone: boolean }) {
  const pro = plan.id === "pro";
  return (
    <article
      className={cn(
        "flex-col px-5 py-6 min-[641px]:px-6 min-[641px]:py-7 min-[1011px]:p-8",
        hiddenOnPhone ? "hidden min-[881px]:flex" : "flex",
        pro &&
          "rounded-b-[10px] bg-[radial-gradient(70%_170px_at_50%_175px,rgba(232,100,30,.24),transparent),linear-gradient(180deg,#1a2850,#0a1228)] text-[#f4f6fa] min-[881px]:-my-[18px] min-[881px]:rounded-[10px] min-[881px]:py-[50px] min-[881px]:shadow-[0_0_0_1px_rgba(255,255,255,.16),0_40px_70px_-30px_rgba(2,5,14,.7)]",
      )}
    >
      <OreArt plan={plan.id} />
      <h2 className="mt-6 text-[22px] font-medium tracking-[-0.02em]">{plan.name}</h2>
      <p className={cn("mt-1 min-[881px]:min-h-[3.1em]", pro ? "text-[#c0c9de]" : "text-[#3f4858]")}>{plan.forWho}</p>
      <p className="mt-5 flex items-baseline gap-2">
        <span className="text-[60px] leading-none font-medium tracking-[-0.05em] tabular-nums">{gbp(perMonth(plan, period))}</span>
        {plan.monthly > 0 && <span className={pro ? "text-[#c0c9de]" : "text-[#3f4858]"}>a month</span>}
      </p>
      <p aria-live="polite" className={cn("mt-2 text-[15px]", pro ? "text-[#c0c9de]" : "text-[#3f4858]")}>
        {billedLine(plan, period)}
      </p>
      <a
        href={checkoutHref(plan.id, period)}
        className={cn(
          "mt-7 block rounded px-4 py-3.5 text-center font-medium transition-colors",
          pro ? "bg-[#f5803a] text-ink hover:bg-[#ffb23f]" : "bg-white text-ink shadow-[inset_0_0_0_1px_#0d1626] hover:bg-[#b8430c] hover:text-white hover:shadow-none",
        )}
      >
        {plan.cta}
      </a>
      <ul className="mt-7">
        {plan.features.map((feature) => (
          <li key={feature.text} className="border-t border-[rgba(120,135,160,.2)] py-3.5 leading-[1.45]">
            {feature.lead && <strong className="font-semibold">{feature.lead} </strong>}
            {feature.text}
          </li>
        ))}
      </ul>
    </article>
  );
}

/** The logo's three triangles, as the logo draws them, at a scale that grows with the plan. */
const MARK = (
  <>
    <path d="M0 220 66 31 279 220Z" fill="#E8641E" />
    <path d="M129 220 319 0 388 220Z" fill="#FFB23F" />
    <path d="M129 220 194 145 279 220Z" fill="#C2470F" />
  </>
);

function OreArt({ plan }: { plan: PlanId }) {
  const pro = plan === "pro";
  return (
    <svg
      viewBox="0 0 400 180"
      aria-hidden
      preserveAspectRatio="xMidYMax meet"
      className={cn("h-[104px] w-full border-b min-[641px]:h-[150px]", pro ? "border-white/35" : "border-[#cbd2dc]")}
    >
      {plan === "free" && (
        <g transform="translate(95 15) scale(.75)">
          <path d="M0 220 66 31 279 220Z" fill="#E8641E" />
        </g>
      )}
      {pro && <g transform="translate(54.5 15) scale(.75)">{MARK}</g>}
      {plan === "business" && (
        <>
          <g transform="translate(8 70) scale(.5)">{MARK}</g>
          <g transform="translate(206 70) scale(.5)">{MARK}</g>
        </>
      )}
    </svg>
  );
}
