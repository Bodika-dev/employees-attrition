import json
from pathlib import Path

import joblib
import pandas as pd

from sklearn.metrics import (
    accuracy_score,
    precision_score,
    recall_score,
    f1_score,
    roc_auc_score,
    average_precision_score,
    confusion_matrix,
    classification_report,
)

from src.data.features import build_features


# 1. Load the saved model
model_path = Path("models/attrition_pipeline.joblib")

if not model_path.exists():
    raise FileNotFoundError(
        "Model not found. Run python -m src.ml.train first."
    )

model = joblib.load(model_path)


# 2. Load the untouched test data
df = pd.read_csv("data/processed/test.csv")

X_test = build_features(df)
y_test = df["Attrition"].map({"No": 0, "Yes": 1})

if y_test.isna().any():
    raise ValueError("Unexpected values in the Attrition column.")


# 3. Make predictions
y_pred = model.predict(X_test)
y_prob = model.predict_proba(X_test)[:, 1]


# 4. Calculate evaluation metrics
metrics = {
    "accuracy": accuracy_score(y_test, y_pred),
    "precision": precision_score(y_test, y_pred, zero_division=0),
    "recall": recall_score(y_test, y_pred, zero_division=0),
    "f1_score": f1_score(y_test, y_pred, zero_division=0),
    "roc_auc": roc_auc_score(y_test, y_prob),
    "pr_auc": average_precision_score(y_test, y_prob),
}

print("\n===== FINAL MODEL EVALUATION =====")
print(f"Test samples: {len(y_test)}")

for name, value in metrics.items():
    print(f"{name}: {value:.3f}")


# 5. Confusion Matrix
tn, fp, fn, tp = confusion_matrix(
    y_test, y_pred, labels=[0, 1]
).ravel()

print("\n===== CONFUSION MATRIX =====")
print(f"True Negatives : {tn}")
print(f"False Positives: {fp}")
print(f"False Negatives: {fn}")
print(f"True Positives : {tp}")


# 6. Detailed classification report
print("\n===== CLASSIFICATION REPORT =====")
print(
    classification_report(
        y_test,
        y_pred,
        labels=[0, 1],
        target_names=["Stayed (No)", "Left (Yes)"],
        zero_division=0,
    )
)


# 7. Save results
results = {
    "model": "Logistic Regression",
    "test_samples": len(y_test),
    "threshold": 0.5,
    "metrics": metrics,
    "confusion_matrix": {
        "TN": int(tn),
        "FP": int(fp),
        "FN": int(fn),
        "TP": int(tp),
    },
}

Path("reports").mkdir(exist_ok=True)

with open("reports/model_evaluation_metrics.json", "w") as file:
    json.dump(results, file, indent=4)

print("\nEvaluation results saved successfully!")
