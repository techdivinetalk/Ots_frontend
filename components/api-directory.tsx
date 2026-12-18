"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { getApiData } from "@/lib/ots-api";
import {
  fallbackServices,
  fallbackTeam,
  type ApiPerson,
  type ApiService,
  type ApiTeam,
  type ApiTool,
} from "@/lib/api-fallbacks";

type Client = { name: string; logo: string | null };
type Policy = { title: string; slug: string };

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

function usableApiText(value: string | null | undefined) {
  if (!value) return null;
  const text = value.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
  return text || null;
}

function PersonCard({ person }: { person: ApiPerson }) {
  const photo = person.photo;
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

export function ApiDirectory({
  kind,
  embedded = false,
  showHeading = true,
  serviceSlug,
}: {
  kind: DirectoryKind;
  embedded?: boolean;
  showHeading?: boolean;
  serviceSlug?: string;
}) {
  const [data, setData] = useState<unknown>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    let active = true;
    const path = kind === "policies" ? "policies" : kind;
    getApiData<unknown>(path)
      .then((result) => {
        if (active) {
          setData(result);
          setIsLoaded(true);
        }
      })
      .catch(() => { if (active) setError("unavailable"); });
    return () => { active = false; };
  }, [kind]);

  const rows = Array.isArray(data) ? data as unknown[] : [];
  const apiTeam = kind === "team" && data && !Array.isArray(data) ? data as ApiTeam : null;
  const team = apiTeam ?? (error ? fallbackTeam : null);
  const serviceRows = Array.isArray(data) ? rows as ApiService[] : !isLoaded || error ? fallbackServices : [];
  const services = serviceSlug ? serviceRows.filter((service) => service.slug === serviceSlug) : serviceRows;

  const Wrapper = embedded ? "div" : "section";

  return (
    <Wrapper
      className={`api-directory content-wrap${embedded ? " api-directory-embedded" : ""}`}
      aria-labelledby={showHeading ? `api-${kind}-heading` : undefined}
      aria-label={showHeading ? undefined : heading[kind]}
    >
      <p className="eyebrow">Live data</p>
      {showHeading && <h2 id={`api-${kind}-heading`}>{heading[kind]}</h2>}
      <ApiStatus error={error} />
      {!isLoaded && !error && <p aria-live="polite">Loading…</p>}
      {kind === "clients" && rows.length > 0 && (
        <div className="content-card-grid portfolio-grid">
          {(rows as Client[]).map((client) => <article className="content-card" key={client.name}>
            {client.logo && <Image className="api-client-logo" src={client.logo} alt={`${client.name} logo`} width={500} height={200} unoptimized />}
            <h3>{client.name}</h3>
          </article>)}
        </div>
      )}
      {kind === "services" && services.length > 0 && (
        <div className="content-card-grid">
          {services.map((service) => (
            <article className="content-card" key={service.slug}>
              <h3>{service.title}</h3>
              {/* {service.short_description && <p>{service.short_description}</p>} */}
              {service.description && <p>{service.description}</p>}
              {service.tags?.length > 0 && <ul className="service-tag-list">{service.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>}
            </article>
          ))}
        </div>
      )}
      {kind === "services" && serviceSlug && Boolean(data) && services.length === 0 && rows.length > 0 && (
        <p>No data found.</p>
      )}
      {kind === "tools" && rows.length > 0 && (
        <div className="content-card-grid">
          {(rows as ApiTool[]).map((tool) => (
            <article className="content-card" key={`${tool.label}-${tool.name}`}>
              <p className="eyebrow">{tool.label}</p><h3>{tool.name}</h3>
              <p>{tool.description}</p>
            </article>
          ))}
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
          {(rows as Policy[]).map((policy) => (
            <Link
              className="button button-dark"
              href={`/privacy-terms/${encodeURIComponent(policy.slug)}/`}
              key={policy.slug}
            >
              {policy.title}
            </Link>
          ))}
        </div>
      )}
      {isLoaded && !error && kind === "team" && (!team || (!team.founder && !team.members?.length)) && (
        <p className="api-status" role="status">No data found.</p>
      )}
      {isLoaded && !error && kind !== "team" && rows.length === 0 && (
        <p className="api-status" role="status">No data found.</p>
      )}
    </Wrapper>
  );
}

export function ApiClientGrid({ fallbackNames }: { fallbackNames: string[] }) {
  const [clients, setClients] = useState<Client[] | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let active = true;
    getApiData<Client[] | null>("clients")
      .then((result) => { if (active) setClients(result ?? []); })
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
      {clients?.length === 0 && <p className="api-status" role="status">No data found.</p>}
    </div>
  );
}

