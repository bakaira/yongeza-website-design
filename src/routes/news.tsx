import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, CalendarDays, ExternalLink, Newspaper } from "lucide-react";

import holoceneImage from "@/assets/news-holocene.jpg";
import oryxImage from "@/assets/news-oryx.jpg";
import spiroImage from "@/assets/news-spiro.jpg";
import zemboImage from "@/assets/news-zembo.jpg";
import stationRender from "@/assets/station-render.jpg";
import { PageEyebrow, SitePageFooter, SitePageHeader } from "@/components/site-page-shell";

const NEWS_TITLE = "News & Announcements | Yongeza";
const NEWS_DESCRIPTION =
  "Partnerships, investment milestones, and network expansion updates from Yongeza Capital.";
const NEWS_URL = "https://yongezacapital.com/news";

export const Route = createFileRoute("/news")({
  head: () => ({
    meta: [
      { title: NEWS_TITLE },
      { name: "description", content: NEWS_DESCRIPTION },
      { property: "og:title", content: NEWS_TITLE },
      {
        property: "og:description",
        content:
          "The latest partnerships and milestones from East Africa's e-mobility infrastructure network.",
      },
      { property: "og:url", content: NEWS_URL },
      { name: "twitter:title", content: NEWS_TITLE },
      { name: "twitter:description", content: NEWS_DESCRIPTION },
    ],
    links: [{ rel: "canonical", href: NEWS_URL }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ItemList",
          itemListElement: newsSchemaItems,
        }),
      },
    ],
  }),
  component: NewsPage,
});

const articles = [
  {
    category: "Partnership · Zembo",
    date: "May 2026",
    title: "Yongeza and Zembo partner to expand EV access across Uganda",
    image: zemboImage,
    alt: "Zembo riders and the Yongeza and Zembo teams with a green Zembo electric motorcycle",
    body: "Yongeza has entered a new partnership with Zembo, one of Uganda's leading electric-motorcycle companies. Zembo riders will gain access to Yongeza's growing battery-swap network, reinforcing a shared multi-OEM infrastructure model that reduces fixed costs and improves station utilisation.",
    href: "https://www.zem.bo/",
    linkLabel: "Visit Zembo",
    tag: "OEM Partner",
  },
  {
    category: "Investment",
    date: "Q4 2025",
    title: "Yongeza secures strategic investment from Holocene Ventures",
    image: holoceneImage,
    alt: "Collin Mugisha with the Holocene Ventures team",
    body: "Holocene Ventures, a South African impact venture-capital fund focused on climate-aligned infrastructure, has made a strategic investment in Yongeza. The investment supports continued deployment and operation of the battery-swap network across Uganda.",
    href: "https://www.linkedin.com/pulse/why-we-invested-yongeza-craig-kirsten-cfa-ncevf/",
    linkLabel: "Read the announcement",
    tag: "Capital Partner",
  },
  {
    category: "Partnership · Spiro",
    date: "2024",
    title: "Yongeza and Spiro join forces to electrify Uganda's boda-boda fleet",
    image: spiroImage,
    alt: "Yongeza and Spiro representatives at the partnership signing",
    body: "The partnership connects Spiro riders to professionally managed Yongeza swap infrastructure, expanding reliable battery access and helping commercial riders transition from petrol to electric mobility.",
    href: "https://www.spironet.com/",
    linkLabel: "Visit Spiro",
    tag: "OEM Partner",
  },
  {
    category: "Infrastructure · Oryx Energies",
    date: "2024",
    title: "Yongeza partners with Oryx Energies on e-mobility infrastructure",
    image: oryxImage,
    alt: "Yongeza Lugogo swap station, powered by Spiro, at an Oryx service station in Kampala",
    body: "Yongeza and Oryx Energies are bringing battery-swapping to established service-station locations — pairing trusted, high-traffic sites with reliable e-mobility infrastructure for Uganda's growing electric fleet.",
    href: "https://www.oryxenergies.com/en/news?idnews=174",
    linkLabel: "Read announcement",
    tag: "Site Partner",
  },
];

const articleDates: Record<string, string> = {
  "May 2026": "2026-05-01",
  "Q4 2025": "2025-10-01",
  "2024": "2024-01-01",
};

const newsSchemaItems = articles.map((article, index) => ({
  "@type": "ListItem",
  position: index + 1,
  item: {
    "@type": "NewsArticle",
    headline: article.title,
    description: article.body,
    datePublished: articleDates[article.date] ?? undefined,
    image: `https://yongezacapital.com${article.image}`,
    url: article.href,
    publisher: {
      "@type": "Organization",
      name: "Yongeza Capital",
      url: "https://yongezacapital.com",
    },
  },
}));



