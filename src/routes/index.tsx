import { createFileRoute } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import {
  Activity,
  ArrowRight,
  Building2,
  CheckCircle2,
  ChevronDown,
  ExternalLink,
  FileText,
  Globe2,
  Layers3,
  Leaf,
  LineChart,
  Linkedin,
  MapPin,
  Menu,
  Radio,
  Search,
  ShieldCheck,
  Users,
  X,
  Zap,
} from "lucide-react";

import collinPhoto from "@/assets/collin-mugisha.jpg";
import derrickPhoto from "@/assets/derrick-taremwa.jpg";
import heroImg from "@/assets/hero-rider-design.jpg";
import johnPhoto from "@/assets/john-wavamunno.jpg";
import julianPhoto from "@/assets/julian-katembwe.jpg";
import nelsonPhoto from "@/assets/nelson-tashobya.jpg";
import stationRender from "@/assets/station-render.jpg";
import stationSignage from "@/assets/station-signage.jpg";
import logoLight from "@/assets/yongeza-logo.webp.asset.json";
import logoDark from "@/assets/yongeza-logo-dark.png.asset.json";

const SITE_URL = "https://yongezacapital.com";
const OG_IMAGE =
  "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/0e5d3f58-1296-4c86-b788-1d73da3bd3a1/id-preview-73af5b52--cd5360aa-06e7-4908-b6c4-15d304d6dd60.lovable.app-1785317969603.png";
