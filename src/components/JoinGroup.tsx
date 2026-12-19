import { SITE } from "@/lib/site";

/** "Free job alerts" box: sends readers to the free TheJobSeek Facebook group (plain link, no Facebook scripts). */
export default function JoinGroup({ compact = false }: { compact?: boolean }) {
  const group = SITE.social.facebookGroup;
  if (!group) return null;
  return (
    <aside className={`join-group${compact ? " join-group-compact" : ""}`} aria-label="Free Gulf job alerts">
      <p className="join-group-kicker">Free job alerts</p>
      <p className="join-group-title">Get new Gulf jobs and work visa updates every day</p>
      {!compact && (
        <ul className="join-group-list">
          <li>Hiring news from the UAE, Saudi Arabia, Qatar, Kuwait, Oman and Bahrain</li>
          <li>The official employer or government link to apply</li>
          <li>Scam warnings: fake job offers and fake agents</li>
        </ul>
      )}
      <a
        className="join-group-btn"
        href={group}
        target="_blank"
        rel="noopener"
        data-cta="join-facebook-group"
        data-cta-place={compact ? "sidebar" : "article"}
      >
        Join the free Facebook group
      </a>
      <p className="join-group-note">Free, no agents, no fees. Opens Facebook: tap &ldquo;Join group&rdquo; there.</p>
    </aside>
  );
}
