# Employee Attrition Analytics & Prediction

## Project Overview

A data science and machine learning project designed to analyze employee attrition patterns and predict employee attrition risk.

The project aims to support HR teams through data analysis, machine learning predictions, and an interactive dashboard.

## Project Objectives

- Explore employee data and identify attrition patterns.
- Build and evaluate machine learning models.
- Identify employees with potentially higher attrition risk.
- Explain factors associated with model predictions.
- Present insights through an interactive HR dashboard.

## Dataset

**IBM HR Analytics Employee Attrition & Performance**

- **Records:** 1,470 employees
- **Columns:** 35
- **Target:** `Attrition` (Yes / No)
- **Data Type:** Synthetic HR dataset

## Project Progress

| Phase | Status |
|---|---|
| Project Planning | Completed |
| Data Understanding & EDA | Completed |
| Data Cleaning & Preprocessing | Completed |
| Model Development | Completed |
| Model Evaluation | Completed |
| Model Explainability | Completed |
| Dashboard Data Preparation | Completed |
| Frontend Development | Next |
| Testing & Delivery | Planned |

## Exploratory Data Analysis

The EDA explores data quality, employee characteristics, attrition patterns, feature relationships, and potential outliers.

**Related Files:**

- [EDA Notebook](notebooks/final_eda.ipynb)
- [EDA Report](reports/eda_report.md)
- [EDA Methodology](docs/eda_methodology.md)

## Data Preparation & Feature Engineering

The dataset has been cleaned and prepared for machine learning.

- Removed three constant columns.
- Selected 18 original features.
- Created one additional feature: `IsEarlyTenure`.
- Split the dataset into training (80%) and testing (20%).
- Applied categorical encoding and numerical scaling.
- Fitted preprocessing on training data only.
- Prepared 32 numerical feature columns for model development.
- Completed basic validation checks.

**Related Files:**

- [Data Preparation Documentation](docs/data_preparation.md)
- [Data Preparation Report](reports/data_preparation_report.md)

## Model Development

Three classification models were trained and compared:

- Logistic Regression
- Decision Tree
- Random Forest

The models were evaluated using **5-fold stratified cross-validation** on the training dataset.

Hyperparameter tuning was performed using GridSearchCV, with F1-score as the optimization metric.

### Model Development Results

| Model | Initial F1-score | Tuned F1-score |
|---|---:|---:|
| Logistic Regression | 0.510 | **0.526** |
| Decision Tree | 0.364 | 0.406 |
| Random Forest | 0.476 | 0.494 |

**Logistic Regression** achieved the highest tuned cross-validation F1-score and was selected as the candidate model.

Its tuned cross-validation results were:

- **F1-score:** 0.526
- **Precision:** 0.712
- **Recall:** 0.421
- **ROC-AUC:** 0.834

The tuned model improved precision but reduced recall compared with the initial configuration.

The candidate model and preprocessing pipeline were saved locally as `models/attrition_pipeline.joblib`.

**Note:** These are training cross-validation results, not final test performance.

**Related Files:**

- [Model Development Documentation](docs/model_development.md)
- [Model Development Report](reports/model_development_report.md)

## Model Evaluation

The selected Logistic Regression model was evaluated on **294 held-out test samples**, using the default classification threshold of 0.50.

### Test Results

| Metric | Result |
|---|---:|
| Accuracy | 0.874 |
| Precision | 0.708 |
| Recall | 0.362 |
| F1-score | 0.479 |
| ROC-AUC | 0.790 |
| Average Precision | 0.578 |

### Confusion Matrix

| Actual / Predicted | Stayed (No) | Left (Yes) |
|---|---:|---:|
| Stayed (No) | 240 | 7 |
| Left (Yes) | 30 | 17 |

The model correctly classified 257 out of 294 employees.

However, it identified only 17 of the 47 employees who actually left. This demonstrates that **recall remains a significant limitation**, despite the relatively high accuracy.

### Threshold Experiment

An additional threshold experiment was performed using training-data cross-validation.

A classification threshold of **0.30** was selected provisionally to prioritize recall.

At this threshold, the training cross-validation results were:

- **Precision:** 0.535
- **Recall:** 0.600
- **F1-score:** 0.566

This setting has **not been independently validated** on a new held-out test dataset.

The original test results at threshold 0.50 remain unchanged.

**Related Files:**

