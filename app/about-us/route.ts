import { createLegacyRedirect } from "@/lib/legacy-redirect";

export const GET = createLegacyRedirect("/about/");
export const HEAD = GET;
