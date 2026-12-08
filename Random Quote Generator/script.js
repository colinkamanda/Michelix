const btnEl = document.getElementById("btn");
const quoteEl = document.getElementById("quote");
const authorEl = document.getElementById("author");

const urlApi = "https://api.quotable.io/random";

async function getQuote() {
    authorEl.style.display = "none";
    quoteEl.textContent = "Getting quote...";
    btnEl.textContent = "Loading...";
    btnEl.disabled = true;

    try {
        const response = await fetch(urlApi);
        if (!response.ok) throw new Error("Quote service unavailable");
        const data = await response.json();
        if (!data.content) throw new Error("No quote returned");

        quoteEl.textContent = data.content;
        authorEl.textContent = " ~ " + (data.author || "Unknown");
        authorEl.style.display = "block";
    } catch (error) {
        quoteEl.textContent = "Couldn't load a quote. Please try again.";
    } finally {
        btnEl.textContent = "Get Quote";
        btnEl.disabled = false;
    }
}

btnEl.addEventListener("click", getQuote);