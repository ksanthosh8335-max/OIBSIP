# House Price Prediction using Linear Regression

## Project Overview

This project focuses on predicting house prices using machine learning techniques. Using the Ames Housing dataset, Linear Regression is trained to estimate house sale prices based on property characteristics.

Ridge and Lasso Regression are also implemented to compare regularized regression models.

## Objective

To build and evaluate regression models that predict house prices using property features and identify the factors influencing predicted prices.

## Dataset

- **Dataset:** Ames Housing Dataset
- **Source:** Kaggle - House Prices: Advanced Regression Techniques
- **Records:** 1,460
- **Columns:** 81
- **Target Variable:** `SalePrice`

## Technologies Used

- Python
- Pandas
- NumPy
- Matplotlib
- Seaborn
- Scikit-learn
- Jupyter Notebook

## Project Workflow

### 1. Data Loading and Exploration

- Load and inspect the dataset.
- Examine dimensions, data types, and descriptive statistics.

### 2. Exploratory Data Analysis

- Analyze missing values and duplicate records.
- Explore numerical and categorical features.
- Visualize house price distributions.
- Analyze feature relationships and correlation heatmaps.

### 3. Data Preprocessing

- Handle missing values using suitable imputation strategies.
- Encode categorical variables using one-hot encoding.
- Remove unnecessary features.
- Prepare data for model training.

### 4. Model Training

- Split data into 80% training and 20% testing sets.
- Train a Linear Regression model.
- Generate house price predictions.

### 5. Model Evaluation

Evaluate model performance using:

- Mean Squared Error (MSE)
- Root Mean Squared Error (RMSE)
- R² Score

Visualize actual vs. predicted prices and residuals.

### 6. Coefficient Analysis

- Analyze positive and negative coefficients.
- Identify influential features.
- Visualize coefficient distributions.

### 7. Ridge and Lasso Regression

- Implement Ridge Regression (L2).
- Implement Lasso Regression (L1).
- Tune alpha values using GridSearchCV.
- Compare regression model performance.

## Models Implemented

| Model             | Technique           |
| ----------------- | ------------------- |
| Linear Regression | Baseline regression |
| Ridge Regression  | L2 regularization   |
| Lasso Regression  | L1 regularization   |

## Evaluation Metrics

| Metric   | Description                              |
| -------- | ---------------------------------------- |
| MSE      | Measures squared prediction error        |
| RMSE     | Measures prediction error in price units |
| R² Score | Measures variance explained by the model |

## Installation and Usage

Install the required libraries:

```bash
pip install numpy pandas matplotlib seaborn scikit-learn jupyter
```

Launch Jupyter Notebook:

```bash
jupyter notebook
```

Open `main/house_prediction.ipynb` and execute the cells in sequence.

## Conclusion

This project demonstrates an end-to-end machine learning workflow for house price prediction, covering exploratory data analysis, preprocessing, regression model training, evaluation, and regularization.

The comparison of Linear Regression, Ridge Regression, and Lasso Regression provides insight into different regression techniques and their performance on the house price dataset.

## Author

### Santhosh K

- **Degree:** B.Tech - Artificial Intelligence and Data Science
- **Internship:** Data Analytics Intern
- **Organization:** Oasis Infobyte

## Tags

`Python` `DataAnalytics` `EDA` `Pandas` `NumPy` `Matplotlib` `Seaborn` `DataVisualization` `OasisInfobyte` `OIBSIP` `MachineLearning` `LinearRegression` `HousePricePrediction`
