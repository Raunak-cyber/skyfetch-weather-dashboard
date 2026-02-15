const apiKey = "2aac76410d7bf9b03564a273b2af91c2";
const city = "London";

const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

axios.get(url)
    .then(function(response) {

        const data = response.data;

        const weatherHTML = `
            <h2>${data.name}</h2>
            <p><strong>Temperature:</strong> ${data.main.temp}°C</p>
            <p><strong>Description:</strong> ${data.weather[0].description}</p>
            <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png">
        `;

        document.getElementById("weather-display").innerHTML = weatherHTML;

        console.log("Weather Data:", data);
    })
    .catch(function(error) {
        document.getElementById("weather-display").innerHTML =
            "<p>Failed to fetch weather data.</p>";

        console.log("Error fetching data:", error);
    });
