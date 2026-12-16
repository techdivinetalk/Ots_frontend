import { NextResponse, type NextRequest } from "next/server";

export function createLegacyRedirect(destination: string) {
  return function redirect(request: NextRequest) {
    return NextResponse.redirect(new URL(destination, request.url), { status: 301 });
  };
}
