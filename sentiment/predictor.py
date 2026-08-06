from transformers import pipeline
from config import Config
import re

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

def extract_keywords(text):

    words = re.findall(r"\b[a-zA-Z]{4,}\b", text.lower())

    stop_words = {
        "this","that","with","have","were","they","their",
        "there","about","would","could","should","really",
        "very","been","from","into","just","than","your",
        "what","when","where","which","because","after"
    }

    keywords = []

    for word in words:

        if word not in stop_words:

            keywords.append(word)

    return list(dict.fromkeys(keywords[:5]))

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

        if sentiment == "Positive":
            emotion = "😍 Happy"

        elif sentiment == "Negative":
            emotion = "😔 Disappointed"

        else:
            emotion = "😐 Neutral"

        if sentiment == "Positive":

            explanation = (
                "This review expresses strong customer satisfaction "
                "using positive language and enthusiastic wording."
            )

        elif sentiment == "Negative":

            explanation = (
                "This review reflects dissatisfaction or frustration "
                "through negative wording and criticism."
            )

        else:

            explanation = (
                "This review contains a balanced opinion without a strong "
                "positive or negative sentiment."
            )

        return {

    "text": text,
    "sentiment": sentiment,
    "confidence": confidence,
    "emotion": emotion,
    "explanation": explanation,
    "keywords": extract_keywords(text)

}

    except Exception as e:
        return {
            "text": text,
            "sentiment": "Error",
            "confidence": 0.0,
            "message": str(e)
        }