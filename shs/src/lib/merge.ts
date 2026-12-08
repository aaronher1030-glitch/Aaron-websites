import type { Attempt, Drill } from "../data/types";

/*
 * Pure merge rules for local + cloud progress. Kept free of network and
 * React so they can be tested directly.
 */

export const MAX_ATTEMPTS = 4000;

/** Union attempts by id, oldest first, keeping the newest `limit`. */
export function mergeAttempts(
  local: Attempt[],
  remote: Attempt[],
  limit = MAX_ATTEMPTS,
): Attempt[] {
  const byId = new Map<string, Attempt>();
  for (const attempt of [...local, ...remote]) {
    if (!byId.has(attempt.id)) byId.set(attempt.id, attempt);
  }
  const merged = [...byId.values()].sort((a, b) => a.ts - b.ts);
  return merged.slice(-limit);
}

function loggedCount(drill: Drill): number {
  return Object.keys(drill.logged).length;
}

/** Which copy of the same drill is further along? */
export function preferDrill(a: Drill, b: Drill): Drill {
  if (a.done !== b.done) return a.done ? a : b;
  const logged = loggedCount(a) - loggedCount(b);
  if (logged !== 0) return logged > 0 ? a : b;
  if (a.index !== b.index) return a.index > b.index ? a : b;
  const answered = Object.keys(a.answers).length - Object.keys(b.answers).length;
  if (answered !== 0) return answered > 0 ? a : b;
  return (a.finishedAt ?? a.startedAt) >= (b.finishedAt ?? b.startedAt) ? a : b;
}

/** Union drills by id, keeping whichever copy is furthest along. */
export function mergeDrills(local: Drill[], remote: Drill[]): Drill[] {
  const byId = new Map<string, Drill>();
  for (const drill of [...local, ...remote]) {
    const existing = byId.get(drill.id);
    byId.set(drill.id, existing ? preferDrill(existing, drill) : drill);
  }
  return [...byId.values()].sort((a, b) => a.startedAt - b.startedAt);
}

export function newAttemptId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `attempt-${Date.now()}-${Math.floor(Math.random() * 1000000)}`;
}
