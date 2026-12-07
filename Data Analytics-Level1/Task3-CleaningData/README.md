# Titanic Dataset Cleaning

This project cleans and validates the Titanic passenger dataset using Python, Pandas, and Jupyter Notebook. The workflow identifies missing values and duplicates, standardizes categorical fields, detects outliers, validates data types, and exports an analysis-ready CSV file.

## Project Structure

```text
Task3-CleaningData/
|-- dataset/
|   `-- Titanic-Dataset(1).csv
|-- main/
|   `-- DATACLEANING.ipynb
|-- output/
|   `-- titanic_cleaned.csv
`-- README.md
```

## Data Cleaning Workflow

The notebook performs the following steps:

1. Loads the raw Titanic dataset.
2. Reports missing values, duplicate rows, data types, unique values, and value ranges.
3. Replaces missing `Age`, `Fare`, and `Embarked` values with median or mode values.
4. Removes `Cabin` when more than 50% of its values are missing.
5. Removes duplicate passenger records.
6. Standardizes `Sex` values to `Male` and `Female`.
7. Converts `Embarked` values to uppercase and removes leading or trailing whitespace.
8. Uses the IQR method to detect outliers in `Age` and `Fare` and visualizes them with box plots.
9. Converts selected columns to appropriate string or numeric types.
10. Validates missing values, duplicates, negative ages, and negative fares.
11. Exports the cleaned dataset as `output/titanic_cleaned.csv`.

The final cleaned dataset is analysis-ready and retains passenger, demographic, ticket, fare, and survival fields while removing the highly incomplete `Cabin` column.

## Requirements

- Python 3
- Jupyter Notebook or VS Code Jupyter support
- Pandas
- NumPy
- Matplotlib
- Seaborn

## Setup

Create a virtual environment and install the required packages:

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install pandas numpy matplotlib seaborn jupyter
```

## How to Run the Notebook

1. Open `main/DATACLEANING.ipynb` in Jupyter Notebook or VS Code.

2. Set the dataset path:

   ```python
   FILE_PATH = r"your_dataset_path/Titanic-Dataset(1).csv"
   ```

3. Execute all notebook cells sequentially.

4. Set the output path:

   ```python
   output_file = r"your_output_path/titanic_cleaned.csv"
   ```

5. Find the cleaned dataset in the specified output folder after execution.

The cleaned output is available at [output/titanic_cleaned.csv](output/titanic_cleaned.csv).

## Output

The cleaned CSV contains standardized values and has the following existing structure:

- `Name`
- `Sex`
- `Age`
- `SibSp`
- `Parch`
- `Embarked`
- `Ticket`
- `Fare`
- `PassengerId`
- `Pclass`
- `Survived`

## Notes

- Missing `Age` values are filled with the median age.
- Missing `Fare` values are filled with the median fare.
- Missing `Embarked` values are filled with the most frequent embarkation value.
- Outliers are detected and reported, not removed by the current workflow.
- `Cabin` is removed because it exceeds the 50% missing-value threshold.

## Conclusion

This project demonstrates the complete process of cleaning and preparing the Titanic dataset for analysis. Missing values, duplicate records, inconsistent categories, incorrect data types, and outliers were identified and handled using Python, Pandas, NumPy, Matplotlib, and Seaborn.

The final output is a clean, consistent, and analysis-ready dataset that can be used for further exploratory data analysis or machine learning tasks.

## Author

**Santhosh K**

- Degree: B.Tech - Artificial Intelligence and Data Science
- Internship: Data Analytics Intern
- Organization: Oasis Infobyte

## Tags

`Python` `DataAnalytics` `EDA` `Pandas` `NumPy` `Matplotlib` `Seaborn` `DataVisualization` `OasisInfobyte` `OIBSIP`
