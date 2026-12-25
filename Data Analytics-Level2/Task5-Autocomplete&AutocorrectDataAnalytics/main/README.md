# Autocomplete and Autocorrect Data Analytics using NLP

**Oasis Infobyte – Data Analytics Internship | Level 2 – Task 5**

## Project Overview

This project focuses on developing and evaluating intelligent text-processing systems using Natural Language Processing (NLP) techniques.

The main objective is to implement and compare multiple approaches for **Autocomplete (Next-Word Prediction)** and **Autocorrect (Spelling Correction)** using a real-world text corpus.

The project explores how NLP algorithms can improve typing efficiency, identify spelling mistakes, and generate relevant word suggestions.

## Objectives

- Implement frequency-based autocomplete using Bigram and Trigram models.
- Predict the next word based on previously entered text.
- Develop spelling correction using Levenshtein Edit Distance.
- Implement dictionary-based spelling correction using PySpellChecker.
- Evaluate algorithm performance using accuracy, precision, and recall.
- Compare multiple algorithms based on prediction quality and execution time.
- Visualize word frequencies and correction performance.

## Tech Stack

| Technology | Purpose |
|---|---|
| Python | Programming language |
| Pandas | Dataset processing |
| NumPy | Numerical computations |
| NLTK | Natural Language Processing |
| PySpellChecker | Dictionary-based spelling correction |
| TextDistance | Text similarity and distance calculations |
| Collections | Word and n-gram frequency counting |
| Matplotlib | Data visualization |
| Seaborn | Statistical visualization |
| Scikit-learn | Performance evaluation |
| Jupyter Notebook | Development environment |

## Dataset

**Dataset:** NLTK Brown Corpus

The Brown Corpus is an English-language text corpus containing approximately one million words across different categories of written English.

It is used to train and evaluate the autocomplete and autocorrect algorithms.

**Dataset characteristics:**
- Large collection of English sentences.
- Multiple text categories.
- Suitable for word-frequency analysis.
- Useful for building n-gram language models.

The dataset is accessed through the NLTK library.

## Project Features

### 1. Text Preprocessing

- Lowercase conversion.
- Removal of punctuation and special characters.
- Sentence tokenization.
- Word tokenization.
- Stopword removal for frequency analysis.
- Text normalization.

### 2. Autocomplete System

**Bigram Model**

Predicts the next word using the previous word.

**Trigram Model**

Predicts the next word using the previous two words.

Features:
- Frequency-based word prediction.
- Top-3 word suggestions.
- Testing with multiple input prefixes.
- Bigram and trigram comparison.

### 3. Autocorrect System

**Custom Levenshtein Distance**

Calculates the minimum number of character insertions, deletions, and substitutions required to transform a misspelled word into a candidate word.

**PySpellChecker**

Uses dictionary-based spelling correction to identify and suggest appropriate replacements.

Features:
- Misspelled word detection.
- Candidate generation.
- Spelling correction.
- Testing with 20+ deliberately misspelled words.

### 4. Performance Evaluation

The implemented algorithms are evaluated using:

- Accuracy
- Precision
- Recall
- Top-3 autocomplete accuracy
- Execution time

### 5. Data Visualization

- Top 20 most frequent words.
- Text dataset statistics.
- Autocomplete algorithm comparison.
- Autocorrect accuracy comparison.
- Confusion matrices.
- Execution-time comparison.

## Project Structure

```text
OIBSIP/
│
└── Data Analytics/
    │
    └── Level 2/
        │
        └── Task 5/
            │
            ├── Autocomplete_Autocorrect.ipynb
            │
            ├── README.md
            │
            └── requirements.txt
```

## Installation and Setup

### Step 1 – Clone Repository

```bash
git clone https://github.com/ksantosh8335-max/OIBSIP.git
```

### Step 2 – Install Dependencies

```bash
pip install pandas numpy nltk matplotlib seaborn pyspellchecker textdistance scikit-learn
```

### Step 3 – Launch Jupyter Notebook

```bash
jupyter notebook
```

### Step 4 – Download NLTK Resources

Run the following inside your notebook:

```python
import nltk

nltk.download('brown')
nltk.download('punkt')
nltk.download('punkt_tab')
nltk.download('stopwords')
```

### Step 5 – Execute Notebook

Open the project notebook and execute the cells sequentially to perform preprocessing, model training, prediction, evaluation, and visualization.

## Algorithm Comparison

| Feature | Algorithm | Approach |
|---|---|---|
| Autocomplete | Bigram | One-word context |
| Autocomplete | Trigram | Two-word context |
| Autocorrect | Levenshtein Distance | Edit-distance calculation |
| Autocorrect | PySpellChecker | Dictionary-based correction |

## Expected Outcomes

- Functional next-word prediction system.
- Top-3 autocomplete suggestions.
- Working spelling correction system.
- Comparative analysis of NLP algorithms.
- Quantitative performance evaluation.
- Meaningful visualizations and analytical insights.

*Actual performance results depend on the executed experiments and dataset.*

## Limitations

- N-gram models have limited contextual understanding.
- Predictions depend on training corpus frequency.
- Unseen word combinations may produce no suggestions.
- Dictionary-based autocorrection may struggle with technical terms and proper nouns.
- Production keyboard systems use advanced contextual language models, personalization, and larger training datasets.

## Conclusion

This project demonstrates the practical application of Natural Language Processing in developing autocomplete and autocorrect systems.

By implementing Bigram, Trigram, Levenshtein Distance, and PySpellChecker approaches, the project explores different methods of text prediction and spelling correction.

The performance evaluation and visualizations provide insights into the efficiency, accuracy, and limitations of these algorithms.

## Internship Information

**Organization:** Oasis Infobyte

**Internship Domain:** Data Analytics

**Task:** Level 2 – Task 5

**Project:** Autocomplete and Autocorrect Data Analytics

**Developer:** Santhosh K

## Author

**Santhosh K**

B.Tech – Artificial Intelligence and Data Science

Sri Sairam Engineering College

[GitHub Profile](https://github.com/ksantosh8335-max)

