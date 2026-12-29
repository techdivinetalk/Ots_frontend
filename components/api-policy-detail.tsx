"use client";

import { useEffect, useState } from "react";
import { createElement, type ReactNode } from "react";
import Link from "next/link";
import { getApiData } from "@/lib/ots-api";

type PolicyDetails = {
  title: string;
  slug: string;
  content: string;
  updated_at?: string;
};

function renderPolicyContent(content: string): ReactNode {
  const document = new DOMParser().parseFromString(content, "text/html");
  const allowedTags = new Set([
    "p", "h2", "h3", "h4", "ul", "ol", "li", "strong", "b", "em", "i", "br", "a",
  ]);

  function renderNode(node: Node, key: string): ReactNode {
    if (node.nodeType === Node.TEXT_NODE) return node.textContent;
    if (node.nodeType !== Node.ELEMENT_NODE) return null;

    const element = node as HTMLElement;
    const tag = element.tagName.toLowerCase();
    const children = Array.from(element.childNodes).map((child, index) => renderNode(child, `${key}-${index}`));
    if (!allowedTags.has(tag)) return children;
    if (tag === "br") return createElement("br", { key });

    if (tag === "a") {
      const href = element.getAttribute("href")?.trim();
      const safeHref = href && /^(https?:|mailto:|\/|#)/i.test(href) ? href : undefined;
      return safeHref
        ? createElement("a", { href: safeHref, key }, children)
        : createElement("span", { key }, children);
    }

    return createElement(tag, { key }, children);
  }

  return Array.from(document.body.childNodes).map((node, index) => renderNode(node, `policy-${index}`));
}

export function ApiPolicyDetail({ slug }: { slug: string }) {
  const [policy, setPolicy] = useState<PolicyDetails | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const [noData, setNoData] = useState(false);

  useEffect(() => {
    let active = true;
    getApiData<PolicyDetails | null>(`policies/${encodeURIComponent(slug)}`)
      .then((result) => {
        if (!active) return;
        if (result) setPolicy(result);
        else setNoData(true);
        setIsLoaded(true);
      })
      .catch(() => {
        if (active) {
          setFailed(true);
          setIsLoaded(true);
        }
      });
    return () => { active = false; };
  }, [slug]);

  return (
    <>
      <section className="inner-hero">
        <div className="content-wrap inner-hero-inner">
          <div className="breadcrumbs">
            <Link href="/">Home</Link>
            <span>/</span>
            <Link href="/privacy-terms/">Privacy &amp; terms</Link>
            <span>/</span>
            <span>{policy?.title ?? slug.replaceAll("-", " ")}</span>
          </div>
          <p className="eyebrow"><span className="eyebrow-dot" /> OTS policies</p>
          <h1>{policy?.title ?? slug.replaceAll("-", " ")}</h1>
          <span className="inner-hero-index">OTS / POLICIES / {slug.toUpperCase()}</span>
        </div>
        <div className="inner-hero-art" aria-hidden="true"><div /><span>OTS</span></div>
      </section>

      <section className="content-wrap">
        {!isLoaded && <p aria-live="polite">Loading policy…</p>}
        {failed && <p className="api-status" role="status">This policy is temporarily unavailable.</p>}
        {noData && <p className="api-status" role="status">No data found.</p>}
        {policy && (
          <article className="api-policy-content">
            <div>{renderPolicyContent(policy.content)}</div>
            {policy.updated_at && <small>Updated {new Date(policy.updated_at).toLocaleDateString()}</small>}
          </article>
        )}
      </section>
    </>
  );
}
