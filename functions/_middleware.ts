interface Env {
  SITE_USER?: string;
  SITE_PASS?: string;
}

const PUBLIC_PATHS = new Set([
  "/app-privacy",
  "/privacy",
  "/delete-account",
  "/terms",
  "/en/privacy",
  "/en/delete-account",
  "/en/terms",
  "/robots.txt",
  "/favicon.svg",
]);

function isPublicPath(pathname: string): boolean {
  const normalized = pathname.length > 1 && pathname.endsWith("/")
    ? pathname.slice(0, -1)
    : pathname;
  if (PUBLIC_PATHS.has(normalized)) return true;
  // Allow CSS/JS/logo assets so Google Play legal pages render cleanly
  if (normalized.startsWith("/_astro/")) return true;
  if (normalized === "/images/logo-horizontal.svg" || normalized === "/images/logo-mark.svg") return true;
  return false;
}

function constantTimeEqual(a: string, b: string): boolean {
  const enc = new TextEncoder();
  const ab = enc.encode(a);
  const bb = enc.encode(b);
  const len = Math.max(ab.length, bb.length);
  let diff = ab.length ^ bb.length;
  for (let i = 0; i < len; i++) {
    diff |= (ab[i] ?? 0) ^ (bb[i] ?? 0);
  }
  return diff === 0;
}

function unauthorizedResponse(realm: string): Response {
  return new Response("Truy cập nội bộ — Vui lòng đăng nhập.", {
    status: 401,
    headers: {
      "WWW-Authenticate": `Basic realm="${realm}", charset="UTF-8"`,
      "X-Robots-Tag": "noindex, nofollow, noarchive",
      "Cache-Control": "no-store",
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
}

interface PagesContext {
  request: Request;
  env: Env;
  next: () => Promise<Response>;
}

export async function onRequest(context: PagesContext): Promise<Response> {
  const url = new URL(context.request.url);

  if (isPublicPath(url.pathname)) {
    const res = await context.next();
    const headers = new Headers(res.headers);
    headers.set("X-Robots-Tag", "noindex, nofollow, noarchive");
    return new Response(res.body, {
      status: res.status,
      statusText: res.statusText,
      headers,
    });
  }

  const expectedPass = context.env.SITE_PASS;
  const expectedUser = context.env.SITE_USER || "admin";

  // Fail-closed: if SITE_PASS is not configured yet in Cloudflare Pages env vars,
  // keep the site completely hidden until configured.
  if (!expectedPass || expectedPass.trim().length === 0) {
    return new Response(
      "Website đang tạm ẩn để bảo trì nội bộ. (Chưa cấu hình SITE_PASS trên Cloudflare Pages.)",
      {
        status: 503,
        headers: {
          "X-Robots-Tag": "noindex, nofollow, noarchive",
          "Cache-Control": "no-store",
          "Content-Type": "text/plain; charset=utf-8",
        },
      }
    );
  }

  const authHeader = context.request.headers.get("Authorization") || "";
  if (!authHeader.startsWith("Basic ")) {
    return unauthorizedResponse("CongTrinhSnap Private Preview");
  }

  let decoded = "";
  try {
    decoded = atob(authHeader.slice(6).trim());
  } catch {
    return unauthorizedResponse("CongTrinhSnap Private Preview");
  }

  const sep = decoded.indexOf(":");
  if (sep < 0) {
    return unauthorizedResponse("CongTrinhSnap Private Preview");
  }

  const user = decoded.slice(0, sep);
  const pass = decoded.slice(sep + 1);
  if (!constantTimeEqual(user, expectedUser) || !constantTimeEqual(pass, expectedPass)) {
    return unauthorizedResponse("CongTrinhSnap Private Preview");
  }

  const response = await context.next();
  const headers = new Headers(response.headers);
  headers.set("X-Robots-Tag", "noindex, nofollow, noarchive");
  headers.set("Cache-Control", "private, no-store");
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}