- [Model Evaluation Documentation](docs/model_evaluation.md)
- [Model Evaluation Report](reports/model_evaluation_report.md)
- [Evaluation Metrics](reports/model_evaluation_metrics.json)

## Model Explainability

Model explainability was implemented using the coefficients of the selected Logistic Regression model.

The analysis includes two approaches:

- **Global Explainability:** Identifies influential features across the training dataset.
- **Individual Explainability:** Identifies factors increasing or decreasing the model's prediction for a specific employee.

### Global Feature Importance

The most influential encoded features included:

| Feature | Importance |
|---|---:|
| OverTime_No | 0.928 |
| TotalWorkingYears | 0.713 |
| StockOptionLevel | 0.426 |
| EnvironmentSatisfaction | 0.386 |
| JobSatisfaction | 0.344 |

Feature importance was calculated using mean absolute contributions on the training dataset.

These values represent model influence, not proven causes of employee attrition.

### Individual Employee Explanations

Individual explanations were generated for all **1,470 employees** in the synthetic dataset.

Each employee record includes:

- Employee number.
- Predicted attrition probability.
- Provisional review flag using threshold 0.30.
- Top five factors increasing predicted attrition.
- Top five factors decreasing predicted attrition.

Feature contributions are expressed on the model's log-odds scale rather than as probability percentages.

The generated results include employees used during training and therefore do not represent independent predictions for every employee.

**Generated Files:**

- `reports/global_feature_importance.csv`
- `data/processed/employee_explanations.json`

**Related Files:**

- [Model Explainability Documentation](docs/model_explainability.md)
- [Model Explainability Report](reports/model_explainability_report.md)

## Dashboard Data Preparation

Dashboard data preparation has been completed to support a static frontend without a backend API or database.

Two JSON files were generated from the cleaned dataset, model predictions, and explainability results.

### Dashboard Summary

**File:** `web/data/dashboard_summary.json`

Includes:

- Total employees, employees who left, and attrition rate.
- Average monthly income.
- Attrition statistics by department and overtime.
- Job satisfaction and work-life balance analysis.
- Attrition statistics by job role and job level.
- Global feature importance.

### Employee Retention Analysis

**File:** `web/data/employees.json`

Contains **1,470 employee records** with:

- Employee number and job details.
- Department, income, and experience.
- Satisfaction and overtime information.
- Predicted attrition probability.
- Provisional review flag.
- Top five increasing and decreasing prediction factors.

Employees are sorted by predicted attrition probability to support the future employee risk list.

### Preparation Results

| Item | Result |
|---|---:|
| Total Employees | 1,470 |
| Attrition Rate | 16.12% |
| Employee Records Generated | 1,470 |
| Dashboard JSON Files | 2 |

The data was successfully generated and validated using `src/analytics/prepare_dashboard.py`.

The frontend will load the generated JSON files directly without requiring live model inference.

**Related Files:**

- [Dashboard Data Preparation Documentation](docs/dashboard_data_preparation.md)
- [Dashboard Data Preparation Report](reports/dashboard_data_preparation_report.md)

## Project Documentation

- [Project Overview](docs/project_overview.md)
- [Project Roadmap](docs/project_roadmap.md)
- [Folder Structure](docs/folder_structure.md)

## Tools & Technologies

- Python
- Pandas
- Matplotlib
- Scikit-learn
- Joblib
- Jupyter Notebook
- Git & GitHub

## Current Status

The Exploratory Data Analysis, Data Preparation, Model Development, Model Evaluation, Model Explainability, and Dashboard Data Preparation phases are complete.

Logistic Regression was selected as the candidate model.

The model achieved **87.4% accuracy** and **36.2% recall** on the held-out test dataset. Its low recall remains an important limitation.

A provisional classification threshold of 0.30 was selected using training-data cross-validation.

Global and individual model explanations were generated, and dashboard-ready JSON files were created for all 1,470 employees.

The next phase is **Frontend Development**, where the HR Analytics Dashboard and Employee Retention Analysis interfaces will be implemented.

Final testing and delivery will follow.

## Dataset Limitations

The dataset is synthetic. Findings and predictions should not be treated as validated conclusions about real employees.

The planned system is intended to support HR decisions, not automate them.

Model explanations describe statistical associations and model behavior, not causal relationships.

The dashboard predictions include training records and are intended for educational demonstration only.