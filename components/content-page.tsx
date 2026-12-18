import Link from "next/link";
import { EnquiryForm } from "@/components/enquiry-form";
import { ApiClientGrid, ApiDirectory, ApiHomeTools, ApiSettings } from "@/components/api-directory";
import { fallbackClientNames, fallbackTools } from "@/lib/api-fallbacks";
import { absoluteSiteUrl, organizationId, websiteId } from "@/lib/site-seo";

type ContentSection = {
  eyebrow?: string;
  title: string;
  copy: string;
  items?: string[];
  cards?: { title: string; copy: string; href?: string; label?: string }[];
};

export type SitePage = {
  path: string;
  title: string;
  eyebrow: string;
  description: string;
  keyword: string;
  indexable?: boolean;
  introNote?: string;
  faqs?: { question: string; answer: string }[];
  stats?: { value: string; label: string }[];
  sections: ContentSection[];
};

type ContentPageProps = {
  page: SitePage;
};

function ContactDetails() {
  return (
    <aside className="contact-details">
      <p className="eyebrow">Reach us directly</p>
      <h2>Let&apos;s make something people remember.</h2>
      <ApiSettings variant="contact" />
      <ApiDirectory kind="team" embedded />
      <p className="contact-response">We usually reply within one business day.</p>
    </aside>
  );
}

function PageSections({ page, isPortfolio }: { page: SitePage; isPortfolio: boolean }) {
  return (
    <div className="content-sections">
      {page.sections.map((section, index) => (
        <section className={`content-section${index % 2 === 1 ? " section-tinted" : ""}`} key={`${page.path}-${section.title}`}>
          <div className="content-wrap content-section-inner">
            <div className="section-number">{String(index + 1).padStart(2, "0")}</div>
            <div className="content-section-main">
              {section.eyebrow && <p className="eyebrow">{section.eyebrow}</p>}
              <h2>{section.title}</h2>
              <p className="section-copy">{section.copy}</p>
              {page.path === "services" && index === 0 && <ApiDirectory kind="services" embedded showHeading={false} />}
              {page.path === "services" && index === 2 && <ApiHomeTools fallback={fallbackTools} />}
              {page.path === "btl-activations" && index === 0 && <ApiDirectory kind="services" serviceSlug="btl-activations" embedded showHeading={false} />}
              {page.path === "portfolio" && index === 0 && <ApiClientGrid fallbackNames={fallbackClientNames} />}
              {page.path === "about" && section.title === "Experience with a day-one mindset." && <ApiDirectory kind="team" embedded />}
              {page.path === "about" && section.title === "A portfolio built on real partnerships." && <ApiDirectory kind="clients" embedded />}
              {section.items && (
                <ul className="detail-list">
                  {section.items.map((item) => <li key={item}><span aria-hidden="true">↗</span>{item}</li>)}
                </ul>
              )}
              {section.cards && (
                <div className={`content-card-grid${isPortfolio ? " portfolio-grid" : ""}`}>
                  {section.cards.map((card, cardIndex) => {
                    const content = (
                      <>
                        <span className="content-card-index">{String(cardIndex + 1).padStart(2, "0")}</span>
                        {card.label && <span className="eyebrow">{card.label}</span>}
                        <h3>{card.title}</h3>
                        <p>{card.copy}</p>
                        {card.href && <span className="content-card-arrow" aria-hidden="true">↗</span>}
                      </>
                    );

                    return card.href ? (
                      <Link className="content-card" href={card.href} key={card.title}>{content}</Link>
                    ) : (
                      <article className="content-card" key={card.title}>{content}</article>
                    );
                  })}
                </div>
              )}
              {page.path === "privacy-terms" && index === 0 && <ApiDirectory kind="policies" embedded />}
            </div>
          </div>
        </section>
      ))}
    </div>
  );
}

