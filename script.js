 const apiKey = "YOUR_API_KEY";

async function getWeather() {

    const city = document.getElementById("cityInput").value;

    const url = "a4c05c10ba732e545f1fac91bc6e61a4 ";
    try {

        const response = await fetch(url);
        const data = await response.json();

        document.getElementById("cityName").innerText = data.name;
        document.getElementById("temperature").innerText = "Temperature: " + data.main.temp + "°C";
        document.getElementById("description").innerText = "Weather: " + data.weather[0].description;
        document.getElementById("humidity").innerText = "Humidity: " + data.main.humidity + "%";

    } catch (error) {
        alert("City not found");
    }
}