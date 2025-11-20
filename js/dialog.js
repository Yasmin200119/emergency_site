/**************'*** cta button 1 - Fremtidens samfund starter blandt stjernerne **************/

const btn_open1 = document.querySelector("#cta_open1");
const btn_close1 = document.querySelector("#close_btn1");

btn_open1.addEventListener("click", openModal1);
btn_close1.addEventListener("click", closeModal1);

function openModal1() {
  console.log("openmodal");
  document.querySelector("#dialog1").showModal();
  document.querySelector("#dialog1").classList.add("fadeIn");
}

function closeModal1() {
  document.querySelector("#dialog1").close();
}

/********************************** cta button 2 -  ************************/

const btn_open2 = document.querySelector("#cta_open2");
const btn_close2 = document.querySelector("#close_btn2");

btn_open2.addEventListener("click", openModal2);
btn_close2.addEventListener("click", closeModal2);

function openModal2() {
  console.log("openmodal");
  document.querySelector("#dialog2").showModal();
  document.querySelector("#dialog2").classList.add("fadeIn");
}

function closeModal2() {
  document.querySelector("#dialog2").close();
}
/******************************* cta button 3 -  ************************/

const btn_open3 = document.querySelector("#cta_open3");
const btn_close3 = document.querySelector("#close_btn3");

btn_open3.addEventListener("click", openModal3);
btn_close3.addEventListener("click", closeModal3);

function openModal3() {
  console.log("open modal");
  document.querySelector("#dialog3").showModal();
}

function closeModal3() {
  document.querySelector("#dialog3").close();
}
