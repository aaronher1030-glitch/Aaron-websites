import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { PageMeta } from "../components/PageMeta";
import {
  QUESTIONS,
  SUBJECTS,
  SUBJECT_BY_ID,
  isSubjectId,
  topicsForSubject,
} from "../data/curriculum";
import { DIFFICULTIES, type Difficulty, type SubjectId } from "../data/types";
import { drillsLimit, selectQuestions } from "../lib/drill";
import { questionAttemptCounts } from "../lib/stats";
import { useStore } from "../store";

const COUNTS = [10, 20, 30, 40];

export default function Practice() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const { store, createDrill } = useStore();

  const initialSubject = params.get("subject") ?? "";
  const initialTopic = params.get("topic") ?? "";
  const [subjectId, setSubjectId] = useState<SubjectId | "">(
    isSubjectId(initialSubject) ? initialSubject : "",
  );
  const [topicIds, setTopicIds] = useState<string[]>(
    initialTopic && initialSubject ? [initialTopic] : [],
  );
  const [difficulty, setDifficulty] = useState<Difficulty | "mixed">("mixed");
  const [count, setCount] = useState(10);
  const [mode, setMode] = useState<"practice" | "timed">("practice");

  const topics = subjectId ? topicsForSubject(subjectId) : [];
  const available = QUESTIONS.filter((question) => {
    if (subjectId && question.subjectId !== subjectId) return false;
    if (topicIds.length > 0 && !topicIds.includes(question.topicId)) return false;
    if (difficulty !== "mixed" && question.difficulty !== difficulty) return false;
    return true;
  });
  const actualCount = Math.min(count, available.length);
  const limitSec = drillsLimit(actualCount, mode);

  function chooseSubject(value: string) {
    setSubjectId(isSubjectId(value) ? value : "");
    setTopicIds([]);
  }

  function toggleTopic(topicId: string) {
    setTopicIds((current) =>
      current.includes(topicId)
        ? current.filter((entry) => entry !== topicId)
        : [...current, topicId],
    );
  }

  function start() {
    if (available.length === 0) return;
    const picks = selectQuestions(QUESTIONS, {
      subjectId: subjectId || undefined,
      topicIds,
      difficulty: difficulty === "mixed" ? undefined : difficulty,
      count,
      attemptCounts: questionAttemptCounts(store.attempts),
    });
    if (picks.length === 0) return;

    const subjectLabel = subjectId ? SUBJECT_BY_ID.get(subjectId)?.short : "All subjects";
    const drill = createDrill({
      name: `${subjectLabel ?? "Practice"} · ${picks.length} questions`,
      subjectId: subjectId || undefined,
      mode,
      qids: picks.map((question) => question.id),
      limitSec: drillsLimit(picks.length, mode),
    });
    navigate(`/drill/${drill.id}`);
  }

  return (
    <>
      <PageMeta
        title="Practice"
        description="Build a custom Grade 11-12 practice set by subject, topic, difficulty, length, and mode."
        path="/practice"
      />

      <header className="page-head">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Practice</span>
        </nav>
        <p className="eyebrow">Build your own set</p>
        <h1>Practice</h1>
        <p className="page-lede">
          Pick a subject and a few topics. We shuffle the pool, favour questions
          you have not seen, and hand you the explanation after every answer.
        </p>
      </header>

      <div className="practice-layout">
        <div className="practice-form">
          <section className="form-block">
            <div className="form-head">
              <span className="form-step">01</span>
              <h2>What are we reviewing?</h2>
            </div>
            <label className="field">
              <span>Subject</span>
              <select value={subjectId} onChange={(event) => chooseSubject(event.target.value)}>
                <option value="">All subjects (mixed)</option>
                {SUBJECTS.map((subject) => (
                  <option key={subject.id} value={subject.id}>
                    {subject.name} — {subject.grade}
                  </option>
                ))}
              </select>
            </label>

            {subjectId && topics.length > 0 && (
              <div className="topic-picker">
                <p className="field-label">
                  Topics <span>(leave all unchecked for the whole subject)</span>
                </p>
                <div className="topic-pills">
                  {topics.map((topic) => {
                    const active = topicIds.includes(topic.id);
                    return (
                      <button
                        key={topic.id}
                        type="button"
                        className="filter-pill"
                        data-active={active}
                        aria-pressed={active}
                        onClick={() => toggleTopic(topic.id)}
                      >
                        {topic.title}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </section>

          <section className="form-block">
            <div className="form-head">
              <span className="form-step">02</span>
              <h2>How hard, how long?</h2>
            </div>
            <p className="field-label">Difficulty</p>
            <div className="pill-row">
              <button
                type="button"
                className="filter-pill"
                data-active={difficulty === "mixed"}
                onClick={() => setDifficulty("mixed")}
              >
                Mixed
              </button>
              {DIFFICULTIES.map((level) => (
                <button
                  key={level}
                  type="button"
                  className="filter-pill"
                  data-active={difficulty === level}
                  onClick={() => setDifficulty(level)}
                >
                  {level}
                </button>
              ))}
            </div>

            <p className="field-label">Number of questions</p>
            <div className="pill-row">
              {COUNTS.map((value) => (
                <button
                  key={value}
                  type="button"
                  className="filter-pill"
                  data-active={count === value}
                  onClick={() => setCount(value)}
                >
                  {value}
                </button>
              ))}
            </div>
          </section>

          <section className="form-block">
            <div className="form-head">
              <span className="form-step">03</span>
              <h2>Practice or race the clock?</h2>
            </div>
            <div className="mode-grid">
              <button
                type="button"
                className="mode-card"
                data-active={mode === "practice"}
                onClick={() => setMode("practice")}
              >
                <span className="mode-title">Practice</span>
                <span className="mode-body">
                  Check each answer as you go. Explanations appear immediately.
                </span>
              </button>
              <button
                type="button"
                className="mode-card"
                data-active={mode === "timed"}
                onClick={() => setMode("timed")}
              >
                <span className="mode-title">Timed</span>
                <span className="mode-body">
                  No feedback until the end. {Math.round(drillsLimit(actualCount || count, "timed") / 60)} minutes on
                  the clock.
                </span>
              </button>
            </div>
          </section>

          <div className="practice-start-tail">
            <button
              type="button"
              className="btn btn-primary btn-large btn-block"
              onClick={start}
              disabled={available.length === 0}
            >
              Start {actualCount || ""} questions
            </button>
          </div>
        </div>

        <aside className="practice-summary">
          <p className="eyebrow">Your set</p>
          <p className="summary-big">
            {actualCount} <span>questions</span>
          </p>
          <ul className="summary-list">
            <li>
              <span>Subject</span>
              <strong>{subjectId ? SUBJECT_BY_ID.get(subjectId)?.name : "All subjects"}</strong>
            </li>
            <li>
              <span>Topics</span>
              <strong>
                {topicIds.length === 0
                  ? subjectId
                    ? "All topics"
                    : "Mixed"
                  : `${topicIds.length} selected`}
              </strong>
            </li>
            <li>
              <span>Difficulty</span>
              <strong>{difficulty === "mixed" ? "Mixed" : difficulty}</strong>
            </li>
            <li>
              <span>Mode</span>
              <strong>{mode === "practice" ? "Practice" : "Timed"}</strong>
            </li>
            <li>
              <span>Time limit</span>
              <strong>{mode === "practice" ? "None" : `${Math.round(limitSec / 60)} min`}</strong>
            </li>
          </ul>

          {available.length === 0 ? (
            <p className="summary-warning">
              No questions match that combination. Widen the topic or difficulty
              filters.
            </p>
          ) : available.length < count ? (
            <p className="summary-note">
              Only {available.length} questions match, so this set will use all of
              them.
            </p>
          ) : (
            <p className="summary-note">
              Prefers questions you have not answered yet. Progress is saved on
              this device, and to your Google account if you are signed in.
            </p>
          )}

          <button
            type="button"
            className="btn btn-primary btn-large btn-block"
            onClick={start}
            disabled={available.length === 0}
          >
            Start {actualCount || ""} questions
          </button>
          <Link className="text-link summary-link" to="/bank">
            Or browse the whole bank first
          </Link>
        </aside>
      </div>
    </>
  );
}
