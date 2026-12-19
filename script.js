const form = document.getElementById("searchForm");
const input = document.getElementById("cityInput");
const result = document.getElementById("result"); function escapeHtml(text) { const div = document.createElement("div"); div.textContent = text; return div.innerHTML; }

form.addEventListener("submit", async function (event) {
  event.preventDefault();
  const city = input.value.trim();
  if (!city) return;
  result.innerHTML = "<p>Loading...</p>";
  try {
    const geoUrl = "https://geocoding-api.open-meteo.com/v1/search?name=" + encodeURIComponent(city) + "&count=1";
    const geoRes = await fetch(geoUrl);
    const geoData = await geoRes.json();
    if (!geoData.results || geoData.results.length === 0) {
      result.innerHTML = "<p>City not found. Try another name.</p>";
      return;
    }
    const place = geoData.results[0];
    const weatherUrl = "https://api.open-meteo.com/v1/forecast?latitude=" + place.latitude + "&longitude=" + place.longitude + "&current=temperature_2m,relative_humidity_2m,wind_speed_10m";
    const weatherRes = await fetch(weatherUrl);
    const weatherData = await weatherRes.json();
    const current = weatherData.current;
    result.innerHTML =
      "<h2>" + escapeHtml(place.name) + ", " + escapeHtml(place.country || "") + "</h2>" +
      "<div class='temp'>" + current.temperature_2m + "°C</div>" +
      "<p>💧 Humidity: " + current.relative_humidity_2m + "%</p>" +
      "<p>🌬️ Wind: " + current.wind_speed_10m + " km/h</p>";
  } catch (error) {
    result.innerHTML = "<p>Something went wrong. Check your internet and try again.</p>";
  }
});
