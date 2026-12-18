"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { getApiData } from "@/lib/ots-api";

type Client = { name: string; logo: string | null };
type Service = {
  title: string;
  slug: string;
  short_description: string;
  description: string;
  tags: string[];
};
type Tool = { label: string; name: string; description: string };
type Person = {
  name: string;
  position: string;
  photo: string | null;
  linkedin_url: string | null;
  bio: string | null;
  experience_years: number | null;
};
type Team = { founder: Person | null; members: Person[] };
type Policy = { title: string; slug: string };
type PolicyDetails = Policy & { content: string; updated_at: string };

type DirectoryKind = "clients" | "services" | "tools" | "team" | "policies";

const heading: Record<DirectoryKind, string> = {
  clients: "Brands we’ve partnered with",
  services: "Our services",
  tools: "Tools and data sources",
  team: "The OTS team",
  policies: "Policies",
};

function ApiStatus({ error }: { error: string | null }) {
  if (!error) return null;
  return <p className="api-status" role="status">This information is temporarily unavailable.</p>;
}

const fallbackPhotos: Record<string, string> = {
  "James Varghese": "/james-varghese.jpg",
  "Sushma Jhaveri": "/sushma-jhaveri.jpg",
  "Shweta Dudeja": "/shweta-dudeja.jpg",
  "Mario Gabriel": "/mario-gabriel.jpg",
  "Simran Bharti": "/simran-bharti.jpg",
  "Austin Varghese": "/austin-varghese.jpg",
  "Nibin B": "/nibin-b.jpg",
  "Paras Shah": "/paras-shah.jpg",
};

function usableApiText(value: string | null | undefined) {
  if (!value) return null;
  const text = value.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
  return /^todo$/i.test(text) ? null : text;
}

const fallbackServiceCopy: Record<string, { short_description: string; description: string }> = {
  "atl-ott": {
    short_description: "Television, print, radio and OTT planned around real reach, frequency and audience attention.",
    description: "Campaign formats include FCT and non-FCT, sponsorships, in-show integrations and across 60-plus channels and genres.",
  },
  "btl-activations": {
    short_description: "Experiential, mall, RWA, school and college activations, on-ground events, MICE, rural campaigns and trade marketing.",
    description: "Brand experiences designed around participation, approved locations, field teams and measurable campaign outcomes.",
  },
  ooh: {
    short_description: "Billboards, transit and ambient media placed where attention is focused and valuable.",
    description: "Out-of-home formats planned around location, audience movement, visibility and campaign reach.",
  },
  "visual-merchandising": {
    short_description: "Storefront and in-store branding that makes the last metres before purchase work harder.",
    description: "Consistent retail visibility from storefront to point of sale.",
  },
  digital: {
    short_description: "Performance, brand and hyper-local campaigns planned to work with the wider media mix.",
    description: "Digital formats coordinated with ATL, OOH and BTL activity around the campaign objective.",
  },
};

const fallbackToolCopy: Record<string, string> = {
  "BARC Data": "Television audience measurement for media planning.",
  "IRS Data": "Readership data to help guide campaign investment.",
  DOOHIT: "Ad-tech for out-of-home and digital out-of-home campaigns.",
  Roadstar: "Out-of-home reach and frequency planning.",
  Valudate: "Independent campaign monitoring and delivery checks.",
  "Time Monitoring": "Out-of-home advertising and competitive intelligence.",
};

function PersonCard({ person }: { person: Person }) {
  const photo = person.photo ?? fallbackPhotos[person.name] ?? null;
  const bio = usableApiText(person.bio);
  return (
    <article className="content-card" key={person.name}>
      {photo && <Image className="api-person-photo" src={photo} alt={person.name} width={900} height={600} unoptimized />}
      <h3>{person.name}</h3>
      <p>{person.position}</p>
      {person.experience_years != null && <p>{person.experience_years} years of experience</p>}
      {bio && <p>{bio}</p>}
      {person.linkedin_url && <a href={person.linkedin_url} target="_blank" rel="noreferrer">LinkedIn ↗</a>}
    </article>
  );
}

