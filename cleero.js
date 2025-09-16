// Login Funktion
function login() {
  const user = document.getElementById("username").value;
  const pass = document.getElementById("password").value;
  if(user === "admin" && pass === "1234") {
    document.getElementById("login").style.display = "none";
    document.getElementById("dashboard").style.display = "block";
  } else {
    document.getElementById("error").innerText = "Falsche Daten!";
  }
}

// Animierte Zähler Funktion
function animateCounter(id, target) {
  let span = document.getElementById(id);
  let current = parseInt(span.innerText);
  let step = (target - current) / 30;
  let count = 0;
  let interval = setInterval(() => {
    current += step;
    span.innerText = Math.round(current);
    count++;
    if(count >= 30) {
      span.innerText = target;
      clearInterval(interval);
    }
  }, 30);
}

// Räume Klickbar machen
document.querySelectorAll(".room").forEach(room => {
  room.addEventListener("click", () => {
    let cleaned = parseInt(document.getElementById("cleaned-rooms").innerText);
    if(cleaned < 5) {
      animateCounter("cleaned-rooms", cleaned + 1);
      document.getElementById("ok-sign").style.display = "block";
      setTimeout(()=> document.getElementById("ok-sign").style.display = "none", 2000);
    }
  });
});

// Kamera Zugriff
navigator.mediaDevices.getUserMedia({ video: true })
  .then(stream => {
    document.getElementById("video").srcObject = stream;
  })
  .catch(err => {
    console.error("Kamera-Fehler:", err);
  });

// KI-Simulation für Kleidung
document.getElementById("detect-button").addEventListener("click", () => {
  let clothes = parseInt(document.getElementById("clothes-collected").innerText);
  animateCounter("clothes-collected", clothes + 1);
});
