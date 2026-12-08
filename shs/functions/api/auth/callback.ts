import {
  OAUTH_COOKIE,
  SESSION_COOKIE,
  SESSION_TTL_SECONDS,
  accountsNotConfigured,
  callbackUrl,
  cookieHeader,
  decodeJwtPayload,
  googleClaimsAreValid,
  isObject,
  isSecureRequest,
  parseCookies,
  redirect,
  safeReturnTo,
  signValue,
  verifyValue,
} from "../_shared";
import type { PagesFunction } from "../_types";

interface TokenResponse {
  id_token?: string;
  access_token?: string;
  error?: string;
  error_description?: string;
}

export const onRequestGet: PagesFunction = async ({ request, env }) => {
  if (!env.GOOGLE_CLIENT_ID || !env.GOOGLE_CLIENT_SECRET || !env.SESSION_SECRET || !env.DB) {
    return accountsNotConfigured();
  }

  const secure = isSecureRequest(request);
  const url = new URL(request.url);
  const oauthCookie = parseCookies(request)[OAUTH_COOKIE];

  if (url.searchParams.get("error")) {
    return redirect("/groups?auth=denied", {
      "set-cookie": cookieHeader(OAUTH_COOKIE, "", { maxAge: 0, secure }),
    });
  }

  if (!oauthCookie) {
    return redirect("/groups?auth=failed", {
      "set-cookie": cookieHeader(OAUTH_COOKIE, "", { maxAge: 0, secure }),
    });
  }

  const statePayload = await verifyValue(oauthCookie, env.SESSION_SECRET);
  if (!statePayload) {
    return redirect("/groups?auth=failed", {
      "set-cookie": cookieHeader(OAUTH_COOKIE, "", { maxAge: 0, secure }),
    });
  }

  let state: Record<string, unknown>;
  try {
    const parsed: unknown = JSON.parse(statePayload);
    if (!isObject(parsed)) throw new Error("bad state");
    state = parsed;
  } catch {
    return redirect("/groups?auth=failed", {
      "set-cookie": cookieHeader(OAUTH_COOKIE, "", { maxAge: 0, secure }),
    });
  }

  const expectedState = url.searchParams.get("state") ?? "";
  if (
    typeof state.state !== "string" ||
    state.state !== expectedState ||
    typeof state.exp !== "number" ||
    state.exp <= Date.now()
  ) {
    return redirect("/groups?auth=failed", {
      "set-cookie": cookieHeader(OAUTH_COOKIE, "", { maxAge: 0, secure }),
    });
  }

  const code = url.searchParams.get("code") ?? "";
  if (!code) {
    return redirect("/groups?auth=failed", {
      "set-cookie": cookieHeader(OAUTH_COOKIE, "", { maxAge: 0, secure }),
    });
  }

  let token: TokenResponse;
  try {
    const response = await fetch("https://oauth2.googleapis.com/token", {
      method: "POST",
      headers: { "content-type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        code,
        client_id: env.GOOGLE_CLIENT_ID,
        client_secret: env.GOOGLE_CLIENT_SECRET,
        redirect_uri: callbackUrl(request, env),
        grant_type: "authorization_code",
      }),
    });
    token = (await response.json()) as TokenResponse;
  } catch {
    return redirect("/groups?auth=failed", {
      "set-cookie": cookieHeader(OAUTH_COOKIE, "", { maxAge: 0, secure }),
    });
  }

  if (!token.id_token) {
    return redirect("/groups?auth=failed", {
      "set-cookie": cookieHeader(OAUTH_COOKIE, "", { maxAge: 0, secure }),
    });
  }

  const claims = decodeJwtPayload(token.id_token);
  if (!googleClaimsAreValid(claims, env.GOOGLE_CLIENT_ID)) {
    return redirect("/groups?auth=failed", {
      "set-cookie": cookieHeader(OAUTH_COOKIE, "", { maxAge: 0, secure }),
    });
  }

  const now = Date.now();
  const userId = `u_${claims.sub}`;
  const email = String(claims.email);
  const name =
    typeof claims.name === "string" && claims.name.trim().length > 0
      ? claims.name.trim().slice(0, 80)
      : email.split("@")[0];
  const picture =
    typeof claims.picture === "string" && claims.picture.startsWith("https://")
      ? claims.picture
      : null;

  try {
    await env.DB
      .prepare(
        `INSERT INTO users (id, google_sub, email, name, picture, created_at, last_seen_at)
         VALUES (?, ?, ?, ?, ?, ?, ?)
         ON CONFLICT(google_sub) DO UPDATE SET
           email = excluded.email,
           name = excluded.name,
           picture = excluded.picture,
           last_seen_at = excluded.last_seen_at`,
      )
      .bind(userId, claims.sub, email, name, picture, now, now)
      .run();
  } catch {
    return redirect("/groups?auth=failed", {
      "set-cookie": cookieHeader(OAUTH_COOKIE, "", { maxAge: 0, secure }),
    });
  }

  const existing = await env.DB
    .prepare("SELECT id FROM users WHERE google_sub = ?")
    .bind(claims.sub)
    .first<{ id: string }>();
  if (!existing) {
    return redirect("/groups?auth=failed", {
      "set-cookie": cookieHeader(OAUTH_COOKIE, "", { maxAge: 0, secure }),
    });
  }

  const session = await signValue(
    JSON.stringify({ uid: existing.id, exp: Date.now() + SESSION_TTL_SECONDS * 1000 }),
    env.SESSION_SECRET,
  );

  const headers = new Headers();
  headers.append(
    "set-cookie",
    cookieHeader(SESSION_COOKIE, session, {
      maxAge: SESSION_TTL_SECONDS,
      secure,
    }),
  );
  headers.append(
    "set-cookie",
    cookieHeader(OAUTH_COOKIE, "", { maxAge: 0, secure }),
  );

  return redirect(safeReturnTo(state.returnTo), headers);
};
