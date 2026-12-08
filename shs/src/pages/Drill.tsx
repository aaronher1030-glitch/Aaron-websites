import { useEffect, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { EmptyState } from "../components/EmptyState";
import { PageMeta } from "../components/PageMeta";
import { ProgressBar } from "../components/ProgressBar";
import { QuestionCard } from "../components/QuestionCard";
import { QUESTION_BY_ID, SUBJECT_BY_ID } from "../data/curriculum";
import { formatClock } from "../lib/drill";
import { useStore } from "../store";
import NotFound from "./NotFound";

export default function Drill() {
  const { drillId } = useParams();
  const navigate = useNavigate();
  const { store, updateDrill, recordAttempt } = useStore();
  const drill = store.drills.find((entry) => entry.id === drillId);
  const [now, setNow] = useState(() => Date.now());
  const finishingRef = useRef(false);

  useEffect(() => {
    if (!drill || drill.done) return;
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, [drill?.id, drill?.done]);

  const qid = drill ? drill.qids[drill.index] : undefined;
  const question = qid ? QUESTION_BY_ID.get(qid) : undefined;
  const elapsed = drill
    ? Math.max(0, Math.floor((now - drill.startedAt) / 1000))
    : 0;
  const remaining = drill ? Math.max(0, drill.limitSec - elapsed) : 0;
  const selected = drill && qid ? drill.answers[qid] : undefined;
  const checked = Boolean(drill && qid && drill.checked[qid]);
  const flagged = Boolean(drill && qid && drill.flagged[qid]);
  const isTimed = drill?.mode === "timed";

  function finish(reason: "manual" | "time" = "manual") {
    if (!drill || drill.done || finishingRef.current) return;
    finishingRef.current = true;
    const currentQid = drill.qids[drill.index];
    const choice = drill.answers[currentQid];
    const shouldLog = choice !== undefined && !drill.logged[currentQid];
    if (shouldLog && currentQid) {
      const current = QUESTION_BY_ID.get(currentQid);
      recordAttempt({
        qid: currentQid,
        correct: current ? choice === current.answer : false,
        choice,
        ts: Date.now(),
        elapsedSec: elapsed,
        mode: drill.mode,
      });
    }
    updateDrill({
      ...drill,
      logged: shouldLog ? { ...drill.logged, [currentQid]: true } : drill.logged,
      done: true,
      finishedAt: Date.now(),
      elapsedSec: reason === "time" ? drill.limitSec : elapsed,
    });
    navigate(`/drill/${drill.id}/results`);
  }

  useEffect(() => {
    if (!drill || drill.done || drill.mode !== "timed") return;
    if (elapsed >= drill.limitSec) finish("time");
  });

  function choose(index: number) {
    if (!drill || !qid || checked) return;
    updateDrill({ ...drill, answers: { ...drill.answers, [qid]: index } });
  }

  function check() {
    if (!drill || !qid || !question || selected === undefined || checked) return;
    const shouldLog = !drill.logged[qid];
    updateDrill({
      ...drill,
      checked: { ...drill.checked, [qid]: true },
      logged: shouldLog ? { ...drill.logged, [qid]: true } : drill.logged,
    });
    if (shouldLog) {
      recordAttempt({
        qid,
        correct: selected === question.answer,
        choice: selected,
        ts: Date.now(),
        elapsedSec: elapsed,
        mode: drill.mode,
      });
    }
  }

  function advance() {
    if (!drill || !qid) return;
    const last = drill.index >= drill.qids.length - 1;
    const choice = drill.answers[qid];
    const shouldLog = choice !== undefined && !drill.logged[qid];
    if (shouldLog && question) {
      recordAttempt({
        qid,
        correct: choice === question.answer,
        choice,
        ts: Date.now(),
        elapsedSec: elapsed,
        mode: drill.mode,
      });
    }
    const logged = shouldLog ? { ...drill.logged, [qid]: true } : drill.logged;
    if (last) {
      updateDrill({
        ...drill,
        logged,
        done: true,
        finishedAt: Date.now(),
        elapsedSec: elapsed,
      });
      navigate(`/drill/${drill.id}/results`);
    } else {
      updateDrill({ ...drill, logged, index: drill.index + 1 });
    }
  }

  function primary() {
    if (!drill) return;
    if (!isTimed && !checked) check();
    else advance();
  }

  function toggleFlag() {
    if (!drill || !qid) return;
    updateDrill({
      ...drill,
      flagged: { ...drill.flagged, [qid]: !drill.flagged[qid] },
    });
  }

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey) return;
      const target = event.target as HTMLElement | null;
      if (target && ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName)) return;
      if (["1", "2", "3", "4"].includes(event.key)) {
        event.preventDefault();
        choose(Number(event.key) - 1);
        return;
      }
      if (event.key === "Enter") {
        event.preventDefault();
        primary();
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  if (!drill) return <NotFound />;

  const subject = drill.subjectId ? SUBJECT_BY_ID.get(drill.subjectId) : undefined;

  if (drill.done) {
    return (
      <EmptyState
        title="This set is already finished"
        action={
          <Link className="btn btn-primary" to={`/drill/${drill.id}/results`}>
            See the results
          </Link>
        }
      >
        <p>You can review every answer, or start a fresh set.</p>
      </EmptyState>
    );
  }

  if (!question) {
    return (
      <EmptyState
        title="This question is missing"
        action={
          <Link className="btn btn-primary" to="/practice">
            Build a new set
          </Link>
        }
      />
    );
  }

  const position = drill.index + 1;
  const total = drill.qids.length;
  const canAdvance = selected !== undefined;

  return (
    <>
      <PageMeta
        title={`${drill.name} — ${isTimed ? "timed drill" : "practice"}`}
        description="Answer one question at a time, then review the explanation."
        path={`/drill/${drill.id}`}
      />

      <header className="drill-head">
        <div className="drill-head-main">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link to="/practice">Practice</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{isTimed ? "Timed drill" : "Practice drill"}</span>
          </nav>
          <h1>{drill.name}</h1>
          <p className="drill-sub">
            {subject?.name ?? "Mixed subjects"} &middot;{" "}
            {isTimed ? "answers revealed at the end" : "explanations after each check"}
          </p>
        </div>
        <div className="drill-clock" data-low={isTimed && remaining <= 60}>
          <span className="clock-label">{isTimed ? "Time left" : "Elapsed"}</span>
          <span className="clock-value">
            {formatClock(isTimed ? remaining : elapsed)}
          </span>
        </div>
      </header>

      <div className="drill-progress">
        <ProgressBar
          value={drill.index}
          max={total}
          label={`Question ${position} of ${total}`}
          tone={flagged ? "marigold" : "pine"}
        />
      </div>

      <div className="drill-layout">
        <div className="drill-main">
          <QuestionCard
            question={question}
            selected={selected ?? null}
            revealed={!isTimed && checked}
            onSelect={choose}
            showExplanation={!isTimed}
          />

          <div className="drill-actions">
            <div className="drill-actions-main">
              {!isTimed && !checked ? (
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={check}
                  disabled={selected === undefined}
                >
                  Check answer
                </button>
              ) : (
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={advance}
                  disabled={!isTimed && !canAdvance}
                >
                  {position === total
                    ? "Finish set"
                    : isTimed && selected === undefined
                      ? "Skip question"
                      : "Next question"}
                </button>
              )}
              <button
                type="button"
                className={`btn btn-small btn-ghost ${flagged ? "is-flagged" : ""}`}
                onClick={toggleFlag}
                aria-pressed={flagged}
                aria-label={flagged ? "Remove flag" : "Flag for review"}
              >
                {flagged ? "Flagged" : "Flag"}
              </button>
            </div>
            <div className="drill-actions-side">
              {!isTimed && checked && position < total && (
                <span className="drill-hint">Read the explanation first.</span>
              )}
              <button
                type="button"
                className="text-button"
                onClick={() => {
                  if (window.confirm("End this set early? Answers so far are kept.")) {
                    finish();
                  }
                }}
              >
                End early
              </button>
            </div>
          </div>

          <p className="drill-shortcuts">
            Keys: <kbd>1</kbd>-<kbd>4</kbd> pick a choice &middot; <kbd>Enter</kbd> check or
            continue
          </p>
        </div>

        <aside className="drill-aside">
          <section>
            <h2>Set map</h2>
            <ol className="set-map">
              {drill.qids.map((entry, index) => {
                const state =
                  index === drill.index
                    ? "current"
                    : drill.logged[entry]
                      ? "done"
                      : drill.flagged[entry]
                        ? "flagged"
                        : "todo";
                return (
                  <li key={entry} data-state={state}>
                    {index + 1}
                  </li>
                );
              })}
            </ol>
            <p className="aside-legend">
              <span data-state="done" /> answered <span data-state="current" /> now{" "}
              <span data-state="flagged" /> flagged
            </p>
          </section>
          <section className="aside-note">
            <h2>{isTimed ? "Timed mode" : "Practice mode"}</h2>
            <p>
              {isTimed
                ? "No feedback mid-set. Flag anything you are unsure about and check the full review at the end."
                : "Answers lock once you check them. That is the point: commit, then read why."}
            </p>
          </section>
        </aside>
      </div>
    </>
  );
}
