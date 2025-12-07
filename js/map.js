/* ============================================================
   MAP.JS — інтерактивна карта міст України
============================================================ */

window.cities = [
    { name: "Київ", lat: 50.45, lon: 30.52, region: "Київська" },
    { name: "Львів", lat: 49.84, lon: 24.03, region: "Львівська" },
    { name: "Одеса", lat: 46.48, lon: 30.73, region: "Одеська" },
    { name: "Дніпро", lat: 48.45, lon: 34.98, region: "Дніпропетровська" },
    { name: "Харків", lat: 49.99, lon: 36.23, region: "Харківська" },
    { name: "Запоріжжя", lat: 47.84, lon: 35.14, region: "Запорізька" },
    { name: "Чернівці", lat: 48.29, lon: 25.94, region: "Чернівецька" },
    { name: "Черкаси", lat: 49.44, lon: 32.06, region: "Черкаська" },
    { name: "Миколаїв", lat: 46.97, lon: 31.99, region: "Миколаївська" }
];

// Init map
window.map = L.map("map").setView([49.0, 31.4], 6);

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 18
}).addTo(map);


// Marker icons
const icons = {
    green: L.icon({ iconUrl: "img/marker-green.svg", iconSize: [32, 32], iconAnchor: [16, 32] }),
    yellow: L.icon({ iconUrl: "img/marker-yellow.svg", iconSize: [32, 32], iconAnchor: [16, 32] }),
    red: L.icon({ iconUrl: "img/marker-red.svg", iconSize: [32, 32], iconAnchor: [16, 32] })
};

window.cityMarkers = [];

cities.forEach(city => {
    const aqi = Math.floor(20 + Math.random() * 70);

    let color = "green";
    if (aqi >= 70) color = "red";
    else if (aqi >= 50) color = "yellow";

    const marker = L.marker([city.lat, city.lon], { icon: icons[color] }).addTo(map);

    const popupHTML = `
        <div class="popup-dark">
            <h3>${city.name}</h3>
            <p>AQI: <span class="aqi-${color}">${aqi}</span></p>
            <p>Регіон: ${city.region}</p>
        </div>
    `;

    marker.bindPopup(popupHTML, { className: "leaflet-dark-popup" });

    marker.on("click", () => {
        updateRightPanel(city.name, city.region, aqi);
    });

    window.cityMarkers.push({ name: city.name.toLowerCase(), marker });
});


// Right panel update
function updateRightPanel(cityName, regionName, aqi) {
    document.querySelector(".city-name").textContent = cityName;
    document.querySelector(".aqi-value").textContent = aqi;

    const pm25 = Math.round(aqi * 0.6);
    const pm10 = Math.round(aqi * 0.9);
    const rad = (0.08 + Math.random() * 0.06).toFixed(2);

    document.querySelector(".region-card").innerHTML = `
        <h3>${regionName} область</h3>
        <p>PM2.5: ${pm25} μg/m³</p>
        <p>PM10: ${pm10} μg/m³</p>
        <p>Радіація: ${rad} μSv/h</p>
    `;

    document.querySelector(".news-card ul").innerHTML = `
        <li>📡 Дані оновлено для міста ${cityName}</li>
        <li>🌱 AQI: ${aqi}</li>
        <li>🕒 Оновлено: ${new Date().toLocaleTimeString("uk-UA")}</li>
    `;
}
