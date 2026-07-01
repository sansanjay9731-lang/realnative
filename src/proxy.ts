import { NextResponse, type NextRequest } from "next/server";

/**
 * Basic-auth gate for the admin dashboard.
 * Set REALNATIVE_ADMIN_USER + REALNATIVE_ADMIN_PASS in env;
 * defaults are weak but acceptable for v1 founder-only access.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (!pathname.startsWith("/admin")) {
    return NextResponse.next();
  }

  const user = process.env.REALNATIVE_ADMIN_USER ?? "captain";
  const pass = process.env.REALNATIVE_ADMIN_PASS ?? "harvest-thursday";

  const authHeader = request.headers.get("authorization");
  if (authHeader) {
    const [scheme, encoded] = authHeader.split(" ");
    if (scheme === "Basic" && encoded) {
      try {
        const decoded = Buffer.from(encoded, "base64").toString("utf8");
        const [u, p] = decoded.split(":");
        if (u === user && p === pass) {
          return NextResponse.next();
        }
      } catch {
        // fall through
      }
    }
  }

  return new NextResponse("Authentication required", {
    status: 401,
    headers: {
      "WWW-Authenticate": 'Basic realm="REAL NATIVE admin"',
    },
  });
}

export const config = {
  matcher: ["/admin/:path*"],
};
