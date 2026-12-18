import type { Metadata } from "next";
import StaticPage from "@/components/StaticPage";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Contact ${SITE.name} for corrections, news tips, advertising or general questions.`,
  alternates: { canonical: "/contact/" },
};

const MAP_SRC =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d451.02520920484125!2d55.38591731746062!3d25.263800384826602!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f5dcc71346669%3A0x3376a6c40cb3577a!2sAl%20Twar%20Centre!5e0!3m2!1sen!2sae!4v1797584875034!5m2!1sen!2sae";

export default function Contact() {
  const socials = Object.entries(SITE.social).filter(([, v]) => v);
  return (
    <StaticPage title="Contact Us" path="/contact/">
      <p>Please choose the right subject so we can reply faster.</p>
      <ul>
        <li><strong>Corrections:</strong> send the article link and what is wrong, with an official source if possible.</li>
        <li><strong>News tips:</strong> share official recruitment notices or announcements.</li>
        <li><strong>Advertising and partnerships:</strong> include your company name and website.</li>
      </ul>
      <p>
        Email: <a href={`mailto:${SITE.contactEmail}`}>{SITE.contactEmail}</a>
      </p>
      {SITE.editor.phone && (
        <p>
          Phone: <a href={`tel:${SITE.editor.phone.replace(/[^+\d]/g, "")}`}>{SITE.editor.phone}</a>
        </p>
      )}
      <p>{SITE.editor.postalAddress ? `Address: ${SITE.editor.postalAddress}` : `Based in ${SITE.editor.location}.`}</p>
      {socials.length > 0 && (
        <p>
          Social:{" "}
          {socials.map(([k, v], i) => (
            <span key={k}>
              {i > 0 && " · "}
              <a href={v} target="_blank" rel="noopener">{k[0].toUpperCase() + k.slice(1)}</a>
            </span>
          ))}
        </p>
      )}
      <iframe
        className="contact-map"
        src={MAP_SRC}
        title="Google Map of our Dubai location"
        loading="lazy"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      />
      <p className="notice">
        We cannot help with individual job applications or visas, and we never ask for payment
        for jobs. Please apply through the official source linked in each article.
      </p>
    </StaticPage>
  );
}
