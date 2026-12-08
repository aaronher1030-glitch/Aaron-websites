import type { D1Database, Env } from "./_types";

export const SESSION_COOKIE = "shs_session";
export const OAUTH_COOKIE = "shs_oauth";
export const SESSION_TTL_SECONDS = 60 * 60 * 24 * 30;
export const OAUTH_TTL_SECONDS = 60 * 10;

export const SUBJECT_KEYS = ["genmath", "stats", "gensci", "chem"] as const;
export type SubjectKey = (typeof SUBJECT_KEYS)[number];

export type AttemptMode = "practice" | "timed" | "single";

export interface UserRow {
  id: string;
  google_sub: string;
  email: string;
  name: string;
  picture: string | null;
  created_at: number;
  last_seen_at: number;
}

export interface PublicUser {
  id: string;
  name: string;
  email: string;
  picture: string | null;
}

export interface StoredAttempt {
  /** Client-generated and stable, so a merge never duplicates an answer. */
  id: string;
  qid: string;
  correct: boolean;
  choice: number;
  ts: number;
  elapsedSec: number;
  mode: AttemptMode;
}

export interface StoredDrill {
  id: string;
  name: string;
  subjectId?: SubjectKey;
  mode: "practice" | "timed";
  qids: string[];
  answers: Record<string, number>;
  checked: Record<string, boolean>;
  flagged: Record<string, boolean>;
  logged: Record<string, boolean>;
  index: number;
  limitSec: number;
  elapsedSec: number;
  startedAt: number;
  finishedAt?: number;
  done: boolean;
}

export interface StoredProgress {
  attempts: StoredAttempt[];
  drills: StoredDrill[];
  createdAt: number;
}

export interface SubjectSummary {
  seen: number;
  answered: number;
  correct: number;
  accuracy: number;
}

export interface ProgressSummary {
  seen: number;
  answered: number;
  correct: number;
  accuracy: number;
  streak: number;
  lastActiveAt: number;
  subjects: Record<SubjectKey, SubjectSummary>;
}

export interface GroupRow {
  id: string;
  name: string;
  join_code: string;
  owner_id: string;
  created_at: number;
  role?: string;
  member_count?: number;
}

export interface GroupMemberRow {
  id: string;
  name: string;
  picture: string | null;
  role: string;
  joined_at: number;
  summary: string | null;
  updated_at: number | null;
}

/* ---------- Encoding and signing ---------- */

export function base64UrlEncode(bytes: Uint8Array): string {
  let binary = "";
  for (let index = 0; index < bytes.length; index += 1) {
    binary += String.fromCharCode(bytes[index]);
  }
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

export function base64UrlDecode(value: string): Uint8Array {
  const padded = value.replace(/-/g, "+").replace(/_/g, "/") +
    "=".repeat((4 - (value.length % 4)) % 4);
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let index = 0; index < binary.length; index += 1) {
    bytes[index] = binary.charCodeAt(index);
  }
  return bytes;
}

async function hmac(secret: string, value: string): Promise<string> {
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const signature = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(value));
  return base64UrlEncode(new Uint8Array(signature));
}

function constantTimeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let result = 0;
  for (let index = 0; index < a.length; index += 1) {
    result |= a.charCodeAt(index) ^ b.charCodeAt(index);
  }
  return result === 0;
}

export async function signValue(value: string, secret: string): Promise<string> {
  const encoded = base64UrlEncode(new TextEncoder().encode(value));
  const signature = await hmac(secret, encoded);
  return `${encoded}.${signature}`;
}

export async function verifyValue(value: string, secret: string): Promise<string | null> {
  const separator = value.lastIndexOf(".");
  if (separator <= 0) return null;
  const encoded = value.slice(0, separator);
  const signature = value.slice(separator + 1);
  const expected = await hmac(secret, encoded);
  if (!constantTimeEqual(signature, expected)) return null;
  try {
    return new TextDecoder().decode(base64UrlDecode(encoded));
  } catch {
    return null;
  }
}

export function randomToken(bytes = 24): string {
  const value = new Uint8Array(bytes);
  crypto.getRandomValues(value);
  return base64UrlEncode(value);
}

