import pandas as pd
from sklearn.ensemble import RandomForestClassifier
import joblib

# --- 1. Load Data ---
try:
    # Load the historical fire data from the CSV file
    data = pd.read_csv('historical_fire_data.csv')
except FileNotFoundError:
    print("Error: 'historical_fire_data.csv' not found.")
    print("Please make sure the CSV file is in the 'backend' directory before running this script.")
    exit()

# --- 2. Preprocess Data ---
# Convert the categorical 'vegetation' column into numerical format using one-hot encoding.
# This is necessary because ML models can only process numbers.
# drop_first=True avoids multicollinearity by removing the first category (e.g., 'broadleaf').
data_encoded = pd.get_dummies(data, columns=['vegetation'], drop_first=True)

# --- 3. Define Features and Target ---
# 'X' contains all the feature columns the model will learn from.
# We exclude the 'target' column, as that's what we want to predict.
X = data_encoded.drop('target', axis=1)

# 'y' is the target variable (0 for no fire, 1 for fire).
y = data_encoded['target']

# --- 4. Train the Model ---
# Initialize the RandomForestClassifier.
# n_estimators=100 means it will build 100 decision trees.
# random_state=42 ensures that the results are reproducible.
model = RandomForestClassifier(n_estimators=100, random_state=42)

# Train the model on the feature data (X) and the target data (y).
model.fit(X, y)

# --- 5. Save the Model ---
# Save the trained model to a file named 'model.pkl'.
# This allows our Flask application to load and use it for predictions without retraining every time.
joblib.dump(model, 'model.pkl')
joblib.dump(X.columns, 'model_columns.pkl') # Save the column order

print("Model trained successfully and saved as model.pkl")
