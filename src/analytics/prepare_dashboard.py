import json
from pathlib import Path

import pandas as pd


# 1. File paths
DATA_PATH = Path("data/processed/employee_attrition_clean.csv")
EXPLANATIONS_PATH = Path("data/processed/employee_explanations.json")
IMPORTANCE_PATH = Path("reports/global_feature_importance.csv")

OUTPUT_DIR = Path("web/data")
OUTPUT_DIR.mkdir(parents=True, exist_ok=True)


# 2. Load data
df = pd.read_csv(DATA_PATH)

with open(EXPLANATIONS_PATH, encoding="utf-8") as file:
    explanations = json.load(file)

importance_df = pd.read_csv(IMPORTANCE_PATH)

# Check employee IDs
if df["EmployeeNumber"].duplicated().any():
    raise ValueError("Duplicate employee numbers found.")

explanations_by_id = {
    int(item["employee_number"]): item
    for item in explanations
}

if len(explanations_by_id) != len(explanations):
    raise ValueError("Duplicate explanation IDs found.")

if set(df["EmployeeNumber"]) != set(explanations_by_id):
    raise ValueError("Employee IDs do not match explanations.")


# 3. Dashboard chart data
def group_summary(column):
    results = []

    for value, group in df.groupby(column):
        total = len(group)
        left = int((group["Attrition"] == "Yes").sum())

        results.append({
            "name": str(value),
            "total": total,
            "left": left,
            "stayed": total - left,
            "attrition_rate": round(left / total * 100, 2),
            "avg_monthly_income": round(
                float(group["MonthlyIncome"].mean()), 2
            )
        })

    return results


# 4. Main dashboard summary
total_employees = len(df)
left_employees = int((df["Attrition"] == "Yes").sum())

dashboard = {
    "kpis": {
        "total_employees": total_employees,
        "left_employees": left_employees,
        "stayed_employees": total_employees - left_employees,
        "attrition_rate": round(
            left_employees / total_employees * 100, 2
        ),
        "avg_monthly_income": round(
            float(df["MonthlyIncome"].mean()), 2
        )
    },

    "charts": {
        "by_department": group_summary("Department"),
        "by_overtime": group_summary("OverTime"),
        "by_job_satisfaction": group_summary("JobSatisfaction"),
        "by_job_role": group_summary("JobRole"),
        "by_work_life_balance": group_summary("WorkLifeBalance"),
        "by_job_level": group_summary("JobLevel")
    },

    "global_feature_importance": [
        {
            "feature": str(row["Feature"]),
            "importance": round(float(row["Importance"]), 4)
        }
        for _, row in importance_df.iterrows()
    ]
}


# 5. Employee-level dashboard data
employees = []

for _, row in df.iterrows():
    employee_id = int(row["EmployeeNumber"])
    explanation = explanations_by_id[employee_id]

    employees.append({
        "employee_number": employee_id,
        "department": str(row["Department"]),
        "job_role": str(row["JobRole"]),
        "job_level": int(row["JobLevel"]),
        "monthly_income": int(row["MonthlyIncome"]),
        "years_at_company": int(row["YearsAtCompany"]),
        "overtime": str(row["OverTime"]),
        "job_satisfaction": int(row["JobSatisfaction"]),
        "environment_satisfaction": int(
            row["EnvironmentSatisfaction"]
        ),
        "work_life_balance": int(row["WorkLifeBalance"]),
        "attrition_probability": explanation[
            "attrition_probability"
        ],
        "flagged_for_review": explanation[
            "flagged_for_review"
        ],
        "top_increasing_factors": explanation[
            "top_increasing_factors"
        ],
        "top_decreasing_factors": explanation[
            "top_decreasing_factors"
        ]
    })

# Highest predicted probabilities first
employees.sort(
    key=lambda employee: employee["attrition_probability"],
    reverse=True
)


# 6. Save JSON files
with open(
    OUTPUT_DIR / "dashboard_summary.json",
    "w",
    encoding="utf-8"
) as file:
    json.dump(dashboard, file, indent=2, ensure_ascii=False)

with open(
    OUTPUT_DIR / "employees.json",
    "w",
    encoding="utf-8"
) as file:
    json.dump(employees, file, indent=2, ensure_ascii=False)


# 7. Verify outputs
assert len(employees) == total_employees
assert left_employees + dashboard["kpis"]["stayed_employees"] == total_employees

print("\n===== DASHBOARD DATA PREPARATION =====")
print(f"Total employees: {total_employees}")
print(f"Attrition rate: {dashboard['kpis']['attrition_rate']}%")
print(f"Employee records: {len(employees)}")
print("Dashboard summary saved successfully!")
print("Employee data saved successfully!")
