function getWeather() {
  const city = document.getElementById("cityInput").value.trim();
  const country = document.getElementById("countryInput").value.trim();
  const result = document.getElementById("WeatherResult");
  const error = document.getElementById("errorMessage");

  result.innerHTML = "";
  error.innerText = "";

  if (city === "" || country === "") {
    alert("⚠️ Please enter both city and country code.");
    return;
  }

  fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city},${country}&appid=331ca92302e15a439c9d10c2f72bc394&units=metric`)
    .then(res => res.json())
    .then(data => {
      if (data.cod === "404") {
        error.innerText = "❌ City not found! Please check the name.";
        return;
      }

      const weatherMain = data.weather[0].main;
      setBackground(weatherMain);

      result.innerHTML = `
        <h3>${data.name}, ${data.sys.country}</h3>
        <p>🌡️ Temperature: <strong>${data.main.temp}°C</strong></p>
        <p>💧 Humidity: ${data.main.humidity}%</p>
        <p>🌬️ Wind Speed: ${data.wind.speed} m/s</p>
        <p>☁️ Weather: ${weatherMain}</p>
        <p>📝 Description: ${data.weather[0].description}</p>
      `;
    })
    .catch(() => {
      error.innerText = "⚠️ Error fetching weather data. Please try again.";
    });
}

function setBackground(condition) {
  const body = document.body;
  
  if (condition === "Clouds") {
    body.style.backgroundImage = "url('https://images.unsplash.com/photo-1506744038136-46273834b3fb')";
  } else if (condition === "Rain") {
    body.style.backgroundImage = "url('https://images.unsplash.com/photo-1501973801540-537f08ccae7b')";
  } else if (condition === "Clear") {
    body.style.backgroundImage = "url('https://images.unsplash.com/photo-1527766833261-b09c3163a791')";
  } else if (condition === "Snow") {
    body.style.backgroundImage = "url('https://images.unsplash.com/photo-1500674425229-f692875b0ab7')";
  } else if (condition === "Mist" || condition === "Fog") {
    body.style.backgroundImage = "url('https://images.unsplash.com/photo-1501785888041-af3ef285b470')";
  } else {
    body.style.backgroundImage = "linear-gradient(135deg, #00b4db, #0083b0)";
  }

  body.style.backgroundSize = "cover";
  body.style.backgroundPosition = "center";
  body.style.transition = "background 0.6s ease-in-out";
}
