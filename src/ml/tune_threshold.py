import joblib
import pandas as pd

from sklearn.model_selection import StratifiedKFold, cross_val_predict
from sklearn.metrics import (
    precision_score,
    recall_score,
    f1_score,
    fbeta_score,
)

from src.data.features import build_features


# 1. Load training data only
df = pd.read_csv("data/processed/train.csv")

X = build_features(df)
y = df["Attrition"].map({"No": 0, "Yes": 1})


# 2. Load the selected model pipeline
model = joblib.load("models/attrition_pipeline.joblib")


# 3. Get out-of-fold probabilities
cv = StratifiedKFold(
    n_splits=5,
    shuffle=True,
    random_state=42
)

probabilities = cross_val_predict(
    model,
    X,
    y,
    cv=cv,
    method="predict_proba",
    n_jobs=-1
)[:, 1]


# 4. Compare different thresholds
thresholds = [0.20, 0.25, 0.30, 0.35, 0.40, 0.45, 0.50]

print("\n===== THRESHOLD COMPARISON =====")
print("Threshold | Precision | Recall | F1    | F2")
print("-" * 53)

for threshold in thresholds:
    predictions = (probabilities >= threshold).astype(int)

    precision = precision_score(y, predictions, zero_division=0)
    recall = recall_score(y, predictions, zero_division=0)
    f1 = f1_score(y, predictions, zero_division=0)
    f2 = fbeta_score(y, predictions, beta=2, zero_division=0)

    print(
        f"{threshold:.2f}      | "
        f"{precision:.3f}     | "
        f"{recall:.3f}  | "
        f"{f1:.3f} | "
        f"{f2:.3f}"
    )
