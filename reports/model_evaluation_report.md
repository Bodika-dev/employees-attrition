# Model Evaluation Report

## 1. Overview

The tuned Logistic Regression model was evaluated on 294 held-out test samples from the IBM HR Employee Attrition dataset.

The original evaluation used a classification threshold of 0.50.

## 2. Held-Out Test Results

| Metric | Result |
|---|---:|
| Accuracy | 0.874 |
| Precision | 0.708 |
| Recall | 0.362 |
| F1-score | 0.479 |
| ROC-AUC | 0.790 |
| Average Precision | 0.578 |

## 3. Confusion Matrix

| Actual / Predicted | Stayed (No) | Left (Yes) |
|---|---:|---:|
| Stayed (No) | 240 | 7 |
| Left (Yes) | 30 | 17 |

Of the 294 employees, 257 were correctly classified.

Among the 47 employees who actually left, the model identified 17 and missed 30.

The model achieved relatively high precision but low recall for the attrition class.

## 4. Comparison With Training Cross-Validation

| Metric | Tuned CV | Test |
|---|---:|---:|
| F1-score | 0.526 | 0.479 |
| Precision | 0.712 | 0.708 |
| Recall | 0.421 | 0.362 |
| ROC-AUC | 0.834 | 0.790 |

The held-out test performance was lower than the tuned cross-validation performance.

## 5. Threshold Experiment — Training Data Only

After the original test evaluation, different classification thresholds were compared using out-of-fold predictions on the training dataset.

| Threshold | Precision | Recall | F1 | F2 |
|---|---:|---:|---:|---:|
| 0.20 | 0.432 | 0.716 | 0.539 | 0.633 |
| 0.25 | 0.481 | 0.658 | 0.556 | 0.613 |
| **0.30** | **0.535** | **0.600** | **0.566** | **0.586** |
| 0.35 | 0.583 | 0.553 | 0.568 | 0.559 |
| 0.40 | 0.633 | 0.500 | 0.559 | 0.522 |
| 0.45 | 0.674 | 0.458 | 0.545 | 0.489 |
| 0.50 | 0.714 | 0.421 | 0.530 | 0.459 |

Threshold 0.30 was selected provisionally because it provided higher recall than 0.50 while maintaining a similar F1-score to the best observed threshold.

The threshold of 0.35 achieved the highest F1-score in this comparison, while 0.20 achieved the highest F2-score.

## 6. Important Interpretation

The threshold experiment does not demonstrate a new final test performance.

The test dataset had already been examined at threshold 0.50, so using it to choose or validate additional thresholds would compromise an independent evaluation.

The 60.0% recall at threshold 0.30 is a training cross-validation result, not a held-out test result.

The model's existing test metrics remain unchanged.

## 7. Conclusion

Logistic Regression remains the selected candidate for the project demonstration.

The model achieved 87.4% test accuracy but only 36.2% recall for employees who left.

A provisional threshold of 0.30 was selected from training-data experiments to support a more recall-oriented demonstration.

Its effectiveness on new independent data remains unverified.

The model is intended for educational analysis of synthetic HR data, not real-world employment decisions.