async function getWeather() {
    const city = document.getElementById("cityInput").value;
    const resultDiv = document.getElementById("weatherResult");

    if (city === "") {
        resultDiv.innerHTML = "Please enter a city name!";
        return;
    }

    const apiKey = "020d9bde6f78bc7b20819918e5ed541c";
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        if (data.cod === "404") {
            resultDiv.innerHTML = "City not found!";
            return;
        }

        // Convert sunrise and sunset from UNIX timestamp to local time
        const sunrise = new Date(data.sys.sunrise * 1000).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
        const sunset = new Date(data.sys.sunset * 1000).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});

        // Weather image based on condition (example GIF for demo)
        let weatherImg = "https://i.pinimg.com/originals/c9/8c/1e/c98c1eae5bdebd49e3b617ad31cbf198.gif";

        const weatherHTML = `
            <h3>${data.name}, ${data.sys.country}</h3>
            <img src="${weatherImg}" alt="Weather Icon" style="width:140px; margin-bottom:10px;">
            
            <div style="display:flex; justify-content:center; gap:40px; font-size:16px;">
        <!-- Left Column (6 items) -->
        <div style="display:flex; flex-direction:column; gap:6px; text-align:left;">
            <p><b>Temperature:</b> ${data.main.temp}°C</p>
            <p><b>Feels Like:</b> ${data.main.feels_like}°C</p>
            <p><b>Min Temperature:</b> ${data.main.temp_min}°C</p>
            <p><b>Max Temperature:</b> ${data.main.temp_max}°C</p>
            <p><b>Humidity:</b> ${data.main.humidity}%</p>
            <p><b>Pressure:</b> ${data.main.pressure} hPa</p>
        </div>

        <!-- Right Column (5 items) -->
        <div style="display:flex; flex-direction:column; gap:6px; text-align:left;">
            <p><b>Wind Speed:</b> ${data.wind.speed} m/s</p>
            <p><b>Cloudiness:</b> ${data.clouds.all}%</p>
            <p><b>Condition:</b> ${data.weather[0].description}</p>
            <p><b>Sunrise:</b> ${sunrise}</p>
            <p><b>Sunset:</b> ${sunset}</p>
        </div>        `;

        resultDiv.innerHTML = weatherHTML;

    } catch (error) {
        resultDiv.innerHTML = "Error fetching weather!";
        console.error("Weather fetch error:", error);
    }
}
