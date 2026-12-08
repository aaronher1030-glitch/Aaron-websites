import { Link, useSearchParams } from "react-router-dom";
import { PageMeta } from "../components/PageMeta";
import {
  LESSONS,
  SUBJECTS,
  isSubjectId,
  lessonsForTopic,
  topicsForSubject,
} from "../data/curriculum";

export default function Lessons() {
  const [params, setParams] = useSearchParams();
  const raw = params.get("subject") ?? "";
  const activeSubject = isSubjectId(raw) ? raw : undefined;

  const subjects = activeSubject
    ? SUBJECTS.filter((subject) => subject.id === activeSubject)
    : SUBJECTS;

  function selectSubject(id: string) {
    const next = new URLSearchParams(params);
    if (id === "all") next.delete("subject");
    else next.set("subject", id);
    setParams(next, { replace: true });
  }

  return (
    <>
      <PageMeta
        title="Lessons"
        description="Every lesson in the SHS for Dummies bank, grouped by subject, topic, and grade."
        path="/lessons"
      />

      <header className="page-head">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Lessons</span>
        </nav>
        <p className="eyebrow">{LESSONS.length} lessons across four subjects</p>
        <h1>Lessons</h1>
        <p className="page-lede">
          Short reviews of every topic: the key ideas, the terms, one worked
          example, and the mistake most people make.
        </p>
        <div className="filter-row" role="group" aria-label="Filter lessons by subject">
          <button
            type="button"
            className="filter-pill"
            data-active={!activeSubject}
            onClick={() => selectSubject("all")}
          >
            All subjects
          </button>
          {SUBJECTS.map((subject) => (
            <button
              key={subject.id}
              type="button"
              className="filter-pill"
              data-active={activeSubject === subject.id}
              onClick={() => selectSubject(subject.id)}
            >
              {subject.short}
            </button>
          ))}
        </div>
      </header>

      <div className="lessons-index">
        {subjects.map((subject) => (
          <section key={subject.id} className="lessons-subject">
            <div className="lessons-subject-head">
              <h2>
                <span className="coverage-sigil">{subject.sigil}</span>
                <Link to={`/subjects/${subject.id}`}>{subject.name}</Link>
              </h2>
              <span className="chip">{subject.grade}</span>
            </div>
            {topicsForSubject(subject.id).map((topic) => (
              <div key={topic.id} className="lessons-topic">
                <h3>
                  <Link to={`/subjects/${subject.id}#${topic.id}`}>{topic.title}</Link>
                </h3>
                <ul>
                  {lessonsForTopic(topic.id).map((lesson) => (
                    <li key={lesson.id}>
                      <Link to={`/lessons/${lesson.id}`}>{lesson.title}</Link>
                      <span>{lesson.minutes} min</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </section>
        ))}
      </div>
    </>
  );
}
