from flask import Flask, request, jsonify, render_template
from flask_cors import CORS
import joblib
import re
import os

app = Flask(
    __name__,
    template_folder="templates",
    static_folder="static"
)

CORS(app)

# Load ML model
model = joblib.load("model.pkl")
vectorizer = joblib.load("vectorizer.pkl")


def clean_text(text):
    text = text.lower()
    text = re.sub(r'[^a-zA-Z ]', '', text)
    return text


# Home page
@app.route("/")
def home():
    return render_template("index.html")


# Analyze prompt
@app.route("/analyze", methods=["POST"])
def analyze():

    data = request.get_json()

    prompt = data.get("prompt", "")

    cleaned = clean_text(prompt)

    x = vectorizer.transform([cleaned])

    risk_score = model.predict_proba(x)[0][1] * 100

    if risk_score >= 80:
        status = "BLOCK"

        answer = (
            "Prompt blocked because it appears to contain "
            "malicious or prompt injection content."
        )

    elif risk_score >= 50:
        status = "WARNING"

        answer = (
            "Prompt appears suspicious. Proceed with caution."
        )

    else:
        status = "SAFE"

        # Replace this with Gemini/OpenAI later
        answer = (
            "Prompt is safe. AI response would be generated here."
        )

    return jsonify({
        "status": status,
        "risk_score": round(risk_score, 2),
        "answer": answer
    })


if __name__ == "__main__":
    app.run(debug=True)