function NewsPage() {
  return (
    <div id="top" className="min-h-screen bg-white text-ink">
      <SitePageHeader active="news" />
      <main>
        <section className="bg-[#0E3F1E] px-5 py-20 text-white sm:px-10 md:py-28">
          <div className="mx-auto max-w-[1200px]">
            <PageEyebrow dark>News & announcements</PageEyebrow>
            <h1 className="mt-6 max-w-[16ch] text-[clamp(2.6rem,5vw,4.5rem)] font-bold leading-[1.05] tracking-[-.025em]">
              Partnerships & <span className="text-lime">milestones</span>
            </h1>
            <p className="mt-6 max-w-[58ch] text-[clamp(1rem,1.6vw,1.2rem)] leading-[1.75] text-white/65">
              The latest from Yongeza — new partnerships, investment milestones, and the continued
              expansion of East Africa's leading e-mobility infrastructure network.
            </p>
          </div>
        </section>

        <section className="bg-[#F7FBF4] px-5 py-16 sm:px-10 md:py-24">
          <div className="mx-auto max-w-[1200px]">
            <article className="overflow-hidden rounded-[28px] border border-[#E3EAE5] bg-white shadow-[0_6px_22px_rgba(23,34,27,.09)]">
              <div className="grid lg:grid-cols-[1.06fr_.94fr] lg:items-stretch">
                <img
                  src={stationRender}
                  alt="Render of an upcoming Yongeza multi-bay swap station"
                  className="h-full min-h-[360px] w-full object-cover"
                  width={1400}
                  height={1000}
                />
                <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-12">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-lime px-3 py-1 text-xs font-bold text-ink">
                      Coming soon
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#7A857F]">
                      <CalendarDays className="h-3.5 w-3.5" /> Opening 2026
                    </span>
                  </div>
                  <h2 className="mt-5 text-[clamp(1.8rem,3vw,2.6rem)] font-bold leading-[1.15]">
                    A new multi-bay Yongeza swap station is on the way
                  </h2>
                  <p className="mt-5 text-[15px] leading-[1.75] text-[#4A5751]">
                    We're preparing to open our largest swap site yet — a purpose-built, multi-bay
                    station with a covered charging canopy, dedicated battery racks, staffed payment
                    booths, mobile-money services, and rider amenities.
                  </p>
                  <p className="mt-3 text-[15px] leading-[1.75] text-[#4A5751]">
                    It's designed to serve more riders, faster, and to host multiple OEM partners on
                    shared infrastructure. Full launch details and a partner announcement are coming
                    soon.
                  </p>
                </div>
              </div>
            </article>

            <div className="mt-10 grid gap-6 lg:grid-cols-2">
              {articles.map((article) => (
                <article
                  key={article.title}
                  className="group overflow-hidden rounded-[20px] border border-[#E3EAE5] bg-white transition hover:-translate-y-1 hover:border-lime hover:shadow-[0_6px_22px_rgba(23,34,27,.09)]"
                >
                  <div className="aspect-[16/9] overflow-hidden bg-[#E3EAE5]">
                    <img
                      src={article.image}
                      alt={article.alt}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.02]"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-7">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="text-xs font-bold uppercase tracking-[.08em] text-eco">
                        {article.category}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-xs text-[#7A857F]">
                        <CalendarDays className="h-3.5 w-3.5" /> {article.date}
                      </span>
                    </div>
                    <h2 className="mt-4 text-xl font-bold leading-[1.3]">{article.title}</h2>
                    <p className="mt-3 text-sm leading-[1.75] text-[#4A5751]">{article.body}</p>
                    <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#E3EAE5] pt-5">
                      <a
                        href={article.href}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 text-sm font-semibold text-eco hover:text-[#145A2B]"
                      >
                        {article.linkLabel} <ExternalLink className="h-4 w-4" />
                      </a>
                      <span className="rounded-full bg-[#EBF9E3] px-3 py-1 text-xs font-semibold text-eco">
                        {article.tag}
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-lime px-5 py-16 text-center sm:px-10 md:py-24">
          <div className="mx-auto max-w-[680px]">
            <Newspaper className="mx-auto h-9 w-9 text-ink" />
            <h2 className="mt-5 text-[clamp(2rem,4vw,3rem)] font-bold leading-[1.12]">
              Be part of the next milestone
            </h2>
            <p className="mx-auto mt-4 max-w-[52ch] text-[17px] leading-[1.7] text-ink/70">
              Partner with Yongeza to deploy high-uptime swap infrastructure and grow electric
              mobility across East Africa.
            </p>
            <a
              href="mailto:info@yongezacapital.com"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-[15px] font-semibold text-white transition hover:-translate-y-px hover:bg-[#26342b]"
            >
              Start a conversation <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </section>
      </main>
      <SitePageFooter />
    </div>
  );
}
