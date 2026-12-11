import { useEffect, useMemo, useState } from "react";
import type { View } from "../App";
import { LEVEL_LABEL, SNIPPETS, snippetById, snippetsForTopic } from "../data/snippets";
import { MIXED_TOPIC, TOPICS, topicById } from "../data/topics";
import type { TestStats } from "../lib/engine";
import {
  computeStats,
  countCorrect,
  formatClock,
  shuffle,
  wpm,
} from "../lib/engine";
import type { Settings, TestRecord } from "../lib/storage";
import { newId } from "../lib/storage";
import { useTypingTest } from "../lib/useTypingTest";
import { CodeArea } from "./CodeArea";
import { Prose } from "./Prose";
import { Results } from "./Results";

type Launch = { topic: string; snippetId?: string; key: number };

type Props = {
  launch: Launch;
  settings: Settings;
  onSettings: (settings: Settings) => void;
  onRecord: (record: TestRecord) => void;
  bestFor: (snippetId: string) => number;
  onNavigate: (view: View) => void;
  onUnpin: () => void;
};

type Finished = {
  stats: TestStats;
  snippetId: string;
  mode: string;
  bestBefore: number;
};

export function Practice({
  launch,
  settings,
  onSettings,
  onRecord,
  bestFor,
  onNavigate,
  onUnpin,
}: Props) {
  const pinned = Boolean(launch.snippetId);
  const pool = useMemo(() => {
    if (launch.snippetId) {
      const pinnedSnippet = snippetById(launch.snippetId);
      return pinnedSnippet ? [pinnedSnippet] : SNIPPETS;
    }
    return snippetsForTopic(settings.topic);
  }, [launch.snippetId, settings.topic]);

  // A stale saved topic must never leave the page with no snippet.
  const source = pool.length > 0 ? pool : SNIPPETS;

  const [queue, setQueue] = useState<string[]>(() =>
    shuffle(source.map((snippet) => snippet.id)),
  );
  const [cursor, setCursor] = useState(0);
  const [finished, setFinished] = useState<Finished | null>(null);
  const [errorFlash, setErrorFlash] = useState(false);

  useEffect(() => {
    setQueue(shuffle(source.map((snippet) => snippet.id)));
    setCursor(0);
    setFinished(null);
  }, [source]);

  const snippet =
    snippetById(queue[cursor % Math.max(1, queue.length)]) ?? source[0];

  const durationMs =
    settings.mode === "time" ? settings.duration * 1000 : null;

  const test = useTypingTest({
    code: snippet.code,
    durationMs,
    strict: settings.strict,
    onFinish: (typed, log, startMs, endMs) => {
      const stats = computeStats(snippet.code, typed, log, startMs, endMs);
      setFinished({
        stats,
        snippetId: snippet.id,
        mode: settings.mode,
        bestBefore: bestFor(snippet.id),
      });
      onRecord({
        id: newId(),
        at: Date.now(),
        snippetId: snippet.id,
        topic: snippet.topic,
        mode: settings.mode,
        wpm: stats.wpm,
        raw: stats.raw,
        accuracy: stats.accuracy,
        consistency: stats.consistency,
        durationMs: stats.durationMs,
      });
    },
  });

  const retry = () => {
    setFinished(null);
    test.restart();
  };

  const next = () => {
    setFinished(null);
    if (queue.length > 1) {
      setCursor((value) => value + 1);
    } else {
      test.restart();
    }
  };

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      const target = event.target;
      if (
        target instanceof HTMLElement &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT")
      ) {
        return;
      }
      if (event.key === "Tab") {
        event.preventDefault();
        retry();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  useEffect(() => {
    setFinished(null);
    test.restart();
    // A new mode or duration starts a fresh test.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [settings.mode, settings.duration]);

  useEffect(() => {
    if (!test.pressed) return;
    setErrorFlash(true);
    const timer = window.setTimeout(() => setErrorFlash(false), 180);
    return () => window.clearTimeout(timer);
  }, [test.pressed]);

  const elapsed = finished ? finished.stats.durationMs : test.elapsedMs;
  const liveWpm = finished
    ? Math.round(finished.stats.wpm)
    : test.status === "running" && test.elapsedMs > 400
      ? Math.round(wpm(countCorrect(snippet.code, test.typed), test.elapsedMs))
      : 0;
  const progress = finished
    ? Math.round(finished.stats.progress * 100)
    : Math.round((test.typed.length / snippet.code.length) * 100);
  const remaining = durationMs === null ? 0 : Math.max(0, durationMs - elapsed);
  const topic = topicById(snippet.topic);

  return (
    <div className="page practice-page">
      <h1 className="sr-only">mltype — practice ML code</h1>
      <div className="toolbar">
        <div className="mode-group" role="group" aria-label="Test mode">
          <button
            type="button"
            className={`seg${settings.mode === "time" ? " is-active" : ""}`}
            onClick={() => onSettings({ ...settings, mode: "time" })}
          >
            time
          </button>
          <div className="seg-values">
            {[15, 30, 60].map((duration) => (
              <button
                key={duration}
                type="button"
                className={`seg-value${
                  settings.mode === "time" && settings.duration === duration
                    ? " is-active"
                    : ""
                }`}
                onClick={() =>
                  onSettings({
                    ...settings,
                    mode: "time",
                    duration: duration as Settings["duration"],
                  })
                }
              >
                {duration}
              </button>
            ))}
          </div>
          <button
            type="button"
            className={`seg${settings.mode === "snippet" ? " is-active" : ""}`}
            onClick={() => onSettings({ ...settings, mode: "snippet" })}
          >
            snippet
          </button>
        </div>

        <div className="toolbar-right">
          {pinned ? (
            <button type="button" className="chip-pin" onClick={onUnpin}>
              pinned snippet ✕
            </button>
          ) : (
            <label className="topic-select">
              <span className="sr-only">Topic</span>
              <select
                value={settings.topic}
                onChange={(event) =>
                  onSettings({ ...settings, topic: event.target.value })
                }
              >
                <option value={MIXED_TOPIC}>all topics</option>
                {TOPICS.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.name}
                  </option>
                ))}
              </select>
            </label>
          )}
        </div>
      </div>

      <section className="task-card" aria-label="Task">
        <div className="task-meta">
          <span className="task-label">task</span>
          <span className="badge">{topic ? topic.name : snippet.topic}</span>
          <span className={`level level-${snippet.level}`}>
            {LEVEL_LABEL[snippet.level]}
          </span>
          <a
            className="task-guide"
            href={topic?.guide}
            target="_blank"
            rel="noreferrer"
          >
            guide ↗
          </a>
        </div>
        <h2>{snippet.title}</h2>
        <p>
          <Prose text={snippet.task} />
        </p>
      </section>

      <div className="stat-strip">
        <div className="stat-clock">
          {settings.mode === "time"
            ? formatClock(finished ? elapsed : remaining)
            : formatClock(elapsed)}
        </div>
        <div className="stat-item">
          <span>{liveWpm}</span>
          <small>wpm</small>
        </div>
        <div className="stat-item">
          <span>{progress}%</span>
          <small>typed</small>
        </div>
        <div className="stat-hint">
          {finished
            ? "finished"
            : test.status === "idle"
              ? "start typing"
              : settings.mode === "time"
                ? "time left"
                : "elapsed"}
        </div>
      </div>

      {finished ? (
        <Results
          stats={finished.stats}
          snippet={snippet}
          mode={finished.mode}
          best={finished.bestBefore}
          onNext={next}
          onRetry={retry}
          onTopics={() => onNavigate("topics")}
        />
      ) : (
        <CodeArea
          code={snippet.code}
          typed={test.typed}
          caret={settings.caret}
          status={test.status}
          errorFlash={errorFlash}
        />
      )}

      <div className="practice-footer">
        <div className="hints">
          <span>
            <kbd>tab</kbd> restart
          </span>
          <span>
            <kbd>enter</kbd> new line
          </span>
          <span>
            <kbd>backspace</kbd> fix
          </span>
        </div>
        <div className="toggles">
          <button
            type="button"
            className={`toggle${settings.strict ? " is-on" : ""}`}
            aria-pressed={settings.strict}
            onClick={() => onSettings({ ...settings, strict: !settings.strict })}
          >
            strict
          </button>
          <button
            type="button"
            className={`toggle${settings.caret ? " is-on" : ""}`}
            aria-pressed={settings.caret}
            onClick={() => onSettings({ ...settings, caret: !settings.caret })}
          >
            caret
          </button>
        </div>
      </div>
    </div>
  );
}
