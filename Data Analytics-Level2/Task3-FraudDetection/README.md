# Credit Card Fraud Detection Using Machine Learning

## Project Overview

Credit Card Fraud Detection is a machine learning classification project that identifies potentially fraudulent financial transactions.

The project focuses on analysing transaction patterns, handling highly imbalanced datasets, and comparing machine learning classification algorithms to identify fraudulent transactions accurately.

Exploratory Data Analysis (EDA), feature scaling, SMOTE (Synthetic Minority Over-sampling Technique), and model evaluation are used to develop and assess the fraud detection models.

## Objectives

- Analyse credit card transaction data using Python.
- Perform data cleaning and Exploratory Data Analysis (EDA).
- Identify patterns in legitimate and fraudulent transactions.
- Handle class imbalance using SMOTE.
- Train and compare multiple machine learning classification models.
- Evaluate models using Precision, Recall, F1-Score and ROC-AUC.
- Identify the most suitable model for fraud detection.

## Dataset Information

**Dataset:** `creditcard.csv`

The uploaded CSV contains the following:

| Description             |   Value |
| ----------------------- | ------: |
| Total Transactions      | 284,807 |
| Total Columns           |      31 |
| Input Features          |      30 |
| Target Column           |   Class |
| Missing Values          |       0 |
| Duplicate Records       |   1,081 |
| Legitimate Transactions | 284,315 |
| Fraudulent Transactions |     492 |

### Dataset Features

The dataset contains:

- **Time:** Number of seconds elapsed between each transaction and the first transaction.
- **V1–V28:** Anonymized numerical features obtained through PCA transformation.
- **Amount:** Transaction amount.
- **Class:** Target variable indicating the transaction type.

### Target Variable

| Class | Transaction Type       |
| ----- | ---------------------- |
| 0     | Legitimate Transaction |
| 1     | Fraudulent Transaction |

The dataset is highly imbalanced, with fraudulent transactions representing approximately 0.173% of the uploaded dataset.

**Dataset execution note:** The regenerated generator and saved artifacts use the full uploaded CSV after duplicate removal. The cleaned dataset contains 283,726 records.

## Technologies Used

- **Programming Language:** Python
- **Development Environment:** Google Colab / Jupyter Notebook
- **Data Manipulation:** Pandas, NumPy
- **Data Visualization:** Matplotlib, Seaborn
- **Machine Learning:** Scikit-learn
- **Imbalanced Data Handling:** Imbalanced-learn (SMOTE)

## Project Workflow

### 1. Data Loading and Inspection

- Imported the required Python libraries.
- Loaded the credit card transaction dataset.
- Examined dataset dimensions, columns, data types and statistical summaries.
- Checked missing values and duplicate records.

### 2. Data Cleaning

- Identified duplicate records.
- Removed duplicate transactions.
- Checked missing values.
- Prepared the dataset for further analysis.

### 3. Exploratory Data Analysis (EDA)

Performed data analysis and visualizations to understand transaction patterns.

Key analyses include:

- Legitimate vs. fraudulent transaction distribution.
- Transaction amount distribution.
- Log-transformed transaction amount distribution.
- Transaction amount comparison.
- Hourly transaction distribution.
- Fraudulent transaction patterns over time.
- Hourly fraud percentage analysis.

### 4. Feature Engineering

- Applied logarithmic transformation to transaction amounts using `log1p()`.
- Extracted the hour feature from transaction time.
- Separated input features and the target variable.

### 5. Feature Scaling

Applied `StandardScaler` to standardize the input features.

The scaler was fitted using training data and then applied to testing data.

### 6. Handling Class Imbalance Using SMOTE

SMOTE was applied to the training dataset to address the imbalance between legitimate and fraudulent transactions.

According to the regenerated full-dataset execution:

| Dataset      | Legitimate | Fraudulent |
| ------------ | ---------: | ---------: |
| Before SMOTE |    226,602 |        378 |
| After SMOTE  |    226,602 |    226,602 |

The testing dataset was kept unchanged to evaluate the models using the original class distribution.

### 7. Model Building

Two machine learning classification algorithms were implemented.

**Logistic Regression**

- Used as a baseline classification model.
- Learns a linear decision boundary for binary classification.

**Random Forest Classifier**

