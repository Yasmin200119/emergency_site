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

  document.querySelector(".info-text > h2").textContent = "Blive hjemme";
  document.querySelector(".placeholder").textContent = "Jordens Undergang";
  document.querySelector("#efficiency").innerHTML = `<h3>For</h3>
<p>hej med dig</p>`;

  document.querySelector("#requirement").innerHTML = `<h3>Imod</h3>
<p>Jorden er ved at gå under, så som forventet, ville at blive på jorden ende ud i tilintedgørelse sammen med jorden</p>`;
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

  document.querySelector("#efficiency").innerHTML = `<h3>For</h3>
<p>Uendelige storme og spektakulære ringe - oplev naturens mægtigste kræfter.</p>`;

  document.querySelector("#requirement").innerHTML = `<h3>Imod</h3>
<p>For dem, der drømmer stort - en helt ny verden venter på opdagelse.</p>`;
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

  document.querySelector("#efficiency").innerHTML = `<h3>For</h3>
<p>tæt på Jorden, men langt fra katastrofen - det bedste fra begge verdener.</p>`;

  document.querySelector("#requirement").innerHTML = `<h3>Imod</h3>
<p>Hvis du elsker nat og stjerner er denne lokation perfekt</p>`;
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

  document.querySelector("#efficiency").innerHTML = `<h3>For</h3>
<p>Mystiske landskaber og glødende atmosfære - et hjem med varme`;

  document.querySelector("#requirement").innerHTML = `<h3>Imod</h3>
<p>forlænget charterferie</p>`;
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
