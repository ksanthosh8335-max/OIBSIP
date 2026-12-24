# Unveiling the Android App Market

## Project overview

This project analyzes Google Play Store app listings and written user reviews. It explores the number of apps by category, ratings, installs, app size, free and paid pricing, estimated revenue, and review sentiment. The work is documented in a Jupyter notebook and summarized in a text report.

## Objectives

- Explore the structure and quality of the app listing and review datasets.
- Compare app counts, ratings, installs, prices, and estimated category revenue.
- Classify review text as positive, neutral, or negative with VADER sentiment analysis.
- Compare review sentiment between app categories and present the results visually.

## Data

The project uses two source files in `dataset/`:

- `googleplaystore.csv` contains app names, categories, ratings, review counts, size, installs, type, price, content rating, genre, update date, and version information.
- `googleplaystore_user_reviews.csv` contains app names and translated user review text, with sentiment and text scores in the original data.

The notebook begins with **10,841 app rows** and **30,679 review rows**. It removes duplicate app listings, leaving **10,358 app rows**. For review sentiment, duplicate and empty review text is removed, leaving **29,692 scored reviews**. The category join produces 28,250 matched review rows for category-level analysis.

## Analysis workflow

1. Load both datasets and inspect their dimensions, columns, missing values, and sample records.
2. Clean app listing fields, including installs, price, size, rating, and duplicates.
3. Explore app category counts and rating distributions.
4. Compare app size with installs and free listings with paid listings.
5. Estimate revenue by multiplying listed price by reported installs.
6. Remove duplicate or empty review text and score each remaining review with VADER.
7. Classify sentiment using the VADER compound score: positive at 0.05 or above, negative at -0.05 or below, and neutral between those thresholds.
8. Join review sentiment to app categories and compare category-level sentiment counts.
9. Save cleaned app and sentiment data and export visualizations.

## Key findings

- The cleaned app file contains **10,358 rows** and **34 category labels**. Family is the largest category with **1,943** app listings, followed by Game (**1,121**) and Tools (**843**).
- App listings are predominantly free: the cleaned file has **9,592 free** and **765 paid** listings, plus one malformed row with an invalid app type. The chart reports approximately **92.6% free** and **7.4% paid**.
- The notebook’s install-times-price estimate places Family first at approximately **$185.8 million**, followed by Lifestyle (**$57.6 million**) and Game (**$41.0 million**).
- Of **29,692** scored reviews, **20,197 (68.0%)** are positive, **5,866 (19.8%)** negative, and **3,629 (12.2%)** neutral.
- Game has the highest positive review count (**3,171**) and the highest negative review count (**913**). These are raw counts; the high review volume does not by itself mean Game has the lowest satisfaction rate.

## Visualizations

### App categories and ratings

![App distribution by category](output/Charts/01_cell_23_output_01.png)

Family and Game have the most listings. The `1.9` label is a malformed category value in the data.

![App rating distribution](output/Charts/02_cell_26_output_01.png)

Ratings cluster around four stars, with invalid values visible beyond the valid rating range.

![Average rating by category](output/Charts/03_cell_28_output_01.png)

The invalid `1.9` category produces an impossible average rating and should be excluded from category summaries after data cleaning.

![App size compared with installs](output/Charts/04_cell_30_output_01.png)

The plot shows a wide spread of installs across app sizes; size alone does not explain app reach.

### Pricing and estimated revenue

![Free and paid app distribution](output/Charts/05_cell_34_output_01.png)

The listings are strongly weighted toward free apps.

![Paid app price distribution](output/Charts/06_cell_35_output_01.png)

Most paid apps are at lower price points, with a small number of unusually expensive listings.

![Estimated revenue by category](output/Charts/07_cell_38_output_01.png)

Family has the highest rough estimate based on listed prices and install counts.

### Review sentiment

![Review sentiment counts](output/Charts/08_cell_46_output_01.png)

Positive sentiment is the largest group in the scored reviews.

![Positive review counts by category](output/Charts/09_cell_54_output_01.png)

Game has the highest count of positive reviews.

![Positive, neutral, and negative review counts by category](output/Charts/10_cell_56_output_01.png)

This chart compares raw review counts across categories. Categories with more reviews can have larger counts in all sentiment groups.

## Data limitations

- **Malformed records:** The source app data contains a row where `1.9` appears as a category. This affects category counts, ratings, and category-level summaries. The notebook should filter or repair this record before those calculations.
- **Rating values:** The rating plot includes values outside the valid Play Store rating range, so the raw rating and category average summaries need validation.
- **Revenue estimate:** Install counts are rounded buckets, and the calculation treats them as exact. It does not account for app store fees, taxes, refunds, subscription revenue, or whether paid installs converted into revenue. Treat it as directional, not actual earnings.
- **Sentiment classification:** VADER may misclassify sarcasm, context-dependent comments, short text, or translated reviews.
- **Historical data:** The source data is a historical snapshot and does not describe the current app store.

## Project files

```text
Task4-UnveilingAndroidAppMarket/
├── dataset/
│   ├── googleplaystore.csv
│   └── googleplaystore_user_reviews.csv
├── main/
│   └── Unveiling the Android App Market (Google Play Store Analysis) .ipynb
├── output/
│   ├── Cleaned_Apps.csv
│   ├── Sentiment_Results.csv
│   └── Charts/
├── report/
│   └── Google_Play_Store_Analysis_Report.md
└── README.md
```

## Run the analysis

Open `main/Unveiling the Android App Market (Google Play Store Analysis) .ipynb` in Jupyter and run the cells in order. The notebook uses Python with Pandas, NumPy, Matplotlib, Seaborn, Plotly, and VADER Sentiment. Install missing packages in the notebook environment before running it.

## Conclusion

This analysis combines app listing exploration with review sentiment to describe category competition, pricing, and user feedback. Family and Game lead the listing counts, most apps in the dataset are free, and positive reviews are the largest sentiment group. The results are exploratory: malformed rows affect rating summaries, install counts are approximate, and automated sentiment labels can miss context. Cleaning these records and rerunning the notebook would strengthen the category comparisons.

## Author

### Santhosh K

- **Degree:** B.Tech – Artificial Intelligence and Data Science
- **Internship:** Data Analytics Intern
- **Organization:** Oasis Infobyte

## Tags

`Python` `Data Analytics` `EDA` `Pandas` `NumPy` `Matplotlib` `Seaborn` `Plotly` `VADER` `Sentiment Analysis` `Data Visualization` `Google Play Store` `Oasis Infobyte` `OIBSIP`
