const btnEl = document.getElementById("btn");
const imgEl = document.querySelector(".img");
const imageContainerEl = document.querySelector(".image-container");
const apiUrl = "https://randomfox.ca/floof/";

async function getImage() {
    btnEl.textContent = "Loading...";
    btnEl.disabled = true;
    imgEl.alt = "Loading a fox image";

    try {
        const response = await fetch(apiUrl);
        if (!response.ok) throw new Error("Image service unavailable");
        const data = await response.json();
        if (!data.image) throw new Error("No image returned");

        imgEl.src = data.image;
        imgEl.alt = "Random fox";
        imageContainerEl.style.display = "block";
    } catch (error) {
        imgEl.alt = "Fox image could not be loaded";
        btnEl.textContent = "Try Again";
    } finally {
        btnEl.disabled = false;
        if (btnEl.textContent === "Loading...") btnEl.textContent = "Get fox";
    }
}

btnEl.addEventListener("click", getImage);