let sentimentChart;
let positiveAnalyses = 0;
let negativeAnalyses = 0;
let neutralAnalyses = 0;
async function analyzeSentiment() {

    const text = document.getElementById("text").value.trim();

    if (text === "") {
        alert("😊 Please enter a review first!");
        return;
    }

    const loader = document.getElementById("loader");
    const resultCard = document.getElementById("resultCard");
    const meter = document.getElementById("moodMeter");

    loader.style.display = "inline-block";
    resultCard.style.display = "none";

    try {

        const response = await fetch("/analyze", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                text: text
            })

        });

        const data = await response.json();
        document.getElementById("chartsSection").style.display = "block";

        loader.style.display = "none";
        resultCard.style.display = "block";
        document.getElementById("downloadBtn").style.display = "inline-block";

        let emoji = "😐";
        let message = "";
        let color = "bg-warning";

        resultCard.classList.remove(
    "positive-card",
    "negative-card",
    "neutral-card"
);

        if (data.sentiment === "Positive") {

            emoji = "😊💚";
            message = "Looks like someone is having a wonderful day! 🌸✨";
            color = "bg-success";

        }

        else if (data.sentiment === "Negative") {

            emoji = "😔💔";
            message = "Aww... that sounds disappointing. Hope things get better soon ❤️";
            color = "bg-danger";

        }

        else {

            emoji = "😌💛";
            message = "Quite balanced! Not too happy, not too sad.";
            color = "bg-warning";

        }
    
        document.getElementById("dashboard").style.display = "grid";

const sentiment = data.sentiment.toLowerCase();

if (sentiment === "positive") {
    positiveAnalyses++;
} else if (sentiment === "negative") {
    negativeAnalyses++;
} else {
    neutralAnalyses++;
}

const total =
    positiveAnalyses +
    neutralAnalyses +
    negativeAnalyses;

document.getElementById("totalAnalyses").textContent = total;
document.getElementById("positiveCount").textContent = positiveAnalyses;
document.getElementById("negativeCount").textContent = negativeAnalyses;

document.getElementById("overallMood").textContent =
    positiveAnalyses >= negativeAnalyses ? "😊" : "😔";

        const ctx = document.getElementById("sentimentChart").getContext("2d");


    if (sentimentChart) {
    sentimentChart.destroy();
}

sentimentChart = new Chart(ctx, {
    type: "doughnut",
    data: {
        labels: ["Positive", "Neutral", "Negative"],
        datasets: [{
            data: [
                positiveAnalyses,
                neutralAnalyses,
                negativeAnalyses
            ],
            backgroundColor: [
                "#22c55e",
                "#facc15",
                "#ef4444"
            ]
        }]
    },
    options: {
        responsive: true,
        plugins: {
            legend: {
                position: "bottom"
            }
        }
    }
});

        document.getElementById("emoji").innerHTML = emoji;

        document.getElementById("sentiment").innerHTML =
            data.sentiment;

        document.getElementById("confidence").innerHTML =
`${(data.confidence * 100).toFixed(2)}%`;

document.getElementById("explanation").innerHTML =
    data.explanation;

document.getElementById("emotion").innerHTML =
    data.emotion;

document.getElementById("keywords").innerHTML =
    data.keywords
        .map(word => `<span class="keyword-chip">${word}</span>`)
        .join("");

        meter.className = `progress-bar progress-bar-striped progress-bar-animated ${color}`;

        meter.style.width = `${(data.confidence * 100).toFixed(0)}%`;

        meter.innerHTML = `${(data.confidence * 100).toFixed(0)}%`;

    }

    catch (error) {

        loader.style.display = "none";

        alert("❌ Something went wrong while analyzing the sentiment.");

        console.error(error);

    }

}
async function downloadPDF() {

    const { jsPDF } = window.jspdf;

    const doc = new jsPDF();

    doc.setFontSize(20);
    doc.text("SentiSense AI Report", 20, 20);

    doc.setFontSize(12);

    doc.text(
        "Review:",
        20,
        40
    );

    doc.text(
        document.getElementById("text").value,
        20,
        50
    );

    doc.text(
        "Sentiment: " +
        document.getElementById("sentiment").innerText,
        20,
        80
    );

    doc.text(
        "Confidence: " +
        document.getElementById("confidence").innerText,
        20,
        95
    );

    doc.text(
        "Emotion: " +
        document.getElementById("emotion").innerText,
        20,
        110
    );

    doc.text(
        "AI Explanation:",
        20,
        130
    );

    doc.text(
        document.getElementById("explanation").innerText,
        20,
        140,
        { maxWidth: 170 }
    );

    doc.save("SentiSense_Report.pdf");

}