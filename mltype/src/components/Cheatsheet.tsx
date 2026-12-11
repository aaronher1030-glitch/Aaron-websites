import { useState } from "react";
import { snippetById } from "../data/snippets";
import type { Snippet } from "../data/snippets";

type Props = {
  onPracticeSnippet: (snippetId: string) => void;
};

const STEPS: { name: string; line: string; snippetId: string }[] = [
  {
    name: "Read",
    line: "Load the files and print the shapes. Stop if a path is wrong.",
    snippetId: "kaggle-read-csv",
  },
  {
    name: "Look",
    line: "Check the column types, the missing values, and one quick plot.",
    snippetId: "kaggle-inspect",
  },
  {
    name: "Learn",
    line: "Fit one simple model on a held-out split.",
    snippetId: "kaggle-split-train",
  },
  {
    name: "Score",
    line: "Read the validation score before you trust the model.",
    snippetId: "tree-depth",
  },
  {
    name: "Submit",
    line: "Write the file, then verify the rows and the IDs.",
    snippetId: "kaggle-check-submit",
  },
];

const ARCHETYPES: { group: string; blurb: string; ids: string[] }[] = [
  {
    group: "Classification",
    blurb: "Predict a label. Start with a tree, then compare a linear model.",
    ids: ["tree-fit", "logistic-fit", "knn-pipeline"],
  },
  {
    group: "Regression",
    blurb: "Predict a number. Fit the line, then read the residuals.",
    ids: ["linreg-fit", "linreg-metrics", "ridge-alpha"],
  },
  {
    group: "Grouping and compression",
    blurb: "No labels. Find groups, then compress the features.",
    ids: ["kmeans-fit", "kmeans-silhouette", "pca-fit"],
  },
  {
    group: "Evaluation",
    blurb: "Turn predictions into a score you can defend.",
    ids: ["metrics-report", "confusion-matrix", "roc-auc"],
  },
  {
    group: "Data handling",
    blurb: "The steps before a model: clean, filter, and add features.",
    ids: ["pandas-clean", "pandas-features", "np-broadcast"],
  },
  {
    group: "Deep learning",
    blurb: "The smallest PyTorch loop that trains and validates.",
    ids: ["torch-autograd", "torch-model", "torch-train-loop"],
  },
];

export function Cheatsheet({ onPracticeSnippet }: Props) {
  return (
    <div className="page">
      <header className="page-head">
        <h1>cheatsheet</h1>
        <p>
          The Kaggle notebook loop in five steps, then the model recipes most
          contest tasks start from. Read it here, then type it until it is
          automatic.
        </p>
      </header>

      <section className="sheet-section">
        <h2 className="stage-title">the notebook loop</h2>
        <ol className="step-list">
          {STEPS.map((step, index) => {
            const snippet = snippetById(step.snippetId);
            if (!snippet) return null;
            return (
              <li className="step" key={step.name}>
                <div className="step-head">
                  <span className="step-num">{index + 1}</span>
                  <div>
                    <h3>{step.name}</h3>
                    <p>{step.line}</p>
                  </div>
                </div>
                <CodeCard snippet={snippet} onPractice={onPracticeSnippet} />
              </li>
            );
          })}
        </ol>
      </section>

      <section className="sheet-section">
        <h2 className="stage-title">model archetypes</h2>
        <p className="sheet-hint">
          Each card is a complete, runnable block. Copy it into a notebook, or
          practice the keystrokes.
        </p>
        <div className="archetype-grid">
          {ARCHETYPES.map((group) => (
            <div className="archetype" key={group.group}>
              <h3>{group.group}</h3>
              <p>{group.blurb}</p>
              {group.ids.map((id) => {
                const snippet = snippetById(id);
                if (!snippet) return null;
                return (
                  <CodeCard
                    key={id}
                    snippet={snippet}
                    onPractice={onPracticeSnippet}
                    compact
                  />
                );
              })}
            </div>
          ))}
        </div>
      </section>

      <section className="sheet-section">
        <h2 className="stage-title">rules of thumb</h2>
        <ul className="rules">
          <li>Split the data before you look at the score.</li>
          <li>Beat a majority-class baseline before you try a big model.</li>
          <li>Scale the features before k-NN, k-means, or PCA.</li>
          <li>Read the metric the leaderboard uses, not the one you like.</li>
          <li>Verify the submission file. The model is not the last step.</li>
        </ul>
      </section>
    </div>
  );
}

async function writeClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fall through to the older copy path below.
  }
  try {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.cssText = "position:fixed;top:0;left:0;opacity:0";
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand("copy");
    area.remove();
    return ok;
  } catch {
    return false;
  }
}

function CodeCard({
  snippet,
  onPractice,
  compact = false,
}: {
  snippet: Snippet;
  onPractice: (snippetId: string) => void;
  compact?: boolean;
}) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");

  const copy = async () => {
    const ok = await writeClipboard(snippet.code);
    setState(ok ? "copied" : "failed");
    window.setTimeout(() => setState("idle"), 1600);
  };

  return (
    <div className={`code-card${compact ? " is-compact" : ""}`}>
      <div className="code-card-head">
        <div className="code-card-title">
          <span>{snippet.title}</span>
          {!compact ? <small>{snippet.task}</small> : null}
        </div>
        <div className="code-card-actions">
          <button
            type="button"
            className="btn btn-small btn-ghost"
            onClick={copy}
            aria-live="polite"
          >
            {state === "copied" ? "copied" : state === "failed" ? "copy failed" : "copy"}
          </button>
          <button
            type="button"
            className="btn btn-small"
            onClick={() => onPractice(snippet.id)}
          >
            practice
          </button>
        </div>
      </div>
      <pre className="code-preview">
        <code>{snippet.code}</code>
      </pre>
    </div>
  );
}
