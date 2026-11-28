    # Model Explainability Report

## 1. Overview

Model explainability was implemented for the selected Logistic Regression classifier.

The analysis produced global feature importance and individual employee explanations.

## 2. Global Feature Importance

The following results were calculated using mean absolute feature contributions on the training dataset.

| Feature | Importance |
|---|---:|
| OverTime_No | 0.928 |
| TotalWorkingYears | 0.713 |
| StockOptionLevel | 0.426 |
| EnvironmentSatisfaction | 0.386 |
| JobSatisfaction | 0.344 |
| Department_Research & Development | 0.328 |
| JobInvolvement | 0.319 |
| NumCompaniesWorked | 0.318 |
| YearsSinceLastPromotion | 0.307 |
| DistanceFromHome | 0.304 |

OverTime_No and TotalWorkingYears had the largest average absolute contributions among the encoded features.

These values describe model influence and do not establish causal relationships.

## 3. Individual Explanation Example

**Employee Number:** 1676

**Predicted attrition probability:** Approximately 0.1%

### Top Factors Increasing the Prediction

| Feature | Contribution |
|---|---:|
| JobLevel | 0.657 |
| NumCompaniesWorked | 0.511 |
| EnvironmentSatisfaction | 0.294 |
| JobSatisfaction | 0.256 |
| YearsInCurrentRole | 0.177 |

### Top Factors Decreasing the Prediction

| Feature | Contribution |
|---|---:|
| TotalWorkingYears | -2.076 |
| StockOptionLevel | -1.390 |
| OverTime_No | -1.305 |
| JobInvolvement | -0.723 |
| JobRole_Manager | -0.605 |

The combined model contributions produced a very low predicted attrition probability for this employee.

Contributions are expressed on the log-odds scale, not in percentage points.

## 4. Generated Employee Explanations

Explanations were successfully generated for all **1,470 employees**.

The generated JSON contains:

- Employee identifiers
- Attrition probabilities
- Provisional review flags
- Top five increasing factors
- Top five decreasing factors

The file is saved at:

`data/processed/employee_explanations.json`

## 5. Dashboard Integration

The generated explanations will support the future Employee Retention Analysis interface.

Users will be able to select an employee and view their predicted attrition probability and associated model factors.

These explanations describe statistical model behavior and should not be presented as proven reasons for employee departure.

## 6. Conclusion

The explainability implementation successfully produced global and employee-level explanations without requiring additional explainability libraries.

The results are ready for integration into the project's dashboard data preparation phase.

The outputs are intended for educational analysis of synthetic HR data.