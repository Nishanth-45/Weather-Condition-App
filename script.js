const temperatureField = document.getElementById("temperature");
const locationField = document.getElementById("location");
const timeField = document.getElementById("time");
const conditionField = document.getElementById("condition");
const searchForm = document.getElementById("search-form");
const searchInput = document.getElementById("search-input");

let target = "Bangalore";

async function fetchWeather(city) {
  const apiKey = "c9e986011b664f469e5111303252708"; 
  const url = ` https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}&aqi=no`;

  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error("Network response not ok");

    const data = await res.json();

    if (data.error) {
      alert(data.error.message);
      return;
    }

    locationField.textContent = `${data.location.name}, ${data.location.country}`;
    timeField.textContent = `🕒 ${data.location.localtime}`;
    temperatureField.textContent = `${data.current.temp_c} °C `;
    conditionField.textContent = `🌥️ ${data.current.condition.text}`;

  } catch (error) {
    console.error("Error fetching weather:", error);
    alert(" Unable to fetch weather. Please check your city name or API key.");
  }
}

searchForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const city = searchInput.value.trim();
  if (city) {
    target = city;
    fetchWeather(target);
  } else {
    alert(" Please enter a city name");
  }
});

fetchWeather(target);