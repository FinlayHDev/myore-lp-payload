"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { APP_URL } from "@/lib/plans";
import { cn } from "@/lib/utils";

/**
 * The menu on phones and small tablets: a button that opens the site's links in a panel under
 * the header. Closes on a link tap, on Escape (returning focus to the button), and when the
 * window grows past the breakpoint where the desktop links show again.
 */
export function MobileMenu({
  links,
  cta,
  current,
  tone,
}: {
  links: ReadonlyArray<{ href: string; label: string }>;
  cta: { href: string; label: string };
  current?: string;
  tone: "paper" | "night";
}) {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const night = tone === "night";

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    const wide = window.matchMedia("(min-width: 768px)");
    const onWide = () => wide.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      window.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
    };
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((value) => !value)}
        className={cn(
          "inline-flex size-11 items-center justify-center rounded border",
          night ? "border-white/25 text-white" : "border-hairline bg-card text-ink",
        )}
      >
        {open ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
      </button>
      {open && (
        <nav
          id="mobile-menu"
          aria-label="Menu"
          className={cn(
            "absolute inset-x-0 top-full border-b px-5 pt-1 pb-5 shadow-float",
            night ? "border-white/10 bg-[#0b142c] text-white" : "border-hairline bg-card text-ink",
          )}
        >
          <ul>
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  aria-current={current === link.href ? "page" : undefined}
                  className={cn(
                    "block border-b py-3.5 text-lg font-semibold",
                    night ? "border-white/10" : "border-paper-line",
                    current === link.href && "text-primary",
                  )}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={cta.href}
            onClick={() => setOpen(false)}
            className={cn(
              "mt-5 flex min-h-12 items-center justify-center rounded font-semibold",
              night ? "bg-white text-ink" : "bg-ink text-paper",
            )}
          >
            {cta.label}
          </a>
          <a
            href={APP_URL}
            onClick={() => setOpen(false)}
            className={cn(
              "mt-3 flex min-h-12 items-center justify-center rounded border font-semibold",
              night ? "border-white/25 text-white" : "border-hairline text-ink",
            )}
          >
            Sign in
          </a>
        </nav>
      )}
    </div>
  );
}
