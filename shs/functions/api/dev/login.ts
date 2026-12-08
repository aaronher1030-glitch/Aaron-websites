import {
  SESSION_COOKIE,
  SESSION_TTL_SECONDS,
  cleanName,
  cookieHeader,
  isSecureRequest,
  json,
  readJson,
  signValue,
} from "../_shared";
import type { Env, PagesFunction } from "../_types";

/**
 * Local-only sign-in for testing the group board without Google credentials.
 * Disabled unless ALLOW_DEV_LOGIN=true and the request itself is local. The
 * configured APP_ORIGIN must be local too, so a tunnel or a production
 * misconfiguration cannot expose this endpoint.
 */
function isLocalHost(hostname: string): boolean {
  return hostname === "localhost" || hostname === "127.0.0.1" || hostname === "[::1]";
}

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  if (env.ALLOW_DEV_LOGIN !== "true" || !env.SESSION_SECRET || !env.DB) {
    return json({ error: "not_found" }, 404);
  }

  let requestUrl: URL;
  try {
    requestUrl = new URL(request.url);
  } catch {
    return json({ error: "not_found" }, 404);
  }
  if (!isLocalHost(requestUrl.hostname)) {
    return json({ error: "not_found" }, 404);
  }

  const configured = env.APP_ORIGIN?.trim();
  if (configured) {
    try {
      const appUrl = new URL(configured);
      if (appUrl.protocol !== "http:" || !isLocalHost(appUrl.hostname)) {
        return json({ error: "not_found" }, 404);
      }
    } catch {
      return json({ error: "not_found" }, 404);
    }
  }

  const originHeader = request.headers.get("origin");
  if (originHeader) {
    try {
      const originUrl = new URL(originHeader);
      if (originUrl.protocol !== "http:" || !isLocalHost(originUrl.hostname)) {
        return json({ error: "not_found" }, 404);
      }
    } catch {
      return json({ error: "not_found" }, 404);
    }
  }

  const body = await readJson(request);
  const name = cleanName((body as { name?: unknown } | null)?.name, 50) || "Local Student";
  const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 30) || "student";
  const id = `dev-${slug}`;
  const now = Date.now();

  await env.DB
    .prepare(
      `INSERT INTO users (id, google_sub, email, name, picture, created_at, last_seen_at)
       VALUES (?, ?, ?, ?, NULL, ?, ?)
       ON CONFLICT(google_sub) DO UPDATE SET
         name = excluded.name,
         last_seen_at = excluded.last_seen_at`,
    )
    .bind(id, `dev:${id}`, `${id}@localhost`, name, now, now)
    .run();

  const existing = await env.DB
    .prepare("SELECT id, name, email, picture FROM users WHERE google_sub = ?")
    .bind(`dev:${id}`)
    .first<{ id: string; name: string; email: string; picture: string | null }>();

  if (!existing) return json({ error: "not_found" }, 404);

  const session = await signValue(
    JSON.stringify({ uid: existing.id, exp: Date.now() + SESSION_TTL_SECONDS * 1000 }),
    env.SESSION_SECRET,
  );

  return json(
    { user: existing },
    200,
    {
      "set-cookie": cookieHeader(SESSION_COOKIE, session, {
        maxAge: SESSION_TTL_SECONDS,
        secure: isSecureRequest(request),
      }),
    },
  );
};
