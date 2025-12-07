/* ============================================================
   APP.JS — глобальні функції EcoMonitoring
============================================================ */

// ===============================
// ON LOAD
// ===============================
document.addEventListener("DOMContentLoaded", () => {
    updateDate();
    initMenuHighlight();
    initGlobalSearch();
    generateSensorsTable();
    generateNotifications();
    loadSavedItems();
});


// ===============================
// DATE
// ===============================
function updateDate() {
    const el = document.getElementById("dateField");
    if (el) {
        const now = new Date();
        el.textContent = now.toLocaleString("uk-UA", {
            day: "numeric",
            month: "long",
            year: "numeric"
        });
    }
}


// ===============================
// MENU HIGHLIGHT
// ===============================
function initMenuHighlight() {
    const links = document.querySelectorAll(".menu li");
    const current = window.location.pathname.split("/").pop();

    links.forEach(li => {
        const a = li.querySelector("a");
        if (!a) return;
        if (a.getAttribute("href") === current) {
            li.classList.add("active");
        }
    });
}


// ===============================
// GLOBAL SEARCH
// ===============================
function initGlobalSearch() {
    const input = document.getElementById("searchInput");
    if (!input) return;

    input.addEventListener("keyup", (e) => {
        const query = e.target.value.toLowerCase();

        // Search pages
        const pages = {
            "графік": "index.html",
            "карта": "map.html",
            "сенсори": "sensors.html",
            "сповіщення": "notifications.html",
            "звіти": "reports.html",
            "довідка": "help.html",
            "налаштування": "settings.html",
            "збережені": "saved.html",
        };

        if (pages[query]) {
            window.location.href = pages[query];
            return;
        }

        // Search cities (for map)
        if (window.cityMarkers) {
            const found = window.cityMarkers.find(obj =>
                obj.name.toLowerCase().includes(query)
            );
            if (found && window.map) {
                window.map.setView(found.marker.getLatLng(), 10);
                found.marker.openPopup();
            }
        }
    });
}


// ===============================
// SENSORS TABLE
// ===============================
function generateSensorsTable() {
    const table = document.getElementById("sensorsList");
    if (!table) return;

    const cities = [
        "Київ", "Львів", "Одеса", "Харків", "Дніпро",
        "Запоріжжя", "Чернівці", "Миколаїв"
    ];

    table.innerHTML = "";

    for (let i = 1; i <= 20; i++) {
        const city = cities[Math.floor(Math.random() * cities.length)];
        const pm = Math.floor(5 + Math.random() * 60);
        const update = new Date().toLocaleTimeString("uk-UA", { hour: "2-digit", minute: "2-digit" });

        let status = "ok";
        let label = "Норма";

        if (pm > 50) { status = "danger"; label = "Погано"; }
        else if (pm > 30) { status = "warning"; label = "Увага"; }

        table.innerHTML += `
            <tr>
                <td>${1000 + i}</td>
                <td>${city}</td>
                <td>${pm}</td>
                <td><span class="status ${status}">${label}</span></td>
                <td>${update}</td>
            </tr>
        `;
    }
}


// ===============================
// NOTIFICATIONS
// ===============================
function generateNotifications() {
    const list = document.getElementById("notificationsList");
    if (!list) return;

    const events = [
        { type: "ok", text: "Низький рівень PM2.5" },
        { type: "warning", text: "Підвищення PM2.5" },
        { type: "danger", text: "Критичний рівень PM2.5!" }
    ];

    list.innerHTML = "";

    for (let i = 0; i < 10; i++) {
        const ev = events[Math.floor(Math.random() * events.length)];
        const time = new Date().toLocaleTimeString("uk-UA", {
            hour: "2-digit",
            minute: "2-digit"
        });

        list.innerHTML += `
            <li class="notif ${ev.type}">
                <strong>${ev.text}</strong>
                <span>Станція · ${time}</span>
            </li>
        `;
    }
}


// ===============================
// SAVED ITEMS
// ===============================
function loadSavedItems() {
    const container = document.getElementById("savedList");
    if (!container) return;

    const sample = [
        { name: "Київ", pm: 18 },
        { name: "Львів", pm: 22 },
        { name: "Одеса", pm: 35 }
    ];

    container.innerHTML = "";

    sample.forEach(item => {
        container.innerHTML += `
            <div class="saved-item">
                <h3>${item.name}</h3>
                <p>PM2.5: ${item.pm}</p>
                <button class="btn-small remove-btn">Видалити</button>
            </div>
        `;
    });
}
