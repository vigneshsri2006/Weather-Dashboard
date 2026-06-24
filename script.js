console.log("Script Loaded");

async function getWeather() {

    const city = document.getElementById("city").value.trim();

    if (city === "") {
        document.getElementById("weatherResult").innerHTML =
            "<p>Please enter a city name</p>";
        return;
    }

    const apiKey = "8453b64c47a31659e730b8b7a9e27a65";

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {

        const response = await fetch(url);
        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message);
        }

        document.getElementById("weatherResult").innerHTML = `
            <h2>${data.name}</h2>
            <p>🌡 Temperature: ${data.main.temp} °C</p>
            <p>💧 Humidity: ${data.main.humidity}%</p>
            <p>💨 Wind Speed: ${data.wind.speed} m/s</p>
            <p>☁ Weather: ${data.weather[0].description}</p>
        `;

    } catch (error) {

        document.getElementById("weatherResult").innerHTML =
            `<p>Error: ${error.message}</p>`;
    }
}