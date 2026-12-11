export type Stage =
  | "Workflow"
  | "Supervised"
  | "Unsupervised"
  | "Evaluation"
  | "Utilities"
  | "Deep learning";

export type Topic = {
  id: string;
  name: string;
  blurb: string;
  stage: Stage;
  guide: string;
};

/**
 * The topic list follows the HSGuide2AI roadmap, with a Kaggle notebook
 * workflow track in front because that is where most first runs happen.
 * `guide` points at the exact guide page so a reader can go deeper.
 */
export const TOPICS: Topic[] = [
  {
    id: "kaggle",
    name: "Kaggle Notebooks",
    blurb: "Read the files, inspect them, train a baseline, and write a submission.",
    stage: "Workflow",
    guide: "https://hsguide2ai.vercel.app/roadmap/numpy-and-pandas",
  },
  {
    id: "numpy-pandas",
    name: "NumPy & Pandas",
    blurb: "Load, clean, reshape, summarize, and transform a competition dataset.",
    stage: "Utilities",
    guide: "https://hsguide2ai.vercel.app/roadmap/numpy-and-pandas",
  },
  {
    id: "tensors",
    name: "Tensors & Matrices",
    blurb: "Shape thinking, broadcasting, indexing, and vectorized math.",
    stage: "Utilities",
    guide: "https://hsguide2ai.vercel.app/roadmap/tensor-and-matrix-manipulation",
  },
  {
    id: "linear-regression",
    name: "Linear Regression",
    blurb: "Fit a line, read coefficients, and measure the leftover error.",
    stage: "Supervised",
    guide: "https://hsguide2ai.vercel.app/roadmap/linear-regression",
  },
  {
    id: "logistic-regression",
    name: "Logistic Regression",
    blurb: "Binary classification, probabilities, and cross-entropy.",
    stage: "Supervised",
    guide: "https://hsguide2ai.vercel.app/roadmap/logistic-regression",
  },
  {
    id: "decision-trees",
    name: "Decision Trees",
    blurb: "Split data into readable rules and inspect each model decision.",
    stage: "Supervised",
    guide: "https://hsguide2ai.vercel.app/roadmap/decision-trees",
  },
  {
    id: "k-nearest-neighbors",
    name: "k-Nearest Neighbors",
    blurb: "Classify from nearby examples after you scale the features.",
    stage: "Supervised",
    guide: "https://hsguide2ai.vercel.app/roadmap/k-nearest-neighbors",
  },
  {
    id: "k-means",
    name: "K-Means Clustering",
    blurb: "Group unlabeled examples and judge the quality of each group.",
    stage: "Unsupervised",
    guide: "https://hsguide2ai.vercel.app/roadmap/k-means-clustering",
  },
  {
    id: "pca",
    name: "Principal Component Analysis",
    blurb: "Compress features, keep the variance, and plot the structure.",
    stage: "Unsupervised",
    guide: "https://hsguide2ai.vercel.app/roadmap/principal-component-analysis-pca",
  },
  {
    id: "metrics",
    name: "Evaluation Metrics",
    blurb: "Accuracy, precision, recall, F1, MAE, RMSE, and when each one matters.",
    stage: "Evaluation",
    guide: "https://hsguide2ai.vercel.app/roadmap/model-evaluation-metrics",
  },
  {
    id: "overfitting",
    name: "Overfitting & Underfitting",
    blurb: "Read train and validation scores to diagnose a model.",
    stage: "Evaluation",
    guide: "https://hsguide2ai.vercel.app/roadmap/underfitting-and-overfitting",
  },
  {
    id: "confusion-roc",
    name: "Confusion Matrix & ROC",
    blurb: "Inspect classifier behavior beyond a single leaderboard number.",
    stage: "Evaluation",
    guide: "https://hsguide2ai.vercel.app/roadmap/confusion-matrix-and-roc-curves",
  },
  {
    id: "plotting",
    name: "Matplotlib & Seaborn",
    blurb: "Build quick plots that reveal patterns, mistakes, and trends.",
    stage: "Utilities",
    guide: "https://hsguide2ai.vercel.app/roadmap/matplotlib-and-seaborn",
  },
  {
    id: "pytorch",
    name: "PyTorch Basics",
    blurb: "Tensors, autograd, modules, optimizers, and a training loop.",
    stage: "Deep learning",
    guide: "https://hsguide2ai.vercel.app/roadmap/pytorch-basics",
  },
];

export const STAGE_ORDER: Stage[] = [
  "Workflow",
  "Supervised",
  "Unsupervised",
  "Evaluation",
  "Utilities",
  "Deep learning",
];

export function topicById(id: string): Topic | undefined {
  return TOPICS.find((topic) => topic.id === id);
}

export const MIXED_TOPIC = "mixed";
