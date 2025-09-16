// Zugangsdaten
const richtigerBenutzername = "admin";
const richtigesPasswort = "1234";

// Login
document.getElementById("loginForm").addEventListener("submit", e => {
    e.preventDefault();
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("loginMessage");
    if(username === richtigerBenutzername && password === richtigesPasswort && email){
        message.style.color = "lightgreen";
        message.textContent = "Login erfolgreich!";
        localStorage.setItem("userEmail", email); // Email speichern
        setTimeout(() => {
            document.getElementById("loginSection").classList.add("hidden");
            document.getElementById("dashboardSection").classList.remove("hidden");
        }, 800);
    } else {
        message.style.color = "#ff6666";
        message.textContent = "Falscher Benutzername oder Passwort.";
    }
});

// Logout
document.getElementById("logoutBtn").addEventListener("click", () => {
    document.getElementById("dashboardSection").classList.add("hidden");
    document.getElementById("loginSection").classList.remove("hidden");
});

// Dashboard Gewicht
let maxKilo = 5000, current = 0;
function updateWeight(){
    document.getElementById("currentWeight").textContent = current + " kg";
    let percent = Math.min(100, (current/maxKilo)*100);
    document.getElementById("fillBar").style.width = percent + "%";
}
document.getElementById("increaseBtn").addEventListener("click", ()=>{ current+=50; if(current>maxKilo) current=maxKilo; updateWeight(); });
document.getElementById("decreaseBtn").addEventListener("click", ()=>{ current-=50; if(current<0) current=0; updateWeight(); });
document.querySelectorAll(".step").forEach(btn=>{
    btn.addEventListener("click", ()=>{
        let step = parseInt(btn.dataset.step);
        current+=step; if(current>maxKilo) current=maxKilo; if(current<0) current=0; updateWeight();
    });
});
updateWeight();

// Rotor
const blades = document.getElementById("blades");
const speedSlider = document.getElementById("speedSlider");
const speedValue = document.getElementById("speedValue");
speedSlider.addEventListener("input", ()=>{
    let speed = speedSlider.value;
    speedValue.textContent = speed;
    blades.style.animationDuration = (200/speed)+"s";
});

// Fräse
const fraiseStatus = document.getElementById("fraiseStatus");
document.getElementById("fraiseOn").addEventListener("click", ()=> fraiseStatus.textContent="Status: an");
document.getElementById("fraiseOff").addEventListener("click", ()=> fraiseStatus.textContent="Status: aus");
document.getElementById("fraiseUp").addEventListener("click", ()=> fraiseStatus.textContent="Status: hochgefahren");
document.getElementById("fraiseDown").addEventListener("click", ()=> fraiseStatus.textContent="Status: heruntergefahren");

// Förderband
const bandStatus = document.getElementById("bandStatus");
document.getElementById("bandStart").addEventListener("click", ()=> bandStatus.textContent="Status: läuft");
document.getElementById("bandStop").addEventListener("click", ()=> bandStatus.textContent="Status: gestoppt");
document.getElementById("bandUp").addEventListener("click", ()=> bandStatus.textContent="Status: hochgefahren");
document.getElementById("bandDown").addEventListener("click", ()=> bandStatus.textContent="Status: heruntergefahren");

// SETTINGS MODAL
const settingsBtn = document.getElementById("settingsBtn");
const settingsModal = document.getElementById("settingsModal");
const closeSettingsBtn = document.getElementById("closeSettingsBtn");
settingsBtn.addEventListener("click", ()=> settingsModal.classList.remove("hidden"));
closeSettingsBtn.addEventListener("click", ()=> settingsModal.classList.add("hidden"));

// E-Mail ändern
document.getElementById("changeEmailBtn").addEventListener("click", ()=>{
    const oldEmail = document.getElementById("oldEmail").value;
    const newEmail = document.getElementById("newEmail").value;
    const savedEmail = localStorage.getItem("userEmail");
    if(oldEmail === savedEmail && newEmail){
        localStorage.setItem("userEmail", newEmail);
        alert("E-Mail erfolgreich geändert!");
    } else {
        alert("Alte E-Mail stimmt nicht oder neue E-Mail ungültig!");
    }
});

// Premium
document.getElementById("buyProBtn").addEventListener("click", ()=>{
    alert("Premium freigeschaltet! Pro-Version aktiviert.");
});
