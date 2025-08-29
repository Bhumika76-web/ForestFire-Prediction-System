from flask import Flask, jsonify, request
from flask_cors import CORS
import requests
import joblib
import pandas as pd
import os
from sendgrid import SendGridAPIClient
from sendgrid.helpers.mail import Mail

# Initialize the Flask application
app = Flask(__name__)
CORS(app)

# --- Load the trained model and column names ---
try:
    model = joblib.load('model.pkl')
    model_columns = joblib.load('model_columns.pkl')
    print("ML model and columns loaded successfully.")
except FileNotFoundError:
    print("Error: model.pkl or model_columns.pkl not found. Please run train_model.py first.")
    model = None
    model_columns = None

# --- Configuration ---
# It's best practice to use environment variables for sensitive data like API keys.
# You can set this in your terminal before running flask:
# For Windows: set SENDGRID_API_KEY='YOUR_KEY'
# For macOS/Linux: export SENDGRID_API_KEY='YOUR_KEY'
SENDGRID_API_KEY = os.environ.get('SENDGRID_API_KEY')
SENDER_EMAIL = os.getenv('SENDGRID_SENDER_EMAIL') # IMPORTANT: Replace with your verified SendGrid sender email

# In-memory database to store subscriber emails (for this example)
subscribers = set()

# --- Helper Function for Sending Emails ---
def send_alert_email(recipient_email, high_risk_zones):
    """Sends a high-risk fire alert email using SendGrid."""
    if not SENDGRID_API_KEY or not SENDER_EMAIL:
        print("ERROR: SendGrid API Key or Sender Email is not configured.")
        return

    # Create the email content
    zone_list = ", ".join([zone['id'] for zone in high_risk_zones[:5]]) # List top 5 zones
    subject = f"High Fire Risk Alert for Uttarakhand Forest Area"
    html_content = f"""
    <html>
    <body>
        <h2>Forest Fire Alert!</h2>
        <p>Our Decision Support System has detected a <strong>HIGH or VERY HIGH</strong> fire risk in the following zones:</p>
        <h3><strong>{zone_list}</strong></h3>
        <p>Current conditions indicate an elevated probability of a forest fire. Please take necessary precautions and dispatch patrol units to these priority areas.</p>
        <p>This is an automated alert.</p>
    </body>
    </html>
    """
    message = Mail(
        from_email=SENDER_EMAIL,
        to_emails=recipient_email,
        subject=subject,
        html_content=html_content
    )
    try:
        sg = SendGridAPIClient(SENDGRID_API_KEY)
        response = sg.send(message)
        print(f"Email sent to {recipient_email}, Status Code: {response.status_code}")
    except Exception as e:
        print(f"Error sending email: {e}")


# --- API Endpoints ---

@app.route('/weather', methods=['GET'])
def get_weather():
    """Fetches real-time weather data from the OpenWeatherMap API."""
    api_key = os.getenv("OPENWEATHER_API_KEY") # Open Weather Api Key
    city = 'Dehradun'
    country = 'IN'
    url = f'https://api.openweathermap.org/data/2.5/weather?q={city},{country}&units=metric&appid={api_key}'
    try:
        response = requests.get(url)
        response.raise_for_status()
        return jsonify(response.json())
    except requests.exceptions.RequestException as e:
        return jsonify({"error": "Could not fetch weather data"}), 500

@app.route('/subscribe', methods=['POST'])
def subscribe():
    """Adds a user's email to the notification list."""
    data = request.get_json()
    email = data.get('email')
    if email and email not in subscribers:
        subscribers.add(email)
        print(f"New subscriber added: {email}. Total subscribers: {len(subscribers)}")
        return jsonify({"message": f"Successfully subscribed {email} to alerts."}), 200
    elif email in subscribers:
        return jsonify({"message": "Email is already subscribed."}), 200
    else:
        return jsonify({"error": "Invalid email provided."}), 400


@app.route('/predict', methods=['POST'])
def predict_risk():
    """Predicts fire risk and sends alerts if necessary."""
    if not model:
        return jsonify({"error": "ML model not loaded"}), 500

    request_data = request.get_json()
    conditions = request_data.get('conditions')
    map_cells = request_data.get('mapData')

    if not conditions or not map_cells:
        return jsonify({"error": "Missing data"}), 400

    df = pd.DataFrame(map_cells)
    df['temp'] = conditions.get('temp')
    df['humidity'] = conditions.get('humidity')
    df['wind'] = conditions.get('wind')
    df_encoded = pd.get_dummies(df, columns=['vegetation'])
    df_aligned = df_encoded.reindex(columns=model_columns, fill_value=0)

    try:
        predictions = model.predict_proba(df_aligned)[:, 1]
        risk_scores = [round(p * 100) for p in predictions]

        # --- NEW: Alerting Logic ---
        high_risk_zones = []
        for i, score in enumerate(risk_scores):
            if score > 80: # Trigger alert for "Very High" risk
                high_risk_zones.append({'id': map_cells[i]['id'], 'score': score})
        
        if high_risk_zones and subscribers:
            print(f"High risk detected! Sending alerts to {len(subscribers)} subscribers.")
            for email in subscribers:
                send_alert_email(email, high_risk_zones)
        # --- End of Alerting Logic ---

        return jsonify({"riskScores": risk_scores})

    except Exception as e:
        print(f"Error during prediction: {e}")
        return jsonify({"error": "Failed to make predictions"}), 500

if __name__ == '__main__':
    app.run(debug=True)