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
