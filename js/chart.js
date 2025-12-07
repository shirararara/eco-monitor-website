/* ============================================================
   CHART.JS — стиль 1-в-1 як у Figma прототипі
============================================================ */

let chart;
const ctx = document.getElementById("pmChart");

if (ctx) initChart("24h");

function initChart(range) {
    const data = generateData(range);

    if (chart) chart.destroy();

    chart = new Chart(ctx, {
        type: "line",
        data: {
            labels: data.labels,
            datasets: [{
                label: "PM2.5",
                data: data.values,

                /* Лінія */
                borderColor: "#92F5DB",
                borderWidth: 3,
                tension: 0.4,

                /* Точки */
                pointRadius: 5,
                pointHoverRadius: 7,
                pointBackgroundColor: "#92F5DB",
                pointBorderColor: "#121415",
                pointBorderWidth: 2,

                /* Заливка */
                fill: true,
                backgroundColor: "rgba(146, 245, 219, 0.06)",
            }]
        },
        options: {
            responsive: true,
            scales: {
                x: {
                    ticks: { color: "#7f8286" },
                    grid: { color: "rgba(255,255,255,0.03)" }
                },
                y: {
                    ticks: { color: "#7f8286" },
                    grid: {
                    color: "rgba(255,255,255,0.02)",
                    borderColor: "rgba(255,255,255,0.05)"
                    }

                }
            },
            plugins: {
                legend: {
                    labels: {
                        color: "#dddddd",
                        font: { size: 14 }
                    }
                }
            }
        }
    });

    initFilters();
    updateStats(data.values);
}

/* КНОПКИ ФІЛЬТРІВ */
function initFilters() {
    const buttons = document.querySelectorAll(".filter-btn");
    buttons.forEach(btn => {
        btn.onclick = () => {
            buttons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            initChart(btn.dataset.range);
        };
    });
}

function generateData(range) {
    let count = range === "7d" ? 7 : range === "30d" ? 30 : 24;

    const labels = Array.from({ length: count }, (_, i) => (i + 1).toString());
    const values = Array.from({ length: count }, () =>
        Math.floor(10 + Math.random() * 40)
    );

    return { labels, values };
}

function updateStats(values) {
    document.getElementById("pmNow").textContent = values[values.length - 1];
    document.getElementById("pmAvg").textContent =
        Math.round(values.reduce((a, b) => a + b) / values.length);
    document.getElementById("pmMax").textContent = Math.max(...values);
    document.getElementById("pmMin").textContent = Math.min(...values);
}
