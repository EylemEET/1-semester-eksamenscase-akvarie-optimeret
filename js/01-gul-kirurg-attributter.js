/**
 * fil: akvarie.js
 * formål: eksperiment - kan Js styre en Jitter-json?
 */
// Jeg anvender Copilot, som samarbejdspartner, til at skrive koden. Jeg har dog selv skrevet koden, og jeg har selv forstået og forklaret koden.
//CSS styrer udseende. JS styrer adfærd.// --- LYD ---
const audio = new
    Audio("lyd/lyd-pixabay-indoor-nice-fish-tank-ambience-0031.mp3");
audio.loop = true; // Lydfilen afspilles i loop
// --- KNAPPER ---
const startBtn = document.getElementById("startBtn");
const muteBtn = document.getElementById("muteBtn");
const stopBtn = document.getElementById("stopBtn");
startBtn.addEventListener("click", () => {
    console.log("start klikket");
    audio.play();
});
// status på lyden
let lydAktiv = false;
// START
startBtn.addEventListener("click", () => {
    audio.play();
    lydAktiv = true;
    muteBtn.textContent = "Lydløs";
});
// lydløs/lyd
muteBtn.addEventListener("click", () => {
    if (lydAktiv) {
        audio.pause();
        lydAktiv = false;
        muteBtn.textContent = "Lyd";
    } else {
        audio.play();
        lydAktiv = true;
        muteBtn.textContent = "Lydløs"
    }
});
// STOP
stopBtn.addEventListener("click", () => {
    audio.pause();
    audio.currentTime = 0;
    muteBtn.textContent = "Lyd";
});// --- ONclick + onclick udenfor dialogboks med attributter/ på fisk: https://www.w3schools.com/jsref/event_onclick.asp ---


/* landekort svg fra https://mapsvg.com/maps/world/ redigeret i Figma*/
const gulKirurg = document.getElementById("gul-kirurg-01");
const overlay = document.getElementById("overlay");
const closeBtn = document.getElementById("closeBtn");
const indhold = document.getElementById("indhold");
const gulKirurgAttributter = `
<img src="billeder/fisk/01-gul-kirurg.svg" alt="Gul Kirurg" class="fiskebillede">
<h1>Hej! Jeg hedder Gul Kirurg</h1>
<h2>Vidste du at...</h2>
<p>Jeg kan blive op til 20 cm lang</p>
<p>Jeg har en flot gul farve uden striber eller mønstre</p> 
<p>Jeg elsker at spise planter og alger</p>
<p>Jeg bor ved farverige koralrev nær Hawaii</p>
<img src="billeder/kort/kort-01-gul-kirurg.svg" alt="Gul Kirurg" class="kort-01">
    `;
gulKirurg.addEventListener("click", () => {
    indhold.innerHTML = gulKirurgAttributter;
    indhold.innerHTML
    overlay.style.display = "flex";
});
// Åbn popup, når man klikker på fisken
gulKirurg.addEventListener("click", () => {
    overlay.style.display = "flex";
});
// Luk popup, med knap
closeBtn.addEventListener("click", () => {
    overlay.style.display = "none";
});
// Luk popup, når man klikker udenfor popup
overlay.addEventListener("click", (event) => { //Når der klikkes på overlayet, skal denne funktion køre.
    if (event.target === overlay) {
        overlay.style.display = "none";
    }
});