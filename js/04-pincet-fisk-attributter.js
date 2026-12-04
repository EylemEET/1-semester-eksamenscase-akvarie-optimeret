/*
 * fil: 04-pincet-fisk-attributter.js
 * formål: eksperiment - kan Js styre en Jitter-json?
 */
// Jeg anvender Copilot, som samarbejdspartner, til at skrive koden. Jeg har dog selv skrevet koden, og jeg har selv forstået og forklaret koden.
//CSS styrer udseende. JS styrer adfærd.// --- LYD ---

const pincetFisk = document.getElementById("pincetfisk-04");
const overlayPincetFisk = document.getElementById("overlay");
const closeBtnPincetFisk = document.getElementById("closeBtn");
const indholdPincetFisk = document.getElementById("indhold");
const pincetFiskAttributter = `
<img src="billeder/fisk/04-pincetfisk.svg" alt="Pincetfisk" class="fiskebillede">
<h1>Hej! Jeg hedder Pincetfisk</h1>
<h2>Vidste du at...</h2>
<p>Jeg kan blive op til 18 cm lang</p>
<p>Jeg har mange flotte farver og mønstre</p> 
<p>Jeg elsker at spise små dyr og krebsdyr</p>
<p>Jeg bor nær Ryukyu-øerne og Australien</p>
<img src="billeder/kort/kort-04-pincetfisk.svg" alt="Pincetfisk" class="kort-01">
    `;
pincetFisk.addEventListener("click", () => {
    indholdPincetFisk.innerHTML = pincetFiskAttributter;
    overlayPincetFisk.style.display = "flex";
});
// Åbn popup, når man klikker på fisken
pincetFisk.addEventListener("click", () => {
    overlayPincetFisk.style.display = "flex";
});
// Luk popup, med knap
closeBtnPincetFisk.addEventListener("click", () => {
    overlayPincetFisk.style.display = "none";
});
// Luk popup, når man klikker udenfor popup
overlayPincetFisk.addEventListener("click", (event) => { //Når der klikkes på overlayet, skal denne funktion køre.
    if (event.target === overlayPincetFisk) {
        overlayPincetFisk.style.display = "none";
    }
});