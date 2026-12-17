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

function PersonCard({ person }: { person: Person }) {
  return (
    <article className="content-card" key={person.name}>
      {person.photo && <Image className="api-person-photo" src={person.photo} alt={person.name} width={900} height={600} unoptimized />}
      <h3>{person.name}</h3>
      <p>{person.position}</p>
      {person.experience_years != null && <p>{person.experience_years} years of experience</p>}
      {person.bio && <p>{person.bio.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim()}</p>}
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
          {(rows as Service[]).map((service) => <article className="content-card" key={service.slug}>
            <h3>{service.title}</h3><p>{service.short_description}</p><p>{service.description}</p>
            {service.tags?.length > 0 && <ul className="detail-list">{service.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>}
          </article>)}
        </div>
      )}
      {kind === "tools" && rows.length > 0 && (
        <div className="content-card-grid">
          {(rows as Tool[]).map((tool) => <article className="content-card" key={`${tool.label}-${tool.name}`}>
            <p className="eyebrow">{tool.label}</p><h3>{tool.name}</h3><p>{tool.description}</p>
          </article>)}
        </div>
      )}
      {kind === "team" && team && (
        <div className="content-card-grid">
          {team.founder && <PersonCard person={team.founder} />}
          {team.members?.map((person) => <PersonCard person={person} key={person.name} />)}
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
    <>
      <div className="client-grid">
        {displayedClients.map((client, index) => (
          <div className={`client-name client-${index + 1}`} key={client.name}>
            {client.logo ? <Image src={client.logo} alt={`${client.name} logo`} width={180} height={72} unoptimized /> : client.name}
          </div>
        ))}
      </div>
      {failed && <p className="form-note">Showing the available client list. Live API data could not be loaded.</p>}
    </>
  );
}

export function ApiHomeServices({ fallback }: { fallback: { number: string; title: string; detail: string; href: string }[] }) {
  const [services, setServices] = useState<Service[] | null>(null);

  useEffect(() => {
    let active = true;
    getApiData<Service[]>("services")
      .then((result) => { if (active) setServices(result); })
      .catch(() => undefined);
    return () => { active = false; };
  }, []);

  const rows = services?.length
    ? services.map((service, index) => ({
        number: String(index + 1).padStart(2, "0"),
        title: service.title,
        detail: service.short_description || service.description,
        href: "/services/",
      }))
    : fallback;

  return <div className="service-list">{rows.map((service) => (
    <Link className="service-row" href={service.href} key={`${service.number}-${service.title}`}>
      <span className="service-number">{service.number}</span>
      <h3>{service.title}</h3>
      <p>{service.detail}</p>
      <span className="row-arrow" aria-hidden="true">↗</span>
    </Link>
  ))}</div>;
}

export function ApiHomeTools({ fallback }: { fallback: Tool[] }) {
  const [tools, setTools] = useState<Tool[] | null>(null);

  useEffect(() => {
    let active = true;
    getApiData<Tool[]>("tools")
      .then((result) => { if (active) setTools(result); })
      .catch(() => undefined);
    return () => { active = false; };
  }, []);

  const rows = tools?.length ? tools : fallback;
  return <div className="tool-grid">{rows.map((tool) => (
    <article className="tool-card" key={`${tool.label}-${tool.name}`}>
      <p className="eyebrow">{tool.label}</p>
      <h3>{tool.name}</h3>
      <p>{tool.description}</p>
      <span className="card-cross" aria-hidden="true">+</span>
    </article>
  ))}</div>;
}

export function ApiSettings({ variant = "footer" }: { variant?: "footer" | "contact" }) {
  const [settings, setSettings] = useState<{
    company_name: string;
    email: string;
    tagline: string;
    linkedin_url: string | null;
    instagram_url: string | null;
  } | null>(null);

  useEffect(() => {
    let active = true;
    getApiData<typeof settings>("settings")
      .then((result) => { if (active && result) setSettings(result); })
      .catch(() => undefined);
    return () => { active = false; };
  }, []);

  return variant === "contact" ? (
    <div className="api-contact-settings">
      <div className="contact-detail"><span>Email</span><a href={`mailto:${settings?.email ?? "james@otscommunications.com"}`}>{settings?.email ?? "james@otscommunications.com"}</a></div>
      <div className="contact-detail"><span>Company</span><p>{settings?.company_name ?? "OTS Communications (I) Pvt Ltd"}</p></div>
    </div>
  ) : (
    <div className="api-footer-settings">
      <p>{settings?.company_name ?? "OTS Communications (I) Pvt Ltd"} — {settings?.tagline ?? "Integrated media, planned and delivered."}</p>
      <a href={`mailto:${settings?.email ?? "james@otscommunications.com"}`}>{settings?.email ?? "james@otscommunications.com"}</a>
      {(settings?.linkedin_url || settings?.instagram_url) && <div className="api-footer-socials">
        {settings.linkedin_url && <a href={settings.linkedin_url} target="_blank" rel="noreferrer">LinkedIn ↗</a>}
        {settings.instagram_url && <a href={settings.instagram_url} target="_blank" rel="noreferrer">Instagram ↗</a>}
      </div>}
    </div>
  );
}
