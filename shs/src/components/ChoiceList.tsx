interface ChoiceListProps {
  choices: [string, string, string, string];
  answer: 0 | 1 | 2 | 3;
  selected?: number | null;
  revealed?: boolean;
  onSelect?: (index: number) => void;
  disabled?: boolean;
}

const LETTERS = ["A", "B", "C", "D"] as const;

export function ChoiceList({
  choices,
  answer,
  selected,
  revealed = false,
  onSelect,
  disabled = false,
}: ChoiceListProps) {
  return (
    <div className="choice-list" role={onSelect ? "group" : undefined}>
      {choices.map((choice, index) => {
        const isSelected = selected === index;
        const isCorrect = revealed && index === answer;
        const isWrong = revealed && isSelected && index !== answer;
        const state = isCorrect
          ? "correct"
          : isWrong
            ? "wrong"
            : isSelected
              ? "selected"
              : "idle";

        const content = (
          <>
            <span className="choice-letter" aria-hidden="true">
              {LETTERS[index]}
            </span>
            <span className="choice-text">{choice}</span>
          </>
        );

        if (!onSelect) {
          return (
            <div key={index} className="choice" data-state={state}>
              {content}
            </div>
          );
        }

        return (
          <button
            key={index}
            type="button"
            className="choice"
            data-state={state}
            onClick={() => onSelect(index)}
            disabled={disabled}
            aria-pressed={isSelected}
          >
            {content}
          </button>
        );
      })}
    </div>
  );
}
