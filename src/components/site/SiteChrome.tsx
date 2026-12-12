import { Wordmark } from "@/components/landing/Hopper";
import { MobileMenu } from "@/components/site/MobileMenu";
import { APP_URL } from "@/lib/plans";
import { cn } from "@/lib/utils";

/**
 * The site's navigation, shared by every page.
 *
 * Links are written from the site root ("/#agents", not "#agents") so they work from /pricing
 * as well as from the home page. Below the `md` breakpoint the links move into `MobileMenu`.
 */
export const NAV_LINKS = [
  { href: "/#notes", label: "Product" },
  { href: "/#sort", label: "How it works" },
  { href: "/#agents", label: "Agents" },
  { href: "/pricing", label: "Pricing" },
  { href: "/#faq", label: "Questions" },
] as const;

export type Cta = { href: string; label: string };

export function SiteHeader({ cta, current, tone = "paper" }: { cta: Cta; current?: string; tone?: "paper" | "night" }) {
  const night = tone === "night";
  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b backdrop-blur",
        night ? "border-white/10 bg-[#080f22]/90 text-white" : "border-hairline bg-paper/85",
      )}
    >
      <div className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-5 py-4 md:grid-cols-[1fr_auto_1fr] md:px-8">
        <a href="/" aria-label="My Ore home" className="min-w-0">
          <Wordmark tone={night ? "light" : "dark"} />
        </a>
        <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              aria-current={current === link.href ? "page" : undefined}
              className={cn(
                "label",
                night ? "text-[#c8d0e0] hover:text-white" : "text-ink-soft hover:text-primary",
                current === link.href && (night ? "text-white" : "text-ink"),
              )}
            >
              {link.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center justify-end gap-2">
          <a
            href={APP_URL}
            className={cn(
              "hidden items-center px-3 py-2.5 text-sm font-semibold transition-colors sm:inline-flex",
              night ? "text-[#c8d0e0] hover:text-white" : "text-ink-soft hover:text-primary",
            )}
          >
            Sign in
          </a>
          <a
            href={cta.href}
            className={cn(
              "hidden items-center gap-2 px-4 py-2.5 text-sm font-semibold transition-colors sm:inline-flex",
              night ? "rounded bg-white text-ink hover:bg-[#ffb23f]" : "bg-ink text-paper hover:bg-primary",
            )}
          >
            {cta.label}
          </a>
          <MobileMenu links={NAV_LINKS} cta={cta} current={current} tone={tone} />
        </div>
      </div>
    </header>
  );
}

export function SiteFooter({ tagline, tone = "paper" }: { tagline: string; tone?: "paper" | "night" }) {
  const night = tone === "night";
  const footerLinks = [
    ...NAV_LINKS,
    { href: "/privacy", label: "Privacy" },
    { href: "/terms", label: "Terms" },
    { href: "/support", label: "Support" },
  ];
  return (
    <footer className={cn("border-t", night ? "border-white/10 bg-[#080f22] text-white" : "border-hairline bg-paper")}>
      <div className="mx-auto grid max-w-7xl gap-5 px-5 py-8 sm:grid-cols-[auto_1fr_auto] sm:items-center md:px-8">
        <Wordmark tone={night ? "light" : "dark"} />
        <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2 sm:justify-center">
          {footerLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={cn("label", night ? "text-[#c8d0e0] hover:text-white" : "text-ink-soft hover:text-primary")}
            >
              {link.label}
            </a>
          ))}
        </nav>
        <p className={cn("text-sm sm:text-right", night ? "text-[#c8d0e0]" : "text-ink-soft")}>
          {tagline} © {new Date().getFullYear()} My Ore
        </p>
      </div>
    </footer>
  );
}
