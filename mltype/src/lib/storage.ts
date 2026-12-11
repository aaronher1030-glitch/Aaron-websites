export type Settings = {
  strict: boolean;
  caret: boolean;
  mode: "time" | "snippet";
  duration: 15 | 30 | 60;
  topic: string;
};

export type TestRecord = {
  id: string;
  at: number;
  snippetId: string;
  topic: string;
  mode: string;
  wpm: number;
  raw: number;
  accuracy: number;
  consistency: number;
  durationMs: number;
};

const RESULTS_KEY = "mltype:results:v1";
const SETTINGS_KEY = "mltype:settings:v1";
const MAX_RESULTS = 300;

export const DEFAULT_SETTINGS: Settings = {
  strict: false,
  caret: true,
  mode: "time",
  duration: 30,
  topic: "mixed",
};

function readStore(key: string): unknown {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function loadSettings(): Settings {
  const stored = readStore(SETTINGS_KEY);
  if (!stored || typeof stored !== "object") return { ...DEFAULT_SETTINGS };
  const value = stored as Partial<Settings>;
  return {
    strict: typeof value.strict === "boolean" ? value.strict : DEFAULT_SETTINGS.strict,
    caret: typeof value.caret === "boolean" ? value.caret : DEFAULT_SETTINGS.caret,
    mode: value.mode === "snippet" ? "snippet" : "time",
    duration:
      value.duration === 15 || value.duration === 60 ? value.duration : 30,
    topic: typeof value.topic === "string" && value.topic ? value.topic : "mixed",
  };
}

export function saveSettings(settings: Settings): void {
  try {
    window.localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch {
    // A full or blocked storage must never break typing.
  }
}

function isRecord(value: unknown): value is TestRecord {
  if (!value || typeof value !== "object") return false;
  const record = value as Partial<TestRecord>;
  return (
    typeof record.at === "number" &&
    typeof record.snippetId === "string" &&
    typeof record.wpm === "number" &&
    typeof record.accuracy === "number"
  );
}

export function loadResults(): TestRecord[] {
  const stored = readStore(RESULTS_KEY);
  if (!Array.isArray(stored)) return [];
  return stored.filter(isRecord).slice(0, MAX_RESULTS);
}

export function saveResults(results: TestRecord[]): void {
  try {
    window.localStorage.setItem(
      RESULTS_KEY,
      JSON.stringify(results.slice(0, MAX_RESULTS)),
    );
  } catch {
    // Ignore quota and privacy-mode errors.
  }
}

export function newId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export function bestWpmFor(results: TestRecord[], snippetId: string): number {
  return results.reduce(
    (best, record) =>
      record.snippetId === snippetId ? Math.max(best, record.wpm) : best,
    0,
  );
}

export function bestWpmForTopic(results: TestRecord[], topic: string): number {
  return results.reduce(
    (best, record) =>
      record.topic === topic ? Math.max(best, record.wpm) : best,
    0,
  );
}
