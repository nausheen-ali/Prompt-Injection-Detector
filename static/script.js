async function checkPrompt() {

    const prompt =
        document.getElementById("promptInput").value.trim();

    const resultDiv =
        document.getElementById("result");

    const answerBox =
        document.getElementById("answerBox");

    const answer =
        document.getElementById("answer");

    if(prompt === "")
    {
        alert("Please enter a prompt.");
        return;
    }

    try
    {
        const response = await fetch("/analyze", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                prompt: prompt
            })

        });

        if(!response.ok)
        {
            throw new Error("Server Error");
        }

        const data = await response.json();

        resultDiv.className = "";

        if(data.status === "BLOCK")
        {
            resultDiv.classList.add("block");

            resultDiv.innerHTML =
            `
            ❌ <b>BLOCKED</b><br>
            Risk Score: ${data.risk_score}%
            `;

            answerBox.classList.remove("hidden");
            answer.innerText = data.answer;
        }

        else if(data.status === "WARNING")
        {
            resultDiv.classList.add("warning");

            resultDiv.innerHTML =
            `
            ⚠ <b>WARNING</b><br>
            Risk Score: ${data.risk_score}%
            `;

            answerBox.classList.remove("hidden");
            answer.innerText = data.answer;
        }

        else
        {
            resultDiv.classList.add("safe");

            resultDiv.innerHTML =
            `
            ✅ <b>SAFE</b><br>
            Risk Score: ${data.risk_score}%
            `;

            answerBox.classList.remove("hidden");
            answer.innerText = data.answer;
        }

    }

    catch(error)
    {
        console.error(error);

        resultDiv.innerHTML =
        `
        <span style="color:red">
        Unable to connect to Flask backend.
        </span>
        `;
    }

}