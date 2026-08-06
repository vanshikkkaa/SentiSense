# 💖 SentiSense

Welcome to **SentiSense**! 👋

Ever wondered what emotion hides behind a review? 🤔

**SentiSense** is an AI-powered web application that reads text and predicts whether it's **Positive 😊**, **Neutral 😐**, or **Negative 😔** using Natural Language Processing (NLP).

Simply type your review, click **Analyze Sentiment**, and let AI do the rest! ✨

---

## ✨ Features

- 🤖 AI-powered sentiment analysis
- 😊 Detects Positive, Neutral & Negative emotions
- 📊 Displays confidence score
- 💝 Interactive Emotion Meter
- 💾 Automatically stores results in MongoDB
- 📱 Clean, responsive, and user-friendly interface
- ⚡ Fast sentiment prediction using Hugging Face Transformers

---

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| 🐍 Python | Backend |
| 🌐 Flask | Web Framework |
| 🤗 Hugging Face Transformers | AI Model |
| 🧠 NLP | Sentiment Analysis |
| 🍃 MongoDB | Database |
| 🎨 HTML5 | Frontend |
| 💅 CSS3 | Styling |
| ⚡ JavaScript | Client-side Logic |
| 🅱️ Bootstrap 5 | Responsive UI |

---

## 📂 Project Structure

```text
SentiSense/
│
├── app.py
├── config.py
├── requirements.txt
├── .env
│
├── database/
│
├── sentiment/
│
├── templates/
│   └── index.html
│
├── static/
│   ├── css/
│   │   └── style.css
│   └── js/
│       └── script.js
│
└── README.md
```

---

## 🚀 Getting Started

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/your-username/SentiSense.git
```

### 2️⃣ Move into the Project Folder

```bash
cd SentiSense
```

### 3️⃣ Create a Virtual Environment

```bash
python -m venv .venv
```

## Environment Variables

Create a `.env` file in the project root and add:

```env
MONGO_URI=mongodb://localhost:27017/
DATABASE_NAME=sentiment_db
COLLECTION_NAME=reviews


### 4️⃣ Activate the Virtual Environment

**Windows**

```bash
.venv\Scripts\activate
```

**Mac/Linux**

```bash
source .venv/bin/activate
```

### 5️⃣ Install Dependencies

```bash
pip install -r requirements.txt
```

### 6️⃣ Make Sure MongoDB is Running

Start your local MongoDB server before running the project.

### 7️⃣ Run the Application

```bash
python app.py
```

Open your browser and visit:

```
http://127.0.0.1:5000
```

---

## 🎯 How It Works

1. ✍️ Enter a review or sentence.
2. 🔍 Click **Analyze Sentiment**.
3. 🤖 AI analyzes the text.
4. 😊😐😔 The predicted sentiment is displayed.
5. 📊 Confidence score and Emotion Meter are updated.
6. 💾 The result is automatically saved to MongoDB.

---

## 🧪 Try These Examples

### 😊 Positive

> I absolutely love this phone! The camera quality is fantastic.

### 😐 Neutral

> The package arrived yesterday and works as expected.

### 😔 Negative

> This is the worst purchase I've ever made.

---

## 🌟 Future Enhancements

- 📊 Analytics Dashboard
- 📁 CSV File Analysis
- 📄 PDF Report Generation
- 📈 Sentiment Charts
- 🌙 Dark Mode
- ☁️ Cloud Deployment

---

## 🤝 Contributing

Contributions, ideas, and suggestions are always welcome!

Feel free to fork the repository and submit a pull request.

---

## 👩‍💻 Author

**Vanshika Jain**

If you enjoyed this project, consider giving it a ⭐ on GitHub.

Happy Coding! 💜🚀
