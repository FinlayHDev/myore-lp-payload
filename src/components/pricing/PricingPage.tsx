import { Check, Minus } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { PlanPicker } from "@/components/pricing/PlanPicker";
import { TrialDate } from "@/components/pricing/TrialDates";
import { SiteFooter, SiteHeader } from "@/components/site/SiteChrome";
import { checkoutHref, gbp, PLANS } from "@/lib/plans";

/** The ember-and-navy sky behind the first and last sections. */
const SKY = "bg-[#080f22] bg-[url(/pricing-sky.webp)] bg-cover bg-no-repeat";

type Cell = "yes" | "no" | string;
const COMPARE: ReadonlyArray<[string, Cell, Cell, Cell]> = [
  ["Notes, sorting and Today list", "yes", "yes", "yes"],
  ["Hubs for home and work", "yes", "yes", "yes"],
  ["Receipts", "14 days", "yes", "yes"],
  ["Email to task", "14 days", "yes", "yes"],
  ["Calendar", "14 days", "yes", "yes"],
  ["Mileage and invoice reminders", "no", "Coming soon", "Coming soon"],
  ["Storage for paperwork", "no", "no", "yes"],
  ["Shared hubs", "no", "no", "yes"],
  ["Asks before sending anything", "Always", "Always", "Always"],
];

const QUESTIONS = [
  {
    q: "What if I don’t pay after two weeks?",
    a: "You go onto the free plan. Receipts, email and calendar switch off, but nothing you’ve written gets deleted. You can upgrade later if you miss them.",
  },
  { q: "Is it cheaper to pay yearly?", a: "Yes, you pay for ten months and get twelve. It’s one payment for the whole year." },
  {
    q: "Will it email my customers without me knowing?",
    a: "No. Hopper can move things around inside the app, but you have to approve a message before it goes out.",
  },
  {
    q: "Do I still need an accountant or Xero?",
    a: "If you use one now, yes. My Ore helps you keep track of your receipts, but it doesn’t do your books or your tax return.",
  },
];

