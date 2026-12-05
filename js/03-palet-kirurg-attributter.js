/*
 * fil: 03-palet-kirurg-attributter.js
 * formål: eksperiment - kan Js styre en Jitter-json?
 */
// Jeg anvender Copilot, som samarbejdspartner, til at skrive koden. Jeg har dog selv skrevet koden, og jeg har selv forstået og forklaret koden.
//CSS styrer udseende. JS styrer adfærd.// --- LYD ---

const paletKirurg = document.getElementById("palet-kirurg-03");
const overlayPaletKirurg = document.getElementById("overlay");
const closeBtnPaletKirurg = document.getElementById("closeBtn");
const indholdPaletKirurg = document.getElementById("indhold");
const paletKirurgAttributter = `
<img src="billeder/fisk/03-palet-kirurg.svg" alt="Paletkirurg" class="fiskebillede">
<h1>Hej! Jeg hedder Paletkirurg</h1>
<h2>Vidste du at...</h2>
<p>Jeg kan blive op til 31 cm lang</p>
<p>Jeg har en flot kongeblå farve</p> 
<p>Jeg elsker at spise små alger og små krebsdyr</p>
<p>Jeg bor ved koralrev i Stillehavet og Det Indiske Ocean</p>
<img src="billeder/kort/kort-03-palet-kirurg.svg" alt="Paletkirurg" class="kort-01">
    `;
paletKirurg.addEventListener("click", () => {
    indholdPaletKirurg.innerHTML = paletKirurgAttributter;
    overlayPaletKirurg.style.display = "flex";
});
// Åbn popup, når man klikker på fisken
paletKirurg.addEventListener("click", () => {
    overlayPaletKirurg.style.display = "flex";
});
// Luk popup, med knap
closeBtnPaletKirurg.addEventListener("click", () => {
    overlayPaletKirurg.style.display = "none";
});
// Luk popup, når man klikker udenfor popup
overlayPaletKirurg.addEventListener("click", (event) => { //Når der klikkes på overlayet, skal denne funktion køre.
    if (event.target === overlayPaletKirurg) {
        overlayPaletKirurg.style.display = "none";
    }
});