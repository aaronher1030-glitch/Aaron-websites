import { Link, useNavigate, useParams } from "react-router-dom";
import { EmptyState } from "../components/EmptyState";
import { PageMeta } from "../components/PageMeta";
import { QUESTION_BY_ID, SUBJECT_BY_ID, TOPIC_BY_ID } from "../data/curriculum";
import { formatClock } from "../lib/drill";
import { drillScore } from "../lib/stats";
import { useStore } from "../store";
import NotFound from "./NotFound";

const LETTERS = ["A", "B", "C", "D"] as const;

export default function Results() {
  const { drillId } = useParams();
  const navigate = useNavigate();
  const { store, createDrill } = useStore();
  const drill = store.drills.find((entry) => entry.id === drillId);

  if (!drill) return <NotFound />;

  if (!drill.done) {
    return (
      <EmptyState
        title="This set is not finished yet"
        action={
          <Link className="btn btn-primary" to={`/drill/${drill.id}`}>
            Continue the drill
          </Link>
        }
      >
        <p>Come back here when the last question is answered.</p>
      </EmptyState>
    );
  }

  const score = drillScore(drill);
  const subject = drill.subjectId ? SUBJECT_BY_ID.get(drill.subjectId) : undefined;
  const wrong = drill.qids.filter((qid) => {
    const question = QUESTION_BY_ID.get(qid);
    return question ? drill.answers[qid] !== question.answer : false;
  });
  const flagged = drill.qids.filter((qid) => drill.flagged[qid]);
  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const timeLabel = formatClock(drill.elapsedSec);

  function retryMissed() {
    if (!drill || wrong.length === 0) return;
    const next = createDrill({
      name: `Retry missed · ${wrong.length} questions`,
      subjectId: drill.subjectId,
      mode: "practice",
      qids: wrong,
      limitSec: 0,
    });
    navigate(`/drill/${next.id}`);
  }

  return (
    <>
      <PageMeta
        title={`Results — ${drill.name}`}
        description={`You scored ${score.correct} out of ${score.total} on this practice set.`}
        path={`/drill/${drill.id}/results`}
      />

      <header className="results-head">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link to="/practice">Practice</Link>
          <span aria-hidden="true">/</span>
          <Link to="/progress">Progress</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Results</span>
        </nav>
        <p className="eyebrow">{drill.mode === "timed" ? "Timed drill" : "Practice drill"} complete</p>
        <h1>{drill.name}</h1>
        <p className="page-lede">
          {subject?.name ?? "Mixed subjects"} &middot; {timeLabel} on task
        </p>
      </header>

      <section className="results-summary">
        <div className="score-ring-wrap">
          <svg viewBox="0 0 140 140" className="score-ring" role="img" aria-label={`${score.accuracy}% correct`}>
            <circle cx="70" cy="70" r={radius} className="ring-track" />
            <circle
              cx="70"
              cy="70"
              r={radius}
              className="ring-fill"
              transform="rotate(-90 70 70)"
              style={{
                strokeDasharray: circumference,
                strokeDashoffset: circumference * (1 - score.accuracy / 100),
              }}
            />
            <text x="70" y="68" textAnchor="middle" className="ring-value">
              {score.accuracy}%
            </text>
            <text x="70" y="88" textAnchor="middle" className="ring-caption">
              {score.correct} of {score.total}
            </text>
          </svg>
        </div>
        <div className="results-facts">
          <div className="result-fact">
            <span>Correct</span>
            <strong>{score.correct}</strong>
          </div>
          <div className="result-fact">
            <span>Missed</span>
            <strong>{score.total - score.correct}</strong>
          </div>
          <div className="result-fact">
            <span>Flagged</span>
            <strong>{flagged.length}</strong>
          </div>
          <div className="result-fact">
            <span>Time</span>
            <strong>{timeLabel}</strong>
          </div>
        </div>
        <div className="results-actions">
          {wrong.length > 0 && (
            <button type="button" className="btn btn-primary" onClick={retryMissed}>
              Retry {wrong.length} missed
            </button>
          )}
          <Link className="btn btn-ghost" to="/practice">
            New set
          </Link>
          {subject && (
            <Link className="text-link" to={`/subjects/${subject.id}`}>
              Back to {subject.short}
            </Link>
          )}
        </div>
      </section>

      <section className="review-section">
        <div className="section-head">
          <p className="eyebrow">Every answer, explained</p>
          <h2>Review</h2>
        </div>
        <ol className="review-list">
          {drill.qids.map((qid, index) => {
            const question = QUESTION_BY_ID.get(qid);
            if (!question) return null;
            const choice = drill.answers[qid];
            const status =
              choice === undefined ? "skipped" : choice === question.answer ? "correct" : "wrong";
            const topic = TOPIC_BY_ID.get(question.topicId);
            return (
              <li key={qid}>
                <article className={`review-card status-${status}`}>
                  <header className="review-head">
                    <span className="review-number">Q{index + 1}</span>
                    <span className={`review-badge status-${status}`}>
                      {status === "correct" ? "Correct" : status === "wrong" ? "Missed" : "Skipped"}
                    </span>
                    <span className="review-topic">{topic?.title}</span>
                    {drill.flagged[qid] && <span className="chip chip-soft">Flagged</span>}
                  </header>
                  <p className="review-stem">{question.stem}</p>
                  <div className="review-answers">
                    <p>
                      <span>Your answer</span>
                      {choice === undefined
                        ? "Skipped"
                        : `${LETTERS[choice]}. ${question.choices[choice]}`}
                    </p>
                    {status !== "correct" && (
                      <p>
                        <span>Correct answer</span>
                        {LETTERS[question.answer]}. {question.choices[question.answer]}
                      </p>
                    )}
                  </div>
                  <div className="explanation">
                    <p className="explanation-label">Why</p>
                    <p>{question.explanation}</p>
                  </div>
                </article>
              </li>
            );
          })}
        </ol>
      </section>
    </>
  );
}
