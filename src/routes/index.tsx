import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Search,
  FileText,
  Users,
  Zap,
  Activity,
  ArrowRight,
  MapPin,
  ShieldCheck,
  LineChart,
  Radio,
  Leaf,
  Menu,
} from "lucide-react";
import heroImg from "@/assets/hero-rider.jpg";
import logoLight from "@/assets/yongeza-logo.webp.asset.json";
import logoDark from "@/assets/yongeza-logo-dark.png.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Yongeza | Africa's E-Mobility Infrastructure Partner" },
      {
        name: "description",
        content:
          "Yongeza manages battery-swap infrastructure for electric two-wheeler OEMs and fleet operators across Uganda — sites, staff, uptime, and energy.",
      },
      {
        property: "og:title",
        content: "Yongeza | Africa's E-Mobility Infrastructure Partner",
      },
      {
        property: "og:description",
        content:
          "Sell more bikes. Make more swaps. Never be a landlord. Africa's first dedicated property manager for e-mobility swap infrastructure.",
      },
    ],
  }),
  component: Home,
});

const nav = [
  { label: "Home", href: "#top" },
  { label: "Our Impact", href: "#impact" },
  { label: "News", href: "#news" },
  { label: "Careers", href: "#careers" },
  { label: "Contact Us", href: "#contact" },
];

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
    body: "Every Yongeza site is evaluated for rider traffic, grid reliability, and lease terms before a single shilling is committed. You get a network that works from day one.",
    pill: "50+ live sites validated",
  },
  {
    icon: ShieldCheck,
    title: "Industry-leading uptime",
    body: "Uptime-first is a discipline inherited from telecoms infrastructure. Our NOC monitors every station in real time, with field techs dispatched same-day.",
    pill: "95%+ uptime across the network",
  },
  {
    icon: Leaf,
    title: "Energy optimisation built in",
    body: "We manage grid procurement, demand load, and on-site energy generation — reducing per-swap energy costs and protecting margins across every partnership.",
    pill: "Energy costs actively optimised",
  },
  {
    icon: ShieldCheck,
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
    body: "Live NOC monitoring, swap-volume analytics, station-level performance, and battery-health tracking available through API. Decisions on data, not estimates.",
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
    body: "Supply-chain expert with 25+ years, including leadership roles at leading telecom infrastructure and energy companies across Africa. MSc Procurement & Supply Chain; BSc Quantitative Economics.",
  },
  {
    name: "Eng. Nelson Tashobya",
    role: "CCO & Co-Founder",
    body: "Telecom infrastructure and power-systems specialist with 13+ years, including MTN Uganda and Ericsson. MSc Telecommunications Engineering.",
  },
  {
    name: "Julian R. Katembwe",
    role: "Growth Director & Co-Founder",
    body: "Leads expansion and financial operations. Prior experience with Vivo Energy, KCB, and JP Morgan Chase. MSc Finance; BBA.",
  },
  {
    name: "Derrick Taremwa, CFA",
    role: "Investment Director & Co-Founder",
    body: "Manages fundraising and investments. Also Investment Manager for Africa at ADA, specialising in microfinance and fintech. BSc Economics; CFA.",
  },
  {
    name: "John Wavamunno, ACCA",
    role: "CFO & Co-Founder",
    body: "Oversees finance and budgeting. Group FP&A Manager at Abacus Pharma; prior telecom infrastructure experience. ACCA; BSc Electrical & Electronics Engineering.",
  },
];

const impact = [
  { value: "1,260+", label: "tonnes CO₂ avoided annually at current scale", sub: "Growing with every new station" },
  { value: "20%", label: "average income increase for riders vs petrol", sub: "Lower cost, less maintenance" },
  { value: "30+", label: "direct jobs created across the station network", sub: "1–2 permanent positions per site" },
  { value: "5", label: "UN SDGs directly supported by operations", sub: "SDG 7 · 8 · 9 · 11 · 13" },
];

function Home() {
  return (
    <div id="top" className="min-h-screen bg-background text-foreground">
      <Header />
      <Hero />
      <Stats />
      <Partnership />
      <SharedInfra />
      <Advantages />
      <Parallel />
      <Values />
      <Team />
      <Impact />
      <CTA />
      <Footer />
    </div>
  );
}

