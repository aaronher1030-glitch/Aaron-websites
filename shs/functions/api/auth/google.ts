import {
  OAUTH_COOKIE,
  OAUTH_TTL_SECONDS,
  accountsNotConfigured,
  callbackUrl,
  cookieHeader,
  isSecureRequest,
  randomToken,
  redirect,
  safeReturnTo,
  signValue,
} from "../_shared";
import type { PagesFunction } from "../_types";

export const onRequestGet: PagesFunction = async ({ request, env }) => {
  if (!env.GOOGLE_CLIENT_ID || !env.GOOGLE_CLIENT_SECRET || !env.SESSION_SECRET) {
    return accountsNotConfigured();
  }

  const url = new URL(request.url);
  const returnTo = safeReturnTo(url.searchParams.get("returnTo"));
  const state = randomToken(24);
  const signedState = await signValue(
    JSON.stringify({ state, returnTo, exp: Date.now() + OAUTH_TTL_SECONDS * 1000 }),
    env.SESSION_SECRET,
  );

  const target = new URL("https://accounts.google.com/o/oauth2/v2/auth");
  target.searchParams.set("client_id", env.GOOGLE_CLIENT_ID);
  target.searchParams.set("redirect_uri", callbackUrl(request, env));
  target.searchParams.set("response_type", "code");
  target.searchParams.set("scope", "openid email profile");
  target.searchParams.set("state", state);
  target.searchParams.set("prompt", "select_account");
  target.searchParams.set("include_granted_scopes", "true");

  return redirect(target.toString(), {
    "set-cookie": cookieHeader(OAUTH_COOKIE, signedState, {
      maxAge: OAUTH_TTL_SECONDS,
      secure: isSecureRequest(request),
    }),
  });
};
