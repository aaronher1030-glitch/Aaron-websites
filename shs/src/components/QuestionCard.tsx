import { Link } from "react-router-dom";
import type { ReactNode } from "react";
import type { Question } from "../data/types";
import { SUBJECT_BY_ID, TOPIC_BY_ID } from "../data/curriculum";
import { ChoiceList } from "./ChoiceList";

interface QuestionCardProps {
  question: Question;
  selected?: number | null;
  revealed?: boolean;
  onSelect?: (index: number) => void;
  showExplanation?: boolean;
  footer?: ReactNode;
  headingLevel?: "h2" | "h3";
}

export function QuestionCard({
  question,
  selected,
  revealed = false,
  onSelect,
  showExplanation = false,
  footer,
  headingLevel: Heading = "h2",
}: QuestionCardProps) {
  const subject = SUBJECT_BY_ID.get(question.subjectId);
  const topic = TOPIC_BY_ID.get(question.topicId);

  return (
    <article className="question-card">
      <header className="question-head">
        <Link className="chip chip-subject" to={`/subjects/${question.subjectId}`}>
          {subject?.short}
        </Link>
        {topic && <span className="chip">{topic.title}</span>}
        <span className={`chip chip-difficulty d-${question.difficulty.toLowerCase()}`}>
          {question.difficulty}
        </span>
      </header>

      <Heading className="question-stem">{question.stem}</Heading>

      <ChoiceList
        choices={question.choices}
        answer={question.answer}
        selected={selected}
        revealed={revealed}
        onSelect={onSelect}
      />

      {showExplanation && revealed && (
        <div className="explanation">
          <p className="explanation-label">Why this is the answer</p>
          <p>{question.explanation}</p>
        </div>
      )}

      {footer && <footer className="question-foot">{footer}</footer>}
    </article>
  );
}