export function ApiDirectory({ kind, embedded = false }: { kind: DirectoryKind; embedded?: boolean }) {
  const [data, setData] = useState<unknown>(null);
  const [error, setError] = useState<string | null>(null);
  const [selectedPolicy, setSelectedPolicy] = useState<PolicyDetails | null>(null);

  useEffect(() => {
    let active = true;
    const path = kind === "policies" ? "policies" : kind;
    getApiData<unknown>(path)
      .then((result) => { if (active) setData(result); })
      .catch(() => { if (active) setError("unavailable"); });
    return () => { active = false; };
  }, [kind]);

  async function openPolicy(policy: Policy) {
    try {
      const details = await getApiData<PolicyDetails>(`policies/${encodeURIComponent(policy.slug)}`);
      setSelectedPolicy(details);
    } catch {
      setError("unavailable");
    }
  }

  const rows = Array.isArray(data) ? data as unknown[] : [];
  const team = data && !Array.isArray(data) ? data as Team : null;

  const Wrapper = embedded ? "div" : "section";

  return (
    <Wrapper className={`api-directory content-wrap${embedded ? " api-directory-embedded" : ""}`} aria-labelledby={`api-${kind}-heading`}>
      <p className="eyebrow">Live data</p>
      <h2 id={`api-${kind}-heading`}>{heading[kind]}</h2>
      <ApiStatus error={error} />
      {!data && !error && <p aria-live="polite">Loading…</p>}
      {kind === "clients" && rows.length > 0 && (
        <div className="content-card-grid portfolio-grid">
          {(rows as Client[]).map((client) => <article className="content-card" key={client.name}>
            {client.logo && <Image className="api-client-logo" src={client.logo} alt={`${client.name} logo`} width={500} height={200} unoptimized />}
            <h3>{client.name}</h3>
          </article>)}
        </div>
      )}
      {kind === "services" && rows.length > 0 && (
        <div className="content-card-grid">
          {(rows as Service[]).map((service) => {
            const fallback = fallbackServiceCopy[service.slug];
            const shortDescription = usableApiText(service.short_description) ?? fallback?.short_description;
            const description = usableApiText(service.description) ?? fallback?.description;
            return (
              <article className="content-card" key={service.slug}>
                <h3>{service.title}</h3>
                {shortDescription && <p>{shortDescription}</p>}
                {description && <p>{description}</p>}
                {service.tags?.length > 0 && <ul className="detail-list">{service.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>}
              </article>
            );
          })}
        </div>
      )}
      {kind === "tools" && rows.length > 0 && (
        <div className="content-card-grid">
          {(rows as Tool[]).map((tool) => {
            const description = usableApiText(tool.description) ?? fallbackToolCopy[tool.name];
            return (
              <article className="content-card" key={`${tool.label}-${tool.name}`}>
                <p className="eyebrow">{tool.label}</p><h3>{tool.name}</h3>
                {description && <p>{description}</p>}
              </article>
            );
          })}
        </div>
      )}
      {kind === "team" && team && (
        <div className="content-card-grid">
          {team.founder && <PersonCard person={team.founder} />}
          {team.members?.map((person) => <PersonCard person={person} key={person.name} />)}
          {!team.founder && team.members?.length === 0 && <p>The API returned no team records.</p>}
        </div>
      )}
      {kind === "policies" && rows.length > 0 && (
        <div className="api-policy-list">
          {(rows as Policy[]).map((policy) => <button className="button button-dark" type="button" key={policy.slug} onClick={() => void openPolicy(policy)}>{policy.title}</button>)}
          {selectedPolicy && <article className="api-policy-content" aria-live="polite">
            <h3>{selectedPolicy.title}</h3>
            <div>{selectedPolicy.content.replace(/<\/(p|li|h[1-6]|div)>/gi, "\n\n").replace(/<br\s*\/?\s*>/gi, "\n").replace(/<[^>]*>/g, "").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">")}</div>
            <small>Updated {new Date(selectedPolicy.updated_at).toLocaleDateString()}</small>
          </article>}
        </div>
      )}
      {Boolean(data) && rows.length === 0 && !team && <p>The API returned no {kind} records.</p>}
    </Wrapper>
  );
}

export function ApiClientGrid({ fallbackNames }: { fallbackNames: string[] }) {
  const [clients, setClients] = useState<Client[] | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let active = true;
    getApiData<Client[]>("clients")
      .then((result) => { if (active) setClients(result); })
      .catch(() => { if (active) setFailed(true); });
    return () => { active = false; };
  }, []);

  const displayedClients = clients ?? fallbackNames.map((name) => ({ name, logo: null }));
  return (
    <div aria-live="polite">
      <div className="client-grid">
        {displayedClients.map((client, index) => (
          <div className={`client-name client-${index + 1}`} key={client.name}>
            {client.logo ? <Image src={client.logo} alt={`${client.name} logo`} width={180} height={72} unoptimized /> : client.name}
          </div>
        ))}
      </div>
      {failed && <p className="api-status" role="status">Live client data is unavailable. Showing the saved client list.</p>}
      {clients?.length === 0 && <p className="api-status" role="status">The API returned no client records.</p>}
    </div>
  );
}

