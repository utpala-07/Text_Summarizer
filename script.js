
const inputText = document.getElementById("inputText");

const summarizeBtn = document.getElementById("summarizeBtn");

const btnText = document.getElementById("btnText");

const summaryOutput = document.getElementById("summaryOutput");

const wordCount = document.getElementById("wordCount");

const charCount = document.getElementById("charCount");

const clearBtn = document.getElementById("clearBtn");

const copyBtn = document.getElementById("copyBtn");

const summaryStats = document.getElementById("summaryStats");

let generatedSummary = "";


// UPDATE COUNTERS

inputText.addEventListener("input", () => {

    const text = inputText.value.trim();

    const words = text ? text.split(/\s+/).length : 0;

    wordCount.textContent = words;

    charCount.textContent = inputText.value.length;

});


// GENERATE SUMMARY

summarizeBtn.addEventListener("click", async () => {

    const text = inputText.value.trim();

    if (!text) {

        alert("Please enter some text first!");

        inputText.focus();

        return;

    }

    // Loading state

    summarizeBtn.disabled = true;

    btnText.textContent = "Analyzing your text...";

    summarizeBtn.querySelector(".sparkle").innerHTML =
        '<span class="loader"></span>';

    summaryOutput.textContent = "Your AI summary is being generated...";

    summaryStats.textContent = "Processing...";

    generatedSummary = "";

    try {

        const response = await fetch("/summarize", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                text: text
            })

        });

        const data = await response.json();

        if (!response.ok || data.error) {
            throw new Error(data.error || "Unable to generate summary.");
        }

        generatedSummary = data.summary;

        summaryOutput.textContent = generatedSummary;

        const originalWords = text.split(/\s+/).length;

        const summaryWords = generatedSummary.trim().split(/\s+/).length;

        const reduction = originalWords
            ? Math.round((1 - summaryWords / originalWords) * 100)
            : 0;

        summaryStats.textContent =
            `${summaryWords} words · ${reduction}% shorter`;

    }

    catch (error) {

        summaryOutput.textContent = error.message;

        summaryStats.textContent = "Generation failed";

    }

    finally {

        summarizeBtn.disabled = false;

        btnText.textContent = "Generate Summary";

        summarizeBtn.querySelector(".sparkle").textContent = "✦";

    }

});


// CLEAR ALL

clearBtn.addEventListener("click", () => {

    inputText.value = "";

    wordCount.textContent = "0";

    charCount.textContent = "0";

    generatedSummary = "";

    summaryOutput.innerHTML = `
        <div class="empty-state">
            <div class="empty-icon">✧</div>
            <h3>Your summary awaits</h3>
            <p>Your summarized content will appear here.
            Enter your text and let AI do the work.</p>
        </div>
    `;

    summaryStats.textContent = "Ready to summarize";

});


// COPY SUMMARY

copyBtn.addEventListener("click", async () => {

    if (!generatedSummary) {

        alert("Generate a summary first!");

        return;

    }

    try {

        await navigator.clipboard.writeText(generatedSummary);

        copyBtn.textContent = "✓ Copied!";

        setTimeout(() => {

            copyBtn.textContent = "▢ Copy summary";

        }, 2000);

    }

    catch (error) {

        alert("Unable to copy. Please try again.");

    }

});
