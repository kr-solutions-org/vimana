import { cookies, draftMode } from "next/headers";
import { NextResponse } from "next/server";

const PERSPECTIVE_COOKIE = "sanity-preview-perspective";

function getSafeRedirectPath(raw: string | null): string {
  if (!raw) return "/";
  const trimmed = raw.trim();
  // Allow only same-origin relative paths (reject protocol-relative //, backslashes, or schemes).
  if (
    !trimmed.startsWith("/") ||
    trimmed.startsWith("//") ||
    trimmed.includes("\\") ||
    /[\r\n]/.test(trimmed)
  ) {
    return "/";
  }
  return trimmed;
}

export async function GET(request: Request) {
  draftMode().disable();

  const dev = process.env.NODE_ENV !== "production";
  const cookieStore = cookies();
  cookieStore.set({
    name: PERSPECTIVE_COOKIE,
    value: "",
    httpOnly: true,
    path: "/",
    maxAge: 0,
    secure: !dev,
    sameSite: dev ? "lax" : "none",
  });

  const { searchParams } = new URL(request.url);
  const redirectPath = getSafeRedirectPath(searchParams.get("redirect"));
  return NextResponse.redirect(new URL(redirectPath, request.url));
}
