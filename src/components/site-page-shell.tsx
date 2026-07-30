import { useState, type ReactNode } from "react";
import { ChevronDown, Globe2, Layers3, Linkedin, Menu, X } from "lucide-react";

import logoLight from "@/assets/yongeza-logo.webp.asset.json";
import logoDark from "@/assets/yongeza-logo-dark.png.asset.json";

type ActivePage = "home" | "impact" | "news";

const homeSections = [
  ["How it works", "/#partnership"],
  ["Multi-OEM model", "/#colocation"],
  ["Why partners choose us", "/#benefits"],
  ["The telecom parallel", "/#analogy"],
  ["Mission & values", "/#purpose"],
  ["Our network", "/#network"],
  ["Our team", "/#team"],
];

const impactSections = [
  ["Impact at a glance", "/impact#impact-glance"],
  ["Climate action", "/impact#impact-climate"],
  ["How every swap cuts carbon", "/impact#impact-mechanism"],
  ["Rider livelihoods", "/impact#impact-livelihoods"],
  ["UN Sustainable Development Goals", "/impact#impact-sdgs"],
  ["Transparency & reporting", "/impact#impact-transparency"],
];

function Logo({ inverse = false }: { inverse?: boolean }) {
  const src = inverse ? logoDark.url : logoLight.url;
  return (
    <a href="/" aria-label="Yongeza home" className="inline-flex items-center">
      <img src={src} alt="Yongeza Capital logo" className="h-21 w-auto sm:h-24" />
    </a>
  );
}

function DropdownLink({
  label,
  href,
  items,
  active,
}: {
  label: string;
  href: string;
  items: string[][];
  active: boolean;
}) {
  return (
    <div className="group relative">
      <a
        href={href}
        className={`inline-flex items-center gap-1 rounded-full px-4 py-2 text-[14.5px] font-medium transition hover:bg-[#EBF9E3] hover:text-ink ${
          active ? "bg-[#EBF9E3] text-eco" : "text-[#4A5751]"
        }`}
      >
        {label}
        <ChevronDown className="h-4 w-4 transition group-hover:rotate-180" />
      </a>
      <div className="invisible absolute left-0 top-full w-72 translate-y-1 rounded-xl border border-[#E3EAE5] bg-white p-2 opacity-0 shadow-[0_18px_48px_rgba(23,34,27,.14)] transition group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
        {items.map(([itemLabel, itemHref]) => (
          <a
            key={itemLabel}
            href={itemHref}
            className="block rounded-md px-3 py-2.5 text-sm font-medium text-[#4A5751] transition hover:bg-[#EBF9E3] hover:text-eco"
          >
            {itemLabel}
          </a>
        ))}
      </div>
    </div>
  );
}

