# Model Evaluation

## 1. Objective

Evaluate the selected Logistic Regression model and assess its ability to predict employee attrition.

## 2. Evaluation Setup

- **Model:** Tuned Logistic Regression
- **Test samples:** 294 employees
- **Target:** `Attrition` (No = 0, Yes = 1)
- **Initial classification threshold:** 0.50
- **Model pipeline:** `models/attrition_pipeline.joblib`

The held-out test dataset was not used for model training or initial hyperparameter tuning.

## 3. Evaluation Method

The saved model pipeline was loaded and used to generate predictions on the test dataset.

Performance was measured using:

- Accuracy
- Precision
- Recall
- F1-score
- ROC-AUC
- Average Precision
- Confusion Matrix
- Classification Report

## 4. Threshold Experiment

After reviewing the initial evaluation, an additional threshold experiment was conducted using training data only.

Five-fold stratified cross-validation was used to generate out-of-fold probabilities.

Thresholds from 0.20 to 0.50 were compared using Precision, Recall, F1, and F2.

A threshold of **0.30** was selected as a provisional setting to prioritize identifying more potential attrition cases while maintaining reasonable precision.

This setting was selected using training-data results. It has not received an independent test evaluation.

The original held-out test results at threshold 0.50 remain the official test results.

## 5. Implementation

- `src/ml/evaluate.py` — Held-out test evaluation
- `src/ml/tune_threshold.py` — Training-data threshold experiment
- `reports/model_evaluation_metrics.json` — Original test metrics
- `models/attrition_threshold.json` — Provisional threshold configuration

Run from the project root:

```bash
python -m src.ml.evaluate
python -m src.ml.tune_threshold
```

## 6. Limitations

The dataset is synthetic and has an imbalanced target.

High accuracy alone does not demonstrate effective attrition detection.

Threshold tuning changes the balance between Precision and Recall, rather than improving the underlying probability predictions.

Further independent validation would be required before claiming improved real-world performance or using the model for HR decisions.