import type { Metadata } from "next";
import Link from "next/link";
import Story from "@/components/Story";
import AdSlot from "@/components/AdSlot";
import SectionLabel from "@/components/SectionLabel";
import { articlePath, getIndexable, type Article } from "@/lib/articles";
import { SITE, START_HERE } from "@/lib/site";

const TITLE = `Jobs & Work Visa Guides: UAE, USA and Gulf | ${SITE.name}`;

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: SITE.description,
  alternates: { canonical: "/" },
};

// The homepage shows full guides only (owner, 16 Dec 2026). Short news stays online but hidden from Google,
// and is reached through the Jobs, country and search pages.
const FOCUS = ["uae", "usa"];
const GROUPS: { id: string; first: string; countries: string[]; href?: string }[] = [
  { id: "uae", first: "UAE", countries: ["uae"], href: "/uae/" },
  { id: "usa", first: "USA", countries: ["usa"], href: "/usa/" },
  { id: "gulf", first: "Saudi & Gulf", countries: ["saudi-arabia", "qatar", "kuwait", "oman", "bahrain"] },
];

const freshness = (a: Article) => a.updated || a.date;

export default function Home() {
  const guides = getIndexable()
    .filter((a) => a.category === "guides")
    .sort((a, b) => freshness(b).localeCompare(freshness(a)));
  if (!guides.length) {
    return <p className="empty">The first guides are being prepared. Please check back soon.</p>;
  }

  // Top block: the newest UAE/USA guides lead, then the newest of the rest.
  const focus = guides.filter((a) => FOCUS.includes(a.country));
  const [lead, ...underLead] = (focus.length >= 3 ? focus : guides).slice(0, 3);
  const top = new Set([lead, ...underLead]);
  const middle = guides.filter((a) => !top.has(a)).slice(0, 7);
  middle.forEach((a) => top.add(a));

  // Every other guide appears once, in the section of its country.
  const rest = guides.filter((a) => !top.has(a));
  const grouped = GROUPS.flatMap((g) => g.countries);
  const sections = [
    ...GROUPS.map((g) => ({ ...g, items: rest.filter((a) => g.countries.includes(a.country)) })),
    { id: "more", first: "More", href: undefined, items: rest.filter((a) => !grouped.includes(a.country)) },
  ].filter((s) => s.items.length > 0);

  const start = START_HERE.map((s) => ({ ...s, a: guides.find((a) => a.slug === s.slug) })).filter((s) => s.a);

  return (
    <>
      <div className="home-head">
        <h1 className="home-h1">Job &amp; Work Visa Guides for the UAE, USA and Gulf</h1>
        <p className="home-sub">
          Step-by-step help for job seekers in Pakistan and India: requirements, costs, documents and official links.{" "}
          <Link href="/category/guides/">See all guides →</Link>
        </p>
      </div>

      {/* ===== Top block: newest guides | more guides | start here ===== */}
      <section className="top-grid" aria-label="Newest guides">
        <div className="top-a">
          <Story a={lead} variant="lead" priority />
          {underLead.length > 0 && (
            <div className="two-cards">
              {underLead.map((a) => (
                <Story key={a.slug} a={a} variant="card" />
              ))}
            </div>
          )}
        </div>

        {middle.length > 0 && (
          <div className="top-b">
            {middle.map((a) => (
              <Story key={a.slug} a={a} variant="list" />
            ))}
          </div>
        )}

        <aside className="top-c" aria-label="Start here">
          {start.length > 0 && (
            <div>
              <SectionLabel first="Start" second="Here" />
              <ol className="numbered">
                {start.map((s) => (
                  <li key={s.slug}>
                    <Link href={articlePath(s.a!)}>{s.label}</Link>
                  </li>
                ))}
              </ol>
            </div>
          )}

          <div className="promo-box">
            <p className="promo-title">Looking for open jobs?</p>
            <p>Browse hiring announcements by country, each with the link to its source.</p>
            <Link className="btn btn-gold" href="/jobs/">See open jobs</Link>
          </div>
        </aside>
      </section>

      <AdSlot slot={process.env.NEXT_PUBLIC_AD_SLOT_TOP} />

      {/* ===== Guides by country ===== */}
      {sections.map((s) => (
        <section key={s.id} className="country-section" aria-labelledby={`sec-${s.id}`}>
          <div className="section-bar">
            <SectionLabel first={s.first} second="Guides" href={s.href} id={`sec-${s.id}`} />
            <Link href="/category/guides/" className="section-more">All guides →</Link>
          </div>
          <div className="guide-grid">
            {s.items.map((a) => (
              <Story key={a.slug} a={a} variant="text" />
            ))}
          </div>
        </section>
      ))}
    </>
  );
}
