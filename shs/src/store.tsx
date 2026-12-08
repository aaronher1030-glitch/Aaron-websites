import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import type { Attempt, Drill, Store, SubjectId } from "./data/types";
import { MAX_ATTEMPTS, mergeAttempts, mergeDrills, newAttemptId } from "./lib/merge";
import {
  applyTheme,
  readStoredTheme,
  storeTheme,
  systemTheme,
  type Theme,
} from "./theme";

const STORAGE_KEY = "shs:v1";

export interface StoreApi {
  store: Store;
  recordAttempt: (attempt: Omit<Attempt, "id">) => void;
  createDrill: (input: {
    name: string;
    subjectId?: SubjectId;
    mode: "practice" | "timed";
    qids: string[];
    limitSec: number;
  }) => Drill;
  updateDrill: (drill: Drill) => void;
  setTheme: (theme: Theme) => void;
  /** Merge cloud progress in without losing anything recorded locally. */
  mergeProgress: (input: { attempts: Attempt[]; drills: Drill[] }) => void;
  reset: () => void;
}

const StoreContext = createContext<StoreApi | null>(null);

function defaultStore(theme: Theme): Store {
  return {
    version: 1,
    attempts: [],
    drills: [],
    theme,
    createdAt: Date.now(),
  };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isNumberRecord(value: unknown): value is Record<string, number> {
  return isRecord(value) && Object.values(value).every((entry) => typeof entry === "number");
}

function isBooleanRecord(value: unknown): value is Record<string, boolean> {
  return isRecord(value) && Object.values(value).every((entry) => typeof entry === "boolean");
}

/* Attempts saved before cloud sync existed have no id. Derive a stable one
   from the content so merging twice does not create duplicates. */
function normaliseAttempt(value: unknown): Attempt | null {
  if (!isRecord(value)) return null;
  const { qid, correct, choice, ts, elapsedSec, mode } = value;
  if (
    typeof qid !== "string" ||
    typeof correct !== "boolean" ||
    typeof choice !== "number" ||
    typeof ts !== "number" ||
    typeof elapsedSec !== "number" ||
    (mode !== "practice" && mode !== "timed" && mode !== "single")
  ) {
    return null;
  }
  const id =
    typeof value.id === "string" && value.id.length > 0
      ? value.id
      : `legacy-${qid}-${ts}-${choice}`;
  return { id, qid, correct, choice, ts, elapsedSec, mode };
}

function isValidDrill(value: unknown): value is Drill {
  return (
    isRecord(value) &&
    typeof value.id === "string" &&
    typeof value.name === "string" &&
    (value.mode === "practice" || value.mode === "timed") &&
    Array.isArray(value.qids) &&
    value.qids.every((qid) => typeof qid === "string") &&
    isNumberRecord(value.answers) &&
    isBooleanRecord(value.checked) &&
    isBooleanRecord(value.flagged) &&
    isBooleanRecord(value.logged) &&
    typeof value.index === "number" &&
    typeof value.limitSec === "number" &&
    typeof value.elapsedSec === "number" &&
    typeof value.startedAt === "number" &&
    typeof value.done === "boolean" &&
    (value.finishedAt === undefined || typeof value.finishedAt === "number")
  );
}

function readStore(): Store {
  try {
    const theme = readStoredTheme() ?? systemTheme();
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultStore(theme);
    const parsed: unknown = JSON.parse(raw);
    if (!isRecord(parsed) || parsed.version !== 1) return defaultStore(theme);
    const attempts = Array.isArray(parsed.attempts)
      ? parsed.attempts
          .map(normaliseAttempt)
          .filter((attempt): attempt is Attempt => attempt !== null)
          .slice(-MAX_ATTEMPTS)
      : [];
    const drills = Array.isArray(parsed.drills)
      ? parsed.drills.filter(isValidDrill)
      : [];
    const createdAt = typeof parsed.createdAt === "number" ? parsed.createdAt : Date.now();
    return { version: 1, attempts, drills, theme, createdAt };
  } catch {
    return defaultStore("light");
  }
}

function writeStore(store: Store): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
  } catch {
    // Private mode or full storage: the session still works in memory.
  }
}

function newId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `drill-${Date.now()}-${Math.floor(Math.random() * 10000)}`;
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [store, setStore] = useState<Store>(readStore);
  const storeRef = useRef(store);
  storeRef.current = store;

  useEffect(() => {
    writeStore(store);
    applyTheme(store.theme);
    storeTheme(store.theme);
  }, [store]);

  const api = useMemo<StoreApi>(() => {
    return {
      store,
      recordAttempt: (attempt) => {
        setStore((current) => ({
          ...current,
          attempts: [...current.attempts, { ...attempt, id: newAttemptId() }].slice(
            -MAX_ATTEMPTS,
          ),
        }));
      },
      createDrill: (input) => {
        const drill: Drill = {
          id: newId(),
          name: input.name,
          subjectId: input.subjectId,
          mode: input.mode,
          qids: input.qids,
          answers: {},
          checked: {},
          flagged: {},
          logged: {},
          index: 0,
          limitSec: input.limitSec,
          elapsedSec: 0,
          startedAt: Date.now(),
          done: false,
        };
        setStore((current) => ({
          ...current,
          drills: [...current.drills, drill],
        }));
        return drill;
      },
      updateDrill: (drill) => {
        setStore((current) => ({
          ...current,
          drills: current.drills.map((entry) => (entry.id === drill.id ? drill : entry)),
        }));
      },
      setTheme: (theme) => {
        setStore((current) => ({ ...current, theme }));
      },
      mergeProgress: ({ attempts, drills }) => {
        setStore((current) => ({
          ...current,
          attempts: mergeAttempts(current.attempts, attempts),
          drills: mergeDrills(current.drills, drills),
        }));
      },
      reset: () => {
        setStore((current) => ({ ...defaultStore(current.theme), createdAt: current.createdAt }));
      },
    };
  }, [store]);

  return <StoreContext.Provider value={api}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreApi {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error("useStore must be used inside StoreProvider");
  }
  return context;
}
