import { ApiPolicyDetail } from "@/components/api-policy-detail";

export function generateStaticParams() {
  return [
    { slug: "privacy-policy" },
    { slug: "terms-and-conditions" },
  ];
}

export default async function PolicyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <ApiPolicyDetail key={slug} slug={slug} />;
}