const HOME_TITLE = "Yongeza | Africa's E-Mobility Infrastructure Partner";
const HOME_DESCRIPTION =
  "Yongeza manages battery-swap infrastructure for electric two-wheeler OEMs and fleet operators across Uganda — sites, staff, uptime, and energy.";

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Yongeza Capital",
  url: SITE_URL,
  logo: `${SITE_URL}/favicon.jpg`,
  description: HOME_DESCRIPTION,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Ghats Complex, Plot 75, Next to Chint Centre, Jinja Road",
    addressLocality: "Kampala",
    addressCountry: "UG",
  },
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: "+256326901601",
      contactType: "technical support",
      email: "info@yongezacapital.com",
    },
    {
      "@type": "ContactPoint",
      telephone: "+256326901602",
      contactType: "customer service",
      email: "info@yongezacapital.com",
    },
  ],
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Yongeza Capital",
  image: OG_IMAGE,
  url: SITE_URL,
  telephone: "+256326901602",
  email: "info@yongezacapital.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Ghats Complex, Plot 75, Next to Chint Centre, Jinja Road",
    addressLocality: "Kampala",
    addressCountry: "UG",
  },
  areaServed: ["Kampala", "Masaka", "Mbarara", "Jinja"],
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: HOME_TITLE },
      { name: "description", content: HOME_DESCRIPTION },
      { property: "og:title", content: HOME_TITLE },
      { property: "og:description", content: HOME_DESCRIPTION },
      { property: "og:url", content: `${SITE_URL}/` },
      { property: "og:image", content: OG_IMAGE },
      { name: "twitter:title", content: HOME_TITLE },
      { name: "twitter:description", content: HOME_DESCRIPTION },
      { name: "twitter:image", content: OG_IMAGE },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/` }],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(organizationSchema) },
      { type: "application/ld+json", children: JSON.stringify(localBusinessSchema) },
    ],
  }),
  component: Home,
});

const stats = [
  { value: "50", suffix: "+", label: "Active swap stations" },
  { value: "95", suffix: "%", label: "Avg station uptime" },
  { value: "3,500", suffix: "", label: "Unique EV swaps / month" },
  { value: "<2", suffix: "min", label: "Average swap time" },
];

const partnership = [
  {
    icon: Search,
    title: "Locate & secure the best sites",
    body: "We identify high-traffic locations evaluated on rider density, grid reliability, and lease terms — specialised local knowledge built over 50+ deployments, impossible to replicate without years on the ground.",
    outcome: "Your bikes deploy into pre-qualified, high-utilisation locations",
  },
  {
    icon: FileText,
    title: "Sign & manage property leases",
    body: "Every lease is between the landlord and Yongeza — not you. Zero real-estate risk, security deposits, or administrative overhead on your balance sheet. On exit, you remove your batteries; we keep the site.",
    outcome: "Zero balance-sheet exposure on real estate",
  },
  {
    icon: Users,
    title: "Staff, operate & grow swap volume",
    body: "We build out each site, staff it with trained attendants, and drive swap frequency through rider education and on-site bike sales — a ready-made distribution channel that costs you nothing upfront.",
    outcome: "More swaps, more revenue — no ops burden on you",
  },
  {
    icon: Zap,
    title: "Cut energy costs through innovation",
    body: "Energy is the largest cost driver at any swap site. We deploy telecom-heritage grid optimisation, demand management, and on-site energy generation to protect margins for both sides of the partnership.",
    outcome: "Improved swap economics, shared cost savings",
  },
  {
    icon: Activity,
    title: "Improve site utilisation",
    body: "Our multi-OEM model, targeted rider acquisition, and professional station management all work together to raise swap frequency per site. Higher utilisation means better unit economics for every partner.",
    outcome: "More revenue per station, shared across partners",
  },
];

const advantages = [
  {
    icon: MapPin,
    title: "Prime sites, pre-qualified",
    body: "Every Yongeza site is evaluated for rider traffic, grid reliability, and lease terms before a single shilling is committed. You get a network that works from day one — not a lease negotiation that takes months.",
    pill: "50+ live sites validated",
  },
  {
    icon: ShieldCheck,
    title: "Industry-leading uptime",
    body: "Uptime-first is a discipline inherited from telecoms infrastructure management. Our Network Operations Centre monitors every station in real time, with field technicians dispatched the same day.",
    pill: "95%+ uptime across the network",
  },
  {
    icon: Leaf,
    title: "Energy optimisation built in",
    body: "We manage grid procurement, demand load, and on-site energy generation — reducing per-swap energy costs and protecting margins across every partnership.",
    pill: "Energy costs actively optimised",
  },
  {
    icon: Building2,
    title: "Zero balance-sheet exposure",
    body: "Leases are signed by Yongeza. Station capex is ours to carry. You deploy batteries and grow swap revenue — without a single property liability on your books.",
    pill: "No deposits. No landlord liability.",
  },
  {
    icon: LineChart,
    title: "A distribution channel, not just a site",
    body: "Yongeza attendants are trained to identify upgrade opportunities and generate warm bike-sales leads. Our stations are a customer touchpoint at no extra cost.",
    pill: "3,500+ unique EV swaps / month",
  },
  {
    icon: Radio,
    title: "Real-time operational data",
    body: "Live NOC monitoring, swap-volume analytics, station-level performance, and battery-health tracking are available through API. Decisions on data, not estimates.",
    pill: "Every swap digitally recorded",
  },
];

const parallel = [
  ["Mobile network operators", "E-bike OEMs & fleet operators"],
  ["Cell towers", "Battery swap stations"],
  ["Neutral tower company", "Yongeza"],
  ["Tower lease management", "Swap-site property management"],
];

const values = [
  {
    n: "1",
    title: "Riders First",
    body: "We put riders at the centre of everything — serving every customer with care, speed, and genuine respect.",
  },
  {
    n: "2",
    title: "Zero-Tolerance Integrity",
    body: "We do the right thing, every time — no bribery, no exceptions, no compromises on honesty or accountability.",
  },
  {
    n: "3",
    title: "Excellence Through Accountability",
    body: "We set the bar high, deliver first-pass quality, and take ownership of every outcome and commitment.",
  },
  {
    n: "4",
    title: "Drive Bold Solutions",
    body: "We innovate boldly, embrace calculated risk, and find creative solutions built for real African conditions.",
  },
  {
    n: "5",
    title: "Team Power",
    body: "We collaborate openly, share direct feedback with respect, and achieve more together than any of us could alone.",
  },
];

const team = [
  {
    name: "Collin Mugisha",
    role: "CEO & Founder",
    image: collinPhoto,
    body: "Supply-chain expert with 25+ years of experience, including leadership roles at leading telecom infrastructure and energy companies across Africa. MSc Procurement & Supply Chain; BSc Quantitative Economics.",
  },
  {
    name: "Eng. Nelson Tashobya",
    role: "Co-Founder",
    image: nelsonPhoto,
    body: "20+ years of experience in energy and telecommunications across Africa. Prior experience from Airtel, MTN, Ericsson, American Tower Corporation and Polarium Energy AB.\nB.Sc. Electrical & M.Sc. Telecommunications and PhD Candidate (Distribution power grids)",
  },
  {
    name: "Julian R. Katembwe",
    role: "Growth Director & Co-Founder",
    image: julianPhoto,
    body: "Leads expansion and financial operations. Prior experience with Vivo Energy, KCB, and JP Morgan Chase. MSc Finance; BBA.",
  },
  {
    name: "Derrick Taremwa, CFA",
    role: "Investment Director & Co-Founder",
    image: derrickPhoto,
    body: "Manages fundraising and investments. Also Investment Manager for Africa at ADA, specialising in microfinance and fintech. BSc Economics; CFA.",
  },
  {
    name: "John Wavamunno, ACCA",
    role: "CFO & Co-Founder",
    image: johnPhoto,
    body: "Oversees finance and budgeting. Group FP&A Manager at Abacus Pharma; prior telecom infrastructure experience. ACCA; BSc Electrical & Electronics Engineering.",
  },
];

const impact = [
  {
    value: "1,260",
    suffix: "+",
    label: "tonnes CO₂ avoided annually at current scale",
    note: "Growing with every new station",
  },
  {
    value: "20",
    suffix: "%",
    label: "average income increase for riders vs petrol",
    note: "Lower cost, less maintenance",
  },
  {
    value: "30",
    suffix: "+",
    label: "direct jobs created across the station network",
    note: "1–2 permanent positions per site",
  },
  {
    value: "5",
    suffix: "",
    label: "UN SDGs directly supported by operations",
    note: "SDG 7 · 8 · 9 · 11 · 13",
  },
];

function Home() {
  return (
    <div id="top" className="min-h-screen bg-white text-ink">
      <Header />
      <main>
        <Hero />
        <Partnership />
        <SharedInfrastructure />
        <Advantages />
        <Parallel />
        <Purpose />
        <Network />
        <Team />
        <Impact />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}

function Logo({ inverse = false }: { inverse?: boolean }) {
  const src = inverse ? logoDark.url : logoLight.url;
  return (
    <a href="#top" aria-label="Yongeza home" className="inline-flex items-center">
      <img src={src} alt="Yongeza Capital logo" className="h-21 w-auto sm:h-24" />
    </a>
  );
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#E3EAE5] bg-white/90 backdrop-blur-xl">
      <div className="mx-auto flex h-24 max-w-[1280px] items-center justify-between px-5 sm:h-28 sm:px-10">
        <Logo />

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
          <div className="group relative">
            <a
              href="#top"
              className="inline-flex items-center gap-1 rounded-full px-4 py-2 text-[14.5px] font-medium text-[#4A5751] transition hover:bg-[#EBF9E3] hover:text-ink"
            >
              Home
              <ChevronDown className="h-4 w-4 transition group-hover:rotate-180" />
            </a>
            <div className="invisible absolute left-0 top-full w-64 translate-y-1 rounded-xl border border-[#E3EAE5] bg-white p-2 opacity-0 shadow-[0_18px_48px_rgba(23,34,27,.14)] transition group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
              {[
                ["How it works", "#partnership"],
                ["Multi-OEM model", "#colocation"],
                ["Why partners choose us", "#benefits"],
                ["The telecom parallel", "#analogy"],
                ["Mission & values", "#purpose"],
                ["Our network", "#network"],
                ["Our team", "#team"],
              ].map(([label, href]) => (
                <a
                  key={label}
                  href={href}
                  className="block rounded-md px-3 py-2.5 text-sm font-medium text-[#4A5751] transition hover:bg-[#EBF9E3] hover:text-eco"
                >
                  {label}
                </a>
              ))}
            </div>
          </div>
          <div className="group relative">
            <a
              href="/impact"
              className="inline-flex items-center gap-1 rounded-full px-4 py-2 text-[14.5px] font-medium text-[#4A5751] transition hover:bg-[#EBF9E3] hover:text-ink"
            >
              Our Impact
              <ChevronDown className="h-4 w-4 transition group-hover:rotate-180" />
            </a>
            <div className="invisible absolute left-0 top-full w-72 translate-y-1 rounded-xl border border-[#E3EAE5] bg-white p-2 opacity-0 shadow-[0_18px_48px_rgba(23,34,27,.14)] transition group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
              {[
                ["Impact at a glance", "/impact#impact-glance"],
                ["Climate action", "/impact#impact-climate"],
                ["How every swap cuts carbon", "/impact#impact-mechanism"],
                ["Rider livelihoods", "/impact#impact-livelihoods"],
                ["UN Sustainable Development Goals", "/impact#impact-sdgs"],
                ["Transparency & reporting", "/impact#impact-transparency"],
              ].map(([label, href]) => (
                <a
                  key={label}
                  href={href}
                  className="block rounded-md px-3 py-2.5 text-sm font-medium text-[#4A5751] transition hover:bg-[#EBF9E3] hover:text-eco"
                >
                  {label}
                </a>
              ))}
            </div>
          </div>
          <a
            href="/news"
            className="rounded-full px-4 py-2 text-[14.5px] font-medium text-[#4A5751] transition hover:bg-[#EBF9E3] hover:text-ink"
          >
            News
          </a>
          <a
            href="#team"
            className="rounded-full px-4 py-2 text-[14.5px] font-medium text-[#4A5751] transition hover:bg-[#EBF9E3] hover:text-ink"
          >
            About Us
          </a>
          <a
            href="#contact"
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
              ["Home", "#top"],
              ["How it works", "#partnership"],
              ["Multi-OEM model", "#colocation"],
              ["Our network", "#network"],
              ["Our team", "#team"],
              ["Our impact", "/impact"],
              ["News", "/news"],
              ["Contact us", "#contact"],
            ].map(([label, href]) => (
              <a
                key={label}
                href={href}
                onClick={closeMenu}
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

function Hero() {
  return (
    <section className="relative flex min-h-[calc(100svh-96px)] items-center overflow-hidden sm:min-h-[calc(100svh-112px)] lg:min-h-[88vh]">
      <div className="absolute inset-0">
        <img
          src={heroImg}
          alt="Boda rider at a Yongeza swap station in Nateete, Kampala"
          className="h-full w-full object-cover object-[62%_center]"
          width={1260}
          height={720}
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(8,28,16,.84)_0%,rgba(8,28,16,.54)_45%,rgba(8,28,16,.12)_100%)]" />
      </div>

      <div className="relative mx-auto flex w-full max-w-[1200px] flex-col px-5 py-16 sm:px-10 lg:py-20">
        <div className="max-w-[690px]">
          <span className="inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-[11px] font-semibold uppercase tracking-[.1em] text-white backdrop-blur-md sm:text-xs">
            <span className="hero-pulse h-2 w-2 rounded-full bg-lime" />
            E-mobility infrastructure · Uganda
          </span>
          <h1 className="mt-7 max-w-[16ch] text-[clamp(2.45rem,5.4vw,4.25rem)] font-bold leading-[1.04] tracking-[-.02em] text-white">
            Sell more bikes.
            <br />
            Make more swaps.
            <br />
            <span className="text-lime">Never be a landlord.</span>
          </h1>
          <p className="mt-6 max-w-[46ch] text-[clamp(1rem,1.5vw,1.18rem)] leading-[1.7] text-white/80">
            Yongeza manages swap-station infrastructure for electric two-wheeler OEMs and fleet
            operators across Uganda. We secure the sites, staff the stations, and handle every
            operational detail — so you can focus on deploying bikes and growing your network.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="#partnership" variant="primary">
              How it works <ArrowRight className="h-[18px] w-[18px]" />
            </ButtonLink>
            <ButtonLink href="/impact" variant="outline">
              Our impact
            </ButtonLink>
            <ButtonLink href="#contact" variant="outline">
              Contact us
            </ButtonLink>
          </div>
        </div>

        <div className="mt-10 grid overflow-hidden rounded-2xl border border-white/20 bg-white/15 backdrop-blur-xl sm:grid-cols-2 lg:absolute lg:bottom-12 lg:right-10 lg:mt-0 lg:w-[440px]">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="border-b border-white/10 bg-[#0B2E16]/60 p-5 sm:p-6 lg:p-7 odd:border-r last:border-b-0 sm:[&:nth-child(3)]:border-b-0"
            >
              <div className="text-[2rem] font-bold leading-none tracking-tight text-white">
                {stat.value}
                <sup className="ml-1 text-base font-semibold text-lime">{stat.suffix}</sup>
              </div>
              <div className="mt-2 text-xs leading-snug text-white/60">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ButtonLink({
  href,
  variant,
  children,
}: {
  href: string;
  variant: "primary" | "outline" | "dark" | "ghost";
  children: ReactNode;
}) {
  const styles = {
    primary: "bg-lime text-ink hover:bg-[#8FA424] hover:shadow-[0_8px_28px_rgba(170,194,44,.34)]",
    outline:
      "border border-white/40 bg-transparent text-white hover:border-white hover:bg-white/10",
    dark: "bg-ink text-white hover:bg-[#26342b]",
    ghost: "border border-ink/30 bg-transparent text-ink hover:border-ink hover:bg-ink/5",
  };

  return (
    <a
      href={href}
      className={`inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-[15px] font-semibold transition hover:-translate-y-px ${styles[variant]}`}
    >
      {children}
    </a>
  );
}

function Eyebrow({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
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

function SectionHeading({
  eyebrow,
  title,
  intro,
  dark = false,
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: string;
  dark?: boolean;
}) {
  return (
    <div>
      <Eyebrow dark={dark}>{eyebrow}</Eyebrow>
      <h2
        className={`mt-[18px] max-w-[20ch] text-[clamp(1.9rem,3.6vw,2.75rem)] font-bold leading-[1.12] ${
          dark ? "text-white" : "text-ink"
        }`}
      >
        {title}
      </h2>
      {intro && (
        <p
          className={`mt-[18px] max-w-[60ch] text-[17px] leading-[1.75] ${
            dark ? "text-white/65" : "text-[#4A5751]"
          }`}
        >
          {intro}
        </p>
      )}
    </div>
  );
}

function Partnership() {
  return (
    <section
      id="partnership"
      className="scroll-mt-24 px-5 pt-20 pb-16 sm:scroll-mt-28 sm:px-10 sm:pt-24 md:pt-32 md:pb-24"
    >
      <div className="mx-auto max-w-[1200px]">
        <SectionHeading
          eyebrow="The partnership model"
          title={
            <>
              Five things we do so <span className="text-eco">you never have to</span>
            </>
          }
          intro="From site identification to daily operations, Yongeza manages the entire physical infrastructure layer — letting you focus exclusively on deploying bikes and growing your network."
        />

        <div className="mt-12 grid gap-[18px] md:grid-cols-2 lg:mt-14 lg:grid-cols-3">
          {partnership.map((item, index) => (
            <article
              key={item.title}
              className="group relative rounded-[20px] border border-[#E3EAE5] bg-white px-7 py-8 transition duration-200 hover:-translate-y-1 hover:border-lime hover:shadow-[0_6px_22px_rgba(23,34,27,.09)]"
            >
              <span className="absolute right-7 top-6 text-sm font-bold text-[#6B7A72]">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div className="grid h-[46px] w-[46px] place-items-center rounded-xl bg-[#EBF9E3] text-eco">
                <item.icon className="h-[23px] w-[23px]" strokeWidth={1.7} />
              </div>
              <h3 className="mt-[18px] text-lg font-bold">{item.title}</h3>
              <p className="mt-2.5 text-[14.5px] leading-[1.65] text-[#4A5751]">{item.body}</p>
              <span className="mt-4 block border-t border-[#E3EAE5] pt-3 text-[13px] font-medium text-eco">
                {item.outcome}
              </span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function SharedInfrastructure() {
  const differences = [
    {
      title: "Denser networks, faster",
      body: "Shared infrastructure lets more swap stations be deployed in high-demand corridors than any single OEM could justify alone — shorter rider travel time, higher daily swap frequency, better revenue for every partner.",
    },
    {
      title: "Discounted rates for co-location partners",
      body: "OEMs that co-locate at shared Yongeza sites receive discounted rental and energy rates. The more partners sharing infrastructure, the lower the fixed cost per OEM.",
    },
    {
      title: 'Different from "interoperability"',
      body: "Interoperability is a technology claim. Yongeza's model is an infrastructure claim — a single physical site, professionally managed, serving multiple OEM fleets.",
    },
  ];

  return (
    <section
      id="colocation"
      className="scroll-mt-24 bg-[#F2FFF7] px-5 py-16 sm:scroll-mt-28 sm:px-10 md:py-24"
    >
      <div className="mx-auto max-w-[1200px]">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
          <SectionHeading
            eyebrow="Multi-OEM infrastructure"
            title={
              <>
                Shared sites. <span className="text-eco">Better economics for everyone.</span>
              </>
            }
            intro="Yongeza operates shared swap-station infrastructure — purpose-built to serve multiple OEMs at the same site. This isn't interoperability. It's a fundamentally different infrastructure model that changes the economics of every site."
          />

          <div className="space-y-3.5">
            {differences.map((item) => (
              <article
                key={item.title}
                className="rounded-xl border border-[#E3EAE5] bg-white px-6 py-5"
              >
                <h3 className="flex items-center gap-2.5 text-[15.5px] font-bold">
                  <span className="h-2 w-2 shrink-0 rounded-full bg-lime" />
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-[1.65] text-[#4A5751]">{item.body}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="mt-9 overflow-hidden rounded-[28px] bg-[#0E3F1E] text-white">
          <div className="grid lg:grid-cols-[1.05fr_.95fr] lg:items-stretch">
            <div className="p-7 sm:p-10">
              <h3 className="text-2xl font-bold">The co-location advantage</h3>
              <p className="mt-2 max-w-lg text-[13.5px] leading-relaxed text-white/70">
                Indicative figures based on current network operations. Actual results vary by
                location and OEM fleet size.
              </p>

              <div className="mt-6 grid grid-cols-2 gap-3.5">
                <div className="rounded-xl border border-white/10 bg-white/[.06] p-5">
                  <div className="text-[11px] font-bold uppercase tracking-[.07em] text-white/70">
                    Single-OEM site
                  </div>
                  <div className="mt-2 text-[2rem] font-bold">~40</div>
                  <div className="text-xs text-white/70">avg daily swaps</div>
                </div>
                <div className="rounded-xl border border-lime/35 bg-lime/[.14] p-5">
                  <div className="text-[11px] font-bold uppercase tracking-[.07em] text-lime">
                    Multi-OEM site
                  </div>
                  <div className="mt-2 text-[2rem] font-bold">90+</div>
                  <div className="text-xs text-white/70">avg daily swaps</div>
                </div>
              </div>

              <dl className="mt-6">
                {[
                  ["Fixed cost per OEM", "↓ 33–50%"],
                  ["Revenue streams per site", "2–3×"],
                  ["Site revenue uplift", "+40–60%"],
                  ["OEM rental rate", "Discounted"],
                ].map(([label, value]) => (
                  <div
                    key={label}
                    className="flex items-center justify-between border-b border-white/10 py-3 text-[13.5px] last:border-0"
                  >
                    <dt className="text-white/60">{label}</dt>
                    <dd className="font-semibold text-lime">{value}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-5 text-xs italic leading-relaxed text-white/65">
                Infrastructure costs shared. Swap revenue earned independently. Each OEM's battery
                data and rider relationships remain entirely theirs.
              </p>
            </div>

            <div className="min-h-[340px]">
              <img
                src={stationRender}
                alt="Render of a Yongeza multi-bay swap station with solar canopy and charging racks"
                className="h-full w-full object-cover"
                width={1400}
                height={1000}
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Advantages() {
  return (
    <section id="benefits" className="scroll-mt-24 px-5 py-16 sm:scroll-mt-28 sm:px-10 md:py-24">
      <div className="mx-auto max-w-[1200px]">
        <SectionHeading
          eyebrow="Why partners choose Yongeza"
          title={
            <>
              Everything you need. <span className="text-eco">Nothing you don't.</span>
            </>
          }
          intro="Whether you're an OEM deploying at scale or a fleet operator entering a new market, Yongeza removes the operational complexity that slows your growth and consumes your capital."
        />

        <div className="mt-12 grid gap-[18px] md:grid-cols-2 lg:mt-14 lg:grid-cols-3">
          {advantages.map((item) => (
            <article
              key={item.title}
              className="rounded-[20px] border border-[#E3EAE5] bg-[#F7FBF4] p-7 transition duration-200 hover:-translate-y-1 hover:border-lime hover:bg-white hover:shadow-[0_6px_22px_rgba(23,34,27,.09)]"
            >
              <div className="grid h-[46px] w-[46px] place-items-center rounded-xl bg-[#EBF9E3] text-eco">
                <item.icon className="h-[23px] w-[23px]" strokeWidth={1.7} />
              </div>
              <h3 className="mt-[18px] text-[17px] font-bold">{item.title}</h3>
              <p className="mt-2 text-sm leading-[1.65] text-[#4A5751]">{item.body}</p>
              <span className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-[#D5EFB7] bg-[#EBF9E3] px-3 py-1.5 text-xs font-semibold text-[#145A2B]">
                <CheckCircle2 className="h-3.5 w-3.5" />
                {item.pill}
              </span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Parallel() {
  return (
    <section
      id="analogy"
      className="scroll-mt-24 bg-[#F7FBF4] px-5 py-16 sm:scroll-mt-28 sm:px-10 md:py-24"
    >
      <div className="mx-auto max-w-[1200px] rounded-[28px] bg-[#0E3F1E] p-7 text-white sm:p-10 lg:p-14">
        <div className="grid gap-10 lg:grid-cols-[1.05fr_.95fr] lg:items-center lg:gap-14">
          <div>
            <Eyebrow dark>The structural parallel</Eyebrow>
            <p className="mt-5 text-[clamp(1.15rem,1.9vw,1.45rem)] font-medium leading-[1.55]">
              When mobile telecoms launched in the 1990s, every operator built their own towers. A
              neutral tower company stepped in to own and manage all the infrastructure — and every
              operator gained the freedom to scale faster.
            </p>
            <p className="mt-4 text-sm leading-[1.7] text-white/70">
              The same structural opportunity exists in African e-mobility.{" "}
              <span className="font-semibold text-lime">
                Yongeza is building the infrastructure layer that every OEM needs — but none should
                own.
              </span>
            </p>
          </div>

          <div className="overflow-hidden rounded-xl border border-white/10">
            <div className="grid grid-cols-2 bg-white/[.08] text-xs font-bold uppercase tracking-wider">
              <div className="p-4 text-lime">Telecoms (1990s)</div>
              <div className="p-4 text-lime">E-mobility (today)</div>
            </div>
            {parallel.map(([telecom, mobility]) => (
              <div key={telecom} className="grid grid-cols-2 border-t border-white/10 text-sm">
                <div className="p-4 text-white/70">{telecom}</div>
                <div className="p-4 font-semibold text-white">{mobility}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Purpose() {
  return (
    <section
      id="purpose"
      className="scroll-mt-24 bg-[#0E3F1E] px-5 py-16 sm:scroll-mt-28 sm:px-10 md:py-24"
    >
      <div className="mx-auto max-w-[1200px]">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <SectionHeading eyebrow="Our purpose" title="Mission, vision & values" dark />
            <div className="mt-10 space-y-7">
              <div>
                <div className="text-[11px] font-bold uppercase tracking-[.13em] text-lime">
                  Mission
                </div>
                <p className="mt-2 text-[clamp(1.2rem,1.9vw,1.45rem)] font-semibold leading-[1.4] text-white">
                  Accelerating Africa's electric-mobility revolution.
                </p>
              </div>
              <div>
                <div className="text-[11px] font-bold uppercase tracking-[.13em] text-lime">
                  Vision
                </div>
                <p className="mt-2 text-[clamp(1.2rem,1.9vw,1.45rem)] font-semibold leading-[1.4] text-white">
                  Unlock smart and sustainable mobility solutions to drive Africa into her empowered
                  future.
                </p>
              </div>
              <p className="max-w-md text-[14.5px] leading-[1.7] text-white/70">
                We're building Africa's sustainable mobility future — one swap, one ride, one
                community at a time. Our values guide how we work, who we hire, and how we serve
                every day.
              </p>
            </div>
          </div>

          <div className="relative aspect-video overflow-hidden rounded-[28px] bg-black shadow-2xl shadow-black/20 lg:self-center">
            <iframe
              src="https://www.youtube.com/embed/yJFxWcjlXPI?rel=0"
              title="Collin Mugisha, CEO and Founder of Yongeza, on Yongeza's mission"
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
              className="absolute inset-0 h-full w-full border-0"
            />
          </div>
        </div>

        <div className="mt-12 text-[11px] font-bold uppercase tracking-[.13em] text-white/65">
          Our values
        </div>
        <div className="mt-5 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-5">
          {values.map((value) => (
            <article
              key={value.n}
              className="rounded-[20px] border border-white/10 bg-white/[.04] p-5 transition hover:border-lime/40 hover:bg-white/[.06]"
            >
              <span className="grid h-[30px] w-[30px] place-items-center rounded-lg bg-lime/15 text-sm font-bold text-lime">
                {value.n}
              </span>
              <h3 className="mt-3.5 text-[14.5px] font-bold leading-tight text-white">
                {value.title}
              </h3>
              <p className="mt-2 text-[12.5px] leading-[1.6] text-white/70">{value.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Network() {
  return (
    <section
      id="network"
      className="scroll-mt-24 bg-[#EBF9E3] px-5 py-16 sm:scroll-mt-28 sm:px-10 md:py-24"
    >
      <div className="mx-auto max-w-[1200px]">
        <SectionHeading
          eyebrow="Our network"
          title={
            <>
              Swap stations <span className="text-eco">across Uganda.</span>
            </>
          }
          intro="Our growing network spans Kampala, Masaka, Lyantonde, Mbarara, Jinja, and beyond — with new sites added as we expand across East Africa."
        />

        <div className="mt-10 grid gap-8 lg:grid-cols-[1.08fr_.92fr] lg:items-stretch lg:gap-10">
          <div className="relative min-h-[400px] overflow-hidden rounded-[28px] border border-[#C9D6CD] bg-white lg:min-h-[520px]">
            <iframe
              src="https://www.google.com/maps/d/embed?mid=1B1qPG-1luH6vlYjOeIdEPL-Y2fLdrtw&ehbc=2E312F"
              title="Yongeza battery-swap station locations across Uganda"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className="absolute inset-0 h-full w-full border-0"
            />
            <div className="pointer-events-none absolute bottom-5 left-5 flex items-center gap-2 rounded-full bg-[#0E3F1E] px-4 py-2 text-xs font-medium text-white shadow-lg">
              <MapPin className="h-3.5 w-3.5 text-lime" />
              50+ active stations
            </div>
          </div>

          <div className="flex flex-col justify-center">
            <h3 className="text-2xl font-bold">Focused on Kampala — growing nationwide</h3>
            <p className="mt-3 text-[15px] leading-[1.7] text-[#4A5751]">
              Our densest cluster of swap stations is in Kampala, with active sites in Masaka,
              Lyantonde, Mbarara and Jinja and new locations added as we expand across Uganda.
            </p>
            <div className="mt-6 space-y-2.5">
              {[
                ["Kampala", "Primary network"],
                ["Masaka", "Active"],
                ["Lyantonde", "Active"],
                ["Mbarara", "Active"],
                ["Jinja", "Active"],
              ].map(([city, status]) => (
                <div
                  key={city}
                  className="flex items-center justify-between rounded-xl border border-[#E3EAE5] bg-white px-4 py-3.5 text-sm"
                >
                  <span className="flex items-center gap-2.5 font-semibold">
                    <MapPin className="h-4 w-4 text-eco" />
                    {city}
                  </span>
                  <span className="text-xs text-[#4A5751]">{status}</span>
                </div>
              ))}
            </div>
            <a
              href="https://www.google.com/maps/d/viewer?mid=1B1qPG-1luH6vlYjOeIdEPL-Y2fLdrtw"
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex items-center gap-2 self-start rounded-full bg-eco px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#145A2B]"
            >
              Open full interactive map <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Team() {
  return (
    <section id="team" className="scroll-mt-24 px-5 py-16 sm:scroll-mt-28 sm:px-10 md:py-24">
      <div className="mx-auto max-w-[1200px]">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
          <SectionHeading
            eyebrow="Who we are"
            title="Built by people who've done this before"
            intro="The Yongeza founding team brings a combined 30+ years of distributed-infrastructure experience across Africa — built at leading telecom infrastructure, energy, and financial-services companies. That operational depth translates directly into how we run our swap-station network today."
          />
          <div className="aspect-[4/3] overflow-hidden rounded-[28px] shadow-[0_6px_22px_rgba(23,34,27,.09)]">
            <img
              src={stationSignage}
              alt="Yongeza Smart Energy Network station signage in Nateete, Kampala"
              className="h-full w-full object-cover"
              width={1100}
              height={733}
              loading="lazy"
            />
          </div>
        </div>

        <div className="mt-11 grid gap-[18px] md:grid-cols-2 lg:grid-cols-3">
          {team.map((member) => (
            <article
              key={member.name}
              className="rounded-[20px] border border-[#E3EAE5] bg-white p-6 transition hover:border-lime hover:shadow-[0_6px_22px_rgba(23,34,27,.09)]"
            >
              <img
                src={member.image}
                alt={member.name}
                className="h-16 w-16 rounded-full border-2 border-[#D5EFB7] object-cover"
                width={180}
                height={180}
                loading="lazy"
              />
              <h3 className="mt-4 text-base font-semibold">{member.name}</h3>
              <p className="mt-1 text-[11.5px] font-semibold uppercase tracking-[.05em] text-eco">
                {member.role}
              </p>
              <p className="mt-3 text-[13.5px] leading-[1.65] whitespace-pre-line text-[#4A5751]">
                {member.body}
              </p>
              <a
                href="https://www.linkedin.com/company/yongeza-capital/"
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex items-center gap-2 text-[13px] font-semibold text-eco hover:text-[#145A2B]"
                aria-label={`View ${member.name} on LinkedIn`}
              >
                <Linkedin className="h-4 w-4 fill-current" /> LinkedIn
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Impact() {
  return (
    <section
      id="impact"
      className="scroll-mt-24 bg-[#0E3F1E] px-5 py-16 text-white sm:scroll-mt-28 sm:px-10 md:py-24"
    >
      <div className="mx-auto max-w-[1200px]">
        <SectionHeading
          eyebrow="Why it matters"
          title={
            <>
              Every swap is a vote for{" "}
              <span className="text-lime">cleaner air and better livelihoods</span>
            </>
          }
          dark
        />
        <p className="mt-6 max-w-[64ch] text-[17px] leading-[1.75] text-white/70">
          Kampala's air pollution runs{" "}
          <strong className="font-semibold text-white">5–7× above WHO safe levels</strong>. Every
          rider who switches from petrol to electric eliminates{" "}
          <strong className="font-semibold text-white">120 kg of CO₂ per year</strong>. Yongeza's
          infrastructure is how that transition happens — commercially, at scale, across East
          Africa.
        </p>

        <div className="mt-9 grid overflow-hidden rounded-[20px] bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {impact.map((item) => (
            <div
              key={item.label}
              className="border-b border-r border-white/10 bg-[#0E3F1E] p-7 text-center lg:py-9"
            >
              <div className="text-[clamp(2.1rem,3.4vw,2.9rem)] font-bold leading-none">
                {item.value}
                <sup className="ml-1 text-xl font-semibold text-lime">{item.suffix}</sup>
              </div>
              <p className="mt-2.5 text-[12.5px] leading-snug text-white/70">{item.label}</p>
              <p className="mt-1 text-[11.5px] text-lime">{item.note}</p>
            </div>
          ))}
        </div>

        <ButtonLink href="/impact" variant="outline">
          See the full impact <ArrowRight className="h-4 w-4" />
        </ButtonLink>
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section
      id="contact"
      className="scroll-mt-24 bg-lime px-5 py-16 text-center sm:scroll-mt-28 sm:px-10 md:py-24"
    >
      <div className="mx-auto max-w-[660px]">
        <h2 className="text-[clamp(2rem,4vw,3rem)] font-bold leading-[1.12] tracking-[-.02em] text-ink">
          Ready to expand your swap network?
        </h2>
        <p className="mx-auto mt-4 max-w-[50ch] text-[17px] leading-[1.7] text-ink/70">
          If you're deploying electric two-wheelers in East Africa, Yongeza is your infrastructure
          partner. We handle everything between you and the ground.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <ButtonLink href="mailto:info@yongezacapital.com" variant="dark">
            Start a conversation <ArrowRight className="h-4 w-4" />
          </ButtonLink>
          <ButtonLink href="tel:+256326901602" variant="ghost">
            Call reception
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}

function Footer() {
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
            <a href="#network" className="block hover:text-lime">
              Our Network
            </a>
            <a href="#team" className="block hover:text-lime">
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