export function ContentPage({ page }: ContentPageProps) {
  const isContact = page.path === "contact";
  const isPortfolio = page.path === "portfolio";
  const faqs = page.faqs ?? [];
  const isService = page.path === "btl-activations" || page.path.startsWith("btl-activations/");
  const isArticle = page.path.startsWith("insights/");
  const pageUrl = absoluteSiteUrl(`/${page.path}/`);
  const breadcrumbId = `${pageUrl}#breadcrumb`;
  const parentPath = page.path.includes("/") ? page.path.split("/")[0] : null;
  const parentCrumb = parentPath
    ? {
        label: parentPath === "btl-activations" ? "BTL activations" : "Insights",
        href: `/${parentPath}/`,
      }
    : null;
  const breadcrumbItems = [
    { name: "Home", item: absoluteSiteUrl("/") },
    ...(parentCrumb ? [{ name: parentCrumb.label, item: absoluteSiteUrl(parentCrumb.href) }] : []),
    { name: page.eyebrow, item: pageUrl },
  ];
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": isContact
          ? "ContactPage"
          : isArticle
            ? "Article"
            : page.path === "about"
              ? "AboutPage"
              : page.path === "portfolio" || page.path === "insights"
                ? "CollectionPage"
                : "WebPage",
        "@id": `${pageUrl}#webpage`,
        name: page.title,
        description: page.description,
        url: pageUrl,
        inLanguage: "en",
        isPartOf: { "@id": websiteId },
        about: { "@id": organizationId },
        breadcrumb: { "@id": breadcrumbId },
        ...(isService && page.indexable !== false
          ? { mainEntity: { "@id": `${pageUrl}#service` } }
          : {}),
        ...(isArticle
          ? {
              headline: page.title,
              publisher: { "@id": organizationId },
              author: { "@id": organizationId },
              image: absoluteSiteUrl("/about-section.jpg"),
              mainEntityOfPage: pageUrl,
            }
          : {}),
      },
      {
        "@type": "BreadcrumbList",
        "@id": breadcrumbId,
        itemListElement: breadcrumbItems.map((item, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: item.name,
          item: item.item,
        })),
      },
      ...(isService && page.indexable !== false
        ? [
            {
              "@type": "Service",
              "@id": `${pageUrl}#service`,
              name: page.path === "btl-activations" ? "BTL brand activation services" : page.title,
              serviceType: page.keyword,
              description: page.description,
              provider: { "@id": organizationId },
              areaServed: [
                { "@type": "City", name: "Mumbai" },
                { "@type": "Country", name: "India" },
              ],
              url: pageUrl,
            },
          ]
        : []),
      ...(faqs.length > 0
        ? [
            {
              "@type": "FAQPage",
              "@id": `${pageUrl}#faq`,
              mainEntity: faqs.map((faq) => ({
                "@type": "Question",
                name: faq.question,
                acceptedAnswer: { "@type": "Answer", text: faq.answer },
              })),
            },
          ]
        : []),
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
      <section className={`inner-hero${isPortfolio ? " portfolio-hero" : ""}`}>
        <div className="content-wrap inner-hero-inner">
          <div className="breadcrumbs">
            <Link href="/">Home</Link>
            {parentCrumb && <><span>/</span><Link href={parentCrumb.href}>{parentCrumb.label}</Link></>}
            <span>/</span><span>{page.eyebrow}</span>
          </div>
          <p className="eyebrow"><span className="eyebrow-dot" /> {page.eyebrow}</p>
          <h1>{page.title}</h1>
          <p className="inner-hero-description">{page.description}</p>
          {isContact && <ApiSettings variant="contact-link" />}
          <span className="inner-hero-index">OTS / {page.path.replaceAll("/", " / ").toUpperCase()}</span>
        </div>
        <div className="inner-hero-art" aria-hidden="true"><div /><span>OTS</span></div>
      </section>

      {page.introNote && (
        <div className="content-wrap intro-note"><span>NOTE</span><p>{page.introNote}</p></div>
      )}

      {page.stats && (
        <section className="stats-strip content-wrap">
          {page.stats.map((stat) => (
            <div className="stat-item" key={stat.value}>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </div>
          ))}
        </section>
      )}

      {isContact ? (
        <>
          <section className="contact-layout content-wrap">
            <ContactDetails />
            <EnquiryForm />
          </section>
          <PageSections page={page} isPortfolio={isPortfolio} />
        </>
      ) : (
        <PageSections page={page} isPortfolio={isPortfolio} />
      )}

      {faqs.length > 0 && (
        <section className="faq-section content-wrap">
          <p className="eyebrow">Straight answers</p>
          <h2>Frequently asked questions<span className="blue-period">.</span></h2>
          <div className="faq-list">
            {faqs.map((faq) => (
              <details className="faq-item" key={faq.question}>
                <summary>{faq.question}<span aria-hidden="true">+</span></summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>
      )}

      {!isContact && page.path !== "privacy-terms" && (
        <section className="page-cta content-wrap">
          <div>
            <p className="eyebrow">Have a brief?</p>
            <h2>Let&apos;s put your brand<br />where attention is.</h2>
          </div>
          <Link className="button button-dark" href="/contact/">Start a conversation <span aria-hidden="true">↗</span></Link>
        </section>
      )}
    </>
  );
}
