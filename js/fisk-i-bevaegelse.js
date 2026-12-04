/*
 * fil: js/fisk-i-bevaegelse.js
 * formål: fiskene bevæger sig, og kan stoppes og startes med knapper
 */
// Jeg anvender Copilot, som samarbejdspartner, til at skrive koden. Jeg har dog selv skrevet koden, og jeg har selv forstået og forklaret koden.
//CSS styrer udseende. JS styrer adfærd.//

// Start fisk
document.getElementById("startBtn").addEventListener("click", () => {
    // kode
});

// Stop fisk
document.getElementById("stopBtn").addEventListener("click", () => {
    // kode
});

document.getElementById("stopBtn").addEventListener("click", () => {
    document.querySelectorAll("img[class*='fisk']")
        .forEach(fisk => fisk.style.animationPlayState = "paused");
});

document.getElementById("startBtn").addEventListener("click", () => {
    document.querySelectorAll("img[class*='fisk']")
        .forEach(fisk => fisk.style.animationPlayState = "running");
});

/* kode forklaring med Copilot/emmet  

stopknappen "document.getElementById("stopBtn")" finder elementet html-"<button id="stopBtn">Stop</button> JS-.addEventListener("click", ...)
og siger når der klikkes på knappen, skal den køre koden i funktionen. 

Koden finder alle billeder med klassen "fisk" og sætter deres animationPlayState til "paused", så de stopper med at bevæge sig.
startknappen "document.getElementById("startBtn")" finder elementet html-"<button id="startBtn">Start</button> JS-.addEventListener("click", ...)
og siger når der klikkes på knappen, skal den køre koden i funktionen. 

Koden finder alle billeder med klassen "fisk" og sætter deres animationPlayState til "running", så de starter med at bevæge sig igen.

klikkes der på stopknappen, stopper alle fiskene med at bevæge sig, og klikkes der på startknappen, starter de med at bevæge sig igen.
ergo klik stop --> find alle fiskene og stop dem, klik start --> find alle fiskene og start dem.
*/