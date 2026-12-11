export type CharState = "correct" | "incorrect" | "pending";

export type KeyLog = { ms: number; correct: boolean };

export type TestStats = {
  wpm: number;
  raw: number;
  accuracy: number;
  consistency: number;
  durationMs: number;
  correctChars: number;
  incorrectChars: number;
  missedChars: number;
  keystrokes: number;
  errors: number;
  progress: number;
};

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

/** Standard words per minute: one word is five characters. */
export function wpm(correctChars: number, durationMs: number): number {
  if (durationMs <= 0 || correctChars <= 0) return 0;
  return correctChars / 5 / (durationMs / 60000);
}

export function accuracy(correctKeystrokes: number, keystrokes: number): number {
  if (keystrokes <= 0) return 100;
  return (correctKeystrokes / keystrokes) * 100;
}

export function mean(values: number[]): number {
  if (values.length === 0) return 0;
  return values.reduce((sum, value) => sum + value, 0) / values.length;
}

export function stddev(values: number[]): number {
  if (values.length < 2) return 0;
  const avg = mean(values);
  const variance = mean(values.map((value) => (value - avg) ** 2));
  return Math.sqrt(variance);
}

/** Consistency drops when the speed changes from second to second. */
export function consistency(samples: number[]): number {
  if (samples.length < 2) return 100;
  const avg = mean(samples);
  if (avg <= 0) return 0;
  return clamp((1 - stddev(samples) / avg) * 100, 0, 100);
}

/** Raw speed for each whole second of the test, in words per minute. */
export function perSecondSamples(log: KeyLog[], durationMs: number): number[] {
  const buckets = Math.max(1, Math.ceil(durationMs / 1000));
  const counts = new Array<number>(buckets).fill(0);
  for (const key of log) {
    if (!key.correct) continue;
    const index = clamp(Math.floor(key.ms / 1000), 0, buckets - 1);
    counts[index] += 1;
  }

  // Trim empty seconds at both ends so an idle moment before the first or
  // after the last keystroke does not read as a speed collapse.
  let first = 0;
  let last = counts.length - 1;
  while (first < last && counts[first] === 0) first += 1;
  while (last > first && counts[last] === 0) last -= 1;

  return counts.slice(first, last + 1).map((count) => (count / 5) * 60);
}

export function charStates(code: string, typed: string): CharState[] {
  const states: CharState[] = new Array(code.length);
  for (let index = 0; index < code.length; index += 1) {
    states[index] =
      index < typed.length
        ? typed[index] === code[index]
          ? "correct"
          : "incorrect"
        : "pending";
  }
  return states;
}

export function countCorrect(code: string, typed: string): number {
  let correct = 0;
  const limit = Math.min(code.length, typed.length);
  for (let index = 0; index < limit; index += 1) {
    if (typed[index] === code[index]) correct += 1;
  }
  return correct;
}

export function computeStats(
  code: string,
  typed: string,
  log: KeyLog[],
  startMs: number,
  endMs: number,
): TestStats {
  const durationMs = Math.max(0, endMs - startMs);
  const correctChars = countCorrect(code, typed);
  const incorrectChars = typed.length - correctChars;
  const keystrokes = log.length;
  const correctKeys = log.reduce(
    (total, key) => total + (key.correct ? 1 : 0),
    0,
  );

  return {
    wpm: wpm(correctChars, durationMs),
    raw: wpm(typed.length, durationMs),
    accuracy: accuracy(correctKeys, keystrokes),
    consistency: consistency(perSecondSamples(log, durationMs)),
    durationMs,
    correctChars,
    incorrectChars,
    missedChars: code.length - typed.length,
    keystrokes,
    errors: keystrokes - correctKeys,
    progress: code.length === 0 ? 0 : typed.length / code.length,
  };
}

/** Split code into display lines and remember each line's first char index. */
export function splitLines(code: string): { text: string; start: number }[] {
  const lines: { text: string; start: number }[] = [];
  let start = 0;
  for (const text of code.split("\n")) {
    lines.push({ text, start });
    start += text.length + 1;
  }
  return lines;
}

export function formatClock(ms: number): string {
  const totalSeconds = Math.max(0, Math.round(ms / 1000));
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${String(seconds).padStart(2, "0")}`;
}

export function formatSeconds(ms: number): string {
  return `${(ms / 1000).toFixed(ms >= 10000 ? 0 : 1)}s`;
}

/** Deterministic-enough shuffle so a session never repeats a snippet early. */
export function shuffle<T>(items: T[]): T[] {
  const copy = items.slice();
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const swap = Math.floor(Math.random() * (index + 1));
    [copy[index], copy[swap]] = [copy[swap], copy[index]];
  }
  return copy;
}
