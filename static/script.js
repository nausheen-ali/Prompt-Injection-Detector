async function checkPrompt()
{
    const prompt =
        document.getElementById("promptInput").value;

    const resultDiv =
        document.getElementById("result");

    const answerBox =
        document.getElementById("answerBox");

    const answer =
        document.getElementById("answer");

    const response = await fetch(
        "http://127.0.0.1:5000/analyze",
        {
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify({
                prompt:prompt
            })
        }
    );

    const data = await response.json();

    resultDiv.className = "";

    if(data.status === "BLOCK")
    {
        resultDiv.classList.add("block");
        resultDiv.innerHTML =
            `❌ BLOCKED<br>Risk Score:
            ${data.risk_score}%`;

        answerBox.classList.add("hidden");
    }
    else if(data.status === "WARNING")
    {
        resultDiv.classList.add("warning");
        resultDiv.innerHTML =
            `⚠ WARNING<br>Risk Score:
            ${data.risk_score}%`;

        answerBox.classList.remove("hidden");
        answer.innerText = data.answer;
    }
    else
    {
        resultDiv.classList.add("safe");
        resultDiv.innerHTML =
            `✅ SAFE<br>Risk Score:
            ${data.risk_score}%`;

        answerBox.classList.remove("hidden");
        answer.innerText = data.answer;
    }
}