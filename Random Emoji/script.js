const btnEl = document.getElementById("btn");
const emojiNameEl = document.getElementById("emoji-name");
const emoji = [];
const urlApi = "https://emoji-api.com/emojis?access_key=41c966a8a3c0921f5be4ae21508fcd8c9a0ff343";

async function getEmoji() {
    btnEl.disabled = true;
    btnEl.textContent = "Loading...";
    try {
        const response = await fetch(urlApi);
        if (!response.ok) throw new Error("Emoji service unavailable");
        const data = await response.json();
        if (!Array.isArray(data) || data.length === 0) throw new Error("No emojis returned");

        emoji.splice(0, emoji.length, ...data
            .filter(item => item && item.character)
            .map(item => ({
                emojiName: item.character,
                emojiCode: item.unicodeName || "Random emoji"
            })));

        if (!emoji.length) throw new Error("No usable emojis returned");
        btnEl.textContent = "Get Emoji";
    } catch (error) {
        emojiNameEl.textContent = "Could not load emojis. Please try again.";
        btnEl.textContent = "Retry";
    } finally {
        btnEl.disabled = false;
    }
}

btnEl.addEventListener("click", async () => {
    if (!emoji.length) {
        await getEmoji();
        return;
    }
    const item = emoji[Math.floor(Math.random() * emoji.length)];
    btnEl.textContent = item.emojiName;
    emojiNameEl.textContent = item.emojiCode;
});

getEmoji();