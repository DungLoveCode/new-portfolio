import { type NextRequest, NextResponse } from "next/server";
import { projects } from "@/data/projects";

export const config = { matcher: "/projects/:slug" };

// Check before the streamed app shell commits an HTTP 200 for an unknown slug.
export function proxy(request: NextRequest) {
  const path = request.nextUrl.pathname.replace(/\/$/, "");
  if (projects.some(({ slug }) => path === `/projects/${slug}`))
    return NextResponse.next();
  return NextResponse.rewrite(new URL("/404", request.url), { status: 404 });
}
