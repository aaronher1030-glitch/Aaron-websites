import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import {
  getCloudProgress,
  getMe,
  logout,
  saveCloudProgress,
  type ApiUser,
  type CloudProgress,
} from "./lib/api";
import { mergeAttempts, mergeDrills } from "./lib/merge";
import { useStore } from "./store";

export type SyncState = "idle" | "syncing" | "synced" | "error";

interface AuthApi {
  /** True when this deployment has Google credentials and a database. */
  configured: boolean;
  user: ApiUser | null;
  ready: boolean;
  syncState: SyncState;
  syncError: string | null;
  lastSyncedAt: number | null;
  signIn: (returnTo?: string) => void;
  signOut: () => Promise<void>;
  syncNow: () => Promise<void>;
  /** Clear this browser and the signed-in account together. */
  resetAll: () => Promise<void>;
}

const AuthContext = createContext<AuthApi | null>(null);

function describeError(error: unknown): string {
  if (error && typeof error === "object" && "message" in error) {
    return String((error as { message: unknown }).message);
  }
  return "Could not reach the server. Your progress is still saved on this device.";
}

function payloadKey(payload: { attempts: unknown[]; drills: unknown[] }): string {
  return JSON.stringify(payload);
}

/* Minutes east of UTC, matching the day boundaries used on the Progress page. */
function localOffset(): number {
  return -new Date().getTimezoneOffset();
}

/*
 * The browser is always the working copy. Signing in merges what the account
 * already has with what is on this device, then writes the union back. Guests
 * never touch the network.
 */
export function AuthProvider({ children }: { children: ReactNode }) {
  const { store, mergeProgress, reset } = useStore();
  const [configured, setConfigured] = useState(false);
  const [user, setUser] = useState<ApiUser | null>(null);
  const [ready, setReady] = useState(false);
  const [syncState, setSyncState] = useState<SyncState>("idle");
  const [syncError, setSyncError] = useState<string | null>(null);
  const [lastSyncedAt, setLastSyncedAt] = useState<number | null>(null);
  const [syncTick, setSyncTick] = useState(0);

  const storeRef = useRef(store);
  storeRef.current = store;

  const userRef = useRef<ApiUser | null>(null);
  userRef.current = user;

  const mergeProgressRef = useRef(mergeProgress);
  mergeProgressRef.current = mergeProgress;

  const resetRef = useRef(reset);
  resetRef.current = reset;

  const hydrating = useRef(false);
  const lastSaved = useRef("");

  const hydrate = useCallback(async () => {
    if (hydrating.current) return;
    hydrating.current = true;
    setSyncState("syncing");
    setSyncError(null);

    try {
      const remote = (await getCloudProgress()).progress;
      const cloud: CloudProgress = remote ?? {
        attempts: [],
        drills: [],
        createdAt: Date.now(),
      };
      const local = storeRef.current;
      const merged: CloudProgress = {
        attempts: mergeAttempts(local.attempts, cloud.attempts),
        drills: mergeDrills(local.drills, cloud.drills),
        createdAt: local.createdAt,
        tzOffset: localOffset(),
      };

      // Fold the account copy into this browser first, so a failed save never
      // costs the learner anything that was already in the cloud.
      mergeProgressRef.current({ attempts: cloud.attempts, drills: cloud.drills });

      await saveCloudProgress(merged);
      lastSaved.current = payloadKey(merged);
      setSyncState("synced");
      setLastSyncedAt(Date.now());
      setSyncError(null);
    } catch (error) {
      setSyncState("error");
      setSyncError(describeError(error));
    } finally {
      hydrating.current = false;
      setSyncTick((tick) => tick + 1);
    }
  }, []);

  useEffect(() => {
    let alive = true;

    (async () => {
      async function loadMe() {
        try {
          return await getMe();
        } catch {
          // A flaky first request should not turn accounts off for the whole
          // visit. One quiet retry covers a reconnect or a cold edge.
          await new Promise((resolve) => window.setTimeout(resolve, 800));
          return await getMe();
        }
      }

      try {
        const me = await loadMe();
        if (!alive) return;
        setConfigured(me.configured);
        setUser(me.user);
        userRef.current = me.user;
        setReady(true);
        if (me.user) await hydrate();
      } catch {
        if (!alive) return;
        setConfigured(false);
        setReady(true);
      }
    })();

    return () => {
      alive = false;
    };
  }, [hydrate]);

  /* Save a little after the learner stops answering. */
  useEffect(() => {
    if (!ready || !user || hydrating.current) return;

    const payload: CloudProgress = {
      attempts: store.attempts,
      drills: store.drills,
      createdAt: store.createdAt,
      tzOffset: localOffset(),
    };
    const key = payloadKey(payload);
    if (key === lastSaved.current) return;

    const timer = window.setTimeout(() => {
      if (!userRef.current) return;
      setSyncState("syncing");
      setSyncError(null);
      saveCloudProgress(payload)
        .then(() => {
          lastSaved.current = key;
          setSyncState("synced");
          setLastSyncedAt(Date.now());
        })
        .catch((error) => {
          setSyncState("error");
          setSyncError(describeError(error));
        });
    }, 1400);

    return () => window.clearTimeout(timer);
  }, [ready, user, store.attempts, store.drills, store.createdAt, syncTick]);

  const signIn = useCallback((returnTo = "/groups") => {
    const safe =
      returnTo.startsWith("/") && !returnTo.startsWith("//") ? returnTo : "/groups";
    window.location.assign(`/api/auth/google?returnTo=${encodeURIComponent(safe)}`);
  }, []);

  const signOut = useCallback(async () => {
    try {
      await logout();
    } catch {
      // The cookie may already be gone; the local copy still stays put.
    }
    setUser(null);
    userRef.current = null;
    lastSaved.current = "";
    setSyncState("idle");
    setSyncError(null);
    setLastSyncedAt(null);
  }, []);

  const syncNow = useCallback(async () => {
    if (!userRef.current) return;
    setSyncState("syncing");
    setSyncError(null);
    try {
      const current = storeRef.current;
      const payload: CloudProgress = {
        attempts: current.attempts,
        drills: current.drills,
        createdAt: current.createdAt,
        tzOffset: localOffset(),
      };
      await saveCloudProgress(payload);
      lastSaved.current = payloadKey(payload);
      setSyncState("synced");
      setLastSyncedAt(Date.now());
    } catch (error) {
      setSyncState("error");
      setSyncError(describeError(error));
      throw error;
    }
  }, []);

  const resetAll = useCallback(async () => {
    const createdAt = storeRef.current.createdAt;
    const empty: CloudProgress = {
      attempts: [],
      drills: [],
      createdAt,
      tzOffset: localOffset(),
    };
    resetRef.current();

    if (!userRef.current) return;

    setSyncState("syncing");
    setSyncError(null);
    try {
      await saveCloudProgress(empty);
      lastSaved.current = payloadKey(empty);
      setSyncState("synced");
      setLastSyncedAt(Date.now());
    } catch (error) {
      setSyncState("error");
      setSyncError(describeError(error));
    }
  }, []);

  const api = useMemo<AuthApi>(
    () => ({
      configured,
      user,
      ready,
      syncState,
      syncError,
      lastSyncedAt,
      signIn,
      signOut,
      syncNow,
      resetAll,
    }),
    [
      configured,
      user,
      ready,
      syncState,
      syncError,
      lastSyncedAt,
      signIn,
      signOut,
      syncNow,
      resetAll,
    ],
  );

  return <AuthContext.Provider value={api}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthApi {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }
  return context;
}
