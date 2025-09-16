// Fake Aktienkurs Chart
const ctx = document.getElementById('stockChart').getContext('2d');

// Dynamisch Dummy-Daten erzeugen
function generateData() {
  let data = [];
  let value = 100;
  for (let i = 0; i < 20; i++) {
    value += (Math.random() - 0.5) * 5; // kleine Schwankungen
    data.push(value.toFixed(2));
  }
  return data;
}

// Chart.js Integration
new Chart(ctx, {
  type: "line",
  data: data,
  options: {
    responsive: true,
    plugins: {
      legend: { labels: { color: "#fff" } }
    },
    scales: {
      x: { ticks: { color: "#aaa" }, grid: { color: "rgba(255,255,255,0.1)" } },
      y: { ticks: { color: "#aaa" }, grid: { color: "rgba(255,255,255,0.1)" } }
    }
  }
});