import { currentUser, json, publicUser } from "./_shared";
import type { PagesFunction } from "./_types";

export const onRequestGet: PagesFunction = async ({ request, env }) => {
  const db = env.DB;
  const configured = Boolean(
    db && env.SESSION_SECRET && env.GOOGLE_CLIENT_ID && env.GOOGLE_CLIENT_SECRET,
  );
  if (!db || !env.SESSION_SECRET) {
    return json({ user: null, configured: false });
  }
  try {
    const user = await currentUser(request, env, db);
    return json({ user: user ? publicUser(user) : null, configured });
  } catch {
    return json({ user: null, configured: false });
  }
};
