const inputEl = document.getElementById("input");
const infoTextEl = document.getElementById("info-text");
const meaningContainerEl = document.getElementById("meaning-container");
const titleEl = document.getElementById("title");
const meaningEl = document.getElementById("Meaning");
const audioEl = document.getElementById("audio");

async function fetchApi(word) {
    const cleanWord = word.trim();
    if (!cleanWord) return;

    meaningContainerEl.style.display = "none";
    infoTextEl.textContent = `Searching for "${cleanWord}"...`;
    infoTextEl.style.display = "block";

    try {
        const url = `https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(cleanWord)}`;
        const response = await fetch(url);
        const result = await response.json();

        if (!response.ok || !Array.isArray(result) || !result.length) {
            throw new Error(result && result.message ? result.message : "Word not found");
        }

        const entry = result[0];
        const definition = entry.meanings?.[0]?.definitions?.[0]?.definition;
        if (!definition) throw new Error("No definition was provided");

        titleEl.textContent = entry.word || cleanWord;
        meaningEl.textContent = definition;

        const audio = entry.phonetics?.find(item => item.audio)?.audio;
        if (audio) {
            audioEl.src = audio;
            audioEl.style.display = "block";
        } else {
            audioEl.removeAttribute("src");
            audioEl.style.display = "none";
        }

        meaningContainerEl.style.display = "block";
        infoTextEl.style.display = "none";
    } catch (error) {
        infoTextEl.textContent = error.message === "Failed to fetch"
            ? "Network error. Check your connection and try again."
            : "That word couldn't be found. Check the spelling and try again.";
        infoTextEl.style.display = "block";
    }
}

inputEl.addEventListener("keyup", event => {
    if (event.key === "Enter") fetchApi(event.target.value);
});