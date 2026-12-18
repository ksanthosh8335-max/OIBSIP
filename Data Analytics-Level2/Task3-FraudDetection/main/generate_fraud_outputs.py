from pathlib import Path
from typing import cast

import joblib
import matplotlib.pyplot as plt
import numpy as np
import pandas as pd
import seaborn as sns
from imblearn.over_sampling import SMOTE
from matplotlib.container import BarContainer
from sklearn.ensemble import RandomForestClassifier
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import (
    ConfusionMatrixDisplay,
    accuracy_score,
    classification_report,
    confusion_matrix,
    f1_score,
    precision_score,
    recall_score,
    roc_auc_score,
    roc_curve,
)
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler

PROJECT_DIR = Path(__file__).resolve().parent.parent
DATA_PATH = PROJECT_DIR / "dataset" / "creditcard.csv"
MODELS_DIR = PROJECT_DIR / "models"
VIS_DIR = PROJECT_DIR / "visualizations"

MODELS_DIR.mkdir(parents=True, exist_ok=True)
VIS_DIR.mkdir(parents=True, exist_ok=True)

sns.set_theme(style="whitegrid")
plt.rcParams.update({"figure.dpi": 150, "savefig.dpi": 150})

df = pd.read_csv(DATA_PATH)
initial_rows = len(df)
df = df.drop_duplicates().reset_index(drop=True)

class_counts = df["Class"].value_counts().sort_index()
legitimate_count = int(class_counts.get(0, 0))
fraud_count = int(class_counts.get(1, 0))

plt.figure(figsize=(9, 5))
ax = sns.countplot(data=df, x="Class", hue="Class", palette=["#69A7FF", "#D1495B"], legend=False)
ax.set_xticks([0, 1], ["Legitimate", "Fraudulent"])
ax.set_xlabel("Transaction Class")
ax.set_ylabel("Number of Transactions")
ax.set_title("Legitimate vs Fraudulent Transactions")
for container in ax.containers:
    ax.bar_label(cast(BarContainer, container), fmt="%d", padding=4)
plt.tight_layout()
plt.savefig(VIS_DIR / "class_distribution.png", bbox_inches="tight")
plt.close()

plt.figure(figsize=(9, 5))
sns.histplot(data=df, x="Amount", hue="Class", bins=50, kde=False, common_norm=False,
             palette=["#69A7FF", "#D1495B"])
plt.xlabel("Transaction Amount")
plt.ylabel("Frequency")
plt.title("Transaction Amount Distribution")
plt.tight_layout()
plt.savefig(VIS_DIR / "transaction_amount_distribution.png", bbox_inches="tight")
plt.close()

X = df.drop(columns=["Class"])
y = df["Class"]
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.20, random_state=42, stratify=y
)

scaler = StandardScaler()
X_train_scaled = scaler.fit_transform(X_train)
X_test_scaled = scaler.transform(X_test)

smote = SMOTE(random_state=42)
X_train_smote, y_train_smote = cast(
    tuple[np.ndarray, pd.Series],
    smote.fit_resample(X_train_scaled, y_train),
)

logistic_model = LogisticRegression(max_iter=1000, random_state=42)
random_forest_model = RandomForestClassifier(n_estimators=100, random_state=42, n_jobs=-1)

logistic_model.fit(X_train_smote, y_train_smote)
random_forest_model.fit(X_train_smote, y_train_smote)

joblib.dump(logistic_model, MODELS_DIR / "logistic_regression.pkl")
joblib.dump(random_forest_model, MODELS_DIR / "random_forest.pkl")
joblib.dump(scaler, MODELS_DIR / "scaler.pkl")

lr_predictions = logistic_model.predict(X_test_scaled)
lr_probabilities = logistic_model.predict_proba(X_test_scaled)[:, 1]
rf_predictions = random_forest_model.predict(X_test_scaled)
rf_probabilities = random_forest_model.predict_proba(X_test_scaled)[:, 1]

metrics = []
for name, predictions, probabilities in (
    ("Logistic Regression", lr_predictions, lr_probabilities),
    ("Random Forest", rf_predictions, rf_probabilities),
):
    metrics.append({
        "Model": name,
        "Accuracy": accuracy_score(y_test, predictions),
        "Precision": precision_score(y_test, predictions, zero_division=0),
        "Recall": recall_score(y_test, predictions, zero_division=0),
        "F1-Score": f1_score(y_test, predictions, zero_division=0),
        "ROC-AUC": roc_auc_score(y_test, probabilities),
    })

metrics_df = pd.DataFrame(metrics)
metrics_df.to_csv(PROJECT_DIR / "model_comparison.csv", index=False)

fig, axes = plt.subplots(1, 2, figsize=(12, 5))
for ax, name, predictions in (
    (axes[0], "Logistic Regression", lr_predictions),
    (axes[1], "Random Forest", rf_predictions),
):
    cm = confusion_matrix(y_test, predictions)
    ConfusionMatrixDisplay(cm, display_labels=["Legitimate", "Fraudulent"]).plot(
        ax=ax, cmap="Blues", colorbar=False, values_format="d"
    )
    ax.set_title(name)
plt.suptitle("Confusion Matrix Comparison")
plt.tight_layout()
plt.savefig(VIS_DIR / "confusion_matrix.png", bbox_inches="tight")
plt.close()

plt.figure(figsize=(8, 6))
for name, probabilities in (
    ("Logistic Regression", lr_probabilities),
    ("Random Forest", rf_probabilities),
):
    false_positive_rate, true_positive_rate, _ = roc_curve(y_test, probabilities)
    auc = roc_auc_score(y_test, probabilities)
    plt.plot(false_positive_rate, true_positive_rate, label=f"{name} (AUC = {auc:.4f})")
plt.plot([0, 1], [0, 1], "k--", label="Random Classifier")
plt.xlabel("False Positive Rate")
plt.ylabel("True Positive Rate")
plt.title("ROC Curve Comparison")
plt.legend(loc="lower right")
plt.tight_layout()
plt.savefig(VIS_DIR / "roc_curve.png", bbox_inches="tight")
plt.close()

importance = pd.Series(random_forest_model.feature_importances_, index=X.columns)
importance = importance.sort_values(ascending=False)
plt.figure(figsize=(10, 7))
top_importance = importance.head(15)
sns.barplot(x=top_importance.values, y=top_importance.index, hue=top_importance.index,
            palette="viridis", legend=False)
plt.xlabel("Feature Importance")
plt.ylabel("Feature")
plt.title("Random Forest Top 15 Feature Importances")
plt.tight_layout()
plt.savefig(VIS_DIR / "feature_importance.png", bbox_inches="tight")
plt.close()

print(f"Dataset: {len(df):,} rows after removing {initial_rows - len(df):,} duplicates")
print(f"Legitimate: {legitimate_count:,} ({legitimate_count / len(df):.2%})")
print(f"Fraudulent: {fraud_count:,} ({fraud_count / len(df):.2%})")
print(f"SMOTE training rows: {len(y_train_smote):,}")
print(metrics_df.to_string(index=False))
