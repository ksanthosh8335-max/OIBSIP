# Wine Quality Prediction Using Machine Learning

## 1. Project Overview

This project analyzes and classifies red wine quality using the Wine Quality Red dataset. The original integer quality score is converted into three categorical classes: **Low**, **Medium**, and **High**. Random Forest, Stochastic Gradient Descent (SGD), and Support Vector Classifier (SVC) models are trained and compared.

## 2. Project Objective

Build a reproducible classification workflow that identifies wine quality categories from 11 physicochemical measurements, compares model performance, and saves the best-performing trained model for prediction.

## 3. Dataset Description

The dataset contains 1,599 wine samples and 12 original columns: 11 chemical features and the integer `quality` target. The project adds no duplicate or synthetic rows and does not modify the source dataset.

- Dataset: `../dataset/winequality-red.csv`
- Rows: 1,599
- Original columns: 12
- Chemical feature columns: 11
- Missing values: 0
- Duplicate records: 240

### Original Quality Distribution

| Quality Score | Samples | Percentage |
|---|---:|---:|
| 3 | 10 | 0.63% |
| 4 | 53 | 3.31% |
| 5 | 681 | 42.59% |
| 6 | 638 | 39.90% |
| 7 | 199 | 12.45% |
| 8 | 18 | 1.13% |

## 4. Features and Target Variable

### Input Features

1. fixed acidity
2. volatile acidity
3. citric acid
4. residual sugar
5. chlorides
6. free sulfur dioxide
7. total sulfur dioxide
8. density
9. pH
10. sulphates
11. alcohol

### Engineered Target

The notebook maps the original score to `quality_category`:

- **Low**: quality 3-5
- **Medium**: quality 6
- **High**: quality 7-8

| Category | Samples | Percentage |
|---|---:|---:|
| Low | 744 | 46.53% |
| Medium | 638 | 39.90% |
| High | 217 | 13.57% |

## 5. Technologies Used

- Python
- pandas
- NumPy
- scikit-learn
- Matplotlib
- seaborn
- Joblib
- Jupyter Notebook

## 6. Project Folder Structure

```text
Wine-Quality-Prediction/
├── Models/
│   └── best_wine_quality_model.pkl
├── Outputs/
│   ├── visualizations/
│   │   ├── feature_distributions.png
│   │   ├── correlation_heatmap.png
│   │   ├── confusion_matrices.png
│   │   └── feature_importance.png
│   └── model_comparison.csv
├── README.md
└── requirements.txt
```

The original notebook remains in `../main/`, and the original dataset remains in `../dataset/`.

## 7. Project Workflow

1. Load the red wine dataset.
2. Inspect missing values and duplicate records.
3. Analyze quality-score and chemical-feature distributions.
4. Convert quality scores into Low, Medium, and High categories.
5. Split data with stratification.
6. Scale features for SGD and SVC; use original features for Random Forest.
7. Train all three classifiers.
8. Compare weighted evaluation metrics and confusion matrices.
9. Save the highest-F1 model and supporting visualizations.

## 8. Data Preprocessing

The notebook performs:

- Semicolon-delimited CSV loading
- Missing-value inspection
- Duplicate-record inspection
- Target category engineering
- Stratified 80/20 train/test splitting with `random_state=42`
- `StandardScaler` fitting on training data for SGD and SVC

Training shape: 1,279 rows by 11 features.

Test shape: 320 rows by 11 features.

## 9. Exploratory Data Analysis

EDA covers quality distributions, chemical-feature distributions, and correlations among numerical features. The source dataset has no missing values. It contains 240 duplicate records, which were inspected but not removed by the notebook.

## 10. Feature Engineering

The original `quality` column is not used directly as the classification target. It is transformed into `quality_category` using the Low/Medium/High thresholds documented above. The 11 chemical measurements remain the model inputs.

## 11. Classification Models

- **Random Forest**: 100 estimators, `random_state=42`, `class_weight='balanced'`
- **SGD**: 1,000 maximum iterations, `random_state=42`, `class_weight='balanced'`
- **SVC**: RBF kernel, `random_state=42`, `class_weight='balanced'`

## 12. Model Evaluation

All scores below use the held-out test set and weighted precision, recall, and F1 where applicable.

