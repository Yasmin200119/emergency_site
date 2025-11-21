/************************************* hotspots highlight ******************************/
/* hotspot Earth */
document
  .querySelector("#hotspot_jorden")
  .addEventListener("mouseover", headHighlight);
document
  .querySelector("#hotspot_jorden")
  .addEventListener("mouseout", headUnHighlight);

function headHighlight() {
  console.log("headHighlight");
  this.style.fill = "#fdfcfcff";
}

function headUnHighlight() {
  console.log("headUnHighlight");
  this.style.fill = "#b20000ff";
}

document.querySelector("#hotspot_jorden").addEventListener("click", clickEarth);

function clickEarth() {
  console.log("clickHead");
  animateBoxes();

  document.querySelector(".info-text > h2").textContent = "Jorden";
  document.querySelector(".placeholder").textContent =
    "Hvis du vælger at blive";
  document.querySelector("#efficiency").innerHTML = `<h3>Jorden i Frit Fal</h3>
<p>Jorden kæmper med ustoppelige klimaforandringer, ressourcekollaps og ekstreme vejrfænomener. At blive betyder at leve med stadig ringere levevilkår og ingen garanti for overlevelse.</p>`;

  document.querySelector(
    "#requirement"
  ).innerHTML = `<h3>Den Sidste Advarsel</h3>
<p>Forbliver du på Jorden, vælger du en fremtid præget af usikkerhed og forværrende livsforhold. Pionererne anbefaler kun at blive, hvis ingen anden mulighed eksisterer.</p>`;
}

/* hotspot Jupiter */
document
  .querySelector("#hotspot_jupiter")
  .addEventListener("mouseover", headHighlight);
document
  .querySelector("#hotspot_jupiter")
  .addEventListener("mouseout", headUnHighlight);

function headHighlight() {
  console.log("headHighlight");
  this.style.fill = "#fdfcfcff";
}

function headUnHighlight() {
  console.log("headUnHighlight");
  this.style.fill = "#b20000ff";
}

document
  .querySelector("#hotspot_jupiter")
  .addEventListener("click", clickJupiter);

function clickJupiter() {
  console.log("clickHead");

  animateBoxes();

  document.querySelector(".info-text > h2").textContent = "Jupiter";
  document.querySelector(".placeholder").textContent = "Sæt kurs mod Jupiter";

  document.querySelector(
    "#efficiency"
  ).innerHTML = `<h3>Universets Knudepunkt</h3>
<p>Jupiters orbitale kolonier kombinerer energioverskud, stabil bosættelse og et stærkt forskningsmiljø. Et valg for dem, der vil leve, lære og lede.</p>`;

  document.querySelector(
    "#requirement"
  ).innerHTML = `<h3>Nyt Håb i Gasgiganten</h3>
<p>Med møderne med de fredelige Stjernedrømmere og adgang til enorme ressourcefelter er Jupiter blevet et symbol på håb, vækst og en ny begyndelse.</p>`;
}

/* hotspot Månen */
document
  .querySelector("#hotspot_moon")
  .addEventListener("mouseover", headHighlight);
document
  .querySelector("#hotspot_moon")
  .addEventListener("mouseout", headUnHighlight);

function headHighlight() {
  console.log("headHighlight");
  this.style.fill = "#fdfcfcff";
}

function headUnHighlight() {
  console.log("headUnHighlight");
  this.style.fill = "#b20000ff";
}

document.querySelector("#hotspot_moon").addEventListener("click", clickMoon);

function clickMoon() {
  console.log("clickHead");

  animateBoxes();

  document.querySelector(".info-text > h2").textContent = "Månen";
  document.querySelector(".placeholder").textContent = "Uendelig nat";

  document.querySelector("#efficiency").innerHTML = `<h3>Tættest på Hjem</h3>
<p>Månens kolonier tilbyder en stabil overgang fra Jorden. Med korte rejsetider og moden infrastruktur er den det mest tilgængelige valg for familier og førstegangs-kolonister..</p>`;

  document.querySelector(
    "#requirement"
  ).innerHTML = `<h3>Sikkerhed og Stabilitet</h3>
<p>Lav tyngdekraft, energieffektive bygningssystemer og en robust forbindelse til det menneskelige netværk gør Månen til et trygt og praktisk sted at starte et nyt liv.</p>`;
}

/* hotspot Venus */

document
  .querySelector("#hotspot_venus")
  .addEventListener("mouseover", headHighlight);
document
  .querySelector("#hotspot_venus")
  .addEventListener("mouseout", headUnHighlight);

function headHighlight() {
  console.log("headHighlight");
  this.style.fill = "#fdfcfcff";
}

function headUnHighlight() {
  console.log("headUnHighlight");
  this.style.fill = "#b20000ff";
}

document.querySelector("#hotspot_venus").addEventListener("click", clickVenus);

function clickVenus() {
  console.log("clickHead");

  animateBoxes();

  document.querySelector(".info-text > h2").textContent = "Venus";
  document.querySelector(".placeholder").textContent = "blah blah";

  document.querySelector(
    "#efficiency"
  ).innerHTML = `<h3>Liv Over Skytoppene</h3>
<p>De svævende kolonier i Venus øvre atmosfære byder på jordlignende forhold, rig solenergi og banebrydende teknologi. Ideel for dem, der søger innovation og udforskning.`;

  document.querySelector(
    "#requirement"
  ).innerHTML = `<h3>Modige Vælger Venus</h3>
<p>På trods af planetens barske overflade tilbyder de højtliggende byer en sikker, selvforsynende og visionær livsstil</p>`;
}

/****************************************************************** Animated Boxes **************************/

function animateBoxes() {
  document.querySelector("#efficiency").classList.remove("hide");
  document.querySelector("#efficiency").classList.add("fadeIn");
  document.querySelector("#requirement").classList.remove("hide");
  document.querySelector("#requirement").classList.add("fadeIn");

  document
    .querySelector("#requirement")
    .addEventListener("animationend", cleanup);
}

function cleanup() {
  console.log("cleanup");

  document
    .querySelector("#requirement")
    .removeEventListener("animationend", cleanup);

  document.querySelector("#efficiency").classList.remove("fadeIn");
  document.querySelector("#requirement").classList.remove("fadeIn");
}