export function SitePageHeader({ active }: { active: ActivePage }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#E3EAE5] bg-white/90 backdrop-blur-xl">
      <div className="mx-auto flex h-24 max-w-[1280px] items-center justify-between px-5 sm:h-28 sm:px-10">
        <Logo />

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
          <DropdownLink label="Home" href="/" items={homeSections} active={active === "home"} />
          <DropdownLink
            label="Our Impact"
            href="/impact"
            items={impactSections}
            active={active === "impact"}
          />
          <a
            href="/news"
            className={`rounded-full px-4 py-2 text-[14.5px] font-medium transition hover:bg-[#EBF9E3] hover:text-ink ${
              active === "news" ? "bg-[#EBF9E3] text-eco" : "text-[#4A5751]"
            }`}
          >
            News
          </a>
          <a
            href="/#team"
            className="rounded-full px-4 py-2 text-[14.5px] font-medium text-[#4A5751] transition hover:bg-[#EBF9E3] hover:text-ink"
          >
            About Us
          </a>
          <a
            href="/#contact"
            className="rounded-full border border-[#C9D6CD] px-4 py-2 text-[14.5px] font-semibold text-eco transition hover:border-eco hover:bg-[#EBF9E3]"
          >
            Contact Us
          </a>
          <a
            href="mailto:collin@yongezacapital.com"
            className="ml-1 rounded-full bg-lime px-5 py-2.5 text-sm font-semibold text-ink transition hover:bg-[#8FA424]"
          >
            Partner with us
          </a>
        </nav>

        <button
          type="button"
          className="grid h-10 w-10 place-items-center rounded-full border border-[#E3EAE5] text-eco lg:hidden"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {menuOpen && (
        <nav
          className="border-t border-[#E3EAE5] bg-white px-5 py-5 shadow-lg lg:hidden"
          aria-label="Mobile navigation"
        >
          <div className="mx-auto grid max-w-[1200px] gap-1">
            {[
              ["Home", "/"],
              ["How it works", "/#partnership"],
              ["Our Impact", "/impact"],
              ["Climate action", "/impact#impact-climate"],
              ["Rider livelihoods", "/impact#impact-livelihoods"],
              ["News", "/news"],
              ["Our team", "/#team"],
              ["Contact us", "/#contact"],
            ].map(([label, href]) => (
              <a
                key={label}
                href={href}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-3 py-3 text-sm font-medium text-[#4A5751] hover:bg-[#EBF9E3] hover:text-eco"
              >
                {label}
              </a>
            ))}
            <a
              href="mailto:collin@yongezacapital.com"
              className="mt-2 inline-flex justify-center rounded-full bg-lime px-5 py-3 text-sm font-semibold text-ink"
            >
              Partner with us
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}

export function PageEyebrow({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[.13em] ${
        dark ? "text-lime" : "text-eco"
      }`}
    >
      <span className="h-[7px] w-[7px] rounded-full bg-lime" />
      {children}
    </span>
  );
}

export function SitePageFooter() {
  return (
    <footer className="bg-ink px-5 py-12 text-white sm:px-10 md:pt-14">
      <div className="mx-auto grid max-w-[1200px] gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo inverse />
          <p className="mt-4 max-w-[36ch] text-[13.5px] italic leading-[1.65] text-white/70">
            Africa's first dedicated property manager for e-mobility swap infrastructure.
          </p>
          <div className="mt-6 flex gap-3">
            <a
              href="https://www.linkedin.com/company/yongeza-capital/"
              target="_blank"
              rel="noreferrer"
              className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-white/70 transition hover:border-lime hover:text-lime"
              aria-label="Yongeza on LinkedIn"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href="https://yongezacapital.com"
              target="_blank"
              rel="noreferrer"
              className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-white/70 transition hover:border-lime hover:text-lime"
              aria-label="Yongeza website"
            >
              <Globe2 className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div>
          <h3 className="text-[11px] font-bold uppercase tracking-[.1em] text-white/70">Company</h3>
          <nav className="mt-4 space-y-2.5 text-sm text-white/70" aria-label="Footer navigation">
            <a href="/" className="block hover:text-lime">
              Home
            </a>
            <a href="/impact" className="block hover:text-lime">
              Our Impact
            </a>
            <a href="/news" className="block hover:text-lime">
              News
            </a>
            <a href="/#team" className="block hover:text-lime">
              Our Team
            </a>
          </nav>
        </div>

        <div>
          <h3 className="text-[11px] font-bold uppercase tracking-[.1em] text-white/70">
            Get in touch
          </h3>
          <div className="mt-4 space-y-2.5 text-sm leading-[1.6] text-white/70">
            <a href="mailto:info@yongezacapital.com" className="block hover:text-lime">
              info@yongezacapital.com
            </a>
            <p>NOC: +256 326 901 601</p>
            <p>Reception: +256 326 901 602</p>
            <p className="pt-1">
              Ghats Complex, Plot 75,
              <br />
              Next to Chint Centre, Jinja Road,
              <br />
              Kampala, Uganda
            </p>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-9 flex max-w-[1200px] flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-[13px] text-white/65">
        <span>© 2026 Yongeza Capital. Driving sustainable change in urban mobility.</span>
        <span className="inline-flex items-center gap-2">
          <Layers3 className="h-4 w-4 text-lime" /> Built for Africa.
        </span>
      </div>
    </footer>
  );
}
