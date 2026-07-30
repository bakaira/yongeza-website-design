import { createFileRoute } from "@tanstack/react-router";
import {
  Activity,
  ArrowRight,
  BarChart3,
  BatteryCharging,
  CheckCircle2,
  Gauge,
  Leaf,
  LineChart,
  Radio,
  ShieldCheck,
  Users,
  Zap,
} from "lucide-react";

import impactHero from "@/assets/impact-hero.jpg";
import riderLivelihoods from "@/assets/rider-livelihoods.jpg";
import { PageEyebrow, SitePageFooter, SitePageHeader } from "@/components/site-page-shell";

const IMPACT_TITLE = "Our Impact | Yongeza";
const IMPACT_DESCRIPTION =
  "See how Yongeza's battery-swap network cuts emissions, improves rider livelihoods, and creates green jobs across Uganda.";
const IMPACT_URL = "https://yongezacapital.com/impact";

export const Route = createFileRoute("/impact")({
  head: () => ({
    meta: [
      { title: IMPACT_TITLE },
      { name: "description", content: IMPACT_DESCRIPTION },
      { property: "og:title", content: IMPACT_TITLE },
      {
        property: "og:description",
        content:
          "Every swap is a measurable climate action — powered by real operational data from Yongeza's network.",
      },
      { property: "og:url", content: IMPACT_URL },
      { name: "twitter:title", content: IMPACT_TITLE },
      { name: "twitter:description", content: IMPACT_DESCRIPTION },
    ],
    links: [{ rel: "canonical", href: IMPACT_URL }],
  }),
  component: ImpactPage,
});

const headlineMetrics = [
  ["1,260", "+", "Tonnes CO₂ avoided each year at current scale"],
  ["2,300", "+", "Battery swaps every day across the network"],
  ["50", "+", "Active stations in Kampala, Mbarara & Jinja"],
  ["30", "+", "Direct green jobs created, and growing"],
];

const mechanismCards = [
  {
    icon: Activity,
    title: "Direct emissions displacement",
    body: "Every swap recorded replaces an equivalent petrol journey. State-of-charge differentials are logged per transaction — creating a real-time, auditable emissions baseline.",
    proof: "~25 tCO₂ / station / year",
  },
  {
    icon: Zap,
    title: "Energy & grid optimisation",
    body: "We manage grid procurement, demand load, and on-site energy generation across high-utilisation stations — cutting per-swap energy costs and protecting margins.",
    proof: "20–30% lower per-swap energy cost",
  },
  {
    icon: BarChart3,
    title: "Digital MRV — fully auditable",
    body: "All KPIs flow from automated digital data streams through OEM platforms and Yongeza's NOC. Quarterly impact reports are produced from live operational data.",
    proof: "100% digitally auditable",
  },
];

const livelihoodCards = [
  {
    icon: LineChart,
    title: "15–20% higher monthly income",
    body: "Riders save substantially on daily energy, while lower maintenance costs add further savings for commercial riders operating on thin margins.",
    proof: "↑ UGX 192,000+ avg monthly saving",
  },
  {
    icon: BatteryCharging,
    title: "No upfront battery cost",
    body: "The pay-per-swap model removes the biggest barrier to EV adoption: a UGX 1.5–3M battery purchase. Riders pay only for energy consumed.",
    proof: "Zero deposit. No lock-in.",
  },
  {
    icon: Gauge,
    title: "Under 2 minutes downtime",
    body: "Downtime is lost income. Battery swaps at Yongeza stations take under two minutes versus 18+ hours for home charging.",
    proof: "<2 min per swap · 7 days a week",
  },
];

const sdgs = [
  {
    number: "7",
    title: "Affordable & Clean Energy",
    body: "Clean, affordable energy access for 3,500+ commercial riders monthly",
    background: "#FCC30B",
    color: "#3D2C00",
  },
  {
    number: "8",
    title: "Decent Work & Economic Growth",
    body: "Formal green jobs; rider incomes up 15–20% versus petrol",
    background: "#A21942",
    color: "#FFFFFF",
  },
  {
    number: "9",
    title: "Industry, Innovation & Infrastructure",
    body: "First neutral e-mobility infrastructure platform in East Africa",
    background: "#FD6925",
    color: "#FFFFFF",
  },
  {
    number: "11",
    title: "Sustainable Cities & Communities",
    body: "Reduces urban air pollution currently 5–7× above the WHO limit",
    background: "#FD9D24",
    color: "#4A2400",
  },
  {
    number: "13",
    title: "Climate Action",
    body: "1,260+ tCO₂ avoided each year with energy optimisation underway",
    background: "#3F7E44",
    color: "#FFFFFF",
  },
];

