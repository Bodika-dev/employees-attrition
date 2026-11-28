import json
from pathlib import Path
import numpy as np
import pandas as pd
import joblib

from src.data.features import build_features


# 1. Load trained model and training data
pipeline = joblib.load("models/attrition_pipeline.joblib")
df = pd.read_csv("data/processed/train.csv")

X = build_features(df)


# 2. Extract preprocessing and model
preprocessor = pipeline.named_steps["preprocessing"]
model = pipeline.named_steps["model"]

X_transformed = preprocessor.transform(X)

feature_names = preprocessor.get_feature_names_out()
coefficients = model.coef_[0]


# 3. Global feature importance
contributions = X_transformed * coefficients

importance = pd.DataFrame({
    "Feature": feature_names,
    "Importance": np.abs(contributions).mean(axis=0)
})

importance = importance.sort_values(
    "Importance",
    ascending=False
)

print("\n===== TOP 10 IMPORTANT FEATURES =====")
print(importance.head(10).round(3).to_string(index=False))


# 4. Explain one employee
employee = X.iloc[[0]]
employee_number = df.iloc[0]["EmployeeNumber"]

employee_values = preprocessor.transform(employee)[0]
employee_contributions = employee_values * coefficients

explanation = pd.DataFrame({
    "Feature": feature_names,
    "Contribution": employee_contributions
})

positive = explanation[
    explanation["Contribution"] > 0
].sort_values("Contribution", ascending=False)

negative = explanation[
    explanation["Contribution"] < 0
].sort_values("Contribution")

probability = pipeline.predict_proba(employee)[0, 1]

print(f"\n===== EMPLOYEE {employee_number} =====")
print(f"Attrition probability: {probability:.1%}")

print("\nTop factors increasing predicted attrition:")
print(positive.head(5).round(3).to_string(index=False))

print("\nTop factors decreasing predicted attrition:")
print(negative.head(5).round(3).to_string(index=False))


# 5. Save global results
importance.to_csv(
    "reports/global_feature_importance.csv",
    index=False
)

print("\nExplainability results saved successfully!")


# 6. Generate explanations for all employees
all_df = pd.read_csv(
    "data/processed/employee_attrition_clean.csv"
)

X_all = build_features(all_df)

probabilities = pipeline.predict_proba(X_all)[:, 1]

all_transformed = preprocessor.transform(X_all)
all_contributions = all_transformed * coefficients

# Load the provisional threshold
with open("models/attrition_threshold.json", encoding="utf-8") as file:
    threshold = float(json.load(file)["threshold"])

employee_results = []

for i in range(len(all_df)):
    contributions_row = all_contributions[i]

    feature_values = list(zip(
        feature_names,
        contributions_row
    ))

    increasing = sorted(
        [(name, value) for name, value in feature_values if value > 0],
        key=lambda item: item[1],
        reverse=True
    )[:5]

    decreasing = sorted(
        [(name, value) for name, value in feature_values if value < 0],
        key=lambda item: item[1]
    )[:5]

    employee_results.append({
        "employee_number": int(all_df.iloc[i]["EmployeeNumber"]),
        "attrition_probability": round(float(probabilities[i]), 4),
        "flagged_for_review": bool(probabilities[i] >= threshold),

        "top_increasing_factors": [
            {
                "feature": str(name),
                "contribution": round(float(value), 3)
            }
            for name, value in increasing
        ],

        "top_decreasing_factors": [
            {
                "feature": str(name),
                "contribution": round(float(value), 3)
            }
            for name, value in decreasing
        ]
    })

# Save generated data for the future dashboard
output_path = Path("data/processed/employee_explanations.json")

output_path.parent.mkdir(parents=True, exist_ok=True)

with open(output_path, "w", encoding="utf-8") as file:
    json.dump(employee_results, file, indent=2)

print(f"\nEmployees explained: {len(employee_results)}")
print("Employee explanations saved successfully!")

