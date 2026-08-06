from transformers import pipeline
from config import Config

# Load the model only once when the application starts
try:
    classifier = pipeline(
        "sentiment-analysis",
        model=Config.MODEL_NAME
    )
    print("✅ Hugging Face model loaded successfully.")
except Exception as e:
    print(f"❌ Error loading model: {e}")
    classifier = None


def analyze_sentiment(text):
    """
    Analyze the sentiment of the input text.

    Returns:
    {
        "text": "...",
        "sentiment": "...",
        "confidence": 0.98
    }
    """

    if classifier is None:
        return {
            "text": text,
            "sentiment": "Model Error",
            "confidence": 0.0
        }

    try:
        result = classifier(text)[0]

        label = result["label"]
        confidence = round(float(result["score"]), 4)

        # Convert model labels to user-friendly labels
        if label.upper() == "POSITIVE":
            sentiment = "Positive"

        elif label.upper() == "NEGATIVE":
            sentiment = "Negative"

        else:
            sentiment = "Neutral"

        return {
            "text": text,
            "sentiment": sentiment,
            "confidence": confidence
        }

    except Exception as e:
        return {
            "text": text,
            "sentiment": "Error",
            "confidence": 0.0,
            "message": str(e)
        }