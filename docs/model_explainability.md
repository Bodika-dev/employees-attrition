# Model Explainability

## 1. Objective

Explain how the selected Logistic Regression model generates employee attrition predictions.

The explanations help users understand which features influence model predictions.

## 2. Explainability Methods

Two types of explanations were implemented:

- **Global Explainability:** Identifies influential encoded features across the training dataset.
- **Individual Explainability:** Identifies features that increase or decrease the prediction for a specific employee.

## 3. Implementation

The explanation process uses the trained Logistic Regression pipeline.

- Load the saved model and preprocessing pipeline.
- Extract the model coefficients and transformed feature names.
- Calculate each feature's contribution by multiplying its transformed value by its coefficient.
- Calculate global importance using the mean absolute contribution across training samples.
- Identify the top five positive and negative contributions for individual employees.

Contributions are measured on the model's log-odds scale, not as probability percentages.

Categorical features are represented by their one-hot encoded columns.

## 4. Employee Explanations

The script generates predictions and explanations for all 1,470 employees in the synthetic dataset.

Each employee record includes:

- Employee number
- Predicted attrition probability
- Provisional review flag based on threshold 0.30
- Top five increasing factors
- Top five decreasing factors

The review flag is intended for demonstration purposes only.

## 5. Files

**Implementation:**

`src/ml/explain.py`

**Generated outputs:**

- `reports/global_feature_importance.csv`
- `data/processed/employee_explanations.json`

Run from the project root:

`python -m src.ml.explain`

The generated employee explanations are stored locally and excluded from Git through `.gitignore`.

## 6. Limitations

- Feature contributions describe model behavior, not causal relationships.
- Global importance is based on training data.
- Employee predictions include training samples, so they are not all independent predictions.
- The threshold of 0.30 is provisional and has not been independently validated.
- The synthetic dataset does not establish suitability for real-world HR decisions.