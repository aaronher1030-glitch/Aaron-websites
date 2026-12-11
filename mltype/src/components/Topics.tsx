import { SNIPPETS } from "../data/snippets";
import type { Topic } from "../data/topics";
import { STAGE_ORDER, TOPICS } from "../data/topics";
import type { TestRecord } from "../lib/storage";
import { bestWpmForTopic } from "../lib/storage";

type Props = {
  results: TestRecord[];
  onPracticeTopic: (topic: string) => void;
  onPracticeSnippet: (snippetId: string) => void;
};

export function Topics({ results, onPracticeTopic, onPracticeSnippet }: Props) {
  const grouped = STAGE_ORDER.map((stage) => ({
    stage,
    topics: TOPICS.filter((topic) => topic.stage === stage),
  })).filter((group) => group.topics.length > 0);

  return (
    <div className="page">
      <header className="page-head">
        <h1>topics</h1>
        <p>
          The snippet library follows the{" "}
          <a
            href="https://hsguide2ai.vercel.app/roadmap"
            target="_blank"
            rel="noreferrer"
          >
            HSGuide2AI roadmap
          </a>
          , plus the Kaggle notebook loop. Pick a topic and type real code from
          it.
        </p>
      </header>

      {grouped.map((group) => (
        <section className="topic-stage" key={group.stage}>
          <h2 className="stage-title">{group.stage}</h2>
          <div className="topic-grid">
            {group.topics.map((topic) => (
              <TopicCard
                key={topic.id}
                topic={topic}
                results={results}
                onPracticeTopic={onPracticeTopic}
                onPracticeSnippet={onPracticeSnippet}
              />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

function TopicCard({
  topic,
  results,
  onPracticeTopic,
  onPracticeSnippet,
}: {
  topic: Topic;
  results: TestRecord[];
  onPracticeTopic: (topic: string) => void;
  onPracticeSnippet: (snippetId: string) => void;
}) {
  const snippets = SNIPPETS.filter((snippet) => snippet.topic === topic.id);
  const best = bestWpmForTopic(results, topic.id);
  const first = snippets[0];

  return (
    <article className="topic-card">
      <div className="topic-top">
        <h3>{topic.name}</h3>
        <span className="topic-count">
          {snippets.length} snippet{snippets.length === 1 ? "" : "s"}
        </span>
      </div>
      <p>{topic.blurb}</p>
      <div className="topic-foot">
        <span className="topic-best">
          {best > 0 ? `best ${Math.round(best)} wpm` : "no tests yet"}
        </span>
        <div className="topic-actions">
          {first ? (
            <button
              type="button"
              className="btn btn-small btn-ghost"
              onClick={() => onPracticeSnippet(first.id)}
              title={first.title}
            >
              one snippet
            </button>
          ) : null}
          <a
            className="btn btn-small btn-ghost"
            href={topic.guide}
            target="_blank"
            rel="noreferrer"
          >
            guide
          </a>
          <button
            type="button"
            className="btn btn-small btn-primary"
            onClick={() => onPracticeTopic(topic.id)}
            disabled={snippets.length === 0}
          >
            practice
          </button>
        </div>
      </div>
    </article>
  );
}
