# Google Play Store Analysis

## Project overview

This project explores Google Play Store app listings and user reviews to understand the app market, app ratings, pricing, installs, and customer sentiment. The analysis was completed in Python with Pandas, NumPy, Matplotlib, Seaborn, Plotly, and VADER.

## Work completed

1. Loaded the app listing and review datasets and inspected their columns and missing values.
2. Removed duplicate app listings and prepared fields used in the analysis, including app size, installs, price, and rating.
3. Compared app counts across categories, rating patterns, app size and installs, and free versus paid pricing.
4. Estimated category revenue using listed price multiplied by reported installs.
5. Removed duplicate or empty review text, scored the remaining reviews with VADER, and grouped them into positive, neutral, and negative sentiment.
6. Joined app categories to review sentiment to compare feedback across categories.
7. Created charts to make the main comparisons easier to read.

## Main findings

- The cleaned app listings contain **10,358 rows** across **34 category labels**. **FAMILY** has the most listings (1,943), followed by **GAME** (1,121) and **TOOLS** (843).
- Most listed apps are free: the cleaned file contains 9,592 free and 765 paid listings, plus one malformed row with an invalid app type. Treat the free-versus-paid comparison as approximate until that row is removed.
- **FAMILY** has the largest estimated revenue in the notebook, about **$185.8 million**, followed by **LIFESTYLE** at about **$57.6 million** and **GAME** at about **$41.0 million**. These are rough estimates based on installs multiplied by listed price; they are not verified sales or developer earnings.
- After removing duplicate and empty review text, **29,692 reviews** were scored. **20,197 (68.0%)** were positive, **5,866 (19.8%)** negative, and **3,629 (12.2%)** neutral.
- **GAME** has the largest number of positive reviews (3,171) and also the largest number of negative reviews (913). Its review volume is high, so counts alone do not mean it has the worst satisfaction rate.

## Visual results

### Category mix, ratings, and app reach

![App counts by category](../output/Charts/01_cell_23_output_01.png)

*Family and Game have the largest listing counts. The malformed `1.9` label at the bottom is a data issue, not an app category.*

![App rating distribution](../output/Charts/02_cell_26_output_01.png)

*Most ratings cluster around four stars. The extreme values visible at the far right come from invalid data and should be cleaned before final rating summaries.*

![Average ratings by category](../output/Charts/03_cell_28_output_01.png)

*The `1.9` category has an impossible average rating, confirming that malformed rows affect category results.*

![App size compared with installs](../output/Charts/04_cell_30_output_01.png)

*The scatter plot compares app size and installs. The spread suggests app size alone does not explain an app’s reach.*

### Pricing and market patterns

![Free and paid app comparison](../output/Charts/05_cell_34_output_01.png)

*The app store listing mix is strongly weighted toward free apps.*

![Paid app price distribution](../output/Charts/06_cell_35_output_01.png)

*Paid app prices are unevenly distributed, with a small number of unusually expensive listings.*

![Estimated revenue by category](../output/Charts/07_cell_38_output_01.png)

*Family leads the rough revenue estimate by a wide margin.*

### Reviews and sentiment

![Review sentiment overview](../output/Charts/08_cell_46_output_01.png)

*Positive reviews form the largest sentiment group in the scored review set.*

![Category sentiment comparison](../output/Charts/10_cell_56_output_01.png)

*This chart compares sentiment counts by category. Categories with more reviews can have higher counts in every sentiment group.*

## Data notes and limitations

- The source dataset includes malformed records. In particular, the notebook’s highest-average-rating summary returns the label `1.9`, which is not a valid app category. I excluded that result from the findings rather than presenting it as a real category. The notebook should be updated to clean or filter this row before calculating category-level ratings.
- Install figures are reported in broad buckets in the source data, and the revenue calculation treats them as exact. Revenue figures should therefore be read as directional estimates only.
- Review sentiment is an automated text classification. Sarcasm, context, language quality, and short comments can lead to incorrect labels.
- The dataset reflects a historical snapshot, so it may not represent the current Play Store.

## Conclusion

The analysis shows a crowded market led by the Family and Game categories, a strong preference for free apps, and generally positive sentiment among the reviews that could be analyzed. The category charts and review comparisons can help identify areas for further investigation, while malformed rows and approximate install counts mean the results should be treated as exploratory rather than definitive business measurements.

## Project files

- [Analysis notebook](../main/Unveiling%20the%20Android%20App%20Market%20(Google%20Play%20Store%20Analysis)%20.ipynb)
- [Cleaned app listings](../output/Cleaned_Apps.csv)
- [Sentiment results](../output/Sentiment_Results.csv)
- [Charts folder](../output/Charts/)
