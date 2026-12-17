import Link from "next/link";

type LegacyRedirectProps = {
  destination: string;
};

export function LegacyRedirect({ destination }: LegacyRedirectProps) {
  return (
    <>
      <meta httpEquiv="refresh" content={`0;url=${destination}`} />
      <div className="legacy-redirect content-wrap">
        <p>This page has moved.</p>
        <Link href={destination}>Continue to the new page</Link>
      </div>
    </>
  );
}
