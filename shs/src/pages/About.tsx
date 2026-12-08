import { Link } from "react-router-dom";
import { PageMeta } from "../components/PageMeta";
import {
  LESSONS,
  QUESTIONS,
  SUBJECTS,
  TOPICS,
  lessonsForTopic,
  questionsForSubject,
  topicsForSubject,
} from "../data/curriculum";

export default function About() {
  return (
    <>
      <PageMeta
        title="About"
        description="What SHS for Dummies is, how the lessons and questions are built, and what it is not."
        path="/about"
      />

      <header className="page-head">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">About</span>
        </nav>
        <p className="eyebrow">The honest version</p>
        <h1>What this is (and is not)</h1>
        <p className="page-lede">
          A free, independent reviewer for Grade 11 and 12 under the
          Strengthened Senior High School curriculum &mdash; the one usually
          called MATATAG.
        </p>
      </header>

      <div className="prose about-body">
        <section>
          <h2>The short version</h2>
          <p>
            School notes are dense. Textbooks are expensive. Reviewers are
            either photocopied from 2011 or locked behind an account. This site
            is the version we wished existed: every topic explained in plain
            language, followed by questions that actually test the explanation.
          </p>
          <p>
            It covers four subjects &mdash; General Mathematics, Statistics and
            Probability, General Science, and Chemistry &mdash; across Grades 11
            and 12. Everything works offline once loaded, progress stays in your
            browser by default, and an optional Google sign-in can sync it and put
            you on a shared study group board.
          </p>
        </section>

        <section>
          <h2>What is inside</h2>
          <div className="table-wrap">
            <table className="coverage-table">
              <thead>
                <tr>
                  <th scope="col">Subject</th>
                  <th scope="col">Grade</th>
                  <th scope="col">Topics</th>
                  <th scope="col">Lessons</th>
                  <th scope="col">Questions</th>
                </tr>
              </thead>
              <tbody>
                {SUBJECTS.map((subject) => {
                  const topics = topicsForSubject(subject.id);
                  const lessonCount = topics.reduce(
                    (sum, topic) => sum + lessonsForTopic(topic.id).length,
                    0,
                  );
                  return (
                    <tr key={subject.id}>
                      <th scope="row">
                        <Link to={`/subjects/${subject.id}`}>{subject.name}</Link>
                      </th>
                      <td>{subject.grade}</td>
                      <td>{topics.length}</td>
                      <td>{lessonCount}</td>
                      <td>{questionsForSubject(subject.id).length}</td>
                    </tr>
                  );
                })}
              </tbody>
              <tfoot>
                <tr>
                  <th scope="row">Total</th>
                  <td>11&ndash;12</td>
                  <td>{TOPICS.length}</td>
                  <td>{LESSONS.length}</td>
                  <td>{QUESTIONS.length}</td>
                </tr>
              </tfoot>
            </table>
          </div>
        </section>

        <section>
          <h2>How the content is built</h2>
          <ul>
            <li>
              <strong>Topics follow the syllabus order.</strong> Each subject is
              split into the units your teacher actually uses, not a random
              pile of trivia.
            </li>
            <li>
              <strong>Lessons are written for a first read.</strong> Key ideas,
              a short vocabulary list, one worked example, and the mistake that
              shows up most often.
            </li>
            <li>
              <strong>Questions are labelled Easy, Medium, or Hard.</strong>{" "}
              Easy checks recall. Medium applies the idea. Hard combines ideas
              the way a long exam does.
            </li>
            <li>
              <strong>Every answer has an explanation.</strong> If the
              explanation does not make the answer obvious, the question is not
              finished.
            </li>
            <li>
              <strong>No dark patterns.</strong> No email wall, no ads, no streak
              guilt. Signing in is optional and only there for saving progress and
              group boards. The streak counter is fun, not a lock.
            </li>
          </ul>
        </section>

        <section>
          <h2>Your data</h2>
          <p>
            By default, attempts, finished sets, and your theme preference are
            stored in this browser&rsquo;s local storage. Nothing is sent to a
            server, and clearing site data starts you from zero.
          </p>
          <p>
            Signing in with Google is optional. When you do, this device&rsquo;s
            progress is merged into your account and kept in a Cloudflare D1
            database, so another browser can pick it up. The session is a signed,
            HttpOnly cookie; no password is stored by this site.
          </p>
          <p>
            A study group exposes your name, profile picture, questions seen,
            accuracy, streak, last active time, and per-subject coverage to the
            people in that group. It never exposes your email address or the
            individual answers you picked. People outside the group see nothing.
          </p>
          <p>
            You can reset your progress on the <Link to="/progress">Progress</Link>{" "}
            page. When you are signed in, that reset also clears the account copy.
            Signing out from the account menu leaves both copies alone. Leaving a
            group only removes you from its board.
          </p>
          <p>
            Questions? The <Link to="/groups">Groups</Link> page explains exactly
            what a board shows before you join one.
          </p>
        </section>

        <section>
          <h2>Keyboard shortcuts</h2>
          <p>Inside a drill:</p>
          <ul>
            <li>
              <kbd>1</kbd> to <kbd>4</kbd> &mdash; choose A to D
            </li>
            <li>
              <kbd>Enter</kbd> &mdash; check the answer, then move to the next
              question
            </li>
          </ul>
        </section>

        <section className="about-disclaimer">
          <h2>Disclaimer</h2>
          <p>
            This is an unofficial study aid. It is not affiliated with, endorsed
            by, or connected to the Department of Education, any school, or any
            publisher. Curriculum guides change; your official modules and
            teacher&rsquo;s notes remain the authority.
          </p>
          <p>
            The questions are original practice items, not leaked exam
            questions. Despite careful checking, mistakes can survive. If a key
            looks wrong, slow down, re-derive it, and trust your module first.
            Then note the question ID and report it to whoever runs this copy of
            the site.
          </p>
        </section>

        <p className="about-signoff">
          Built to be useful, not impressive. Good luck.
        </p>
      </div>
    </>
  );
}
