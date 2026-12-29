"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { getApiData } from "@/lib/ots-api";
import { fallbackTeam, type ApiTeam } from "@/lib/api-fallbacks";

function apiText(value: string | null | undefined) {
  if (!value) return null;
  const text = value.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
  return text || null;
}

function renderFounderBio(value: string) {
  const paragraphs = value
    .split(/<\/?p\b[^>]*>/i)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);

  return paragraphs.map((paragraph, paragraphIndex) => {
    const parts = paragraph.split(/(<\/?strong\b[^>]*>)/i);
    let isStrong = false;
    const content = parts.map((part, partIndex) => {
      if (/^<strong\b/i.test(part)) {
        isStrong = true;
        return null;
      }
      if (/^<\/strong\b/i.test(part)) {
        isStrong = false;
        return null;
      }
      return isStrong
        ? <strong key={partIndex}>{part}</strong>
        : part;
    });

    return <p key={paragraphIndex}>{content}</p>;
  });
}

export function AboutPageContent() {
  const [team, setTeam] = useState<ApiTeam | null>(null);
  const [teamError, setTeamError] = useState(false);
  const [teamLoaded, setTeamLoaded] = useState(false);

  useEffect(() => {
    let active = true;
    getApiData<ApiTeam | null>("team").then((data) => {
      if (active) {
        setTeam(data);
        setTeamLoaded(true);
      }
    }).catch(() => { if (active) setTeamError(true); });
    return () => { active = false; };
  }, []);

  const showSavedTeam = !teamLoaded || teamError;
  const founder = team?.founder ?? (showSavedTeam ? fallbackTeam.founder : null);
  const members = team && Array.isArray(team.members)
    ? team.members
    : showSavedTeam ? fallbackTeam.members : [];
  const founderBio = apiText(founder?.bio);
  const founderLinkedIn = founder?.linkedin_url;

  return (
    <main className="about-page">
      <section className="about-page-hero">
        <div className="about-page-hero-image" aria-hidden="true">
          <Image
            src="/about-hero.png"
            alt=""
            fill
            priority
            sizes="(max-width: 760px) 100vw, 50vw"
            unoptimized
          />
        </div>
        <div className="content-wrap about-page-hero-inner">
          <div className="breadcrumbs"><Link href="/">Home</Link><span>/</span><span>About</span></div>
          <p className="eyebrow"><span className="eyebrow-dot" /> About OTS Communications</p>
          <h1>Three decades of media.<br /><span>The mindset of a startup.</span></h1>
          <p className="about-page-intro">OTS Communications is a full-service media agency delivering integrated solutions across out-of-home, ATL, BTL activations and retail signage — built on a strong legacy of brand-building and run with the agility of day one.</p>
          {founder && <p className="about-founder-mark">
            {founder.position}
            {founder.experience_years != null && <> <span aria-hidden="true">·</span> {founder.experience_years} yrs</>}
          </p>}
          {teamLoaded && !teamError && !founder && <p className="api-status" role="status">No data found.</p>}
        </div>
        <span className="about-hero-index" aria-hidden="true">OTS / ABOUT</span>
      </section>

      <section className="about-founder-section">
        <div className="content-wrap about-section-grid">
          <span className="about-section-number">01</span>
          <div className="about-section-main">
            <p className="eyebrow">The founder</p>
            {founder ? (
              <>
                <h2>{founder.name}</h2>
                <p className="about-role">{founder.position}, OTS Communications</p>
                <div className={`about-founder-layout${founder.photo ? "" : " about-founder-layout-no-photo"}`}>
                  {founder.photo && <Image className="about-founder-photo" src={founder.photo} alt={founder.name} width={700} height={500} unoptimized />}
                  <div>
                    <div className="about-founder-bio">
                      {founderBio ? (
                        renderFounderBio(founder?.bio ?? "")
                      ) : showSavedTeam ? (
                        <>
                          <p>James Varghese is a veteran of the Indian media and advertising industry, with more than 33 years spent leading media strategy, planning and execution across categories and platforms.</p>
                          <p>He launched OTS Communications in January 2026 after decades of driving strategic media initiatives and building long-standing client relationships. OTS is the direct expression of a conviction formed over those decades: that real results come from strategic clarity, execution rigour and ownership.</p>
                          <p>His approach is deliberately hands-on — senior involvement on every mandate, close partnership at every stage of the campaign, and accountability for measurable outcomes rather than promises.</p>
                        </>
                      ) : (
                        <p className="api-status" role="status">No data found.</p>
                      )}
                    </div>
                    {founderLinkedIn && <a className="text-link" href={founderLinkedIn} target="_blank" rel="noreferrer">View James on LinkedIn <span aria-hidden="true">↗</span></a>}
                  </div>
                </div>
              </>
            ) : <p className="api-status" role="status">No data found.</p>}
          </div>
        </div>
      </section>

      <section className="about-expertise-section">
        <div className="content-wrap about-section-grid">
          <span className="about-section-number">30</span>
          <div className="about-section-main">
            <p className="eyebrow">Years in the making</p>
            <h2>Time-tested expertise, a new-age mindset.</h2>
            <div className="about-expertise-copy">
              <p>With three decades of industry leadership and the instincts of a startup, OTS combines proven experience with modern, agile thinking — built for today’s evolving marketing ecosystem.</p>
              <p>Consumers are exposed to thousands of messages a day. We place brands where attention is focused and valuable, converting fleeting moments into meaningful, measurable engagement. From traditional to digital, brand to activation, our integrated approach means one accountable partner driving ideas through to impactful execution.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="about-bench-section">
        <div className="content-wrap about-section-grid">
          <span className="about-section-number">02</span>
          <div className="about-section-main">
            <p className="eyebrow">The bench</p>
            <h2>Experience you can put in the room.</h2>
            <p className="about-bench-intro">Leadership is our credibility — specialists across strategy, ATL, digital, on-ground and commercial, with a combined two hundred-plus years of building brands. These are the people you’ll actually work with.</p>
            {teamError && <p className="api-status" role="status">Live team data is unavailable. Showing the saved team list.</p>}
            {!teamLoaded && !teamError && <p aria-live="polite">Loading team from the OTS API…</p>}
            {teamLoaded && !teamError && (!team || (!team.founder && members.length === 0)) && (
              <p className="api-status" role="status">No data found.</p>
            )}
            <div className="about-team-grid">
              {members.map((member) => {
                const bio = apiText(member.bio);
                return <article className="about-team-card" key={member.name}>
                  {member.photo && <Image className="about-team-photo" src={member.photo} alt={member.name} width={420} height={660} unoptimized />}
                  <h3>{member.name}</h3>
                  <p>{member.position}</p>
                  {member.experience_years != null && <p>{member.experience_years} years of experience</p>}
                  {bio && <p>{bio}</p>}
                  {member.linkedin_url && <a href={member.linkedin_url} target="_blank" rel="noreferrer">LinkedIn <span aria-hidden="true">↗</span></a>}
                </article>
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="about-page-cta content-wrap">
        <div><p className="eyebrow">Let’s build something</p><h2>worth seeing.</h2></div>
        <Link className="button button-dark" href="/contact/">Brief us on your brand <span aria-hidden="true">↗</span></Link>
      </section>
    </main>
  );
}
