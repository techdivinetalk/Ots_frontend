"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { getApiData } from "@/lib/ots-api";

type Person = {
  name: string;
  position: string;
  photo: string | null;
  linkedin_url: string | null;
  bio: string | null;
  experience_years: number | null;
};

type Team = { founder: Person | null; members: Person[] };

const founderLinkedIn = "https://www.linkedin.com/in/james-varghese-60b802b";
const fallbackMembers: Person[] = [
  { name: "Sushma Jhaveri", position: "Media Strategy", photo: "/sushma-jhaveri.jpg", linkedin_url: "https://www.linkedin.com/in/sushma-jhaveri-59303b5", bio: null, experience_years: null },
  { name: "Shweta Dudeja", position: "Business Head · North", photo: "/shweta-dudeja.jpg", linkedin_url: "https://www.linkedin.com/in/shweta-dudeja-44361aba", bio: null, experience_years: null },
  { name: "Mario Gabriel", position: "Business Head · South & West", photo: "/mario-gabriel.jpg", linkedin_url: "https://www.linkedin.com/in/mario-gabriel-4aa3ba7", bio: null, experience_years: null },
  { name: "Simran Bharti", position: "Business Head · East", photo: "/simran-bharti.jpg", linkedin_url: "https://www.linkedin.com/in/simran-bharti-0b150536", bio: null, experience_years: null },
  { name: "Austin Varghese", position: "Events & Activations", photo: "/austin-varghese.jpg", linkedin_url: "https://www.linkedin.com/in/austin-j-varghese-00bb95257", bio: null, experience_years: null },
  { name: "Nibin B", position: "Media Services", photo: "/nibin-b.jpg", linkedin_url: "https://www.linkedin.com/in/nibin-b-3b5274367", bio: null, experience_years: null },
  { name: "Paras Shah", position: "Director · Finance", photo: "/paras-shah.jpg", linkedin_url: "https://www.linkedin.com/in/paras-shah-divine", bio: null, experience_years: null },
];

export function AboutPageContent() {
  const [team, setTeam] = useState<Team | null>(null);
  const [teamError, setTeamError] = useState(false);

  useEffect(() => {
    let active = true;
    getApiData<Team>("team").then((data) => {
      if (active) setTeam(data);
    }).catch(() => { if (active) setTeamError(true); });
    return () => { active = false; };
  }, []);

  const founder = team?.founder;
  const members = team
    ? team.members.map((member) => ({
        ...member,
        photo: member.photo ?? fallbackMembers.find((fallback) => fallback.name === member.name)?.photo ?? null,
      }))
    : teamError ? fallbackMembers : [];
  const founderPhoto = founder?.photo ?? "/james-varghese.jpg";
  const founderBio = founder?.bio?.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
  const showApiFounderBio = founderBio && !/^todo$/i.test(founderBio);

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
          <p className="about-founder-mark">Founder &amp; CEO <span aria-hidden="true">·</span> {founder?.experience_years ?? 33} yrs</p>
        </div>
        <span className="about-hero-index" aria-hidden="true">OTS / ABOUT</span>
      </section>

      <section className="about-founder-section">
        <div className="content-wrap about-section-grid">
          <span className="about-section-number">01</span>
          <div className="about-section-main">
            <p className="eyebrow">The founder</p>
            <h2>{founder?.name ?? "James Varghese"}</h2>
            <p className="about-role">{founder?.position ?? "Founder & CEO"}, OTS Communications</p>
            <div className="about-founder-layout">
              <Image className="about-founder-photo" src={founderPhoto} alt={founder?.name ?? "James Varghese"} width={700} height={500} unoptimized />
              <div>
                <div className="about-founder-bio">
                  {showApiFounderBio ? (
                    <p>{founderBio}</p>
                  ) : (
                    <>
                      <p>James Varghese is a veteran of the Indian media and advertising industry, with more than 33 years spent leading media strategy, planning and execution across categories and platforms.</p>
                      <p>He launched OTS Communications in January 2026 after decades of driving strategic media initiatives and building long-standing client relationships. OTS is the direct expression of a conviction formed over those decades: that real results come from strategic clarity, execution rigour and ownership.</p>
                      <p>His approach is deliberately hands-on — senior involvement on every mandate, close partnership at every stage of the campaign, and accountability for measurable outcomes rather than promises.</p>
                    </>
                  )}
                </div>
                <a className="text-link" href={founder?.linkedin_url ?? founderLinkedIn} target="_blank" rel="noreferrer">View James on LinkedIn <span aria-hidden="true">↗</span></a>
              </div>
            </div>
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
            {!team && !teamError && <p aria-live="polite">Loading team from the OTS API…</p>}
            <div className="about-team-grid">
              {members.map((member) => (
                <article className="about-team-card" key={member.name}>
                  {member.photo && <Image className="about-team-photo" src={member.photo} alt={member.name} width={420} height={660} unoptimized />}
                  <h3>{member.name}</h3>
                  <p>{member.position}</p>
                  {member.linkedin_url && <a href={member.linkedin_url} target="_blank" rel="noreferrer">LinkedIn <span aria-hidden="true">↗</span></a>}
                </article>
              ))}
            </div>
            {team?.members.length === 0 && !team.founder && <p className="api-status" role="status">The API returned no team members.</p>}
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
