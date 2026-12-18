import Link from "next/link";
import Image from "next/image";
import { ApiClientGrid, ApiHomeServices, ApiHomeTools } from "@/components/api-directory";
import { fallbackClientNames, fallbackHomeServices, fallbackTools } from "@/lib/api-fallbacks";
import { createPageMetadata } from "@/lib/site-seo";

export const metadata = createPageMetadata({
  path: "",
  title: "BTL Activation Agency in Mumbai",
  description: "OTS Communications plans BTL activations and integrated media campaigns across Mumbai and India, from audience strategy to on-ground execution.",
  keyword: "BTL activation agency Mumbai",
});

const homeFaqs = [
  {
    question: "What does OTS Communications do?",
    answer:
      "OTS Communications plans integrated campaigns across ATL and OTT, out-of-home, BTL activations, retail and digital media.",
  },
  {
    question: "Which BTL activation formats can OTS plan?",
    answer:
      "Formats include mall and retail activations, product sampling, society and campus programmes, rural outreach, roadshows, launches and events.",
  },
  {
    question: "What should I include in an activation brief?",
    answer:
      "Share the campaign objective, audience, product or service, target locations, timing, expected scale and any known budget or reporting requirements.",
  },
  {
    question: "Where does OTS Communications plan campaigns?",
    answer:
      "OTS is based in Mumbai and plans campaigns across India, subject to location availability and the confirmed campaign brief.",
  },
];

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: homeFaqs.map((faq) => ({
              "@type": "Question",
              name: faq.question,
              acceptedAnswer: { "@type": "Answer", text: faq.answer },
            })),
          }).replace(/</g, "\\u003c"),
        }}
      />
      <section className="home-hero section-grid">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-dot" /> OTS Communications — Integrated Media</p>
          <h1>
            <small>BTL ACTIVATIONS — MUMBAI</small>
            Make them <span>stop &amp; look.</span>
          </h1>
          <div className="hero-bottom">
            <p className="hero-description">
              In a market that gives less attention every year, we place brands
              where attention is focused and valuable — turning fleeting
              moments into measurable engagement across OOH, ATL, BTL, retail
              and digital.
            </p>
            <div className="experience-note">
              <strong>193 <small>YRS</small></strong>
              <span>collective experience<br />&amp; team effort</span>
            </div>
          </div>
          <Link className="button button-dark hero-button" href="/btl-activations/">
            Explore BTL activations <span aria-hidden="true">↗</span>
          </Link>
        </div>
        <div className="hero-art" aria-label="Abstract OTS brand campaign artwork">
          <div className="art-orbit orbit-one" />
          <div className="art-orbit orbit-two" />
          <div className="art-sun" />
          <div className="art-letter">O</div>
          <div className="art-tag"><span>MAKE</span><strong>AN IMPACT</strong></div>
          <div className="art-coordinate">19°04&apos; N&nbsp; / &nbsp;72°52&apos; E</div>
          <div className="art-side-note">BUILT FOR<br />REAL-WORLD<br />ATTENTION</div>
        </div>
        <div className="hero-index"><span>01</span> / 05&nbsp; —&nbsp; INTEGRATED MEDIA, INDIA</div>
      </section>

      <div className="home-about-image">
        <Image
          src="/about-section.jpg"
          alt="A digital brand campaign displayed in a busy shopping mall"
          fill
          sizes="100vw"
        />
      </div>

      <section className="intro-section content-wrap section-grid" id="about">
        <div className="section-number">01</div>
        <div className="intro-content">
          <p className="eyebrow">Who we are</p>
          <h2>A legacy of brand-building.<br /><span>The agility of day one.</span></h2>
          <div className="intro-columns">
            <p>
              With decades of industry leadership and the mindset of a startup,
              OTS combines time-tested expertise with new-age thinking — built
              for today&apos;s evolving marketing ecosystem.
            </p>
            <p>
              We act as true strategic partners: one accountable team driving
              ideas through to impactful execution, from traditional to
              digital, brand to activation.
            </p>
          </div>
          <Link className="text-link" href="/about/">Meet OTS <span aria-hidden="true">↗</span></Link>
        </div>
      </section>

      <section className="services-section" id="services">
        <div className="content-wrap">
          <div className="section-heading">
            <div>
              <p className="eyebrow">The index</p>
              <h2>What we do<span className="blue-period">.</span></h2>
            </div>
            <p className="section-aside">One connected media plan.<br />Made to move people.</p>
          </div>
          <ApiHomeServices fallback={fallbackHomeServices} />
          <Link className="text-link" href="/services/">See all services <span aria-hidden="true">↗</span></Link>
        </div>
      </section>

      <section className="quote-band">
        <div className="quote-mark">“</div>
        <blockquote>
          Consumers see thousands of messages a day. We make sure yours is the
          one they remember.
        </blockquote>
        <p>— OTS Communications</p>
        <span className="quote-index">A DIFFERENT KIND OF IMPRESSION</span>
      </section>

      <section className="machinery-section content-wrap">
        <div className="section-heading machinery-heading">
          <div>
            <p className="eyebrow">The machinery</p>
            <h2>Real tools behind<br />every plan<span className="blue-period">.</span></h2>
          </div>
          <p className="section-aside">
            Data to plan it. Technology to prove it.<br />People to make it happen.
          </p>
        </div>
        <ApiHomeTools fallback={fallbackTools} />
      </section>

      <section className="client-section">
        <div className="content-wrap">
          <p className="eyebrow">Good company, good work</p>
          <div className="client-head">
            <h2>Brands we&apos;ve<br /><span>partnered with.</span></h2>
            <Link className="text-link" href="/portfolio/">Explore our portfolio <span aria-hidden="true">↗</span></Link>
          </div>
          <ApiClientGrid fallbackNames={fallbackClientNames} />
        </div>
      </section>

      <section className="faq-section content-wrap">
        <p className="eyebrow">Planning a campaign</p>
        <h2>Common questions<span className="blue-period">.</span></h2>
        <div className="faq-list">
          {homeFaqs.map((faq) => (
            <details className="faq-item" key={faq.question}>
              <summary>{faq.question}<span aria-hidden="true">+</span></summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="home-cta content-wrap">
        <div>
          <p className="eyebrow">Got a brief?</p>
          <h2>Brief us on<br /><span>your brand.</span></h2>
        </div>
        <Link className="button button-light" href="/contact/">
          Start a conversation <span aria-hidden="true">↗</span>
        </Link>
        <span className="cta-stamp" aria-hidden="true">OTS<br />COMMUNICATIONS</span>
      </section>
    </>
  );
}
