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

        loader.style.display = "none";
        resultCard.style.display = "block";

        let emoji = "😐";
        let message = "";
        let color = "bg-warning";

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

        document.getElementById("emoji").innerHTML = emoji;

        document.getElementById("sentiment").innerHTML =
            data.sentiment;

        document.getElementById("confidence").innerHTML =
            `<strong>Confidence:</strong> ${(data.confidence * 100).toFixed(2)}% <br><br>
             <em>${message}</em>`;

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