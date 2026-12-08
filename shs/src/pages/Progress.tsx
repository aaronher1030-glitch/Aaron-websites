import { Link } from "react-router-dom";
import { useAuth } from "../auth";
import { EmptyState } from "../components/EmptyState";
import { PageMeta } from "../components/PageMeta";
import { ProgressBar } from "../components/ProgressBar";
import { SyncBadge } from "../components/SyncBadge";
import { SUBJECTS } from "../data/curriculum";
import {
  drillScore,
  overallMastery,
  recentDrills,
  streakDays,
  subjectMastery,
} from "../lib/stats";
import { useStore } from "../store";

function dateLabel(timestamp: number): string {
  return new Date(timestamp).toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
  });
}

export default function Progress() {
  const { store } = useStore();
  const { user, configured, resetAll } = useAuth();
  const attempts = store.attempts;
  const mastery = overallMastery(attempts);
  const streak = streakDays(attempts);
  const drills = recentDrills(store.drills, 6);

  const week = Array.from({ length: 7 }, (_, index) => {
    const date = new Date();
    date.setDate(date.getDate() - (6 - index));
    const key = `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`;
    const count = attempts.filter((attempt) => {
      const attemptDate = new Date(attempt.ts);
      return (
        `${attemptDate.getFullYear()}-${attemptDate.getMonth() + 1}-${attemptDate.getDate()}` ===
        key
      );
    }).length;
    return { label: date.toLocaleDateString(undefined, { weekday: "short" }), count };
  });
  const weekMax = Math.max(1, ...week.map((day) => day.count));

  function confirmReset() {
    const message = user
      ? "Delete every attempt and finished set from this browser and from your synced account? Your group board will show zero. This cannot be undone."
      : "Delete all attempts, drills, and progress on this device?";
    if (window.confirm(message)) {
      void resetAll();
    }
  }

  if (attempts.length === 0) {
    return (
      <>
        <PageMeta
          title="Progress"
          description="Track accuracy, questions seen, and streaks."
          path="/progress"
        />
        <header className="page-head">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Progress</span>
          </nav>
          <p className="eyebrow">Your notebook</p>
          <h1>Progress</h1>
          <p className="page-lede">
            Nothing here is locked behind an account. Sign in only to carry these
            numbers to another device or to share a group board with classmates.
          </p>
        </header>
        <EmptyState
          title="No answers recorded yet"
          action={
            <Link className="btn btn-primary" to="/practice">
              Answer your first question
            </Link>
          }
        >
          <p>
            Finish a practice set and this page fills up: accuracy, questions
            seen, streaks, and the subjects that need another pass.
          </p>
        </EmptyState>
      </>
    );
  }

  return (
    <>
      <PageMeta
        title="Progress"
        description="Your accuracy, questions seen, streaks, and subject mastery."
        path="/progress"
      />

      <header className="page-head">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Progress</span>
        </nav>
        <p className="eyebrow">
          {user ? "Saved to your Google account" : "Stored on this device only"}{" "}
          <SyncBadge />
        </p>
        <h1>Progress</h1>
        <p className="page-lede">
          {mastery.seen} of {mastery.total} questions seen.{" "}
          {user
            ? "Every answer here is also in your account, so another device picks up where this one stops."
            : "Clearing your browser data resets this. Signing in keeps a copy in your account."}
        </p>
      </header>

      <section className="stat-band stat-band-four" aria-label="Overall statistics">
        <div className="stat">
          <span className="stat-value">{mastery.seen}</span>
          <span className="stat-label">questions seen</span>
        </div>
        <div className="stat">
          <span className="stat-value">{mastery.accuracy}%</span>
          <span className="stat-label">accuracy</span>
        </div>
        <div className="stat">
          <span className="stat-value">{attempts.length}</span>
          <span className="stat-label">answers logged</span>
        </div>
        <div className="stat">
          <span className="stat-value">{streak}</span>
          <span className="stat-label">day streak</span>
        </div>
      </section>

      <div className="progress-layout">
        <section className="panel">
          <div className="panel-head">
            <h2>Mastery by subject</h2>
            <Link className="text-link" to="/bank">
              Browse the bank
            </Link>
          </div>
          <div className="mastery-list">
            {SUBJECTS.map((subject) => {
              const stats = subjectMastery(attempts, subject.id);
              return (
                <div key={subject.id} className="mastery-row">
                  <div className="mastery-row-head">
                    <h3>
                      <span className="coverage-sigil">{subject.sigil}</span>
                      <Link to={`/subjects/${subject.id}`}>{subject.name}</Link>
                    </h3>
                    <span>{stats.accuracy}% correct</span>
                  </div>
                  <ProgressBar
                    value={stats.seen}
                    max={stats.total}
                    label={`${stats.seen} of ${stats.total} seen`}
                    tone={stats.accuracy >= 75 ? "pine" : stats.accuracy >= 50 ? "marigold" : "brick"}
                  />
                </div>
              );
            })}
          </div>
        </section>

        <section className="panel">
          <div className="panel-head">
            <h2>Last seven days</h2>
            <span className="panel-note">{week.reduce((sum, day) => sum + day.count, 0)} answers</span>
          </div>
          <div className="week-chart" role="img" aria-label="Answers per day for the last seven days">
            {week.map((day, index) => (
              <div key={index} className="week-col">
                <span className="week-count">{day.count > 0 ? day.count : ""}</span>
                <span
                  className="week-bar"
                  style={{ height: `${Math.max(day.count > 0 ? 8 : 2, (day.count / weekMax) * 100)}%` }}
                />
                <span className="week-day">{day.label}</span>
              </div>
            ))}
          </div>
        </section>
      </div>

      {!user && (
        <section className="panel cloud-band">
          <div>
            <p className="eyebrow">Optional</p>
            <h2>Keep this progress. Study together.</h2>
            <p>
              {configured
                ? "Sign in with Google to merge this progress into your account and see your class group board. Or keep using guest mode; nothing below stops working."
                : "This copy is running without accounts, so everything stays in this browser. Lessons, questions, and progress work fully as a guest."}
            </p>
          </div>
          <div className="cloud-band-actions">
            <Link className="btn btn-primary" to="/groups">
              {configured ? "Sign in with Google" : "About study groups"}
            </Link>
            <Link className="btn btn-ghost" to="/practice">
              Practice as a guest
            </Link>
          </div>
        </section>
      )}

      <section className="panel">
        <div className="panel-head">
          <h2>Recent sets</h2>
          <span className="panel-note">{store.drills.filter((drill) => drill.done).length} finished</span>
        </div>
        {drills.length === 0 ? (
          <p className="panel-empty">No finished sets yet.</p>
        ) : (
          <ul className="history-list">
            {drills.map((drill) => {
              const score = drillScore(drill);
              return (
                <li key={drill.id}>
                  <Link className="history-row" to={`/drill/${drill.id}/results`}>
                    <span className="history-main">
                      <span className="history-name">{drill.name}</span>
                      <span className="history-meta">
                        {dateLabel(drill.finishedAt ?? drill.startedAt)} &middot;{" "}
                        {drill.mode === "timed" ? "timed" : "practice"}
                      </span>
                    </span>
                    <span className="history-score">
                      {score.correct}/{score.total}
                      <em>{score.accuracy}%</em>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      <section className="danger-zone">
        <div>
          <h2>Reset progress</h2>
          <p>
            Deletes every attempt and finished set from this browser
            {user ? " and from your synced account" : ""}. The questions and
            lessons are untouched.
          </p>
        </div>
        <button type="button" className="btn btn-danger" onClick={confirmReset}>
          Reset everything
        </button>
      </section>
    </>
  );
}
