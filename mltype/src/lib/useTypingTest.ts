import { useCallback, useEffect, useRef, useState } from "react";
import type { KeyLog } from "./engine";

export type TestStatus = "idle" | "running" | "done";

type Options = {
  code: string;
  /** Time limit in ms, or null when the test ends at the last character. */
  durationMs: number | null;
  strict: boolean;
  onFinish: (typed: string, log: KeyLog[], startMs: number, endMs: number) => void;
};

type Result = {
  typed: string;
  status: TestStatus;
  elapsedMs: number;
  pressed: number;
  restart: () => void;
};

function isTypingTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  return tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT";
}

export function useTypingTest({
  code,
  durationMs,
  strict,
  onFinish,
}: Options): Result {
  const [typed, setTyped] = useState("");
  const [status, setStatus] = useState<TestStatus>("idle");
  const [elapsedMs, setElapsedMs] = useState(0);
  const [pressed, setPressed] = useState(0);

  const typedRef = useRef("");
  const statusRef = useRef<TestStatus>("idle");
  const startRef = useRef(0);
  const logRef = useRef<KeyLog[]>([]);
  const doneRef = useRef(false);
  const onFinishRef = useRef(onFinish);
  onFinishRef.current = onFinish;

  const restart = useCallback(() => {
    typedRef.current = "";
    statusRef.current = "idle";
    startRef.current = 0;
    logRef.current = [];
    doneRef.current = false;
    setTyped("");
    setStatus("idle");
    setElapsedMs(0);
    setPressed(0);
  }, []);

  useEffect(() => {
    restart();
  }, [code, restart]);

  const finish = useCallback((endMs: number) => {
    if (doneRef.current) return;
    doneRef.current = true;
    const startMs = startRef.current || endMs;
    statusRef.current = "done";
    setStatus("done");
    setElapsedMs(endMs - startMs);
    onFinishRef.current(typedRef.current, logRef.current.slice(), startMs, endMs);
  }, []);

  useEffect(() => {
    if (status !== "running") return;
    const tick = window.setInterval(() => {
      const startMs = startRef.current;
      const now = performance.now();
      setElapsedMs(now - startMs);
      if (durationMs !== null && now - startMs >= durationMs) {
        finish(startMs + durationMs);
      }
    }, 100);
    return () => window.clearInterval(tick);
  }, [status, durationMs, finish]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      if (isTypingTarget(event.target)) return;
      if (doneRef.current) return;

      let character: string | null = null;
      if (event.key === "Enter") character = "\n";
      else if (event.key.length === 1) character = event.key;

      if (character !== null) {
        event.preventDefault();
        const now = performance.now();
        if (statusRef.current === "idle") {
          startRef.current = now;
          statusRef.current = "running";
          setStatus("running");
        }
        if (statusRef.current !== "running") return;

        const index = typedRef.current.length;
        const expected = code[index];
        if (expected === undefined) return;

        const correct = character === expected;
        logRef.current.push({ ms: now - startRef.current, correct });

        if (!correct && strict) {
          setPressed((count) => count + 1);
          return;
        }

        typedRef.current += character;
        setTyped(typedRef.current);

        if (typedRef.current.length >= code.length) finish(now);
        return;
      }

      if (event.key === "Backspace") {
        event.preventDefault();
        if (statusRef.current !== "running") return;
        if (typedRef.current.length === 0) return;
        typedRef.current = typedRef.current.slice(0, -1);
        setTyped(typedRef.current);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [code, strict, finish]);

  return { typed, status, elapsedMs, pressed, restart };
}
