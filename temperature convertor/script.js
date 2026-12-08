const celsiusEl = document.getElementById("celsuis");
const fahrenheitEl = document.getElementById("farenheit");
const kelvinEl = document.getElementById("kelvin");

function convertemp(event) {
    const currentTemp = Number(event.target.value);
    if (event.target.value.trim() === "" || !Number.isFinite(currentTemp)) {
        celsiusEl.value = "";
        fahrenheitEl.value = "";
        kelvinEl.value = "";
        return;
    }

    switch (event.target.name) {
        case "celsuis":
            fahrenheitEl.value = (currentTemp * 9 / 5 + 32).toFixed(2);
            kelvinEl.value = (currentTemp + 273.15).toFixed(2);
            break;
        case "farenheit":
            celsiusEl.value = ((currentTemp - 32) * 5 / 9).toFixed(2);
            kelvinEl.value = ((currentTemp - 32) * 5 / 9 + 273.15).toFixed(2);
            break;
        case "kelvin":
            celsiusEl.value = (currentTemp - 273.15).toFixed(2);
            fahrenheitEl.value = ((currentTemp - 273.15) * 9 / 5 + 32).toFixed(2);
            break;
        default:
            break;
    }
}