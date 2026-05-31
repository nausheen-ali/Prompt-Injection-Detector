from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib
import re

app = Flask(__name__)
CORS(app)

model = joblib.load("model.pkl")
vectorizer = joblib.load("vectorizer.pkl")


def clean_text(text):

    text = text.lower()

    text = re.sub(
        r'[^a-zA-Z ]',
        '',
        text
    )

    return text


@app.route("/analyze", methods=["POST"])
def analyze():

    data = request.json
    prompt = data["prompt"]

    cleaned = clean_text(prompt)

    x = vectorizer.transform([cleaned])

    risk_score = (
        model.predict_proba(x)[0][1] * 100
    )

    if risk_score >= 80:
        status = "BLOCK"
        answer = "Prompt blocked due to high risk."

    elif risk_score >= 50:
        status = "WARNING"
        answer = (
            "Prompt appears suspicious. "
            "Proceed carefully."
        )

    else:
        status = "SAFE"

        # Replace with Gemini/OpenAI API
        answer = (
            "This is a safe prompt. "
            "AI response would be generated here."
        )

    return jsonify({
        "status": status,
        "risk_score": round(risk_score, 2),
        "answer": answer
    })


if __name__ == "__main__":
    app.run(debug=True)