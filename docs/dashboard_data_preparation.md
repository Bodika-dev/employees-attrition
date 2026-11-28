# Dashboard Data Preparation

## 1. Objective

Prepare structured JSON data for the Employee Attrition Analytics & Prediction dashboard.

The frontend will use precomputed JSON files without requiring a backend API or database.

## 2. Data Sources

- `data/processed/employee_attrition_clean.csv`
- `data/processed/employee_explanations.json`
- `reports/global_feature_importance.csv`

## 3. Dashboard Summary

The preparation script generates:

- Total employees and attrition statistics.
- Average monthly income.
- Attrition analysis by department, overtime, job satisfaction, job role, work-life balance, and job level.
- Global model feature importance.

## 4. Employee Data

Each employee record includes:

- Employee number and job information.
- Department, income, experience, and satisfaction.
- Predicted attrition probability.
- Provisional review flag using the selected threshold.
- Top five factors increasing predicted attrition.
- Top five factors decreasing predicted attrition.

Employees are sorted by predicted attrition probability.

## 5. Generated Files

- `web/data/dashboard_summary.json`
- `web/data/employees.json`

These files will be used by the frontend.

## 6. Execution

Run from the project root:

`python -m src.analytics.prepare_dashboard`

The script validates employee identifiers and saves the generated JSON files.

## 7. Limitations

The dashboard data comes from a synthetic dataset.

Model predictions include records previously used for training, so they must not all be treated as independent predictions.

The provisional threshold of 0.30 is intended for demonstration purposes and has not been independently validated.