import { Link } from "react-router-dom";
import { PageMeta } from "../components/PageMeta";
import {
  LESSONS,
  QUESTIONS,
  SUBJECTS,
  questionsForSubject,
  topicsForSubject,
} from "../data/curriculum";

export default function Subjects() {
  return (
    <>
      <PageMeta
        title="Subjects"
        description="Grade 11 and 12 subjects covered: General Mathematics, Statistics and Probability, General Science, and Chemistry."
        path="/subjects"
      />

      <header className="page-head">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Subjects</span>
        </nav>
        <p className="eyebrow">Coverage</p>
        <h1>Subjects</h1>
        <p className="page-lede">
          {QUESTIONS.length} questions across {LESSONS.length} lessons. Every
          subject is split into topics so you can review exactly what the quiz
          is on.
        </p>
        <div className="page-actions">
          <Link className="btn btn-ghost" to="/lessons">
            Browse all lessons
          </Link>
        </div>
      </header>

      <div className="subject-grid subject-grid-large">
        {SUBJECTS.map((subject) => {
          const topics = topicsForSubject(subject.id);
          const questionCount = questionsForSubject(subject.id).length;
          return (
            <article key={subject.id} className="subject-card subject-card-large">
              <span className="subject-top">
                <span className="subject-sigil">{subject.sigil}</span>
                <span className="subject-grade">{subject.grade}</span>
              </span>
              <h2>
                <Link to={`/subjects/${subject.id}`}>{subject.name}</Link>
              </h2>
              <p>{subject.blurb}</p>
              <ul className="mini-topics">
                {topics.map((topic) => (
                  <li key={topic.id}>
                    <Link to={`/subjects/${subject.id}#${topic.id}`}>{topic.title}</Link>
                  </li>
                ))}
              </ul>
              <div className="subject-foot">
                <span>
                  {topics.length} topics &middot; {questionCount} questions
                </span>
                <Link className="text-link" to={`/subjects/${subject.id}`}>
                  Open subject
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </>
  );
}