export function randomCode(): string {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const value = new Uint8Array(6);
  crypto.getRandomValues(value);
  let code = "";
  for (const byte of value) {
    code += alphabet[byte % alphabet.length];
  }
  return code;
}

/* ---------- HTTP helpers ---------- */

export function json(data: unknown, status = 200, headers?: HeadersInit): Response {
  const head = new Headers(headers);
  head.set("content-type", "application/json; charset=utf-8");
  head.set("cache-control", "no-store");
  head.set("x-content-type-options", "nosniff");
  return new Response(JSON.stringify(data), { status, headers: head });
}

export function redirect(location: string, headers?: HeadersInit): Response {
  const head = new Headers(headers);
  head.set("location", location);
  head.set("cache-control", "no-store");
  return new Response(null, { status: 302, headers: head });
}

export function accountsNotConfigured(): Response {
  return json(
    {
      error: "accounts_not_configured",
      message: "Sign-in is not configured on this copy of the site yet.",
    },
    503,
  );
}

export function unauthorized(): Response {
  return json({ error: "unauthorized", message: "Sign in first." }, 401);
}

export function notFound(message = "Not found."): Response {
  return json({ error: "not_found", message }, 404);
}

export function badRequest(message: string): Response {
  return json({ error: "bad_request", message }, 400);
}

export async function readJson(request: Request): Promise<unknown> {
  if (!(request.headers.get("content-type") ?? "").includes("application/json")) {
    return null;
  }
  try {
    return await request.json();
  } catch {
    return null;
  }
}

export function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function cleanName(value: unknown, maxLength = 60): string {
  if (typeof value !== "string") return "";
  return value.replace(/\s+/g, " ").trim().slice(0, maxLength);
}

export function safeReturnTo(value: unknown, fallback = "/groups"): string {
  if (typeof value !== "string") return fallback;
  const trimmed = value.trim();
  if (
    !trimmed.startsWith("/") ||
    trimmed.startsWith("//") ||
    trimmed.includes("\\") ||
    /[\r\n]/.test(trimmed) ||
    trimmed.length > 300
  ) {
    return fallback;
  }
  return trimmed;
}

/* ---------- Cookies and sessions ---------- */

export function parseCookies(request: Request): Record<string, string> {
  const header = request.headers.get("cookie") ?? "";
  const cookies: Record<string, string> = {};
  for (const entry of header.split(";")) {
    const separator = entry.indexOf("=");
    if (separator <= 0) continue;
    const name = entry.slice(0, separator).trim();
    const value = entry.slice(separator + 1).trim();
    if (!name) continue;
    try {
      cookies[name] = decodeURIComponent(value);
    } catch {
      cookies[name] = value;
    }
  }
  return cookies;
}

export function cookieHeader(
  name: string,
  value: string,
  options: { maxAge: number; secure: boolean },
): string {
  const parts = [
    `${name}=${encodeURIComponent(value)}`,
    "Path=/",
    "HttpOnly",
    "SameSite=Lax",
    `Max-Age=${options.maxAge}`,
  ];
  if (options.secure) parts.push("Secure");
  return parts.join("; ");
}

export function isSecureRequest(request: Request): boolean {
  try {
    return new URL(request.url).protocol === "https:";
  } catch {
    return true;
  }
}

export function requestOrigin(request: Request, env: Env): string {
  const configured = env.APP_ORIGIN?.trim();
  if (configured) return configured.replace(/\/+$/, "");
  return new URL(request.url).origin;
}

export function callbackUrl(request: Request, env: Env): string {
  return `${requestOrigin(request, env)}/api/auth/callback`;
}

export async function sessionFromRequest(
  request: Request,
  env: Env,
): Promise<{ uid: string; exp: number } | null> {
  if (!env.SESSION_SECRET) return null;
  const raw = parseCookies(request)[SESSION_COOKIE];
  if (!raw) return null;
  const payload = await verifyValue(raw, env.SESSION_SECRET);
  if (!payload) return null;
  try {
    const parsed: unknown = JSON.parse(payload);
    if (!isObject(parsed)) return null;
    if (typeof parsed.uid !== "string" || typeof parsed.exp !== "number") return null;
    if (parsed.exp <= Date.now()) return null;
    return { uid: parsed.uid, exp: parsed.exp };
  } catch {
    return null;
  }
}