export function ApiHomeServices({ fallback }: { fallback: { number: string; title: string; detail: string; href: string }[] }) {
  const [services, setServices] = useState<Service[] | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let active = true;
    getApiData<Service[]>("services")
      .then((result) => { if (active) setServices(result); })
      .catch(() => { if (active) setFailed(true); });
    return () => { active = false; };
  }, []);

  const rows = services
    ? services.map((service, index) => {
        const fallbackCopy = fallbackServiceCopy[service.slug];
        return {
          number: String(index + 1).padStart(2, "0"),
          title: service.title,
          detail: usableApiText(service.short_description) ?? usableApiText(service.description) ?? fallbackCopy?.short_description ?? fallback[index]?.detail ?? "",
          href: service.slug === "btl-activations" ? "/btl-activations/" : "/services/",
        };
      })
    : fallback;

  return (
    <>
      {failed && <p className="api-status" role="status">Live services are unavailable. Showing the saved service list.</p>}
      {services?.length === 0 ? (
        <p className="api-status" role="status">The API returned no services.</p>
      ) : (
        <div className="service-list">{rows.map((service) => (
          <Link className="service-row" href={service.href} key={`${service.number}-${service.title}`}>
            <span className="service-number">{service.number}</span>
            <h3>{service.title}</h3>
            <p>{service.detail}</p>
            <span className="row-arrow" aria-hidden="true">↗</span>
          </Link>
        ))}</div>
      )}
    </>
  );
}

export function ApiHomeTools({ fallback }: { fallback: Tool[] }) {
  const [tools, setTools] = useState<Tool[] | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let active = true;
    getApiData<Tool[]>("tools")
      .then((result) => { if (active) setTools(result); })
      .catch(() => { if (active) setFailed(true); });
    return () => { active = false; };
  }, []);

  const rows = tools
    ? tools.map((tool) => ({
        ...tool,
        description: usableApiText(tool.description) ?? fallbackToolCopy[tool.name] ?? fallback.find((item) => item.name === tool.name)?.description ?? "",
      }))
    : fallback;
  return (
    <>
      {failed && <p className="api-status" role="status">Live tools are unavailable. Showing the saved tools list.</p>}
      {tools?.length === 0 ? (
        <p className="api-status" role="status">The API returned no tools.</p>
      ) : (
        <div className="tool-grid">{rows.map((tool) => (
          <article className="tool-card" key={`${tool.label}-${tool.name}`}>
            <p className="eyebrow">{tool.label}</p>
            <h3>{tool.name}</h3>
            <p>{tool.description}</p>
            <span className="card-cross" aria-hidden="true">+</span>
          </article>
        ))}</div>
      )}
    </>
  );
}

export function ApiSettings({ variant = "footer" }: { variant?: "footer" | "contact" }) {
  const [settings, setSettings] = useState<{
    company_name: string;
    email: string;
    tagline: string;
    linkedin_url: string | null;
    instagram_url: string | null;
  } | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let active = true;
    getApiData<typeof settings>("settings")
      .then((result) => { if (active && result) setSettings(result); })
      .catch(() => { if (active) setFailed(true); });
    return () => { active = false; };
  }, []);

  return variant === "contact" ? (
    <>
      <div className="api-contact-settings">
        <div className="contact-detail"><span>Email</span><a href={`mailto:${settings?.email ?? "james@otscommunications.com"}`}>{settings?.email ?? "james@otscommunications.com"}</a></div>
        <div className="contact-detail"><span>Company</span><p>{settings?.company_name ?? "OTS Communications (I) Pvt Ltd"}</p></div>
      </div>
      {failed && <p className="api-status" role="status">Live contact details are unavailable. Showing saved contact details.</p>}
    </>
  ) : (
    <>
      <div className="api-footer-settings">
        <p>{settings?.company_name ?? "OTS Communications (I) Pvt Ltd"} — {settings?.tagline ?? "Integrated media, planned and delivered."}</p>
        <a href={`mailto:${settings?.email ?? "james@otscommunications.com"}`}>{settings?.email ?? "james@otscommunications.com"}</a>
        {(settings?.linkedin_url || settings?.instagram_url) && <div className="api-footer-socials">
          {settings.linkedin_url && <a href={settings.linkedin_url} target="_blank" rel="noreferrer">LinkedIn ↗</a>}
          {settings.instagram_url && <a href={settings.instagram_url} target="_blank" rel="noreferrer">Instagram ↗</a>}
        </div>}
      </div>
      {failed && <p className="api-status" role="status">Live contact details are unavailable. Showing saved contact details.</p>}
    </>
  );
}
