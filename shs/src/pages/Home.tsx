import { useState } from "react";
import { Link } from "react-router-dom";
import { PageMeta } from "../components/PageMeta";
import { QuestionCard } from "../components/QuestionCard";
import {
  LESSONS,
  QUESTIONS,
  SUBJECTS,
  TOPICS,
  questionsForSubject,
  topicsForSubject,
} from "../data/curriculum";

const STEPS = [
  {
    title: "Read the lesson",
    body: "Short notes on each topic: the key ideas, a worked example, and the mistake that costs people points.",
  },
  {
    title: "Answer questions",
    body: "Build a set by subject, topic, or difficulty. Every answer comes with a plain-language explanation.",
  },
  {
    title: "Review your progress",
    body: "Accuracy, questions seen, and the topics that still need work. Saved on this device, or in your Google account if you sign in.",
  },
];

const FAQ = [
  {
    q: "Is this really free?",
    a: "Yes. No ads, no paywall. Everything works as a guest with progress kept in your browser. Signing in with Google is optional: it syncs progress across devices and opens a shared study group board.",
  },
  {
    q: "Which curriculum is this based on?",
    a: "The Strengthened Senior High School curriculum (MATATAG), covering General Mathematics, Statistics and Probability, General Science, and Chemistry for Grades 11 and 12.",
  },
  {
    q: "Will this replace my modules?",
    a: "No. It is a reviewer: lessons in plain language plus practice questions. Your official modules and teacher's notes remain the authority.",
  },
  {
    q: "Why are some questions hard?",
    a: "The bank runs from Easy to Hard so you can build confidence first, then push into exam-style items. Difficulty is labeled on every question.",
  },
];

