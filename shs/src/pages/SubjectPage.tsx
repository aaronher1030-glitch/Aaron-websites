import { Link, useParams } from "react-router-dom";
import { PageMeta } from "../components/PageMeta";
import { ProgressBar } from "../components/ProgressBar";
import {
  QUESTION_BY_ID,
  SUBJECT_BY_ID,
  isSubjectId,
  lessonsForTopic,
  questionsForTopic,
  topicsForSubject,
} from "../data/curriculum";
import { useStore } from "../store";
import { accuracy, subjectMastery } from "../lib/stats";
import NotFound from "./NotFound";

export default function SubjectPage() {
  const { subjectId } = useParams();
  const { store } = useStore();

  if (!isSubjectId(subjectId)) return <NotFound />;
  const subject = SUBJECT_BY_ID.get(subjectId);
  if (!subject) return <NotFound />;

  const topics = topicsForSubject(subject.id);
  const mastery = subjectMastery(store.attempts, subject.id);
  const totalQuestions = topics.reduce(
    (sum, topic) => sum + questionsForTopic(topic.id).length,
    0,
  );

  return (
    <>
      <PageMeta
        title={subject.name}
        description={`${subject.name} for Grade 11-12: ${topics.length} topics, ${totalQuestions} practice questions with explanations.`}
        path={`/subjects/${subject.id}`}
      />

      <header className="page-head subject-page-head">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <span aria-hidden="true">/</span>
          <Link to="/subjects">Subjects</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{subject.short}</span>
        </nav>
        <div className="subject-title-row">
          <span className="subject-sigil large">{subject.sigil}</span>
          <div>
            <p className="eyebrow">{subject.grade}</p>
            <h1>{subject.name}</h1>
            <p className="page-lede">{subject.blurb}</p>
          </div>
        </div>
        <div className="page-actions">
          <Link className="btn btn-primary" to={`/practice?subject=${subject.id}`}>
            Practice {subject.short}
          </Link>
          <Link className="btn btn-ghost" to={`/bank?subject=${subject.id}`}>
            Browse all {totalQuestions} questions
          </Link>
        </div>
        {mastery.seen > 0 && (
          <div className="mastery-strip">
            <ProgressBar
              value={mastery.seen}
              max={mastery.total}
              label={`${mastery.seen} of ${mastery.total} questions seen`}
            />
            <span className="mastery-accuracy">{mastery.accuracy}% correct</span>
          </div>
        )}
      </header>

      <div className="topic-list">
        {topics.map((topic, index) => {
          const lessons = lessonsForTopic(topic.id);
          const questions = questionsForTopic(topic.id);
          const topicAttempts = store.attempts.filter(
            (attempt) => QUESTION_BY_ID.get(attempt.qid)?.topicId === topic.id,
          );
          return (
            <section key={topic.id} id={topic.id} className="topic-block">
              <div className="topic-head">
                <span className="topic-number">{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <h2>{topic.title}</h2>
                  <p>{topic.summary}</p>
                </div>
                <div className="topic-meta">
                  <span className="chip">Grade {topic.grade}</span>
                  <span className="chip">{questions.length} questions</span>
                  {topicAttempts.length > 0 && (
                    <span className="chip chip-soft">
                      {accuracy(topicAttempts)}% correct
                    </span>
                  )}
                </div>
              </div>

              <div className="lesson-list">
                {lessons.map((lesson) => (
                  <Link key={lesson.id} className="lesson-row" to={`/lessons/${lesson.id}`}>
                    <span className="lesson-row-title">{lesson.title}</span>
                    <span className="lesson-row-meta">{lesson.minutes} min read</span>
                    <span className="lesson-row-arrow" aria-hidden="true">
                      &rarr;
                    </span>
                  </Link>
                ))}
              </div>

              <div className="topic-foot">
                <Link
                  className="btn btn-small btn-soft"
                  to={`/practice?subject=${subject.id}&topic=${topic.id}`}
                >
                  Drill this topic
                </Link>
                <Link className="text-link" to={`/bank?subject=${subject.id}&topic=${topic.id}`}>
                  See the {questions.length} questions
                </Link>
              </div>
            </section>
          );
        })}
      </div>
    </>
  );
}