function Logo({ light = false }: { light?: boolean }) {
  const src = light ? logoDark.url : logoLight.url;
  return (
    <a href="#top" className="flex items-center">
      <img src={src} alt="Yongeza" className="h-10 w-auto" />
    </a>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Logo />
        <nav className="hidden items-center gap-8 md:flex">
          {nav.map((n) => (
            <a
              key={n.label}
              href={n.href}
              className="text-sm font-medium text-foreground/80 transition hover:text-forest-deep"
            >
              {n.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="hidden rounded-full bg-lime px-5 py-2.5 text-sm font-semibold text-forest-deep transition hover:brightness-95 md:inline-flex"
          >
            Partner with us
          </a>
          <button className="rounded-md p-2 md:hidden" aria-label="Menu">
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={heroImg}
          alt="Rider at a Yongeza battery swap station in Kampala"
          className="h-full w-full object-cover"
          width={1920}
          height={1280}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-forest-deep/90 via-forest-deep/70 to-forest-deep/20" />
      </div>
      <div className="relative mx-auto grid max-w-7xl gap-16 px-6 py-24 md:py-36 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <span className="eyebrow eyebrow-dot rounded-full border border-lime/40 bg-forest-deep/40 px-3.5 py-1.5 text-lime">
            E-mobility infrastructure · Uganda
          </span>
          <h1 className="mt-6 text-5xl leading-[1.02] text-cream sm:text-6xl md:text-7xl">
            Sell more bikes.
            <br />
            Make more swaps.
            <br />
            <span className="text-lime">Never be a landlord.</span>
          </h1>
          <p className="mt-8 max-w-xl text-lg text-cream/85">
            Yongeza manages swap-station infrastructure for electric two-wheeler OEMs and fleet
            operators across Uganda. We secure the sites, staff the stations, and handle every
            operational detail — so you can focus on deploying bikes and growing your network.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <a
              href="#partnership"
              className="inline-flex items-center gap-2 rounded-full bg-lime px-6 py-3.5 text-sm font-semibold text-forest-deep transition hover:brightness-95"
            >
              How it works <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#impact"
              className="inline-flex items-center rounded-full border border-cream/30 px-6 py-3.5 text-sm font-semibold text-cream transition hover:bg-cream/10"
            >
              Our impact
            </a>
            <a
              href="#contact"
              className="inline-flex items-center rounded-full border border-cream/30 px-6 py-3.5 text-sm font-semibold text-cream transition hover:bg-cream/10"
            >
              Contact us
            </a>
          </div>
        </div>
      </div>
      <div className="relative z-10 mx-auto -mt-8 max-w-7xl px-6 pb-16">
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-cream/15 bg-cream/10 backdrop-blur-md md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="bg-forest-deep/70 p-6">
              <div className="flex items-baseline gap-1 text-cream">
                <span className="text-4xl font-black tracking-tight md:text-5xl">{s.value}</span>
                <span className="text-lime text-sm font-semibold">{s.suffix}</span>
              </div>
              <div className="mt-1 text-xs uppercase tracking-wider text-cream/70">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Stats() {
  return null;
}

function Section({
  id,
  eyebrow,
  title,
  intro,
  children,
  tone = "cream",
}: {
  id?: string;
  eyebrow: string;
  title: React.ReactNode;
  intro?: string;
  children: React.ReactNode;
  tone?: "cream" | "white" | "forest";
}) {
  const bg =
    tone === "forest"
      ? "bg-forest-deep text-cream"
      : tone === "white"
      ? "bg-card"
      : "bg-background";
  return (
    <section id={id} className={`${bg} py-24 md:py-32`}>
      <div className="mx-auto max-w-7xl px-6">
        <div className="max-w-3xl">
          <span className={`eyebrow eyebrow-dot ${tone === "forest" ? "text-lime" : ""}`}>
            {eyebrow}
          </span>
          <h2 className="mt-4 text-4xl leading-tight md:text-5xl">{title}</h2>
          {intro && (
            <p
              className={`mt-6 text-lg ${
                tone === "forest" ? "text-cream/80" : "text-muted-foreground"
              }`}
            >
              {intro}
            </p>
          )}
        </div>
        <div className="mt-14">{children}</div>
      </div>
    </section>
  );
}

function Partnership() {
  return (
    <Section
      id="partnership"
      eyebrow="The partnership model"
      title={
        <>
          Five things we do so{" "}
          <span className="text-forest">you never have to</span>
        </>
      }
      intro="From site identification to daily operations, Yongeza manages the entire physical infrastructure layer — letting you focus exclusively on deploying bikes and growing your network."
    >
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {partnership.map((p, i) => (
          <div
            key={p.title}
            className="group relative flex flex-col rounded-2xl border border-border bg-card p-7 transition hover:border-forest/40 hover:shadow-[0_20px_60px_-30px_rgba(20,60,30,0.35)]"
          >
            <div className="flex items-start justify-between">
              <div className="grid h-11 w-11 place-items-center rounded-lg bg-lime/25 text-forest-deep">
                <p.icon className="h-5 w-5" />
              </div>
              <span className="text-xs font-bold tracking-widest text-muted-foreground/60">
                {String(i + 1).padStart(2, "0")}
              </span>
            </div>
            <h3 className="mt-6 text-xl font-bold text-foreground">{p.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{p.body}</p>
            <div className="mt-6 border-t border-dashed border-border pt-4 text-sm font-semibold text-forest">
              {p.outcome}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

function SharedInfra() {
  return (
    <section className="bg-forest-deep py-24 text-cream md:py-32">
      <div className="mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <span className="eyebrow eyebrow-dot text-lime">Multi-OEM infrastructure</span>
          <h2 className="mt-4 text-4xl leading-tight md:text-5xl">
            Shared sites.
            <br />
            <span className="text-lime">Better economics for everyone.</span>
          </h2>
        </div>
        <div className="space-y-6 text-lg text-cream/80 lg:col-span-7">
          <p>
            Yongeza operates shared swap-station infrastructure — purpose-built to serve multiple
            OEMs at the same site. This isn't "interoperability." It's a fundamentally different
            infrastructure model that changes the economics of every site.
          </p>
          <p>
            When a site serves more than one OEM partner, fixed infrastructure costs are
            distributed — each OEM pays less, and site utilisation climbs. The station becomes more
            profitable for everyone as more bikes use it.
          </p>
          <div className="space-y-3.5">
            {[
              {
                title: "Denser networks, faster",
                body: "Shared infrastructure lets more swap stations be deployed in high-demand corridors than any single OEM could justify alone — shorter rider travel time, higher daily swap frequency, better revenue for every partner.",
              },
              {
                title: "Discounted rates for co-location partners",
                body: "OEMs that co-locate at shared Yongeza sites receive discounted rental and energy rates. The more partners sharing infrastructure, the lower the fixed cost per OEM — and the higher the total revenue at each site.",
              },
              {
                title: 'Different from "interoperability"',
                body: "Interoperability is a technology claim — batteries that talk to each other. Yongeza's model is an infrastructure claim — a single physical site, professionally managed, serving multiple OEM fleets. Only one of them reduces your fixed cost base.",
              },
            ].map((c) => (
              <div
                key={c.title}
                className="rounded-2xl border border-lime/20 bg-cream/5 p-6"
              >
                <h4 className="flex items-center gap-2.5 text-base font-semibold text-cream">
                  <span className="h-2 w-2 rounded-full bg-lime" />
                  {c.title}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-cream/75">{c.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto mt-16 max-w-7xl px-6">
        <div className="rounded-3xl border border-lime/15 bg-cream/[0.04] p-8 md:p-12">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <h3 className="text-2xl font-semibold text-cream md:text-3xl">
                The co-location advantage
              </h3>
              <p className="mt-2 text-sm text-cream/50">
                Indicative figures based on current network operations. Actual results vary by
                location and OEM fleet size.
              </p>

              <div className="mt-6 grid grid-cols-2 gap-3.5">
                <div className="rounded-xl border border-cream/10 bg-cream/[0.04] p-5">
                  <div className="text-[11px] font-bold uppercase tracking-widest text-cream/55">
                    Single-OEM site
                  </div>
                  <div className="mt-2 text-4xl font-bold text-cream">~40</div>
                  <div className="mt-1 text-xs text-cream/60">avg daily swaps</div>
                </div>
                <div className="rounded-xl border border-lime/35 bg-lime/[0.14] p-5">
                  <div className="text-[11px] font-bold uppercase tracking-widest text-lime">
                    Multi-OEM site
                  </div>
                  <div className="mt-2 text-4xl font-bold text-cream">90+</div>
                  <div className="mt-1 text-xs text-cream/70">avg daily swaps</div>
                </div>
              </div>

              <dl className="mt-6 divide-y divide-cream/10 border-y border-cream/10">
                {[
                  ["Fixed cost per OEM", "↓ 33–50%"],
                  ["Revenue streams per site", "2–3×"],
                  ["Site revenue uplift", "+40–60%"],
                  ["OEM rental rate", "Discounted"],
                ].map(([k, v]) => (
                  <div key={k} className="flex items-center justify-between py-3 text-sm">
                    <dt className="text-cream/70">{k}</dt>
                    <dd className="font-semibold text-lime">{v}</dd>
                  </div>
                ))}
              </dl>

              <p className="mt-5 text-xs leading-relaxed text-cream/55">
                Infrastructure costs shared. Swap revenue earned independently. Each OEM's battery
                data and rider relationships remain entirely theirs.
              </p>
            </div>

            <div className="relative hidden lg:block">
              <div className="aspect-square rounded-3xl border border-lime/20 bg-gradient-to-br from-lime/15 via-forest/40 to-forest-deep p-8">
                <div className="flex h-full flex-col justify-between">
                  <div className="grid grid-cols-3 gap-3">
                    {Array.from({ length: 9 }).map((_, i) => (
                      <div
                        key={i}
                        className={`aspect-square rounded-lg border ${i % 4 === 0 ? "border-lime/60 bg-lime/25" : "border-cream/15 bg-cream/[0.05]"}`}
                      />
                    ))}
                  </div>
                  <div className="text-right">
                    <div className="text-5xl font-bold text-lime">2×+</div>
                    <div className="mt-1 text-sm text-cream/70">utilisation per site</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Advantages() {
  return (
    <Section
      eyebrow="Why partners choose Yongeza"
      title={<>The infrastructure edge, engineered in.</>}
      intro="Six operational disciplines carried directly from telecoms into e-mobility."
    >
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {advantages.map((a) => (
          <div
            key={a.title}
            className="rounded-2xl border border-border bg-card p-7 transition hover:border-forest/30"
          >
            <div className="grid h-11 w-11 place-items-center rounded-lg bg-forest-deep text-lime">
              <a.icon className="h-5 w-5" />
            </div>
            <h3 className="mt-6 text-lg font-bold">{a.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{a.body}</p>
            <div className="mt-5 inline-flex items-center rounded-full bg-lime/25 px-3 py-1 text-xs font-semibold text-forest-deep">
              {a.pill}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

function Parallel() {
  return (
    <Section
      eyebrow="The structural parallel"
      title={
        <>
          What neutral tower companies did for telecom,{" "}
          <span className="text-forest">Yongeza does for e-mobility.</span>
        </>
      }
      intro="When mobile telecoms launched in the 1990s, every operator built their own towers. A neutral tower company stepped in to own and manage all the infrastructure — and every operator gained the freedom to scale faster, free up capital, and focus entirely on serving customers."
      tone="white"
    >
      <div className="overflow-hidden rounded-2xl border border-border">
        <div className="grid grid-cols-2 border-b border-border bg-secondary/50 text-xs font-bold uppercase tracking-widest">
          <div className="p-5 text-forest">Telecoms (1990s)</div>
          <div className="p-5 text-forest">E-mobility (Today)</div>
        </div>
        {parallel.map(([a, b], i) => (
          <div
            key={a}
            className={`grid grid-cols-2 ${
              i < parallel.length - 1 ? "border-b border-border" : ""
            }`}
          >
            <div className="p-5 text-muted-foreground">{a}</div>
            <div className="p-5 font-semibold text-forest-deep">{b}</div>
          </div>
        ))}
      </div>
    </Section>
  );
}

function Values() {
  return (
    <Section
      eyebrow="Our purpose"
      title={<>Mission, vision & values</>}
      tone="cream"
    >
      <div className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-5 space-y-8">
          <div className="rounded-2xl bg-forest-deep p-8 text-cream">
            <div className="text-lime text-xs font-bold uppercase tracking-widest">Mission</div>
            <p className="mt-3 text-2xl font-bold leading-snug">
              Accelerating Africa's electric-mobility revolution.
            </p>
          </div>
          <div className="rounded-2xl border border-border bg-card p-8">
            <div className="eyebrow eyebrow-dot">Vision</div>
            <p className="mt-3 text-xl font-bold leading-snug text-forest-deep">
              Unlock smart and sustainable mobility solutions to drive Africa into her empowered
              future.
            </p>
            <p className="mt-4 text-sm text-muted-foreground">
              We're building Africa's sustainable mobility future — one swap, one ride, one
              community at a time.
            </p>
          </div>
        </div>
        <div className="grid gap-4 lg:col-span-7">
          {values.map((v) => (
            <div
              key={v.n}
              className="flex items-start gap-5 rounded-xl border border-border bg-card p-6"
            >
              <div className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-lime text-forest-deep font-black">
                {v.n}
              </div>
              <div>
                <div className="text-base font-bold text-foreground">{v.title}</div>
                <p className="mt-1 text-sm text-muted-foreground">{v.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

function Team() {
  return (
    <Section
      eyebrow="Who we are"
      title={<>Built by people who've done this before.</>}
      intro="30+ combined years of distributed-infrastructure experience across Africa — built at leading telecom, energy, and financial-services companies. That depth translates into how we run our swap-station network today."
      tone="white"
    >
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {team.map((t) => (
          <div key={t.name} className="rounded-2xl border border-border bg-secondary/40 p-7">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-forest-deep text-lg font-black text-lime">
              {t.name
                .split(" ")
                .map((s) => s[0])
                .slice(0, 2)
                .join("")}
            </div>
            <h3 className="mt-5 text-lg font-bold text-foreground">{t.name}</h3>
            <div className="text-xs font-bold uppercase tracking-widest text-forest">{t.role}</div>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{t.body}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}

function Impact() {
  return (
    <Section
      id="impact"
      eyebrow="Why it matters"
      title={
        <>
          Every swap is a vote for{" "}
          <span className="text-forest">cleaner air and better livelihoods.</span>
        </>
      }
      intro="Kampala's air pollution runs 5–7× above WHO safe levels. Every rider who switches from petrol to electric eliminates 120 kg of CO₂ per year. Yongeza's infrastructure is how that transition happens — commercially, at scale, across East Africa."
    >
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {impact.map((i) => (
          <div
            key={i.label}
            className="rounded-2xl border border-forest/15 bg-lime/10 p-7"
          >
            <div className="text-4xl font-black text-forest-deep md:text-5xl">{i.value}</div>
            <div className="mt-3 text-sm font-semibold text-foreground">{i.label}</div>
            <div className="mt-1 text-xs text-muted-foreground">{i.sub}</div>
          </div>
        ))}
      </div>
    </Section>
  );
}

function CTA() {
  return (
    <section id="contact" className="bg-forest-deep py-24 text-cream md:py-32">
      <div className="mx-auto max-w-5xl px-6 text-center">
        <span className="eyebrow eyebrow-dot text-lime">Let's build</span>
        <h2 className="mt-4 text-4xl leading-tight md:text-6xl">
          Ready to expand your <span className="text-lime">swap network?</span>
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-cream/80">
          If you're deploying electric two-wheelers in East Africa, Yongeza is your infrastructure
          partner. We handle everything between you and the ground — so you can focus on what you
          do best.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <a
            href="mailto:info@yongezacapital.com"
            className="inline-flex items-center gap-2 rounded-full bg-lime px-7 py-3.5 text-sm font-semibold text-forest-deep transition hover:brightness-95"
          >
            Start a conversation <ArrowRight className="h-4 w-4" />
          </a>
          <a
            href="#"
            className="inline-flex items-center rounded-full border border-cream/30 px-7 py-3.5 text-sm font-semibold text-cream transition hover:bg-cream/10"
          >
            WhatsApp us
          </a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border bg-background py-16">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 md:grid-cols-3">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-sm text-muted-foreground">
            Africa's first dedicated property manager for e-mobility swap infrastructure.
          </p>
        </div>
        <div>
          <div className="text-xs font-bold uppercase tracking-widest text-forest">Company</div>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            <li><a href="#top" className="hover:text-forest-deep">Home</a></li>
            <li><a href="#impact" className="hover:text-forest-deep">Our Impact</a></li>
            <li><a href="#news" className="hover:text-forest-deep">News</a></li>
            <li><a href="#" className="hover:text-forest-deep">LinkedIn</a></li>
          </ul>
        </div>
        <div>
          <div className="text-xs font-bold uppercase tracking-widest text-forest">Get in touch</div>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            <li>info@yongezacapital.com</li>
            <li>NOC: +256 326 901 601</li>
            <li>Reception: +256 326 901 602</li>
            <li className="pt-2">Ghats Complex, Plot 75,<br />Next to Chint Centre, Jinja Road,<br />Kampala, Uganda</li>
          </ul>
        </div>
      </div>
      <div className="mx-auto mt-12 flex max-w-7xl flex-wrap items-center justify-between gap-3 px-6 text-xs text-muted-foreground">
        <span>© 2026 Yongeza Capital. Driving sustainable change in urban mobility.</span>
        <span>Built for Africa.</span>
      </div>
    </footer>
  );
}