export default function Home() {
  const demo = QUESTIONS.find((question) => question.difficulty === "Easy") ?? QUESTIONS[0];
  const [picked, setPicked] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);

  function choose(index: number) {
    setPicked(index);
    setRevealed(true);
  }

  return (
    <>
      <PageMeta
        title="SHS for Dummies — Grade 11 & 12, minus the guesswork"
        description="Free Grade 11 and 12 reviewer for the Strengthened (MATATAG) SHS curriculum. Lessons by topic plus hundreds of practice questions with explanations."
        path="/"
      />

      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">Grade 11 &amp; 12 &middot; MATATAG curriculum</p>
          <h1>Senior High, minus the guesswork.</h1>
          <p className="lede">
            Lessons for General Math, Statistics, General Science, and Chemistry
            &mdash; written in plain language, with practice questions that
            explain the answer.
          </p>
          <div className="hero-actions">
            <Link className="btn btn-primary" to="/practice">
              Start practicing
            </Link>
            <Link className="btn btn-ghost" to="/subjects">
              Browse subjects
            </Link>
          </div>
          <ul className="hero-badges">
            <li>{QUESTIONS.length} questions</li>
            <li>{LESSONS.length} lessons</li>
            <li>Free &middot; optional sign-in</li>
          </ul>
        </div>

        <div className="hero-visual">
          <p className="hero-ribbon">Try a question</p>
          {demo && (
            <QuestionCard
              question={demo}
              selected={picked}
              revealed={revealed}
              onSelect={choose}
              showExplanation
              footer={
                <div className="demo-foot">
                  <Link className="text-link" to={`/q/${demo.id}`}>
                    Open this question
                  </Link>
                  <button
                    type="button"
                    className="text-button"
                    onClick={() => {
                      setPicked(null);
                      setRevealed(false);
                    }}
                  >
                    Reset
                  </button>
                </div>
              }
            />
          )}
        </div>
      </section>

      <section className="stat-band" aria-label="Coverage at a glance">
        <div className="stat">
          <span className="stat-value">{SUBJECTS.length}</span>
          <span className="stat-label">subjects</span>
        </div>
        <div className="stat">
          <span className="stat-value">{TOPICS.length}</span>
          <span className="stat-label">topics</span>
        </div>
        <div className="stat">
          <span className="stat-value">{LESSONS.length}</span>
          <span className="stat-label">lessons</span>
        </div>
        <div className="stat">
          <span className="stat-value">{QUESTIONS.length}</span>
          <span className="stat-label">questions</span>
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <p className="eyebrow">Subjects</p>
          <h2>Start with a subject.</h2>
          <p className="section-lede">
            Four subjects, split into the topics your syllabus actually uses.
            Read a lesson, then drill that topic.
          </p>
        </div>

        <div className="subject-grid">
          {SUBJECTS.map((subject) => {
            const topicCount = topicsForSubject(subject.id).length;
            const questionCount = questionsForSubject(subject.id).length;
            return (
              <Link key={subject.id} className="subject-card" to={`/subjects/${subject.id}`}>
                <span className="subject-top">
                  <span className="subject-sigil">{subject.sigil}</span>
                  <span className="subject-grade">{subject.grade}</span>
                </span>
                <h3>{subject.name}</h3>
                <p>{subject.blurb}</p>
                <span className="subject-meta">
                  {topicCount} topics &middot; {questionCount} questions
                </span>
              </Link>
            );
          })}
        </div>
        <p className="section-foot">
          <Link className="text-link" to="/lessons">
            Browse the full lesson index
          </Link>
        </p>
      </section>

      <section className="section how-section">
        <div className="section-head">
          <p className="eyebrow">How it works</p>
          <h2>Read, answer, review.</h2>
        </div>
        <ol className="step-grid">
          {STEPS.map((step, index) => (
            <li key={step.title}>
              <span className="step-number">{String(index + 1).padStart(2, "0")}</span>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="section cloud-home">
        <div className="section-head">
          <p className="eyebrow">Study together</p>
          <h2>Progress that follows you. A board the whole group can see.</h2>
          <p className="section-lede">
            Guest mode stays free and local. If you want more, Google sign-in adds
            syncing, and a shared group board shows everyone&rsquo;s coverage side
            by side.
          </p>
        </div>
        <div className="cloud-home-grid">
          <article className="panel cloud-home-card">
            <h3>Sign in, keep your place</h3>
            <p>
              One tap with Google. Answers recorded on this device merge with the
              account instead of replacing it, then follow you to another browser.
            </p>
            <Link className="text-link" to="/groups">
              See what signing in adds
            </Link>
          </article>
          <article className="panel cloud-home-card">
            <h3>One board for the group</h3>
            <p>
              Create a group, share a six-character code, and see each
              member&rsquo;s questions seen, accuracy, streak, and subject
              coverage. Totals only; individual answers stay private.
            </p>
            <Link className="text-link" to="/groups">
              Open a study group
            </Link>
          </article>
        </div>
      </section>

      <section className="section coverage-section">
        <div className="section-head">
          <p className="eyebrow">Coverage</p>
          <h2>Every topic, in order.</h2>
        </div>
        <div className="coverage-grid">
          {SUBJECTS.map((subject) => (
            <div key={subject.id} className="coverage-col">
              <h3>
                <span className="coverage-sigil">{subject.sigil}</span>
                <Link to={`/subjects/${subject.id}`}>{subject.name}</Link>
              </h3>
              <ul>
                {topicsForSubject(subject.id).map((topic) => (
                  <li key={topic.id}>
                    <Link to={`/subjects/${subject.id}#${topic.id}`}>{topic.title}</Link>
                    <span>{topic.grade}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="section faq-section">
        <div className="section-head">
          <p className="eyebrow">FAQ</p>
          <h2>Common questions.</h2>
        </div>
        <div className="faq-list">
          {FAQ.map((item) => (
            <details key={item.q} className="faq-item">
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="cta-band">
        <div>
          <p className="eyebrow">Ready when you are</p>
          <h2>Start with ten questions.</h2>
          <p>Pick a subject, answer at your own pace, and read the explanation each time.</p>
        </div>
        <Link className="btn btn-primary btn-large" to="/practice">
          Build a practice set
        </Link>
      </section>
    </>
  );
}
