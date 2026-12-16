import { createLegacyRedirect } from "@/lib/legacy-redirect";

export const GET = createLegacyRedirect("/");
export const HEAD = GET;
