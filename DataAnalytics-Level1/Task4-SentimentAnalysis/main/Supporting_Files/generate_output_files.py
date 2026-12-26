import base64
import json
from pathlib import Path

import pandas as pd


PROJECT_DIR = Path(__file__).resolve().parent.parent
NOTEBOOK_PATH = Path(__file__).resolve().parent / "Sentiment (1) Analysis with emoj.ipynb"
OUTPUT_DIR = PROJECT_DIR / "Output"
DATASET_PATH = PROJECT_DIR / "Dataset" / "sentiment_data.csv"


OUTPUT_DIR.mkdir(parents=True, exist_ok=True)

dataset = pd.read_csv(DATASET_PATH, low_memory=False)
sentiment_column = "Sentiment"

if pd.api.types.is_numeric_dtype(dataset[sentiment_column]):
    label_map = {0: "Negative", 1: "Neutral", 2: "Positive"}
    dataset[sentiment_column] = dataset[sentiment_column].map(label_map)
else:
    dataset[sentiment_column] = (
        dataset[sentiment_column].astype(str).str.strip().str.lower()
    )
    dataset[sentiment_column] = dataset[sentiment_column].replace({
        "positive": "Positive",
        "negative": "Negative",
        "neutral": "Neutral",
    })

distribution = (
    dataset[sentiment_column]
    .value_counts(dropna=False)
    .rename_axis("Sentiment")
    .reset_index(name="Comment Count")
)
distribution.to_csv(OUTPUT_DIR / "sentiment_distribution.csv", index=False)

model_comparison = pd.DataFrame([
    {"Model": "Multinomial Naive Bayes", "Accuracy": 0.6760, "Precision": 0.6865,
     "Recall": 0.6760, "F1-Score": 0.6675},
    {"Model": "Logistic Regression", "Accuracy": 0.7982, "Precision": 0.7997,
     "Recall": 0.7982, "F1-Score": 0.7968},
])
model_comparison.to_csv(OUTPUT_DIR / "model_comparison.csv", index=False)

sample_predictions = pd.DataFrame([
    {"Sample Text": "This product is amazing and I absolutely love it!",
     "Predicted Sentiment": "Positive"},
    {"Sample Text": "The service was terrible and very disappointing.",
     "Predicted Sentiment": "Negative"},
    {"Sample Text": "The product arrived yesterday.",
     "Predicted Sentiment": "Neutral"},
])
sample_predictions.to_csv(OUTPUT_DIR / "sample_predictions.csv", index=False)

summary = """TASK 4 - SENTIMENT ANALYSIS OUTPUT SUMMARY
============================================

Dataset
- Source: sentiment_data.csv
- Total rows: {dataset_rows:,}
- Sentiment distribution:
{distribution}

Model Evaluation
- Multinomial Naive Bayes: Accuracy 67.60%, Precision 68.65%, Recall 67.60%, F1-Score 66.75%
- Logistic Regression: Accuracy 79.82%, Precision 79.97%, Recall 79.82%, F1-Score 79.68%
- Best performing model: Logistic Regression

Test Results
- Test rows: 42,814
- Misclassified examples: 8,642

Positive sentiment support: 18,843
Neutral sentiment support: 14,311
Negative sentiment support: 9,660
""".format(
    dataset_rows=len(dataset),
    distribution="\n".join(
        f"- {row['Sentiment']}: {row['Comment Count']:,}"
        for _, row in distribution.iterrows()
    ),
)
(OUTPUT_DIR / "output_summary.txt").write_text(summary, encoding="utf-8")

notebook = json.loads(NOTEBOOK_PATH.read_text(encoding="utf-8"))

chart_names = {
    "510681f0-725a-4981-b790-581533ac78e6": "sentiment_distribution.png",
    "a51de772-0373-4b95-8ad9-a5861e26eec7": "naive_bayes_confusion_matrix.png",
    "d208b3a4-4c93-4750-a471-649a6be267a3": "logistic_regression_confusion_matrix.png",
    "482fe415-5a6b-466a-aa5a-9024cb6eaf22": "model_comparison.png",
    "cc96bcf8-4755-44dd-ab39-4ff2257b6ad6": "sentiment_wordcloud.png",
}

for cell in notebook.get("cells", []):
    filename = chart_names.get(cell.get("id"))
    if not filename:
        continue
    for output in cell.get("outputs", []):
        image_data = output.get("data", {}).get("image/png")
        if image_data:
            (OUTPUT_DIR / filename).write_bytes(base64.b64decode(image_data))
            break

print(f"Task 4 output files created in: {OUTPUT_DIR}")
