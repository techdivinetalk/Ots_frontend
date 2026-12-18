"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getApiData } from "@/lib/ots-api";

type PolicyDetails = {
  title: string;
  slug: string;
  content: string;
  updated_at?: string;
};

function policyText(content: string) {
  return content
    .replace(/<\/(p|li|h[1-6]|div)>/gi, "\n\n")
    .replace(/<br\s*\/?\s*>/gi, "\n")
    .replace(/<[^>]*>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");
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
            <div>{policyText(policy.content)}</div>
            {policy.updated_at && <small>Updated {new Date(policy.updated_at).toLocaleDateString()}</small>}
          </article>
        )}
      </section>
    </>
  );
}
