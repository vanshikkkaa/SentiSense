import os

class Config:
    MODEL_NAME = "distilbert-base-uncased-finetuned-sst-2-english"

    MONGO_URI = "mongodb://localhost:27017/"

    DATABASE_NAME = "sentiment_db"

    COLLECTION_NAME = "reviews"

    SECRET_KEY = "my_secret_key"

    UPLOAD_FOLDER = os.path.join(os.getcwd(), "uploads")