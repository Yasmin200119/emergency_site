/************************************* hotspots highlight ******************************/
/* hotspot Earth */
document
  .querySelector("#hotspotEarth")
  .addEventListener("mouseover", headHighlight);
document
  .querySelector("#hotspotEarth")
  .addEventListener("mouseout", headUnHighlight);

function headHighlight() {
  console.log("headHighlight");
  this.style.fill = "#fdfcfcff";
}

function headUnHighlight() {
  console.log("headUnHighlight");
  this.style.fill = "#b20000ff";
}

document.querySelector("#hotspotEarth").addEventListener("click", clickHead);

function clickHead() {
  console.log("clickHead");
}

animateBoxes();

function clickHead() {
  console.log("clickHead");

  animateBoxes();

  document.querySelector(".info-text > h2").textContent = "Earth";
  document.querySelector(".placeholder").textContent =
    "Vores tid på Jorden nærmer sig sin afslutning men universet åbner sine døre for os - og på den anden side  venter en ny begyndelse. Uni Home står klar til at hjælpe dig med at vælge dit næste hjem i universet. Vi har tre sikre destinationer: Månen, Venus og Jupiter. De har hver især deres egne unikke kvaliteter at tilbyde, hvilken en mon passer bedst til dig? og blot hvid at du er ikke alene i dette valg. Uni Home har din ryg - uanset hvor du vælger at starte forfra.";

  document.querySelector("#efficiency").innerHTML = `<h3></h3>
<p>hej med dig</p>`;

  document.querySelector("#requirement").innerHTML = `<h3>wow</h3>
<p>køb en masse</p>`;
}

/* hotspot Jupiter */
document
  .querySelector("#hotspotJupiter")
  .addEventListener("mouseover", headHighlight);
document
  .querySelector("#hotspotJupiter")
  .addEventListener("mouseout", headUnHighlight);

function headHighlight() {
  console.log("headHighlight");
  this.style.fill = "#fdfcfcff";
}

function headUnHighlight() {
  console.log("headUnHighlight");
  this.style.fill = "#b20000ff";
}

document.querySelector("#hotspotJupiter").addEventListener("click", clickHead);

function clickHead() {
  console.log("clickHead");
}

animateBoxes();

function clickHead() {
  console.log("clickHead");

  animateBoxes();

  document.querySelector(".info-text > h2").textContent = "Jupiter";
  document.querySelector(".placeholder").textContent = "blah blah";

  document.querySelector("#efficiency").innerHTML = `<h3></h3>
<p>hej med dig</p>`;

  document.querySelector("#requirement").innerHTML = `<h3>wow</h3>
<p>køb en masse</p>`;
}

/* hotspot Månen */
document
  .querySelector("#hotspotMoon")
  .addEventListener("mouseover", headHighlight);
document
  .querySelector("#hotspotMoon")
  .addEventListener("mouseout", headUnHighlight);

function headHighlight() {
  console.log("headHighlight");
  this.style.fill = "#fdfcfcff";
}

function headUnHighlight() {
  console.log("headUnHighlight");
  this.style.fill = "#b20000ff";
}

document.querySelector("#hotspotMoon").addEventListener("click", clickHead);

function clickHead() {
  console.log("clickHead");
}

animateBoxes();

function clickHead() {
  console.log("clickHead");

  animateBoxes();

  document.querySelector(".info-text > h2").textContent = "Moon";
  document.querySelector(".placeholder").textContent = "blah blah";

  document.querySelector("#efficiency").innerHTML = `<h3></h3>
<p>hej med dig</p>`;

  document.querySelector("#requirement").innerHTML = `<h3>wow</h3>
<p>køb en masse</p>`;
}

/* hotspot Venus */

document
  .querySelector("#hotspotVenus")
  .addEventListener("mouseover", headHighlight);
document
  .querySelector("#hotspotVenus")
  .addEventListener("mouseout", headUnHighlight);

function headHighlight() {
  console.log("headHighlight");
  this.style.fill = "#fdfcfcff";
}

function headUnHighlight() {
  console.log("headUnHighlight");
  this.style.fill = "#b20000ff";
}

document.querySelector("#hotspotVenus").addEventListener("click", clickHead);

function clickHead() {
  console.log("clickHead");
}

animateBoxes();

function clickHead() {
  console.log("clickHead");

  animateBoxes();

  document.querySelector(".info-text > h2").textContent = "Venus";
  document.querySelector(".placeholder").textContent = "blah blah";

  document.querySelector("#efficiency").innerHTML = `<h3></h3>
<p>hej med dig</p>`;

  document.querySelector("#requirement").innerHTML = `<h3>wow</h3>
<p>køb en masse</p>`;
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