| Model | Accuracy | Precision | Recall | F1-Score |
|---|---:|---:|---:|---:|
| Random Forest | 73.125% | 73.768% | 73.125% | 73.310% |
| SGD | 55.313% | 56.390% | 55.313% | 55.454% |
| SVC | 60.938% | 62.141% | 60.938% | 60.414% |

## 13. Confusion Matrix Analysis

The three confusion matrices use the label order Low, Medium, High.

- Random Forest: Low 120 correct / Medium 84 correct / High 30 correct
- SGD: Low 111 correct / Medium 52 correct / High 14 correct
- SVC: Low 114 correct / Medium 51 correct / High 30 correct

![Confusion matrices](Outputs/visualizations/confusion_matrices.png)

## 14. Feature Importance Analysis

Random Forest feature importance, ordered from highest to lowest:

| Feature | Importance |
|---|---:|
| alcohol | 0.1671 |
| sulphates | 0.1157 |
| volatile acidity | 0.1127 |
| total sulfur dioxide | 0.0938 |
| citric acid | 0.0864 |
| density | 0.0859 |
| chlorides | 0.0740 |
| fixed acidity | 0.0706 |
| pH | 0.0691 |
| residual sugar | 0.0627 |
| free sulfur dioxide | 0.0621 |

![Random Forest feature importance](Outputs/visualizations/feature_importance.png)

## 15. Model Performance Comparison

Random Forest has the highest accuracy, weighted precision, weighted recall, and weighted F1-score among the three tested models. Its weighted F1-score is 73.310%, compared with 55.454% for SGD and 60.414% for SVC.

![Feature distributions](Outputs/visualizations/feature_distributions.png)

![Correlation heatmap](Outputs/visualizations/correlation_heatmap.png)

## 16. Best Model Selection

**Random Forest** is selected because it achieves the highest F1-score (73.310%) and the highest accuracy (73.125%) in the actual comparison. The selection follows the notebook's F1-score maximization logic. The saved model was fitted on the original 11-feature training data, without an additional scaler transformation.

## 17. Conclusion

The verified comparison identifies Random Forest as the strongest of the three classifiers for this stratified red-wine test set. The result is a three-class categorical prediction model, and all reported metrics correspond to the notebook's exact split and model configuration.

## 18. Installation Instructions

From the project directory:

```bash
python -m pip install -r requirements.txt
```

## 19. How to Run the Project

Open and run `../main/Wine Quality Prediction.ipynb` in Jupyter, or run:

```bash
jupyter notebook "../main/Wine Quality Prediction.ipynb"
```

To load the saved model and predict a category:

```python
import joblib
import pandas as pd

feature_order = [
    'fixed acidity', 'volatile acidity', 'citric acid',
    'residual sugar', 'chlorides', 'free sulfur dioxide',
    'total sulfur dioxide', 'density', 'pH', 'sulphates', 'alcohol'
]

model = joblib.load('Models/best_wine_quality_model.pkl')

sample = pd.DataFrame([{
    'fixed acidity': 7.4,
    'volatile acidity': 0.7,
    'citric acid': 0.0,
    'residual sugar': 1.9,
    'chlorides': 0.076,
    'free sulfur dioxide': 11.0,
    'total sulfur dioxide': 34.0,
    'density': 0.9978,
    'pH': 3.51,
    'sulphates': 0.56,
    'alcohol': 9.4
}], columns=feature_order)

prediction = model.predict(sample)
print(prediction[0])
```

The model returns `Low`, `Medium`, or `High` according to the engineered target mapping.

## 20. Future Improvements

- Apply cross-validation for more stable model estimates.
- Test multiclass resampling or alternative class-balancing methods.
- Tune Random Forest hyperparameters and compare candidate configurations.
- Add calibration and per-class probability analysis.
- Evaluate whether removing duplicate rows changes the result.
- Compare ordinal modeling strategies that use the original quality-score ordering.

## Author

### Santhosh K

- **Degree:** B.Tech – Artificial Intelligence and Data Science
- **Internship:** Data Analytics Intern
- **Organization:** Oasis Infobyte

## Tags

`Python` `DataAnalytics` `EDA` `Pandas` `NumPy` `Matplotlib` `Seaborn` `DataVisualization` `OasisInfobyte` `OIBSIP` `MachineLearning` `Classification` `ScikitLearn` `RandomForest` `SGDClassifier` `SVC` `WineQualityPrediction`