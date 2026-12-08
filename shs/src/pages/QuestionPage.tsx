import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { PageMeta } from "../components/PageMeta";
import { QuestionCard } from "../components/QuestionCard";
import {
  QUESTION_BY_ID,
  SUBJECT_BY_ID,
  TOPIC_BY_ID,
  lessonsForTopic,
  questionsForTopic,
} from "../data/curriculum";
import NotFound from "./NotFound";

export default function QuestionPage() {
  const { questionId } = useParams();
  const question = questionId ? QUESTION_BY_ID.get(questionId) : undefined;
  const [picked, setPicked] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setPicked(null);
    setRevealed(false);
    setCopied(false);
  }, [question?.id]);

  if (!question) return <NotFound />;

  const subject = SUBJECT_BY_ID.get(question.subjectId);
  const topic = TOPIC_BY_ID.get(question.topicId);
  const lessons = lessonsForTopic(question.topicId);
  const siblings = questionsForTopic(question.topicId)
    .filter((entry) => entry.id !== question.id)
    .slice(0, 4);

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <>
      <PageMeta
        title={`${subject?.short ?? "Question"} — ${topic?.title ?? "practice"}`}
        description={question.stem}
        path={`/q/${question.id}`}
      />

      <header className="page-head page-head-compact">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <span aria-hidden="true">/</span>
          <Link to="/bank">Question bank</Link>
          <span aria-hidden="true">/</span>
          <Link to={`/subjects/${question.subjectId}#${question.topicId}`}>
            {topic?.title}
          </Link>
        </nav>
        <h1 className="sr-only">Practice question</h1>
      </header>

      <div className="question-layout">
        <div className="question-main">
          <QuestionCard
            question={question}
            selected={picked}
            revealed={revealed}
            onSelect={(index) => {
              setPicked(index);
              setRevealed(false);
            }}
            showExplanation
            footer={
              <div className="question-actions">
                <button
                  type="button"
                  className="btn btn-primary btn-small"
                  onClick={() => setRevealed((value) => !value)}
                  disabled={picked === null && !revealed}
                >
                  {revealed ? "Hide answer" : "Show answer"}
                </button>
                <Link
                  className="btn btn-ghost btn-small"
                  to={`/practice?subject=${question.subjectId}&topic=${question.topicId}`}
                >
                  Drill this topic
                </Link>
                <button type="button" className="text-button" onClick={copyLink}>
                  {copied ? "Link copied" : "Copy link"}
                </button>
              </div>
            }
          />
          {picked === null && (
            <p className="question-hint">
              Pick a choice first &mdash; guessing is allowed, and the
              explanation still shows up.
            </p>
          )}
        </div>

        <aside className="question-aside">
          <section>
            <h2>In this topic</h2>
            <ul className="side-list">
              {lessons.map((lesson) => (
                <li key={lesson.id}>
                  <Link to={`/lessons/${lesson.id}`}>{lesson.title}</Link>
                  <span>{lesson.minutes} min</span>
                </li>
              ))}
            </ul>
          </section>
          {siblings.length > 0 && (
            <section>
              <h2>More questions</h2>
              <ul className="side-list">
                {siblings.map((sibling) => (
                  <li key={sibling.id}>
                    <Link to={`/q/${sibling.id}`}>{sibling.stem}</Link>
                  </li>
                ))}
              </ul>
            </section>
          )}
          <section className="aside-note">
            <h2>Study tip</h2>
            <p>
              Answer first, then read the explanation. Being wrong and finding
              out why beats re-reading the lesson twice.
            </p>
          </section>
        </aside>
      </div>
    </>
  );
}