export async function currentUser(
  request: Request,
  env: Env,
  db: D1Database,
): Promise<UserRow | null> {
  const session = await sessionFromRequest(request, env);
  if (!session) return null;
  const row = await db
    .prepare(
      "SELECT id, google_sub, email, name, picture, created_at, last_seen_at FROM users WHERE id = ?",
    )
    .bind(session.uid)
    .first<UserRow>();
  return row ?? null;
}

export function publicUser(user: UserRow): PublicUser {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    picture: user.picture,
  };
}

/* ---------- Google ID token ---------- */

export function decodeJwtPayload(token: string): Record<string, unknown> | null {
  const parts = token.split(".");
  if (parts.length !== 3) return null;
  try {
    const parsed: unknown = JSON.parse(new TextDecoder().decode(base64UrlDecode(parts[1])));
    return isObject(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

export function googleClaimsAreValid(
  claims: Record<string, unknown> | null,
  clientId: string,
): claims is Record<string, unknown> & {
  sub: string;
  email: string;
  name?: string;
  picture?: string;
} {
  if (!claims) return false;
  const issuer = String(claims.iss ?? "");
  if (issuer !== "https://accounts.google.com" && issuer !== "accounts.google.com") return false;
  if (claims.aud !== clientId) return false;
  if (typeof claims.exp !== "number" || claims.exp * 1000 <= Date.now()) return false;
  if (typeof claims.sub !== "string" || claims.sub.length === 0) return false;
  if (typeof claims.email !== "string" || !claims.email.includes("@")) return false;
  if (claims.email_verified !== true && claims.email_verified !== "true") return false;
  return true;
}

/* ---------- Progress validation ---------- */

function finiteNumber(value: unknown, min: number, max: number): number | null {
  if (typeof value !== "number" || !Number.isFinite(value)) return null;
  if (value < min || value > max) return null;
  return value;
}

function sanitizeAttempt(value: unknown): StoredAttempt | null {
  if (!isObject(value)) return null;
  const id = typeof value.id === "string" ? value.id.slice(0, 120) : "";
  const qid = typeof value.qid === "string" ? value.qid.slice(0, 120) : "";
  const choice = finiteNumber(value.choice, 0, 3);
  const ts = finiteNumber(value.ts, 0, 4102444800000);
  const elapsedSec = finiteNumber(value.elapsedSec, 0, 86400);
  const mode = value.mode;
  if (!id || !qid || choice === null || ts === null || elapsedSec === null) return null;
  if (mode !== "practice" && mode !== "timed" && mode !== "single") return null;
  if (typeof value.correct !== "boolean") return null;
  return { id, qid, correct: value.correct, choice, ts, elapsedSec, mode };
}

function sanitizeNumberRecord(value: unknown): Record<string, number> | null {
  if (!isObject(value)) return null;
  const entries = Object.entries(value);
  if (entries.length > 150) return null;
  const result: Record<string, number> = {};
  for (const [key, entry] of entries) {
    if (key.length === 0 || key.length > 120) return null;
    if (typeof entry !== "number" || !Number.isFinite(entry)) return null;
    result[key] = entry;
  }
  return result;
}

function sanitizeBooleanRecord(value: unknown): Record<string, boolean> | null {
  if (!isObject(value)) return null;
  const entries = Object.entries(value);
  if (entries.length > 150) return null;
  const result: Record<string, boolean> = {};
  for (const [key, entry] of entries) {
    if (key.length === 0 || key.length > 120) return null;
    if (typeof entry !== "boolean") return null;
    result[key] = entry;
  }
  return result;
}

function sanitizeDrill(value: unknown): StoredDrill | null {
  if (!isObject(value)) return null;
  const id = typeof value.id === "string" ? value.id.slice(0, 120) : "";
  const name = typeof value.name === "string" ? value.name.slice(0, 180) : "";
  if (!id || !name) return null;
  if (value.mode !== "practice" && value.mode !== "timed") return null;

  const qids = Array.isArray(value.qids)
    ? value.qids.filter((entry): entry is string => typeof entry === "string").slice(0, 100)
    : null;
  if (!qids) return null;

  const answers = sanitizeNumberRecord(value.answers);
  const checked = sanitizeBooleanRecord(value.checked);
  const flagged = sanitizeBooleanRecord(value.flagged);
  const logged = sanitizeBooleanRecord(value.logged);
  if (!answers || !checked || !flagged || !logged) return null;

  const index = finiteNumber(value.index, 0, 10000);
  const limitSec = finiteNumber(value.limitSec, 0, 86400);
  const elapsedSec = finiteNumber(value.elapsedSec, 0, 604800);
  const startedAt = finiteNumber(value.startedAt, 0, 4102444800000);
  let finishedAt: number | undefined;
  if (value.finishedAt !== undefined) {
    const parsed = finiteNumber(value.finishedAt, 0, 4102444800000);
    if (parsed === null) return null;
    finishedAt = parsed;
  }
  if (index === null || limitSec === null || elapsedSec === null || startedAt === null) {
    return null;
  }
  if (typeof value.done !== "boolean") return null;

  let subjectId: SubjectKey | undefined;
  if (value.subjectId !== undefined) {
    if (
      value.subjectId === "genmath" ||
      value.subjectId === "stats" ||
      value.subjectId === "gensci" ||
      value.subjectId === "chem"
    ) {
      subjectId = value.subjectId;
    } else {
      return null;
    }
  }

  return {
    id,
    name,
    subjectId,
    mode: value.mode,
    qids,
    answers,
    checked,
    flagged,
    logged,
    index,
    limitSec,
    elapsedSec,
    startedAt,
    finishedAt,
    done: value.done,
  };
}

export type ProgressValidation =
  | { ok: true; value: StoredProgress }
  | { ok: false; message: string };

export function validateProgressPayload(body: unknown): ProgressValidation {
  if (!isObject(body)) return { ok: false, message: "Expected a JSON object." };
  if (!Array.isArray(body.attempts)) return { ok: false, message: "Attempts must be an array." };
  if (body.attempts.length > 4000) {
    return { ok: false, message: "Too many attempts in one save." };
  }
  if (!Array.isArray(body.drills)) return { ok: false, message: "Drills must be an array." };
  if (body.drills.length > 300) {
    return { ok: false, message: "Too many drills in one save." };
  }

  const attempts: StoredAttempt[] = [];
  for (const entry of body.attempts) {
    const attempt = sanitizeAttempt(entry);
    if (!attempt) return { ok: false, message: "An attempt is malformed." };
    attempts.push(attempt);
  }

  const drills: StoredDrill[] = [];
  for (const entry of body.drills) {
    const drill = sanitizeDrill(entry);
    if (!drill) return { ok: false, message: "A drill is malformed." };
    drills.push(drill);
  }

  const createdAt = finiteNumber(body.createdAt, 0, 4102444800000) ?? Date.now();
  return { ok: true, value: { attempts, drills, createdAt } };
}

/* ---------- Progress summary ---------- */

const QUESTION_SUBJECTS: Record<string, SubjectKey> = {
  gm: "genmath",
  sp: "stats",
  gs: "gensci",
  ch: "chem",
};

export function subjectForQid(qid: string): SubjectKey | null {
  const match = /^q-(gm|sp|gs|ch)-/.exec(qid);
  if (!match) return null;
  return QUESTION_SUBJECTS[match[1]] ?? null;
}

function emptySubject(): SubjectSummary {
  return { seen: 0, answered: 0, correct: 0, accuracy: 0 };
}

export function emptySummary(): ProgressSummary {
  const subjects = {} as Record<SubjectKey, SubjectSummary>;
  for (const key of SUBJECT_KEYS) subjects[key] = emptySubject();
  return {
    seen: 0,
    answered: 0,
    correct: 0,
    accuracy: 0,
    streak: 0,
    lastActiveAt: 0,
    subjects,
  };
}

/*
 * Streaks are day-based, and a day means the learner's local day, not UTC.
 * The browser sends its offset with each save so the board agrees with the
 * Progress page even for late-night reviewers.
 */
function dayKey(timestamp: number, tzOffsetMinutes: number): string {
  return new Date(timestamp + tzOffsetMinutes * 60_000).toISOString().slice(0, 10);
}

export function streakFromTimestamps(
  timestamps: number[],
  now = Date.now(),
  tzOffsetMinutes = 0,
): number {
  if (timestamps.length === 0) return 0;
  const days = new Set(timestamps.map((timestamp) => dayKey(timestamp, tzOffsetMinutes)));
  const cursor = new Date(now);
  if (!days.has(dayKey(cursor.getTime(), tzOffsetMinutes))) {
    cursor.setUTCDate(cursor.getUTCDate() - 1);
    if (!days.has(dayKey(cursor.getTime(), tzOffsetMinutes))) return 0;
  }
  let streak = 0;
  while (days.has(dayKey(cursor.getTime(), tzOffsetMinutes))) {
    streak += 1;
    cursor.setUTCDate(cursor.getUTCDate() - 1);
  }
  return streak;
}

export function summaryFromAttempts(
  attempts: StoredAttempt[],
  now = Date.now(),
  tzOffsetMinutes = 0,
): ProgressSummary {
  const summary = emptySummary();
  const seenAll = new Set<string>();
  const perSubject = {} as Record<
    SubjectKey,
    { seen: Set<string>; answered: number; correct: number }
  >;
  for (const key of SUBJECT_KEYS) {
    perSubject[key] = { seen: new Set<string>(), answered: 0, correct: 0 };
  }

  const timestamps: number[] = [];
  let correct = 0;
  let lastActiveAt = 0;

  for (const attempt of attempts) {
    seenAll.add(attempt.qid);
    timestamps.push(attempt.ts);
    if (attempt.ts > lastActiveAt) lastActiveAt = attempt.ts;
    if (attempt.correct) correct += 1;

    const subject = subjectForQid(attempt.qid);
    if (!subject) continue;
    const bucket = perSubject[subject];
    bucket.seen.add(attempt.qid);
    bucket.answered += 1;
    if (attempt.correct) bucket.correct += 1;
  }

  summary.seen = seenAll.size;
  summary.answered = attempts.length;
  summary.correct = correct;
  summary.accuracy = attempts.length > 0 ? Math.round((correct / attempts.length) * 100) : 0;
  summary.streak = streakFromTimestamps(timestamps, now, tzOffsetMinutes);
  summary.lastActiveAt = lastActiveAt;

  for (const key of SUBJECT_KEYS) {
    const bucket = perSubject[key];
    summary.subjects[key] = {
      seen: bucket.seen.size,
      answered: bucket.answered,
      correct: bucket.correct,
      accuracy:
        bucket.answered > 0 ? Math.round((bucket.correct / bucket.answered) * 100) : 0,
    };
  }

  return summary;
}

export function parseSummary(value: unknown): ProgressSummary {
  if (typeof value !== "string" || value.length === 0) return emptySummary();
  try {
    const parsed: unknown = JSON.parse(value);
    if (!isObject(parsed) || !isObject(parsed.subjects)) return emptySummary();
    const base = emptySummary();
    const subjects = { ...base.subjects };
    for (const key of SUBJECT_KEYS) {
      const entry = parsed.subjects[key];
      if (!isObject(entry)) continue;
      subjects[key] = {
        seen: typeof entry.seen === "number" ? entry.seen : 0,
        answered: typeof entry.answered === "number" ? entry.answered : 0,
        correct: typeof entry.correct === "number" ? entry.correct : 0,
        accuracy: typeof entry.accuracy === "number" ? entry.accuracy : 0,
      };
    }
    return {
      seen: typeof parsed.seen === "number" ? parsed.seen : 0,
      answered: typeof parsed.answered === "number" ? parsed.answered : 0,
      correct: typeof parsed.correct === "number" ? parsed.correct : 0,
      accuracy: typeof parsed.accuracy === "number" ? parsed.accuracy : 0,
      streak: typeof parsed.streak === "number" ? parsed.streak : 0,
      lastActiveAt: typeof parsed.lastActiveAt === "number" ? parsed.lastActiveAt : 0,
      subjects,
    };
  } catch {
    return emptySummary();
  }
}

export function groupPayload(row: GroupRow) {
  return {
    id: row.id,
    name: row.name,
    joinCode: row.join_code,
    ownerId: row.owner_id,
    createdAt: row.created_at,
    role: row.role === "owner" ? "owner" : "member",
    memberCount: row.member_count ?? 0,
  };
}