export function ApiHomeServices({ fallback }: { fallback: { number: string; title: string; detail: string; href: string }[] }) {
  const [services, setServices] = useState<ApiService[] | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let active = true;
    getApiData<ApiService[] | null>("services")
      .then((result) => { if (active) setServices(result ?? []); })
      .catch(() => { if (active) setFailed(true); });
    return () => { active = false; };
  }, []);

  const rows = services
    ? services.map((service, index) => {
        return {
          number: String(index + 1).padStart(2, "0"),
          title: service.title,
          detail: service.short_description,
          href: service.slug === "btl-activations" ? "/btl-activations/" : "/services/",
        };
      })
    : fallback;

  return (
    <>
      {failed && <p className="api-status" role="status">Live services are unavailable. Showing the saved service list.</p>}
      {services?.length === 0 ? (
        <p className="api-status" role="status">No data found.</p>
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

export function ApiHomeTools({ fallback }: { fallback: ApiTool[] }) {
  const [tools, setTools] = useState<ApiTool[] | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let active = true;
    getApiData<ApiTool[] | null>("tools")
      .then((result) => { if (active) setTools(result ?? []); })
      .catch(() => { if (active) setFailed(true); });
    return () => { active = false; };
  }, []);

  const rows = tools ?? fallback;
  return (
    <>
      {failed && <p className="api-status" role="status">Live tools are unavailable. Showing the saved tools list.</p>}
      {tools?.length === 0 ? (
        <p className="api-status" role="status">No data found.</p>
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

export function ApiSettings({ variant = "footer" }: { variant?: "footer" | "contact" | "contact-link" }) {
  type Settings = {
    company_name: string;
    email: string;
    tagline: string;
    linkedin_url: string | null;
    instagram_url: string | null;
  };
  const [settings, setSettings] = useState<Settings | null>(null);
  const [failed, setFailed] = useState(false);
  const [noData, setNoData] = useState(false);

  useEffect(() => {
    let active = true;
    getApiData<Settings | null>("settings")
      .then((result) => {
        if (!active) return;
        if (result && Object.values(result).some(Boolean)) setSettings(result);
        else setNoData(true);
      })
      .catch(() => { if (active) setFailed(true); });
    return () => { active = false; };
  }, []);

  const email = settings?.email ?? (noData ? null : "james@otscommunications.com");

  if (variant === "contact-link") {
    return (
      <>
        {email && <a className="button button-dark" href={`mailto:${email}`}>Email OTS <span aria-hidden="true">↗</span></a>}
        {noData && <p className="api-status" role="status">No data found.</p>}
        {failed && <p className="api-status" role="status">Live contact details are unavailable. Showing saved contact details.</p>}
      </>
    );
  }

  return variant === "contact" ? (
    <>
      {!noData && <div className="api-contact-settings">
        <div className="contact-detail"><span>Email</span>{email ? <a href={`mailto:${email}`}>{email}</a> : <p>No data found.</p>}</div>
        <div className="contact-detail"><span>Company</span><p>{settings?.company_name ?? "OTS Communications (I) Pvt Ltd"}</p></div>
      </div>}
      {noData && <p className="api-status" role="status">No data found.</p>}
      {failed && <p className="api-status" role="status">Live contact details are unavailable. Showing saved contact details.</p>}
    </>
  ) : (
    <>
      {!noData && <div className="api-footer-settings">
        <p>{settings?.company_name ?? "OTS Communications (I) Pvt Ltd"} — {settings?.tagline ?? "Integrated media, planned and delivered."}</p>
        {email && <a href={`mailto:${email}`}>{email}</a>}
        {(settings?.linkedin_url || settings?.instagram_url) && <div className="api-footer-socials">
          {settings.linkedin_url && <a href={settings.linkedin_url} target="_blank" rel="noreferrer">LinkedIn ↗</a>}
          {settings.instagram_url && <a href={settings.instagram_url} target="_blank" rel="noreferrer">Instagram ↗</a>}
        </div>}
      </div>}
      {noData && <p className="api-status" role="status">No data found.</p>}
      {failed && <p className="api-status" role="status">Live contact details are unavailable. Showing saved contact details.</p>}
    </>
  );
}

export function ApiPolicyLinks() {
  const [policies, setPolicies] = useState<Policy[] | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let active = true;
    getApiData<Policy[] | null>("policies")
      .then((result) => { if (active) setPolicies(result ?? []); })
      .catch(() => { if (active) setFailed(true); });
    return () => { active = false; };
  }, []);

  if (failed) {
    return <p className="api-status" role="status">Policies are temporarily unavailable.</p>;
  }
  if (policies === null) {
    return <p aria-live="polite">Loading policies…</p>;
  }
  if (policies.length === 0) {
    return <p className="api-status" role="status">No data found.</p>;
  }

  return (
    <>
      {policies.map((policy) => (
        <Link href={`/privacy-terms/${encodeURIComponent(policy.slug)}/`} key={policy.slug}>
          {policy.title}
        </Link>
      ))}
    </>
  );
}
