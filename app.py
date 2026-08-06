from flask import Flask, render_template, request, jsonify
from sentiment.predictor import analyze_sentiment
from database.mongo import save_result

app = Flask(__name__)


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/analyze", methods=["POST"])
def analyze():
    data = request.get_json()

    if not data:
        return jsonify({"error": "No data received"}), 400

    text = data.get("text", "")

    if text.strip() == "":
        return jsonify({"error": "Please enter some text"}), 400

    result = analyze_sentiment(text)

    print("\n===== RESULT =====")
    print(result)
    print(type(result))
    print("==================\n")

    save_result(result)

    return jsonify(result)

@app.route("/history")
def history():

    history = collection.find().sort("_id", -1).limit(20)

    return jsonify([
        {
            "text": item["text"],
            "sentiment": item["sentiment"],
            "confidence": item["confidence"]
        }
        for item in history
    ])

if __name__ == "__main__":
    app.run(debug=True)