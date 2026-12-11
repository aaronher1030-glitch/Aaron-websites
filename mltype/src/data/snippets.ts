export type Level = "start" | "core" | "advanced";

export type Snippet = {
  id: string;
  title: string;
  topic: string;
  level: Level;
  task: string;
  note: string;
  code: string;
};

/**
 * Every snippet is real, runnable Python. `scripts/check-snippets.ts` parses
 * each `code` string with Python's `ast` module, so a typo in a snippet fails
 * the check instead of reaching a typing test.
 *
 * Conventions: 4-space indentation, no tabs, no trailing spaces, no backticks.
 */
export const SNIPPETS: Snippet[] = [
  // ---------------------------------------------------------------- Kaggle
  {
    id: "kaggle-read-csv",
    title: "Read the competition files",
    topic: "kaggle",
    level: "start",
    task: "Load the train and test CSV files and print their shapes.",
    note: "Check the shapes first. A wrong test row count becomes an empty submission later.",
    code: `import pandas as pd

train = pd.read_csv("/kaggle/input/titanic/train.csv")
test = pd.read_csv("/kaggle/input/titanic/test.csv")

print("train:", train.shape)
print("test:", test.shape)`,
  },
  {
    id: "kaggle-inspect",
    title: "Inspect columns and missing values",
    topic: "kaggle",
    level: "start",
    task: "Print the column types, the first rows, and the columns with the most missing values.",
    note: "`info` shows dtype and null counts. `isna().sum()` ranks the columns to fix.",
    code: `print(train.info())
print(train.head(3))
print(train.isna().sum().sort_values(ascending=False).head(5))`,
  },
  {
    id: "kaggle-hist",
    title: "Plot one column",
    topic: "kaggle",
    level: "start",
    task: "Draw a histogram of passenger age with a title and axis labels.",
    note: "One quick plot finds gaps, spikes, and outliers before modeling.",
    code: `import matplotlib.pyplot as plt

train["Age"].hist(bins=30, color="#e2b714")
plt.title("Age distribution")
plt.xlabel("Age (years)")
plt.ylabel("Passengers")
plt.show()`,
  },
  {
    id: "kaggle-split-train",
    title: "A trusted baseline",
    topic: "kaggle",
    level: "core",
    task: "Encode one column, fill missing numbers, split the data, train a forest, and score it.",
    note: "A baseline you trust is worth more than a clever model you cannot check.",
    code: `from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score
from sklearn.model_selection import train_test_split

features = ["Pclass", "Age", "Fare", "Sex"]
data = train[features].copy()
data["Sex"] = (data["Sex"] == "male").astype(int)
data = data.fillna(data.median())
y = train["Survived"]

X_train, X_valid, y_train, y_valid = train_test_split(
    data, y, test_size=0.2, random_state=42, stratify=y
)
model = RandomForestClassifier(n_estimators=200, random_state=42)
model.fit(X_train, y_train)

preds = model.predict(X_valid)
print("valid accuracy:", round(accuracy_score(y_valid, preds), 4))`,
  },
  {
    id: "kaggle-submit",
    title: "Write the submission file",
    topic: "kaggle",
    level: "core",
    task: "Apply the same steps to the test file, predict, and save submission.csv.",
    note: "The test file gets the same encoding and filling as the train file. `index=False` keeps the file clean.",
    code: `test_features = test[features].copy()
test_features["Sex"] = (test_features["Sex"] == "male").astype(int)
test_features = test_features.fillna(test_features.median())

preds = model.predict(test_features)
submission = pd.DataFrame({
    "PassengerId": test["PassengerId"],
    "Survived": preds,
})
submission.to_csv("submission.csv", index=False)
print(submission.head())`,
  },
  {
    id: "kaggle-check-submit",
    title: "Verify the submission",
    topic: "kaggle",
    level: "advanced",
    task: "Check row count, ID order, and predicted class balance before you submit.",
    note: "Most failed submissions pass the model and fail the file. Check the file.",
    code: `print("rows:", len(submission))
print("test rows:", len(test))
print("ids match:", (submission["PassengerId"] == test["PassengerId"]).all())
print(submission["Survived"].value_counts(normalize=True))`,
  },

  // --------------------------------------------------------- NumPy & Pandas
  {
    id: "pandas-describe",
    title: "Summarize a table",
    topic: "numpy-pandas",
    level: "start",
    task: "Print numeric summaries, a category count, and the target mean.",
    note: "`describe` gives count, mean, spread, and quartiles in one call.",
    code: `print(train.describe())
print(train["Sex"].value_counts())
print(train["Survived"].mean().round(3))`,
  },
  {
    id: "pandas-filter",
    title: "Filter rows, select columns",
    topic: "numpy-pandas",
    level: "start",
    task: "Keep passengers older than 30 and show three columns.",
    note: "Chained brackets read as: rows first, then columns.",
    code: `older = train[train["Age"] > 30]
print(older[["Name", "Age", "Fare"]].head(3))
print(len(older))`,
  },
  {
    id: "pandas-groupby",
    title: "Group and aggregate",
    topic: "numpy-pandas",
    level: "core",
    task: "Group by passenger class and compute the survival rate and count.",
    note: "`groupby` plus `agg` turns a long table into a short, readable summary.",
    code: `by_class = train.groupby("Pclass")["Survived"].agg(["mean", "count"])
print(by_class.round(3))`,
  },
  {
    id: "pandas-clean",
    title: "Clean duplicates and gaps",
    topic: "numpy-pandas",
    level: "core",
    task: "Drop duplicate rows, fill missing ages with the median, and fill a category.",
    note: "Fill a numeric column with a statistic, not with zero. Zero is a value, not a gap.",
    code: `train = train.drop_duplicates()
train["Age"] = train["Age"].fillna(train["Age"].median())
train["Embarked"] = train["Embarked"].fillna("S")
print(train.isna().sum().sum())`,
  },
  {
    id: "pandas-features",
    title: "Add two features",
    topic: "numpy-pandas",
    level: "core",
    task: "Build family size from two columns and flag passengers who travel alone.",
    note: "New columns are cheap. Test each one against validation score before you keep it.",
    code: `train["FamilySize"] = train["SibSp"] + train["Parch"] + 1
train["IsAlone"] = (train["FamilySize"] == 1).astype(int)
print(train[["FamilySize", "IsAlone"]].head())`,
  },

  // --------------------------------------------------------------- Tensors
  {
    id: "np-reshape",
    title: "Reshape and slice",
    topic: "tensors",
    level: "start",
    task: "Build a 3 by 4 matrix, print its shape, slice two columns, and sum each column.",
    note: "Print shapes at every step. Shape bugs are the most common NumPy bug.",
    code: `import numpy as np

M = np.arange(12).reshape(3, 4)
print(M.shape, M.dtype)
print(M[:, 1:3])
print(M.sum(axis=0))`,
  },
  {
    id: "np-broadcast",
    title: "Standardize with broadcasting",
    topic: "tensors",
    level: "core",
    task: "Subtract the column mean and divide by the column spread.",
    note: "`axis=0` reduces rows and keeps one value per column, then broadcasting applies it back.",
    code: `import numpy as np

X = np.array([[1.0, 2.0], [3.0, 4.0], [5.0, 6.0]])
X = (X - X.mean(axis=0)) / X.std(axis=0)
print(X.mean(axis=0))
print(X.std(axis=0))`,
  },
  {
    id: "np-mask",
    title: "Filter with a boolean mask",
    topic: "tensors",
    level: "start",
    task: "Flag scores above 0.5 and print the mean of the flagged scores.",
    note: "A comparison makes a boolean array. Use it as an index to select values.",
    code: `import numpy as np

scores = np.array([0.82, 0.41, 0.93, 0.67])
labels = scores > 0.5
print(labels)
print(scores[labels].mean())`,
  },

  // ------------------------------------------------------ Linear regression
  {
    id: "linreg-fit",
    title: "Fit a line",
    topic: "linear-regression",
    level: "start",
    task: "Fit a line to five points and print the slope, the intercept, and one prediction.",
    note: "The slope and intercept are the learned parameters. Print them, do not guess them.",
    code: `from sklearn.linear_model import LinearRegression

X = [[1], [2], [3], [4], [5]]
y = [2.1, 4.2, 5.9, 8.1, 9.8]

model = LinearRegression()
model.fit(X, y)

print("slope:", round(model.coef_[0], 3))
print("intercept:", round(model.intercept_, 3))
print("prediction for 6:", model.predict([[6]])[0])`,
  },
  {
    id: "linreg-metrics",
    title: "Score the residuals",
    topic: "linear-regression",
    level: "core",
    task: "Compute MAE, RMSE, and R2 for five predictions.",
    note: "MAE is in target units. RMSE punishes big misses. R2 compares you to the mean.",
    code: `import numpy as np
from sklearn.metrics import mean_absolute_error, r2_score

y_true = np.array([52, 57, 64, 68, 74])
y_pred = np.array([50, 60, 63, 72, 73])

mae = mean_absolute_error(y_true, y_pred)
rmse = np.sqrt(((y_true - y_pred) ** 2).mean())
print("MAE:", round(mae, 2))
print("RMSE:", round(rmse, 2))
print("R2:", round(r2_score(y_true, y_pred), 3))`,
  },
  {
    id: "gd-loop",
    title: "Gradient descent by hand",
    topic: "linear-regression",
    level: "advanced",
    task: "Learn a slope and an intercept with 2000 steps of gradient descent.",
    note: "Each step moves the parameters against the gradient. The learning rate sets the step size.",
    code: `import numpy as np

X = np.array([1.0, 2.0, 3.0, 4.0])
y = np.array([3.0, 5.0, 7.0, 9.0])
w, b, lr = 0.0, 0.0, 0.01

for step in range(2000):
    pred = w * X + b
    error = pred - y
    w -= lr * 2 * (error * X).mean()
    b -= lr * 2 * error.mean()

print("w:", round(w, 2), "b:", round(b, 2))`,
  },

  // ---------------------------------------------------- Logistic regression
  {
    id: "logistic-fit",
    title: "Fit a binary classifier",
    topic: "logistic-regression",
    level: "start",
    task: "Fit logistic regression on eight points and print a label and a probability.",
    note: "`predict` gives the class. `predict_proba` gives the confidence behind it.",
    code: `from sklearn.linear_model import LogisticRegression

X = [[1, 2], [2, 1], [2, 3], [3, 2], [3, 4], [4, 3], [5, 1], [1, 5]]
y = [0, 0, 0, 0, 1, 1, 1, 1]

model = LogisticRegression()
model.fit(X, y)

print(model.predict([[3, 3]]))
print(model.predict_proba([[3, 3]]).round(3))`,
  },
  {
    id: "logistic-sigmoid",
    title: "The sigmoid function",
    topic: "logistic-regression",
    level: "start",
    task: "Write sigmoid in one line and apply it to five logits.",
    note: "Sigmoid turns any score into a value between 0 and 1. That value is a probability.",
    code: `import numpy as np

def sigmoid(z):
    return 1 / (1 + np.exp(-z))

logits = np.array([-2.0, -0.5, 0.0, 1.5, 3.0])
print(sigmoid(logits).round(3))
print(sigmoid(logits).sum())`,
  },
  {
    id: "logistic-threshold",
    title: "Move the decision threshold",
    topic: "logistic-regression",
    level: "advanced",
    task: "Use a threshold of 0.4 and print precision and recall.",
    note: "A lower threshold catches more positives. Watch precision fall as recall rises.",
    code: `from sklearn.metrics import precision_score, recall_score

proba = model.predict_proba(X_valid)[:, 1]
labels = (proba >= 0.4).astype(int)

print("precision:", precision_score(y_valid, labels).round(3))
print("recall:", recall_score(y_valid, labels).round(3))`,
  },

  // ------------------------------------------------------------ Trees
  {
    id: "tree-fit",
    title: "Fit and draw a decision tree",
    topic: "decision-trees",
    level: "start",
    task: "Fit a tree of depth 3 on the food table, predict one dish, and draw the tree.",
    note: "Read the drawing top to bottom. Each node is one yes-or-no question.",
    code: `import matplotlib.pyplot as plt
from sklearn.tree import DecisionTreeClassifier, plot_tree

X = [[3, 0, 0, 1], [0, 3, 0, 0], [2, 0, 3, 1], [3, 1, 0, 2],
     [0, 0, 0, 0], [0, 3, 3, 0], [1, 2, 0, 1], [2, 1, 2, 2]]
y = [1, 1, 0, 1, 0, 0, 1, 0]

tree = DecisionTreeClassifier(max_depth=3, random_state=42)
tree.fit(X, y)

print("prediction:", tree.predict([[2, 2, 0, 1]])[0])
plot_tree(tree, feature_names=["spicy", "sweet", "sour", "crunchy"], filled=True)
plt.show()`,
  },
  {
    id: "tree-depth",
    title: "Compare tree depths",
    topic: "decision-trees",
    level: "core",
    task: "Train trees from depth 1 to no limit and print train and validation accuracy.",
    note: "Training accuracy always climbs. Validation accuracy is the score that matters.",
    code: `from sklearn.metrics import accuracy_score
from sklearn.tree import DecisionTreeClassifier

for depth in [1, 2, 3, 5, None]:
    tree = DecisionTreeClassifier(max_depth=depth, random_state=42)
    tree.fit(X_train, y_train)
    train = accuracy_score(y_train, tree.predict(X_train))
    valid = accuracy_score(y_valid, tree.predict(X_valid))
    print(depth, "train:", round(train, 3), "valid:", round(valid, 3))`,
  },
  {
    id: "tree-importance",
    title: "Read feature importances",
    topic: "decision-trees",
    level: "core",
    task: "Put the tree importances in a named Series and sort them.",
    note: "Importance shows how much a feature reduced impurity. It is not causation.",
    code: `import pandas as pd

importances = pd.Series(
    tree.feature_importances_,
    index=["spicy", "sweet", "sour", "crunchy"],
)
print(importances.sort_values(ascending=False).round(3))`,
  },

  // ------------------------------------------------------------------ k-NN
  {
    id: "knn-pipeline",
    title: "Scale, then find neighbors",
    topic: "k-nearest-neighbors",
    level: "start",
    task: "Build a pipeline with a scaler and five neighbors, fit it, and print accuracy.",
    note: "k-NN compares distances. Unscaled features make big numbers win.",
    code: `from sklearn.neighbors import KNeighborsClassifier
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import StandardScaler

model = Pipeline([
    ("scale", StandardScaler()),
    ("knn", KNeighborsClassifier(n_neighbors=5)),
])
model.fit(X_train, y_train)
print("accuracy:", round(model.score(X_valid, y_valid), 3))`,
  },
  {
    id: "knn-tune-k",
    title: "Try several values of k",
    topic: "k-nearest-neighbors",
    level: "core",
    task: "Train the same pipeline with five values of k and print each validation score.",
    note: "Small k follows noise. Large k smooths away detail. Pick k on validation data only.",
    code: `for k in [1, 3, 5, 9, 15]:
    model.set_params(knn__n_neighbors=k)
    model.fit(X_train, y_train)
    print(k, round(model.score(X_valid, y_valid), 3))`,
  },

  // ---------------------------------------------------------------- K-Means
  {
    id: "kmeans-fit",
    title: "Cluster unlabeled points",
    topic: "k-means",
    level: "start",
    task: "Scale the data, cluster it into three groups, and print the labels and inertia.",
    note: "Cluster numbers are arbitrary. Cluster 0 is not a name, only a group.",
    code: `from sklearn.cluster import KMeans
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import StandardScaler

model = Pipeline([
    ("scale", StandardScaler()),
    ("kmeans", KMeans(n_clusters=3, random_state=42, n_init="auto")),
])
labels = model.fit_predict(X)

print("labels:", labels)
print("inertia:", round(model.named_steps["kmeans"].inertia_, 1))`,
  },
  {
    id: "kmeans-silhouette",
    title: "Check cluster quality",
    topic: "k-means",
    level: "core",
    task: "Loop over four values of k and print the silhouette score for each.",
    note: "Silhouette compares distance inside a cluster with distance to the next one.",
    code: `from sklearn.metrics import silhouette_score

for k in [2, 3, 4, 5]:
    model.set_params(kmeans__n_clusters=k)
    labels = model.fit_predict(X)
    score = silhouette_score(X, labels)
    print(k, round(score, 3))`,
  },

  // -------------------------------------------------------------------- PCA
  {
    id: "pca-fit",
    title: "Compress the features",
    topic: "pca",
    level: "start",
    task: "Reduce scaled data to two components and print the variance kept.",
    note: "`explained_variance_ratio_` tells you how much information each component holds.",
    code: `from sklearn.decomposition import PCA

pca = PCA(n_components=2)
X_pca = pca.fit_transform(X_scaled)

print("shape:", X_pca.shape)
print("variance kept:", pca.explained_variance_ratio_.round(3))
print("total:", round(pca.explained_variance_ratio_.sum(), 3))`,
  },
  {
    id: "pca-plot",
    title: "Plot the components",
    topic: "pca",
    level: "core",
    task: "Scatter the two components, color them by label, and add a color bar.",
    note: "A two-dimensional view is a check for structure, not a proof of it.",
    code: `import matplotlib.pyplot as plt

plt.scatter(X_pca[:, 0], X_pca[:, 1], c=y, cmap="viridis")
plt.xlabel("principal component 1")
plt.ylabel("principal component 2")
plt.title("data in two dimensions")
plt.colorbar(label="label")
plt.show()`,
  },

  // ---------------------------------------------------------------- Metrics
  {
    id: "metrics-report",
    title: "One report, all classes",
    topic: "metrics",
    level: "start",
    task: "Print a classification report with three decimals.",
    note: "Check per-class recall. A high accuracy can hide a class the model never predicts.",
    code: `from sklearn.metrics import classification_report

print(classification_report(y_valid, y_pred, digits=3))`,
  },
  {
    id: "metrics-cv-f1",
    title: "Cross-validate macro F1",
    topic: "metrics",
    level: "core",
    task: "Score five folds with macro F1 and print each fold and the mean.",
    note: "Macro F1 gives every class the same weight, even a rare one.",
    code: `from sklearn.metrics import f1_score, make_scorer
from sklearn.model_selection import cross_val_score

scorer = make_scorer(f1_score, average="macro")
scores = cross_val_score(model, X, y, cv=5, scoring=scorer)
print("macro F1 per fold:", scores.round(3))
print("mean:", round(scores.mean(), 3))`,
  },

  // --------------------------------------------------------- Over/underfit
  {
    id: "overfit-curve",
    title: "See where overfitting starts",
    topic: "overfitting",
    level: "advanced",
    task: "Run a validation curve over six tree depths and print both score rows.",
    note: "The best depth is where validation stops improving, not where training peaks.",
    code: `from sklearn.model_selection import validation_curve

depths = [1, 2, 3, 4, 6, 8]
train_scores, valid_scores = validation_curve(
    DecisionTreeClassifier(random_state=42), X, y,
    param_name="max_depth", param_range=depths, cv=5,
)
print(train_scores.mean(axis=1).round(3))
print(valid_scores.mean(axis=1).round(3))`,
  },
  {
    id: "ridge-alpha",
    title: "Regularize with Ridge",
    topic: "overfitting",
    level: "core",
    task: "Fit Ridge with four values of alpha and print the validation score for each.",
    note: "A larger alpha pulls weights toward zero. Use validation data to pick it.",
    code: `from sklearn.linear_model import Ridge

for alpha in [0.01, 0.1, 1.0, 10.0]:
    model = Ridge(alpha=alpha)
    model.fit(X_train, y_train)
    print(alpha, round(model.score(X_valid, y_valid), 3))`,
  },

  // --------------------------------------------------------- Confusion / ROC
  {
    id: "confusion-matrix",
    title: "Draw the confusion matrix",
    topic: "confusion-roc",
    level: "start",
    task: "Plot a labeled confusion matrix for the validation predictions.",
    note: "Read the off-diagonal cells as the two kinds of mistake.",
    code: `import matplotlib.pyplot as plt
from sklearn.metrics import ConfusionMatrixDisplay

ConfusionMatrixDisplay.from_predictions(
    y_valid, y_pred, display_labels=["no", "yes"], cmap="YlOrBr"
)
plt.title("confusion matrix")
plt.show()`,
  },
  {
    id: "roc-auc",
    title: "Plot an ROC curve",
    topic: "confusion-roc",
    level: "advanced",
    task: "Compute the ROC curve and AUC, then plot the model against random guessing.",
    note: "AUC is the chance the model ranks a random positive above a random negative.",
    code: `from sklearn.metrics import roc_auc_score, roc_curve
import matplotlib.pyplot as plt

proba = model.predict_proba(X_valid)[:, 1]
fpr, tpr, thresholds = roc_curve(y_valid, proba)

print("AUC:", round(roc_auc_score(y_valid, proba), 3))
plt.plot(fpr, tpr, label="model")
plt.plot([0, 1], [0, 1], "--", label="random")
plt.legend()
plt.show()`,
  },

  // -------------------------------------------------------------- Plotting
  {
    id: "plt-scatter",
    title: "Scatter two columns",
    topic: "plotting",
    level: "start",
    task: "Plot age against fare, colored by survival, with a figure size.",
    note: "Color by the target to see if a feature separates it.",
    code: `import matplotlib.pyplot as plt

plt.figure(figsize=(6, 4))
plt.scatter(train["Age"], train["Fare"], c=train["Survived"])
plt.xlabel("age")
plt.ylabel("fare")
plt.title("survival by age and fare")
plt.show()`,
  },
  {
    id: "plt-loss-curve",
    title: "Plot train and validation loss",
    topic: "plotting",
    level: "core",
    task: "Plot two loss lists against epoch numbers and add a legend.",
    note: "A widening gap between the two curves is the usual overfitting picture.",
    code: `import matplotlib.pyplot as plt

epochs = range(1, len(losses) + 1)
plt.plot(epochs, losses, label="train loss")
plt.plot(epochs, val_losses, label="valid loss")
plt.xlabel("epoch")
plt.ylabel("loss")
plt.legend()
plt.show()`,
  },
  {
    id: "plt-heatmap",
    title: "Correlation heatmap",
    topic: "plotting",
    level: "core",
    task: "Show the numeric correlation matrix with fixed color limits and a color bar.",
    note: "Fix `vmin` and `vmax` at -1 and 1 so the colors keep the same meaning.",
    code: `import matplotlib.pyplot as plt

corr = train.corr(numeric_only=True)
plt.imshow(corr, cmap="coolwarm", vmin=-1, vmax=1)
plt.colorbar()
plt.xticks(range(len(corr)), corr.columns, rotation=90)
plt.yticks(range(len(corr)), corr.columns)
plt.show()`,
  },

  // --------------------------------------------------------------- PyTorch
  {
    id: "torch-autograd",
    title: "Let autograd do the math",
    topic: "pytorch",
    level: "start",
    task: "Make a tensor that tracks gradients, square it, sum it, and call backward.",
    note: "`backward()` fills `.grad`. That gradient is what an optimizer steps against.",
    code: `import torch

x = torch.tensor([2.0, 3.0], requires_grad=True)
y = (x ** 2).sum()
y.backward()
print("values:", x)
print("gradients:", x.grad)`,
  },
  {
    id: "torch-model",
    title: "Build a small network",
    topic: "pytorch",
    level: "core",
    task: "Stack two linear layers with a ReLU, add a loss function and an Adam optimizer.",
    note: "The layer sizes must chain: the output of one layer is the input of the next.",
    code: `import torch.nn as nn

model = nn.Sequential(
    nn.Linear(4, 16),
    nn.ReLU(),
    nn.Linear(16, 1),
)
loss_fn = nn.MSELoss()
optimizer = torch.optim.Adam(model.parameters(), lr=1e-3)

print(model)`,
  },
  {
    id: "torch-train-loop",
    title: "The training loop",
    topic: "pytorch",
    level: "advanced",
    task: "Train for 20 epochs: zero the gradients, run forward, backward, step, then validate.",
    note: "Order matters: zero, forward, loss, backward, step. Validation runs under no_grad.",
    code: `for epoch in range(20):
    model.train()
    optimizer.zero_grad()
    preds = model(X_train)
    loss = loss_fn(preds, y_train)
    loss.backward()
    optimizer.step()

    model.eval()
    with torch.no_grad():
        valid_loss = loss_fn(model(X_valid), y_valid)
    print(epoch, round(loss.item(), 4), round(valid_loss.item(), 4))`,
  },
];

export const LEVEL_LABEL: Record<Level, string> = {
  start: "start",
  core: "core",
  advanced: "advanced",
};

export function snippetById(id: string): Snippet | undefined {
  return SNIPPETS.find((snippet) => snippet.id === id);
}

export function snippetsForTopic(topic: string): Snippet[] {
  if (topic === "mixed") return SNIPPETS;
  return SNIPPETS.filter((snippet) => snippet.topic === topic);
}
