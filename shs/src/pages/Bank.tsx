import { Link, useSearchParams } from "react-router-dom";
import { PageMeta } from "../components/PageMeta";
import { EmptyState } from "../components/EmptyState";
import {
  QUESTIONS,
  SUBJECT_BY_ID,
  TOPIC_BY_ID,
  isSubjectId,
  topicsForSubject,
} from "../data/curriculum";
import type { Difficulty } from "../data/types";
import { DIFFICULTIES } from "../data/types";

const PAGE_SIZE = 12;

export default function Bank() {
  const [params, setParams] = useSearchParams();
  const query = params.get("q") ?? "";
  const rawSubject = params.get("subject") ?? "";
  const subjectId = isSubjectId(rawSubject) ? rawSubject : undefined;
  const rawTopic = params.get("topic") ?? "";
  const topicId = rawTopic || undefined;
  const rawDifficulty = params.get("difficulty") ?? "";
  const difficulty = DIFFICULTIES.includes(rawDifficulty as Difficulty)
    ? (rawDifficulty as Difficulty)
    : undefined;
  const page = Math.max(1, Number(params.get("page") ?? "1") || 1);

  const availableTopics = subjectId ? topicsForSubject(subjectId) : [];
  const search = query.trim().toLowerCase();

  const filtered = QUESTIONS.filter((question) => {
    if (subjectId && question.subjectId !== subjectId) return false;
    if (topicId && question.topicId !== topicId) return false;
    if (difficulty && question.difficulty !== difficulty) return false;
    if (!search) return true;
    const topic = TOPIC_BY_ID.get(question.topicId);
    return [question.stem, question.explanation, topic?.title ?? "", ...question.choices]
      .join(" ")
      .toLowerCase()
      .includes(search);
  });

  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, pageCount);
  const rows = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);
  const hasFilters = Boolean(query || subjectId || topicId || difficulty);

  function update(patch: Record<string, string | undefined>) {
    const next = new URLSearchParams(params);
    for (const [key, value] of Object.entries(patch)) {
      if (value) next.set(key, value);
      else next.delete(key);
    }
    if (!("page" in patch)) next.delete("page");
    setParams(next, { replace: true });
  }

  function reset() {
    setParams(new URLSearchParams(), { replace: true });
  }

  return (
    <>
      <PageMeta
        title="Question bank"
        description={`Search and filter ${QUESTIONS.length} Grade 11-12 practice questions by subject, topic, and difficulty.`}
        path="/bank"
      />

      <header className="page-head">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Question bank</span>
        </nav>
        <p className="eyebrow">{QUESTIONS.length} questions, all explained</p>
        <h1>Question bank</h1>
        <p className="page-lede">
          Filter by subject, topic, or difficulty. Open any question to see the
          answer and a short explanation of why it works.
        </p>
      </header>

      <div className="bank-controls">
        <label className="field search-field">
          <span>Search</span>
          <input
            type="search"
            value={query}
            placeholder="Try: logarithm, p-value, mole, mitosis"
            onChange={(event) => update({ q: event.target.value || undefined })}
          />
        </label>

        <label className="field">
          <span>Subject</span>
          <select
            value={subjectId ?? ""}
            onChange={(event) =>
              update({ subject: event.target.value || undefined, topic: undefined })
            }
          >
            <option value="">All subjects</option>
            {[...SUBJECT_BY_ID.values()].map((subject) => (
              <option key={subject.id} value={subject.id}>
                {subject.name}
              </option>
            ))}
          </select>
        </label>

        <label className="field">
          <span>Topic</span>
          <select
            value={topicId ?? ""}
            onChange={(event) => update({ topic: event.target.value || undefined })}
            disabled={!subjectId}
          >
            <option value="">All topics</option>
            {availableTopics.map((topic) => (
              <option key={topic.id} value={topic.id}>
                {topic.title}
              </option>
            ))}
          </select>
        </label>

        <label className="field">
          <span>Difficulty</span>
          <select
            value={difficulty ?? ""}
            onChange={(event) => update({ difficulty: event.target.value || undefined })}
          >
            <option value="">Any difficulty</option>
            {DIFFICULTIES.map((level) => (
              <option key={level} value={level}>
                {level}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="bank-summary">
        <p>
          <strong>{filtered.length}</strong> {filtered.length === 1 ? "question" : "questions"}
          {subjectId && ` in ${SUBJECT_BY_ID.get(subjectId)?.short}`}
        </p>
        {hasFilters && (
          <button type="button" className="text-button" onClick={reset}>
            Clear filters
          </button>
        )}
      </div>

      {rows.length === 0 ? (
        <EmptyState
          title="No questions match those filters"
          action={
            <button type="button" className="btn btn-soft" onClick={reset}>
              Clear filters
            </button>
          }
        >
          <p>Try a broader search, or switch the subject back to all.</p>
        </EmptyState>
      ) : (
        <ul className="bank-list">
          {rows.map((question) => {
            const subject = SUBJECT_BY_ID.get(question.subjectId);
            const topic = TOPIC_BY_ID.get(question.topicId);
            return (
              <li key={question.id}>
                <Link className="bank-row" to={`/q/${question.id}`}>
                  <span className="bank-sigil">{subject?.sigil}</span>
                  <span className="bank-main">
                    <span className="bank-meta">
                      {topic?.title}
                      <span className={`difficulty-dot d-${question.difficulty.toLowerCase()}`}>
                        {question.difficulty}
                      </span>
                    </span>
                    <span className="bank-stem">{question.stem}</span>
                  </span>
                  <span className="bank-arrow" aria-hidden="true">
                    &rarr;
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      )}

      {pageCount > 1 && (
        <nav className="pagination" aria-label="Question bank pages">
          <button
            type="button"
            className="btn btn-small btn-ghost"
            disabled={safePage <= 1}
            onClick={() => update({ page: String(safePage - 1) })}
          >
            Previous
          </button>
          <span>
            Page {safePage} of {pageCount}
          </span>
          <button
            type="button"
            className="btn btn-small btn-ghost"
            disabled={safePage >= pageCount}
            onClick={() => update({ page: String(safePage + 1) })}
          >
            Next
          </button>
        </nav>
      )}
    </>
  );
}
