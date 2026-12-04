/*
 * fil: 02-antias-attributter.js
 * formål: eksperiment - kan Js styre en Jitter-json?
 */
// Jeg anvender Copilot, som samarbejdspartner, til at skrive koden. Jeg har dog selv skrevet koden, og jeg har selv forstået og forklaret koden.
//CSS styrer udseende. JS styrer adfærd.// --- LYD ---

const antias = document.getElementById("antias-02");
const overlayAntias = document.getElementById("overlay");
const closeBtnAntias = document.getElementById("closeBtn");
const indholdAntias = document.getElementById("indhold");
const antiasAttributter = `
<img src="billeder/fisk/02-antias.svg" alt="Antias" class="fiskebillede">
<h1>Hej! Jeg hedder Antias</h1>
<h2>Vidste du at...</h2>
<p>Jeg kan blive op til 13 cm lang</p>
<p>Jeg findes i flotte pink, røde og gyldne farver</p> 
<p>Jeg elsker at spise små krebsdyr</p>
<p>Jeg bor ved Australien, Japan og Det Røde Hav</p>
<img src="billeder/kort/kort-02-antias.svg" alt="Antias" class="kort-01">
    `;
antias.addEventListener("click", () => {
    indholdAntias.innerHTML = antiasAttributter;
    overlayAntias.style.display = "flex";
});
// Åbn popup, når man klikker på fisken
antias.addEventListener("click", () => {
    overlayAntias.style.display = "flex";
});
// Luk popup, med knap
closeBtnAntias.addEventListener("click", () => {
    overlayAntias.style.display = "none";
});
// Luk popup, når man klikker udenfor popup
overlayAntias.addEventListener("click", (event) => { //Når der klikkes på overlayet, skal denne funktion køre.
    if (event.target === overlayAntias) {
        overlayAntias.style.display = "none";
    }
});