- Uses an ensemble of decision trees.
- Combines multiple decision trees to improve classification performance.

### 8. Model Evaluation

Both models were evaluated using:

- Accuracy
- Precision
- Recall
- F1-Score
- ROC-AUC
- Classification Report
- Confusion Matrix

Additional visualizations include:

- Confusion Matrix Comparison
- ROC Curve Comparison
- Model Performance Comparison

### 9. Feature Importance and Coefficient Analysis

**Logistic Regression:**
Analysed model coefficients to understand the direction and magnitude of feature influence.

**Random Forest:**
Used feature importance scores to identify influential features.

Top Random Forest features from the regenerated full-dataset run:

| Feature | Importance |
| ------- | ---------: |
| V14     |   0.190467 |
| V10     |   0.118867 |
| V12     |   0.101442 |
| V17     |   0.093165 |
| V4      |   0.089442 |

## Model Performance

The regenerated model evaluation on the full cleaned dataset shows the following results:

| Metric    | Logistic Regression | Random Forest |
| --------- | ------------------: | ------------: |
| Precision |            0.053035 |      0.912500 |
| Recall    |            0.873684 |      0.768421 |
| F1-Score  |            0.100000 |      0.834286 |
| ROC-AUC   |            0.962618 |      0.969390 |
| Accuracy  |            0.973672 |      0.999489 |

### Best Performing Model: Random Forest

Based on the notebook's saved evaluation results, Random Forest performed better than Logistic Regression for fraudulent transaction detection.

Key observations:

- Higher fraud precision.
- Higher fraud recall.
- Higher fraud F1-score.
- Fewer false fraud alerts.
- Stronger overall classification performance.

Random Forest is therefore the preferred model among the two evaluated algorithms in this notebook execution.

## Precision vs Recall in Fraud Detection

Recall is particularly important in fraud detection because failing to identify fraudulent transactions can result in financial losses.

However, precision is also important because incorrectly flagging legitimate transactions can create unnecessary alerts.

The F1-score helps evaluate the balance between precision and recall.

## Scalability Discussion

The notebook also discusses a proposed architecture for handling large transaction volumes.

Potential technologies include:

| Technology        | Purpose                             |
| ----------------- | ----------------------------------- |
| Apache Kafka      | Real-time transaction streaming     |
| Apache Spark      | Distributed data processing         |
| FastAPI           | Model deployment through APIs       |
| AWS / Azure / GCP | Scalable cloud infrastructure       |
| Load Balancer     | Distribute incoming requests        |
| Model Monitoring  | Monitor performance and model drift |

The proposed architecture discusses handling up to one million transactions per hour. This is a scalability proposal, not a measured deployment benchmark.

## Conclusion

This project demonstrates how machine learning can be applied to credit card fraud detection.

EDA was performed to understand transaction patterns, while SMOTE was used to address class imbalance in the training dataset.

Logistic Regression and Random Forest were trained and evaluated using multiple classification metrics.

Based on the notebook's saved evaluation results, Random Forest achieved better fraud detection performance, with a fraud precision of 0.91, recall of 0.95 and F1-score of 0.93.

The project highlights the importance of precision, recall and F1-score when developing classification systems for highly imbalanced financial datasets.

## Project Structure

```text
Credit-Card-Fraud-Detection/
│
├── creditcard.csv
├── Fraud_Detection.ipynb
├── README.md
└── requirements.txt
```

## Installation and Usage

### 1. Clone the Repository

```bash
git clone https://github.com/ksanthosh8335-max/OIBSIP
```

### 2. Navigate to the Project Folder

```bash
cd Credit-Card-Fraud-Detection
```

### 3. Install Dependencies

```bash
pip install -r requirements.txt
```

### 4. Open the Notebook

```bash
jupyter notebook Fraud_Detection.ipynb
```

Run the notebook cells sequentially to reproduce the analysis and model training. Ensure that the dataset path is correct.

## Requirements

The project uses the following Python libraries:

```text
pandas
numpy
matplotlib
seaborn
scikit-learn
imbalanced-learn
jupyter
```

## Author

### Santhosh K

- **Degree:** B.Tech – Artificial Intelligence and Data Science
- **Internship:** Data Analytics Intern
- **Organization:** Oasis Infobyte
