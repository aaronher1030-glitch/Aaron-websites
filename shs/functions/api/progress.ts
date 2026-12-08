import {
  currentUser,
  isObject,
  json,
  readJson,
  summaryFromAttempts,
  unauthorized,
  validateProgressPayload,
} from "./_shared";
import type { PagesFunction } from "./_types";

const MAX_PAYLOAD_BYTES = 600_000;

/* The browser sends its offset in minutes east of UTC. Values outside the
   real-world range are clamped rather than rejected, so an odd client can
   never break its own saves. */
function tzOffsetFrom(body: unknown): number {
  if (!isObject(body)) return 0;
  const value = body.tzOffset;
  if (typeof value !== "number" || !Number.isFinite(value)) return 0;
  return Math.max(-840, Math.min(840, Math.round(value)));
}

export const onRequestGet: PagesFunction = async ({ request, env }) => {
  const db = env.DB;
  if (!db) return json({ progress: null });

  const user = await currentUser(request, env, db);
  if (!user) return unauthorized();

  const row = await db
    .prepare("SELECT data FROM progress WHERE user_id = ?")
    .bind(user.id)
    .first<{ data: string }>();

  if (!row) return json({ progress: null });

  try {
    const parsed: unknown = JSON.parse(row.data);
    if (!isObject(parsed) || !Array.isArray(parsed.attempts) || !Array.isArray(parsed.drills)) {
      return json({ progress: null });
    }
    return json({ progress: parsed });
  } catch {
    return json({ progress: null });
  }
};

export const onRequestPut: PagesFunction = async ({ request, env }) => {
  const db = env.DB;
  if (!db) return json({ error: "accounts_not_configured" }, 503);

  const user = await currentUser(request, env, db);
  if (!user) return unauthorized();

  const length = Number(request.headers.get("content-length") ?? "0");
  if (Number.isFinite(length) && length > MAX_PAYLOAD_BYTES) {
    return json({ error: "too_large", message: "This progress save is too large." }, 413);
  }

  const body = await readJson(request);
  const checked = validateProgressPayload(body);
  if (!checked.ok) {
    return json({ error: "bad_request", message: checked.message }, 400);
  }

  const serialized = JSON.stringify(checked.value);
  if (serialized.length > MAX_PAYLOAD_BYTES) {
    return json({ error: "too_large", message: "This progress save is too large." }, 413);
  }

  const summary = summaryFromAttempts(
    checked.value.attempts,
    Date.now(),
    tzOffsetFrom(body),
  );
  await db
    .prepare(
      `INSERT INTO progress (user_id, data, summary, updated_at)
       VALUES (?, ?, ?, ?)
       ON CONFLICT(user_id) DO UPDATE SET
         data = excluded.data,
         summary = excluded.summary,
         updated_at = excluded.updated_at`,
    )
    .bind(user.id, serialized, JSON.stringify(summary), Date.now())
    .run();

  await db
    .prepare("UPDATE users SET last_seen_at = ? WHERE id = ?")
    .bind(Date.now(), user.id)
    .run();

  return json({ ok: true, summary });
};