const reportingCards = [
  {
    icon: Activity,
    title: "Per-swap transaction data",
    body: "State-of-charge differential, timestamp, station ID, and payment are logged digitally through OEM platforms for every swap.",
  },
  {
    icon: Radio,
    title: "NOC station monitoring",
    body: "The Network Operations Centre tracks uptime, energy consumption, battery circulation, and maintenance events in real time.",
  },
  {
    icon: Gauge,
    title: "Energy IoT monitoring",
    body: "Station meters track grid draw, cost per swap, and CO₂ avoided — feeding directly into impact dashboards.",
  },
  {
    icon: BarChart3,
    title: "Quarterly funder reports",
    body: "Structured reporting covers commercial and climate KPIs, verified through management accounts and live operational data.",
  },
];

function SectionTitle({
  eyebrow,
  title,
  intro,
  dark = false,
}: {
  eyebrow: string;
  title: React.ReactNode;
  intro?: string;
  dark?: boolean;
}) {
  return (
    <div>
      <PageEyebrow dark={dark}>{eyebrow}</PageEyebrow>
      <h2
        className={`mt-[18px] max-w-[20ch] text-[clamp(1.9rem,3.6vw,2.75rem)] font-bold leading-[1.12] ${
          dark ? "text-white" : "text-ink"
        }`}
      >
        {title}
      </h2>
      {intro && (
        <p
          className={`mt-[18px] max-w-[64ch] text-[17px] leading-[1.75] ${
            dark ? "text-white/65" : "text-[#4A5751]"
          }`}
        >
          {intro}
        </p>
      )}
    </div>
  );
}

