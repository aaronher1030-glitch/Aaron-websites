import type { Snippet } from "../data/snippets";
import { LEVEL_LABEL } from "../data/snippets";
import { topicById } from "../data/topics";
import type { TestStats } from "../lib/engine";
import { formatSeconds } from "../lib/engine";
import { Prose } from "./Prose";

type Props = {
  stats: TestStats;
  snippet: Snippet;
  mode: string;
  best: number;
  onNext: () => void;
  onRetry: () => void;
  onTopics: () => void;
};

export function Results({
  stats,
  snippet,
  mode,
  best,
  onNext,
  onRetry,
  onTopics,
}: Props) {
  const topic = topicById(snippet.topic);
  const isBest = best > 0 && stats.wpm > best;

  return (
    <section className="results" aria-live="polite">
      <div className="results-head">
        <div className="results-score">
          <span className="results-wpm">{Math.round(stats.wpm)}</span>
          <span className="results-unit">wpm</span>
          {isBest ? <span className="pb">personal best</span> : null}
        </div>
        <div className="results-side">
          <div>
            <span>{Math.round(stats.accuracy)}%</span>
            <small>accuracy</small>
          </div>
          <div>
            <span>{Math.round(stats.consistency)}%</span>
            <small>consistency</small>
          </div>
          <div>
            <span>{Math.round(stats.raw)}</span>
            <small>raw wpm</small>
          </div>
        </div>
      </div>

      <p className="results-line">
        {formatSeconds(stats.durationMs)} · {mode} · {stats.correctChars} correct ·{" "}
        {stats.errors} error{stats.errors === 1 ? "" : "s"} ·{" "}
        {stats.missedChars} untyped
        {best > 0 ? ` · best before ${Math.round(best)} wpm` : " · first run"}
      </p>

      <div className="results-note">
        <span className="note-label">note</span>
        <p>
          <Prose text={snippet.note} />
        </p>
      </div>

      <div className="results-actions">
        <button type="button" className="btn btn-primary" onClick={onNext}>
          next test
        </button>
        <button type="button" className="btn" onClick={onRetry}>
          retry
        </button>
        <button type="button" className="btn btn-ghost" onClick={onTopics}>
          browse topics
        </button>
      </div>

      <p className="results-meta">
        <span>{snippet.title}</span>
        <span>
          {topic ? topic.name : snippet.topic} · {LEVEL_LABEL[snippet.level]}
        </span>
      </p>
    </section>
  );
}
