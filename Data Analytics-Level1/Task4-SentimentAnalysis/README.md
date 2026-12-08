# 😊 Oasis Infobyte - Data Analytics | Sentiment Analysis – Level 1 Task 4

A Machine Learning-based Sentiment Analysis system that classifies textual comments into **Positive, Negative, and Neutral** categories using Natural Language Processing (NLP) and Machine Learning techniques.

## 📌 Project Overview

Sentiment Analysis is an NLP technique used to identify opinions and emotions expressed in textual data.

This project analyzes customer feedback and textual comments, processes the data, extracts features using TF-IDF, and applies Machine Learning algorithms to predict sentiment.

## 🎯 Objective

Build a Machine Learning model that classifies text data into three sentiment categories:

- 😊 **Positive** – Expresses favorable opinions or satisfaction.
- 😞 **Negative** – Expresses unfavorable opinions or dissatisfaction.
- 😐 **Neutral** – Expresses neither positive nor negative opinions.

## 🛠️ Tech Stack

- Python
- Pandas
- NumPy
- Scikit-learn
- NLTK
- Matplotlib
- Seaborn
- WordCloud
- Jupyter Notebook
- Joblib


## 🌐 Live Demo

Explore the deployed Sentiment Analysis Dashboard:

🚀 **[Launch Sentiment Review Analytics](https://sentiment-review-analytics.lovable.app)**

The web application provides an interactive interface for sentiment analysis and customer review insights.


## 📂 Project Structure

```text
Task-4-Sentiment-Analysis/
│
├── Sentiment (1) Analysis with emoj.ipynb
├── sentiment_data.csv
│
├── sentiment_model.pkl
├── tfidf_vectorizer.pkl
├── stopwords.pkl
│
├── README.md
└── requirements.txt
```

## 🔄 Project Workflow

1. **Dataset Loading:** Load and understand the sentiment dataset.
2. **Data Cleaning:** Handle missing values, duplicates, and inconsistent records.
3. **Exploratory Data Analysis:** Analyze sentiment distribution and frequently occurring words.
4. **Text Preprocessing:** Perform lowercase conversion, tokenization, stopword removal, and lemmatization.
5. **Feature Extraction:** Convert text into numerical features using TF-IDF.
6. **Model Training:** Train Multinomial Naive Bayes and Logistic Regression.
7. **Model Evaluation:** Evaluate models using accuracy, precision, recall, F1-score, and confusion matrices.
8. **Sentiment Prediction:** Predict sentiment for new text inputs.
9. **Model Saving:** Save the trained model and preprocessing components using Joblib.

## 📊 Model Performance

Two Machine Learning algorithms were evaluated.

| Evaluation Metric | Multinomial Naive Bayes | Logistic Regression |
|---|---:|---:|
| Accuracy | 67.60% | **79.82%** |
| Precision | 68.65% | **79.99%** |
| Recall | 67.60% | **79.82%** |
| Weighted F1-Score | 66.75% | **79.69%** |

### 🏆 Best Performing Model

**Logistic Regression** achieved the best performance with:

- Accuracy: 79.82%
- Precision: 79.99%
- Recall: 79.82%
- Weighted F1-Score: 79.69%

Therefore, Logistic Regression was selected as the final sentiment classification model.

## 💬 Sample Predictions

| Sample Text | Predicted Sentiment |
|---|---|
| This product is amazing and I absolutely love it! | 😊 Positive |
| The service was terrible and very disappointing. | 😞 Negative |
| The product arrived yesterday. | 😐 Neutral |

## 🌍 Real-World Applications

- **Customer Feedback Analysis:** Understand customer satisfaction and opinions.
- **Social Media Monitoring:** Analyze public reactions and opinions.
- **Product Review Classification:** Identify positive and negative product reviews.
- **Customer Satisfaction Analysis:** Discover areas for service improvement.
- **Brand Reputation Monitoring:** Understand public perception of businesses.

## 🚀 Future Enhancements

- Develop an interactive Streamlit sentiment analysis dashboard.
- Implement real-time sentiment prediction.
- Add CSV upload and bulk prediction.
- Maintain prediction history.
- Compare additional Machine Learning and Deep Learning models.
- Explore Transformer-based sentiment classification.

## ▶️ Installation and Execution

### 1. Clone the Repository

```bash
git clone <your-github-repository-url>
```

### 2. Navigate to the Project Folder

```bash
cd Task-4-Sentiment-Analysis
```

### 3. Install Dependencies

```bash
pip install -r requirements.txt
```

### 4. Launch Jupyter Notebook

```bash
jupyter notebook
```

Open the notebook and run the cells sequentially.

## 📦 Requirements

```text
pandas
numpy
scikit-learn
nltk
matplotlib
seaborn
wordcloud
joblib
jupyter
```

## 📝 Conclusion

This project demonstrates the practical application of Natural Language Processing and Machine Learning for automated sentiment classification.

Among the evaluated algorithms, Logistic Regression achieved the highest accuracy of **79.82%**, making it the selected model for sentiment prediction.

The developed system provides a foundation for analyzing customer feedback, understanding public opinions, and extracting meaningful insights from textual data.

---

## 👨‍💻 Internship Details

**Name:** Santhosh K
**Organization:** Oasis Infobyte  
**Internship Role:** Data Analytics Intern  
**Internship Level:** Level 1  
**Task Number:** Task 4  
**Project:** Sentiment Analysis

---

