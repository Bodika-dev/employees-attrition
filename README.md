# Employee Attrition Analytics & Prediction

**PULSE — HR Analytics** is a data science and machine learning project that explores employee attrition, predicts attrition risk, and presents insights through an interactive web dashboard.

The project uses synthetic employee data and is intended for education and demonstration, not automated HR decisions.

## Project at a Glance

| Item | Details |
|---|---|
| Dataset | IBM HR Analytics Employee Attrition & Performance |
| Records | 1,470 employees, 35 original columns |
| Target | `Attrition` (`Yes` / `No`) |
| Dataset attrition rate | 16.12% |
| Selected model | Logistic Regression |
| Project status | **Completed — including Testing & Delivery** |

## What the Project Does

- **Data analysis:** Examines attrition patterns, departments, overtime, job satisfaction, and work-life balance.
- **Machine learning:** Cleans and prepares the data, compares Logistic Regression, Decision Tree, and Random Forest, and evaluates the selected model.
- **Explainability:** Shows overall feature importance and employee-level factors associated with model predictions.
- **PULSE dashboard:** Makes workforce insights and employee risk profiles easy to explore.

### Dashboard Pages

**Overview** — Workforce KPIs, attrition comparisons, interactive charts, and global feature importance.

**Retention Lab** — Employee search and filters, Top 5/10 risk lists, individual prediction scores, and factors increasing or decreasing predicted risk.

The frontend runs on precomputed JSON files without a backend API, database, or login.

## Model Results

Logistic Regression was selected after **5-fold stratified cross-validation** and hyperparameter tuning. On **294 held-out test records**, using a classification threshold of **0.50**, it achieved:

| Metric | Test result |
|---|---:|
| Accuracy | 87.4% |
| Precision | 70.8% |
| Recall | 36.2% |
| F1-score | 0.479 |
| ROC-AUC | 0.790 |

A **0.30 threshold** was explored to improve recall, but its reported results come from training cross-validation and have not been independently validated on a new test set. See the evaluation report for details.

## Technology Stack

- **Data & ML:** Python, Pandas, NumPy, Scikit-learn, Matplotlib, Jupyter, Joblib
- **Frontend:** React, Vite, Tailwind CSS, Recharts, Lucide Icons
- **Development:** Git, GitHub, VS Code, Node.js, npm

## Run the Dashboard Locally

**Requirements:** Node.js and npm.

From the repository root:

```bash
cd web/frontend
npm install
npm run dev
```

Open the local address shown in the terminal (usually `http://localhost:5173/`). On Windows PowerShell, use `npm.cmd` if `npm` is blocked by script-execution settings.

To create and preview a production build:

```bash
npm run build
npm run preview
```

The production build is generated in `web/frontend/dist/` and includes the dashboard JSON data from `web/data/`.

## Documentation & Reports

| Topic | Documentation | Results |
|---|---|---|
| EDA | [Methodology](docs/eda_methodology.md) | [EDA Report](reports/eda_report.md) |
| Data Preparation | [Documentation](docs/data_preparation.md) | [Report](reports/data_preparation_report.md) |
| Model Development | [Documentation](docs/model_development.md) | [Report](reports/model_development_report.md) |
| Model Evaluation | [Documentation](docs/model_evaluation.md) | [Report](reports/model_evaluation_report.md) |
| Explainability | [Documentation](docs/model_explainability.md) | [Report](reports/model_explainability_report.md) |
| Dashboard Data | [Documentation](docs/dashboard_data_preparation.md) | [Report](reports/dashboard_data_preparation_report.md) |

Also see the [EDA Notebook](notebooks/final_eda.ipynb), [Project Overview](docs/project_overview.md), [Roadmap](docs/project_roadmap.md), and [Folder Structure](docs/folder_structure.md).

## Project Status & Limitations

**All project phases are marked completed**, including frontend development, testing, and delivery.

The dataset is synthetic. Predictions and explanations are statistical model outputs, not causal findings or recommendations for employment decisions. The model's **36.2% test recall** is a significant limitation, and employee-level dashboard scores include training records rather than exclusively unseen cases. The provisional 0.30 threshold needs independent validation before real-world use.