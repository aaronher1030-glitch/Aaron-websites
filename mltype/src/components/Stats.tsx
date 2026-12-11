import { SNIPPETS, snippetById } from "../data/snippets";
import { TOPICS } from "../data/topics";
import { bestWpmForTopic } from "../lib/storage";
import type { TestRecord } from "../lib/storage";

type Props = {
  results: TestRecord[];
  onReset: () => void;
  onPracticeTopic: (topic: string) => void;
};

function average(values: number[]): number {
  if (values.length === 0) return 0;
  return values.reduce((sum, value) => sum + value, 0) / values.length;
}

export function Stats({ results, onReset, onPracticeTopic }: Props) {
  const wpmValues = results.map((record) => record.wpm);
  const best = results.reduce((value, record) => Math.max(value, record.wpm), 0);
  const avg = average(wpmValues);
  const acc = average(results.map((record) => record.accuracy));
  const recent = results.slice(0, 20);

  return (
    <div className="page">
      <header className="page-head">
        <h1>stats</h1>
        <p>Progress is saved in this browser only. Nothing is uploaded.</p>
      </header>

      <div className="stats-grid">
        <div className="stat-tile">
          <span>{Math.round(best)}</span>
          <small>best wpm</small>
        </div>
        <div className="stat-tile">
          <span>{Math.round(avg)}</span>
          <small>average wpm</small>
        </div>
        <div className="stat-tile">
          <span>{Math.round(acc)}%</span>
          <small>average accuracy</small>
        </div>
        <div className="stat-tile">
          <span>{results.length}</span>
          <small>tests taken</small>
        </div>
      </div>

      {recent.length > 1 ? <Sparkline results={recent} /> : null}

      {results.length === 0 ? (
        <div className="empty">
          <p>No tests yet. Your first result will appear here.</p>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => onPracticeTopic("mixed")}
          >
            start a test
          </button>
        </div>
      ) : (
        <>
          <section className="sheet-section">
            <h2 className="stage-title">best by topic</h2>
            <div className="table">
              <div className="table-row table-head">
                <span>topic</span>
                <span>best wpm</span>
                <span>snippets</span>
                <span />
              </div>
              {TOPICS.map((topic) => {
                const bestTopic = bestWpmForTopic(results, topic.id);
                const count = SNIPPETS.filter(
                  (snippet) => snippet.topic === topic.id,
                ).length;
                return (
                  <div className="table-row" key={topic.id}>
                    <span>{topic.name}</span>
                    <span>{bestTopic > 0 ? Math.round(bestTopic) : "—"}</span>
                    <span>{count}</span>
                    <span>
                      <button
                        type="button"
                        className="btn btn-small btn-ghost"
                        onClick={() => onPracticeTopic(topic.id)}
                      >
                        practice
                      </button>
                    </span>
                  </div>
                );
              })}
            </div>
          </section>

          <section className="sheet-section">
            <h2 className="stage-title">recent tests</h2>
            <div className="table">
              <div className="table-row table-head">
                <span>snippet</span>
                <span>wpm</span>
                <span>accuracy</span>
                <span>when</span>
              </div>
              {results.slice(0, 12).map((record) => (
                <div className="table-row" key={record.id}>
                  <span>{snippetById(record.snippetId)?.title ?? record.snippetId}</span>
                  <span>{Math.round(record.wpm)}</span>
                  <span>{Math.round(record.accuracy)}%</span>
                  <span>{new Date(record.at).toLocaleDateString()}</span>
                </div>
              ))}
            </div>
            <button type="button" className="btn btn-ghost btn-small reset" onClick={onReset}>
              clear all results
            </button>
          </section>
        </>
      )}
    </div>
  );
}

function Sparkline({ results }: { results: TestRecord[] }) {
  const values = results.map((record) => record.wpm).reverse();
  const width = 640;
  const height = 120;
  const max = Math.max(...values);
  const min = Math.min(...values);
  const flat = max === min;
  const range = Math.max(1, max - min);
  const points = values
    .map((value, index) => {
      const x = (index / Math.max(1, values.length - 1)) * width;
      // Equal scores draw one line in the middle, not on the bottom edge.
      const y = flat
        ? height / 2
        : height - ((value - min) / range) * (height - 16) - 8;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");

  return (
    <section className="spark-card" aria-label="Recent words per minute">
      <div className="spark-head">
        <h2 className="stage-title">last {values.length} tests</h2>
        <span>wpm over time</span>
      </div>
      <svg viewBox={`0 0 ${width} ${height}`} className="spark" role="img">
        <title>Words per minute over recent tests</title>
        <polyline points={points} fill="none" stroke="var(--accent)" strokeWidth="2" />
      </svg>
    </section>
  );
}