function ImpactPage() {
  return (
    <div id="top" className="min-h-screen bg-white text-ink">
      <SitePageHeader active="impact" />
      <main>
        <section className="relative min-h-[62vh] overflow-hidden">
          <img
            src={impactHero}
            alt="Yongeza station attendants and trainees at a women's training session in Uganda"
            className="absolute inset-0 h-full w-full object-cover object-center"
            width={1500}
            height={1125}
          />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(8,28,16,.88)_0%,rgba(8,28,16,.62)_50%,rgba(8,28,16,.24)_100%)]" />
          <div className="relative mx-auto flex min-h-[62vh] max-w-[1200px] items-center px-5 py-20 sm:px-10">
            <div className="max-w-[760px]">
              <PageEyebrow dark>Impact report · May 2026</PageEyebrow>
              <h1 className="mt-6 max-w-[15ch] text-[clamp(2.5rem,5vw,4.4rem)] font-bold leading-[1.05] tracking-[-.025em] text-white">
                Infrastructure that powers <span className="text-lime">people and planet</span>
              </h1>
              <p className="mt-6 max-w-[55ch] text-[clamp(1rem,1.6vw,1.2rem)] leading-[1.7] text-white/78">
                Yongeza's swap-station network directly displaces petrol motorcycles, improves rider
                livelihoods, and creates formal green jobs across Uganda. Every swap is a
                measurable, auditable climate action.
              </p>
              <nav className="mt-8 flex flex-wrap gap-2.5" aria-label="Impact page sections">
                {[
                  ["Climate action", "#impact-climate"],
                  ["Rider livelihoods", "#impact-livelihoods"],
                  ["UN SDGs", "#impact-sdgs"],
                  ["Reporting", "#impact-transparency"],
                ].map(([label, href]) => (
                  <a
                    key={label}
                    href={href}
                    className="rounded-full border border-white/30 bg-white/10 px-4 py-2 text-sm font-medium text-white backdrop-blur transition hover:border-white hover:bg-white/15"
                  >
                    {label}
                  </a>
                ))}
              </nav>
            </div>
          </div>
        </section>

        <section
          id="impact-glance"
          className="scroll-mt-24 bg-[#EBF9E3] px-5 py-16 sm:scroll-mt-28 sm:px-10 md:py-24"
        >
          <div className="mx-auto max-w-[1200px]">
            <SectionTitle
              eyebrow="Impact at a glance"
              title="The numbers behind the network"
              intro="Every figure below is drawn from live operational data — recorded digitally at each swap, never estimated."
            />
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#D5EFB7] bg-white px-4 py-2 text-xs font-semibold text-eco">
              <span className="hero-pulse h-2 w-2 rounded-full bg-lime" />
              Connected to our live operations dashboard
            </div>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {headlineMetrics.map(([value, suffix, label]) => (
                <article
                  key={label}
                  className="rounded-[20px] border border-[#D5EFB7] bg-white p-7"
                >
                  <div className="text-[clamp(2.2rem,4vw,3.2rem)] font-bold leading-none text-[#0E3F1E]">
                    {value}
                    <sup className="ml-1 text-xl text-eco">{suffix}</sup>
                  </div>
                  <p className="mt-3 text-sm font-medium leading-[1.55] text-[#4A5751]">{label}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          id="impact-climate"
          className="scroll-mt-24 px-5 py-16 sm:scroll-mt-28 sm:px-10 md:py-24"
        >
          <div className="mx-auto max-w-[1200px]">
            <SectionTitle
              eyebrow="Climate action · the challenge"
              title={
                <>
                  Fighting Africa's urban <span className="text-eco">air-pollution crisis</span>
                </>
              }
              intro="Uganda operates 2.5 million petrol motorcycles emitting an estimated 45 million tonnes of CO₂ annually, and Kampala's PM2.5 levels run 5–7× above WHO guidelines. Battery-swapping infrastructure is how that changes — at scale, affordably, and commercially."
            />
            <div className="mt-12 grid overflow-hidden rounded-[20px] border border-[#E3EAE5] sm:grid-cols-2 lg:grid-cols-5">
              {[
                ["2.5M", "ICE motorcycles in Uganda"],
                ["5–7×", "Kampala PM2.5 vs WHO limit"],
                ["<1%", "E2W adoption rate today"],
                ["140,000", "Uganda e-mobility target by 2030"],
                ["~120kg", "CO₂ avoided per rider, per year"],
              ].map(([value, label]) => (
                <div key={label} className="border-b border-r border-[#E3EAE5] bg-[#F7FBF4] p-6">
                  <div className="text-2xl font-bold text-eco">{value}</div>
                  <p className="mt-2 text-xs leading-[1.5] text-[#4A5751]">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          id="impact-mechanism"
          className="scroll-mt-24 bg-[#F2FFF7] px-5 py-16 sm:scroll-mt-28 sm:px-10 md:py-24"
        >
          <div className="mx-auto max-w-[1200px]">
            <SectionTitle
              eyebrow="Climate action · the mechanism"
              title="How every swap cuts carbon"
              intro="Because every swap is digitally recorded through OEM platforms, Yongeza's climate data is auditable, automated, and grant-reportable — not estimated."
            />
            <div className="mt-12 grid gap-[18px] lg:grid-cols-3">
              {mechanismCards.map((card) => (
                <article
                  key={card.title}
                  className="rounded-[20px] border border-[#E3EAE5] bg-white p-7"
                >
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-[#EBF9E3] text-eco">
                    <card.icon className="h-6 w-6" strokeWidth={1.7} />
                  </span>
                  <h3 className="mt-5 text-lg font-bold">{card.title}</h3>
                  <p className="mt-3 text-sm leading-[1.7] text-[#4A5751]">{card.body}</p>
                  <div className="mt-5 border-t border-[#E3EAE5] pt-4 text-sm font-semibold text-eco">
                    {card.proof}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          id="impact-livelihoods"
          className="scroll-mt-24 px-5 py-16 sm:scroll-mt-28 sm:px-10 md:py-24"
        >
          <div className="mx-auto max-w-[1200px]">
            <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-14">
              <div>
                <SectionTitle
                  eyebrow="Rider livelihoods"
                  title={
                    <>
                      Keeping riders on the road, <span className="text-eco">earning more</span>
                    </>
                  }
                  intro="For a commercial rider, every shilling saved on fuel is income earned. Switching to electric and swapping at Yongeza stations transforms the daily economics of the job."
                />
                <div className="mt-8 rounded-[20px] border border-[#D5EFB7] bg-[#F7FBF4] p-6">
                  <h3 className="text-sm font-bold">Daily energy cost: electric vs petrol</h3>
                  <div className="mt-5 space-y-4">
                    <div>
                      <div className="flex justify-between text-sm">
                        <span className="text-[#4A5751]">Petrol motorcycle</span>
                        <strong>~UGX 12,000</strong>
                      </div>
                      <div className="mt-2 h-2 rounded-full bg-[#E3EAE5]">
                        <div className="h-2 w-full rounded-full bg-[#7A857F]" />
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-sm">
                        <span className="text-[#4A5751]">Electric + Yongeza swap</span>
                        <strong className="text-eco">~UGX 2,000</strong>
                      </div>
                      <div className="mt-2 h-2 rounded-full bg-[#E3EAE5]">
                        <div className="h-2 w-[17%] rounded-full bg-lime" />
                      </div>
                    </div>
                  </div>
                  <p className="mt-5 text-sm leading-[1.65] text-[#4A5751]">
                    Electric riders save an estimated <strong className="text-eco">83%</strong> on
                    daily energy costs, while electric motors reduce breakdown frequency and repair
                    spend.
                  </p>
                </div>
              </div>
              <img
                src={riderLivelihoods}
                alt="A Yongeza rider servicing her electric motorcycle at a swap station in Uganda"
                className="h-full max-h-[650px] w-full rounded-[28px] object-cover shadow-[0_18px_48px_rgba(23,34,27,.14)]"
                width={664}
                height={646}
                loading="lazy"
              />
            </div>

            <div className="mt-12 grid gap-[18px] lg:grid-cols-3">
              {livelihoodCards.map((card) => (
                <article
                  key={card.title}
                  className="rounded-[20px] border border-[#E3EAE5] bg-white p-7"
                >
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-[#EBF9E3] text-eco">
                    <card.icon className="h-6 w-6" strokeWidth={1.7} />
                  </span>
                  <h3 className="mt-5 text-lg font-bold">{card.title}</h3>
                  <p className="mt-3 text-sm leading-[1.7] text-[#4A5751]">{card.body}</p>
                  <div className="mt-5 inline-flex rounded-full border border-[#D5EFB7] bg-[#EBF9E3] px-3 py-1.5 text-xs font-semibold text-eco">
                    {card.proof}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          id="impact-sdgs"
          className="scroll-mt-24 bg-[#F7FBF4] px-5 py-16 sm:scroll-mt-28 sm:px-10 md:py-24"
        >
          <div className="mx-auto max-w-[1200px]">
            <SectionTitle
              eyebrow="UN Sustainable Development Goals"
              title={
                <>
                  Five SDGs. <span className="text-eco">One infrastructure network.</span>
                </>
              }
              intro="Yongeza's operations contribute measurably to five UN SDGs — through the core commercial activity of deploying and operating swap-station infrastructure."
            />
            <div className="mt-12 grid gap-3.5 md:grid-cols-3 lg:grid-cols-5">
              {sdgs.map((sdg) => (
                <article
                  key={sdg.number}
                  className="rounded-[20px] p-[22px]"
                  style={{ backgroundColor: sdg.background, color: sdg.color }}
                >
                  <div className="text-[34px] font-bold leading-none">{sdg.number}</div>
                  <h3 className="mt-2 text-[11px] font-bold uppercase leading-[1.3] tracking-[.04em]">
                    {sdg.title}
                  </h3>
                  <p className="mt-[11px] text-[11.5px] leading-[1.45] opacity-[.82]">{sdg.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          id="impact-transparency"
          className="scroll-mt-24 bg-[#0E3F1E] px-5 py-16 text-white sm:scroll-mt-28 sm:px-10 md:py-24"
        >
          <div className="mx-auto max-w-[1200px]">
            <SectionTitle
              eyebrow="Transparency & reporting"
              title={
                <>
                  Real operations. <span className="text-lime">Real data.</span>
                </>
              }
              intro="Because every swap is digitally recorded and every station is NOC-monitored, Yongeza's impact numbers come from the same live data stream that runs daily operations — not estimates or projections."
              dark
            />

            <div className="mt-12 grid gap-4 md:grid-cols-2">
              {reportingCards.map((card) => (
                <article
                  key={card.title}
                  className="rounded-[20px] border border-white/10 bg-white/[.05] p-6"
                >
                  <card.icon className="h-6 w-6 text-lime" strokeWidth={1.7} />
                  <h3 className="mt-4 text-base font-bold text-white">{card.title}</h3>
                  <p className="mt-2 text-sm leading-[1.7] text-white/70">{card.body}</p>
                </article>
              ))}
            </div>

            <div className="mt-10 grid gap-4 rounded-[24px] border border-lime/25 bg-lime/[.08] p-7 lg:grid-cols-3">
              {[
                [
                  "Operational track record",
                  "EBITDA-positive within 14 months of first station deployment. 50+ stations across three Ugandan cities.",
                ],
                [
                  "Reporting cadence",
                  "Quarterly operational and financial reports covering station performance, swap volumes, revenue, uptime, and climate KPIs.",
                ],
                [
                  "Capital partners",
                  "Backed by Holocene Ventures and supported by Stanbic Bank Uganda through an asset-finance facility.",
                ],
              ].map(([title, body]) => (
                <div key={title}>
                  <CheckCircle2 className="h-5 w-5 text-lime" />
                  <h3 className="mt-3 font-bold">{title}</h3>
                  <p className="mt-2 text-sm leading-[1.65] text-white/70">{body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-lime px-5 py-16 text-center sm:px-10 md:py-24">
          <div className="mx-auto max-w-[680px]">
            <Leaf className="mx-auto h-9 w-9 text-ink" />
            <h2 className="mt-5 text-[clamp(2rem,4vw,3rem)] font-bold leading-[1.12]">
              Build measurable climate impact with us
            </h2>
            <p className="mx-auto mt-4 max-w-[52ch] text-[17px] leading-[1.7] text-ink/70">
              Partner with the infrastructure network turning every battery swap into cleaner air,
              stronger livelihoods, and auditable climate progress.
            </p>
            <a
              href="mailto:info@yongezacapital.com"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-[15px] font-semibold text-white transition hover:-translate-y-px hover:bg-[#26342b]"
            >
              Get in touch <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </section>
      </main>
      <SitePageFooter />
    </div>
  );
}