export function PricingPage({ tagline }: { tagline: string }) {
  const pro = PLANS.find((plan) => plan.id === "pro")!;
  return (
    <div className="min-h-screen overflow-x-clip bg-[#fafcfe] text-ink">
      <SiteHeader tone="night" current="/pricing" cta={{ href: checkoutHref("pro"), label: "Start free trial" }} />
      <main>
        <section id="plans" className={`${SKY} scroll-mt-20 bg-[position:60%_0] px-5 pt-11 pb-16 text-white md:bg-[position:right_top] md:px-8 md:pt-[84px] md:pb-28`}>
          <div className="mx-auto max-w-[1216px]">
            <PlanPicker
              intro={
                <div className="max-w-[800px] flex-[1_1_460px]">
                  <h1 className="text-[clamp(36px,4.7vw,62px)] leading-[1.06] font-medium tracking-[-0.04em] text-balance">
                    My Ore is free for notes. It’s {gbp(pro.monthly)} a month if you want help with the admin.
                  </h1>
                  <p className="mt-4 max-w-[560px] text-[17px] text-[#c8d0e0] md:mt-6 md:text-[19px]">
                    You get the paid features free for two weeks when you sign up. If you don’t need them after that, stay on the
                    free plan.
                  </p>
                </div>
              }
            />
          </div>
        </section>

        <section className="px-5 pt-16 pb-10 md:px-8 md:pt-[120px]">
          <div className="mx-auto max-w-[1216px]">
            <div className="flex items-start justify-between gap-4 md:items-center md:gap-7">
              <div className="max-w-[640px] flex-1">
                <h2 className="text-[clamp(30px,3.6vw,46px)] leading-[1.08] font-medium tracking-[-0.035em] text-balance">
                  What happens after you sign up
                </h2>
                <p className="mt-4 text-lg text-[#3f4858]">
                  This is Hopper. He sorts your receipts, emails and calendar into My Ore, and he’ll always check with you before
                  sending anything to anyone else.
                </p>
              </div>
              {/* eslint-disable-next-line @next/next/no-img-element -- a 3 KB SVG needs no optimiser */}
              <img src="/hopper-on-light.svg" alt="Hopper, the My Ore mine cart" className="h-[72px] w-auto flex-none md:h-[120px]" />
            </div>
            <ol className="mt-9 grid gap-x-10 gap-y-8 md:mt-12 md:grid-cols-3">
              <li className="border-t-2 border-[#e8641e] pt-5">
                <h3 className="text-[21px] font-medium tracking-[-0.015em]">
                  <TrialDate which="start" />
                </h3>
                <p className="mt-2 text-[#3f4858]">Make an account and tell Hopper what you want help with.</p>
              </li>
              <li className="border-t-2 border-[#e8641e] pt-5">
                <h3 className="text-[21px] font-medium tracking-[-0.015em]">
                  <TrialDate which="end" />
                </h3>
                <p className="mt-2 text-[#3f4858]">
                  Use it on real work. Photograph the receipts in the van and forward the emails you’ve been putting off.
                </p>
              </li>
              <li className="border-t-2 border-dashed border-[#a3adbb] pt-5">
                <h3 className="text-[21px] font-medium tracking-[-0.015em]">After that</h3>
                <p className="mt-2 text-[#3f4858]">Pay to keep Hopper helping, or drop to the free plan. You keep all your notes either way.</p>
              </li>
            </ol>
          </div>
        </section>

        <section id="compare" className="scroll-mt-20 px-5 pt-16 pb-16 md:px-8 md:pt-[88px] md:pb-[120px]">
          <div className="mx-auto max-w-[1216px]">
            <h2 className="mb-8 text-[clamp(30px,3.6vw,46px)] leading-[1.08] font-medium tracking-[-0.035em]">What’s in each plan</h2>
            <table className="w-full table-fixed border-collapse text-sm md:table-auto md:text-base">
              <thead>
                <tr>
                  <td className="w-[34%] md:w-auto" />
                  {PLANS.map((plan) => (
                    <th
                      key={plan.id}
                      scope="col"
                      className={`px-1 pb-3 align-bottom md:px-4 ${plan.id === "pro" ? "bg-[#f1f4f8] pt-3" : ""}`}
                    >
                      <span className="block text-[15px] font-medium md:text-lg">{plan.name}</span>
                      <span className="block text-[13px] font-normal text-[#4c5565] md:text-sm">
                        {plan.monthly ? `${gbp(plan.monthly)} a month` : "£0"}
                      </span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {COMPARE.map(([feature, ...cells]) => (
                  <tr key={feature}>
                    <th scope="row" className="border-t border-[#dbdfe4] py-3 pr-2 text-left leading-snug font-medium md:py-[19px]">
                      {feature}
                    </th>
                    {cells.map((cell, index) => (
                      <td
                        key={index}
                        className={`border-t border-[#dbdfe4] px-1 py-3 text-center leading-snug md:px-4 md:py-[19px] ${index === 1 ? "bg-[#f1f4f8]" : ""} ${cell === "no" || cell === "14 days" ? "text-[#5b6473]" : ""}`}
                      >
                        {cell === "yes" ? (
                          <Check className="mx-auto size-[18px] text-[#c2470f]" aria-label="Yes" strokeWidth={1.8} />
                        ) : cell === "no" ? (
                          <Minus className="mx-auto size-[18px] text-[#7b8494]" aria-label="No" strokeWidth={1.5} />
                        ) : (
                          cell
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section id="questions" className="scroll-mt-20 bg-[#f1f4f8] px-5 py-16 md:px-8 md:py-28">
          <div className="mx-auto grid max-w-[1216px] gap-8 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
            <h2 className="text-[clamp(30px,3.6vw,46px)] leading-[1.08] font-medium tracking-[-0.035em]">Questions</h2>
            <Accordion type="single" collapsible defaultValue={QUESTIONS[0].q} className="border-t border-[#c9d0da]">
              {QUESTIONS.map(({ q, a }) => (
                <AccordionItem key={q} value={q} className="border-[#c9d0da]">
                  <AccordionTrigger className="py-6 text-[17px] font-medium tracking-[-0.01em] hover:no-underline md:text-[19px]">
                    {q}
                  </AccordionTrigger>
                  <AccordionContent className="max-w-xl pr-10 pb-6 text-base text-[#3f4858]">{a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        <section className={`${SKY} bg-[position:38%_42%] px-5 py-[88px] text-white md:bg-[position:right_30%] md:py-32`}>
          <div className="mx-auto flex max-w-[1216px] flex-wrap items-center justify-between gap-7">
            <h2 className="max-w-[640px] flex-[1_1_420px] text-[clamp(32px,4.2vw,52px)] leading-[1.05] font-medium tracking-[-0.035em]">
              Give it a go on your next pile of receipts
            </h2>
            <a
              href={checkoutHref("pro")}
              className="w-full rounded bg-white px-7 py-4 text-center text-[17px] font-medium text-ink transition-colors hover:bg-[#ffb23f] sm:w-auto"
            >
              Try it free for two weeks
            </a>
          </div>
        </section>
      </main>
      <SiteFooter tone="night" tagline={tagline} />
    </div>
  );
}
