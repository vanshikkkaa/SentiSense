from pymongo import MongoClient
from config import Config

client = None
db = None
collection = None

try:
    client = MongoClient(Config.MONGO_URI, serverSelectionTimeoutMS=3000)

    # Test connection
    client.server_info()

    db = client[Config.DATABASE_NAME]

    collection = db[Config.COLLECTION_NAME]

    print("✅ Connected to MongoDB")

except Exception as e:
    print("⚠ MongoDB not connected.")
    print(e)


def save_result(result):
    if collection is None:
        print("❌ Collection is None")
        return

    response = collection.insert_one(result.copy())

    print("✅ Saved successfully!")
    print("Inserted ID:", response.inserted_id)

def get_all_results():

    if collection is None:
        return []

    return list(collection.find({}, {"_id": 0}))


def get_statistics():

    if collection is None:

        return {
            "positive": 0,
            "negative": 0,
            "neutral": 0,
            "total": 0
        }

    positive = collection.count_documents({"sentiment": "Positive"})
    negative = collection.count_documents({"sentiment": "Negative"})
    neutral = collection.count_documents({"sentiment": "Neutral"})

    return {
        "positive": positive,
        "negative": negative,
        "neutral": neutral,
        "total": positive + negative + neutral
    }