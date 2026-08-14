from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib

app = Flask(__name__)
CORS(app, resources={r"/predict": {"origins": "http://localhost:3000"}})

model = joblib.load("polynomial_sales_model.pkl")


@app.route("/predict", methods=["POST"])
def predict():
    data = request.json

    tv = float(data["tv"])
    radio = float(data["radio"])
    newspaper = float(data["newspaper"])

    prediction = model.predict([[tv, radio, newspaper]])

    return jsonify({
        "prediction": float(prediction[0])
    })


if __name__ == "__main__":
    app.run(port=5000, debug=True)