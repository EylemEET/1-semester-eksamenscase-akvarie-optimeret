/*
 * fil: 05-chromis-fisk-attributter.js
 * formål: eksperiment - kan Js styre en Jitter-json?
 */
// Jeg anvender Copilot, som samarbejdspartner, til at skrive koden. Jeg har dog selv skrevet koden, og jeg har selv forstået og forklaret koden.
//CSS styrer udseende. JS styrer adfærd.// --- LYD ---

const chromis = document.getElementById("chromis-05");
const overlayChromis = document.getElementById("overlay");
const closeBtnChromis = document.getElementById("closeBtn");
const indholdChromis = document.getElementById("indhold");
const chromisAttributter = `
<img src="billeder/fisk/05-chromis.svg" alt="Chromis" class="fiskebillede">
<h1>Hej! Jeg hedder Chromis</h1>
<h2>Vidste du at...</h2>
<p>Jeg kan blive op til 18 cm lang</p>
<p>Jeg har mange flotte farver og mønstre</p> 
<p>Jeg elsker at spise små dyr og krebsdyr</p>
<p>Jeg bor nær Ryukyu-øerne og Australien</p>
<img src="billeder/kort/kort-05-chromis.svg" alt="Chromis" class="kort-01">
    `;
chromis.addEventListener("click", () => {
    indholdChromis.innerHTML = chromisAttributter;
    overlayChromis.style.display = "flex";
});
// Åbn popup, når man klikker på fisken
chromis.addEventListener("click", () => {
    overlayChromis.style.display = "flex";
});
// Luk popup, med knap
closeBtnChromis.addEventListener("click", () => {
    overlayChromis.style.display = "none";
});
// Luk popup, når man klikker udenfor popup
overlayChromis.addEventListener("click", (event) => { //Når der klikkes på overlayet, skal denne funktion køre.
    if (event.target === overlayChromis) {
        overlayChromis.style.display = "none";
    }
});