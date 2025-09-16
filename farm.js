// LOGIN
const loginForm = document.getElementById("loginForm");
const loginSection = document.getElementById("loginSection");
const dashboardSection = document.getElementById("dashboardSection");
const loginMessage = document.getElementById("loginMessage");

loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    if(email && password){
        loginMessage.style.color = "lightgreen";
        loginMessage.textContent = "Login erfolgreich!";
        setTimeout(() => {
            loginSection.classList.add("hidden");
            dashboardSection.classList.remove("hidden");
        }, 500);
    } else {
        loginMessage.style.color = "#ff6666";
        loginMessage.textContent = "Bitte E-Mail und Passwort eingeben.";
    }
});

// LOGOUT
document.getElementById("logoutBtn").addEventListener("click", () => {
    dashboardSection.classList.add("hidden");
    loginSection.classList.remove("hidden");
});

// BEREGNER
const beregner = document.getElementById("beregner");
const beregnerStatus = document.getElementById("beregnerStatus");
let beregnerAn = false;

beregner.addEventListener("click", () => {
    beregnerAn = !beregnerAn;
    beregner.src = beregnerAn ? "beregnung_onn.png" : "beregnung_off.png";
    beregnerStatus.textContent = "Status: " + (beregnerAn ? "an" : "aus");
});

// TIMER / WECKER
const hoursInput = document.getElementById("hoursInput");
const minutesInput = document.getElementById("minutesInput");
const secondsInput = document.getElementById("secondsInput");
const startTimerBtn = document.getElementById("startTimerBtn");
const timerMessage = document.getElementById("timerMessage");
const alarmDatetime = document.getElementById("alarmDatetime");
let timerInterval;

startTimerBtn.addEventListener("click", () => {
    clearInterval(timerInterval);

    let hours = parseInt(hoursInput.value) || 0;
    let minutes = parseInt(minutesInput.value) || 0;
    let seconds = parseInt(secondsInput.value) || 0;
    let timeLeft = hours*3600 + minutes*60 + seconds;

    let alarmTime = alarmDatetime.value ? new Date(alarmDatetime.value).getTime() : null;

    if(timeLeft <= 0 && !alarmTime){
        timerMessage.textContent = "Bitte Timer oder Datum/Uhrzeit einstellen.";
        return;
    }

    timerInterval = setInterval(() => {
        const now = new Date().getTime();

        if(timeLeft > 0){
            timeLeft--;
            timerMessage.textContent = formatTime(timeLeft) + " verbleibend";
            if(timeLeft <= 0){
                beregnerAn = true;
                beregner.src = "beregnung_onn.png";
                beregnerStatus.textContent = "Status: an (Timer)";
            }
        }

        if(alarmTime && now >= alarmTime){
            beregnerAn = true;
            beregner.src = "beregnung_onn.png";
            beregnerStatus.textContent = "Status: an (Wecker)";
            alarmDatetime.value = "";
            alarmTime = null;
        }
    }, 1000);
});

function formatTime(seconds){
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hrs}h ${mins}m ${secs}s`;
}

// EINSTELLUNGEN / PREMIUM
const settingsIcon = document.getElementById("settingsIcon");
const settingsScreen = document.getElementById("settingsScreen");
const closeSettingsBtn = document.getElementById("closeSettingsBtn");
settingsIcon.addEventListener("click", () => settingsScreen.classList.remove("hidden"));
closeSettingsBtn.addEventListener("click", () => settingsScreen.classList.add("hidden"));

// E-Mail ändern
document.getElementById("updateEmailBtn").addEventListener("click", () => {
    const current = document.getElementById("currentEmail").value;
    const neu = document.getElementById("newEmail").value;
    if(current && neu){
        alert(`E-Mail von ${current} zu ${neu} geändert!`);
    }
});

// Pro kaufen
document.getElementById("buyProBtn").addEventListener("click", () => {
    alert("Pro-Version gekauft! Funktionen freigeschaltet.");
});
