import { Link, useParams } from "react-router-dom";
import { PageMeta } from "../components/PageMeta";
import {
  LESSON_BY_ID,
  SUBJECT_BY_ID,
  TOPIC_BY_ID,
  lessonNeighbours,
  questionsForTopic,
} from "../data/curriculum";
import NotFound from "./NotFound";

export default function LessonPage() {
  const { lessonId } = useParams();
  const lesson = lessonId ? LESSON_BY_ID.get(lessonId) : undefined;
  if (!lesson) return <NotFound />;

  const subject = SUBJECT_BY_ID.get(lesson.subjectId);
  const topic = TOPIC_BY_ID.get(lesson.topicId);
  const { previous, next } = lessonNeighbours(lesson.id);
  const questionCount = questionsForTopic(lesson.topicId).length;

  return (
    <>
      <PageMeta
        title={lesson.title}
        description={lesson.objectives.join(" ")}
        path={`/lessons/${lesson.id}`}
      />

      <header className="page-head lesson-head">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <span aria-hidden="true">/</span>
          <Link to={`/subjects/${lesson.subjectId}`}>{subject?.short}</Link>
          <span aria-hidden="true">/</span>
          <Link to={`/subjects/${lesson.subjectId}#${lesson.topicId}`}>
            {topic?.title}
          </Link>
        </nav>
        <p className="eyebrow">
          {subject?.name} &middot; Grade {topic?.grade} &middot; {lesson.minutes} min read
        </p>
        <h1>{lesson.title}</h1>
        <ul className="objective-list">
          {lesson.objectives.map((objective) => (
            <li key={objective}>{objective}</li>
          ))}
        </ul>
      </header>

      <article className="lesson-body">
        <section className="lesson-section">
          <h2>The short version</h2>
          <ul className="key-points">
            {lesson.keyPoints.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </section>

        {lesson.terms && lesson.terms.length > 0 && (
          <section className="lesson-section">
            <h2>Words to know</h2>
            <dl className="term-list">
              {lesson.terms.map((term) => (
                <div key={term.term}>
                  <dt>{term.term}</dt>
                  <dd>{term.def}</dd>
                </div>
              ))}
            </dl>
          </section>
        )}

        {lesson.example && (
          <section className="lesson-section example-box">
            <h2>Worked example</h2>
            <p className="example-prompt">{lesson.example.prompt}</p>
            <ol className="example-steps">
              {lesson.example.steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
            <p className="example-answer">
              <span>Answer</span> {lesson.example.answer}
            </p>
          </section>
        )}

        {lesson.mistake && (
          <section className="lesson-section mistake-box">
            <h2>Common mistake</h2>
            <p>{lesson.mistake}</p>
          </section>
        )}

        <section className="lesson-cta">
          <div>
            <h2>Now prove it.</h2>
            <p>
              {questionCount} questions on {topic?.title.toLowerCase()}. No
              timer needed unless you want one.
            </p>
          </div>
          <div className="lesson-cta-actions">
            <Link
              className="btn btn-primary"
              to={`/practice?subject=${lesson.subjectId}&topic=${lesson.topicId}`}
            >
              Drill this topic
            </Link>
            <Link
              className="btn btn-ghost"
              to={`/bank?subject=${lesson.subjectId}&topic=${lesson.topicId}`}
            >
              Read the questions
            </Link>
          </div>
        </section>

        <nav className="lesson-nav" aria-label="Lesson navigation">
          {previous ? (
            <Link className="lesson-nav-link" to={`/lessons/${previous.id}`}>
              <span>Previous lesson</span>
              {previous.title}
            </Link>
          ) : (
            <span />
          )}
          {next && (
            <Link className="lesson-nav-link lesson-nav-next" to={`/lessons/${next.id}`}>
              <span>Next lesson</span>
              {next.title}
            </Link>
          )}
        </nav>
      </article>
    </>
  );
}
