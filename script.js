let down = document.querySelectorAll(".down");
let up = document.querySelectorAll(".up");
down[0].addEventListener("click", function () {
  var menu = document.querySelectorAll(".dropDown")[0];
  menu.classList.add("visible");
  down[0].classList.toggle("hidden");
  up[0].style.display = "block"
});

down[1].addEventListener("click", function () {
  var menu = document.querySelectorAll(".dropDown")[1];
  menu.classList.add("visible");
  down[1].classList.toggle("hidden");
  up[1].style.display = "block"
});

down[2].addEventListener("click", function () {
  var menu = document.querySelectorAll(".dropDown")[2];
  menu.classList.add("visible");
  down[2].classList.toggle("hidden");
  up[2].style.display = "block"
});

down[3].addEventListener("click", function () {
  var menu = document.querySelectorAll(".dropDown")[3];
  menu.classList.add("visible");
  down[3].classList.toggle("hidden");
  up[3].style.display = "block"
});

up[0].addEventListener("click", function () {
  var menu = document.querySelectorAll(".dropDown")[0];
  menu.classList.remove("visible");
  down[0].classList.toggle("hidden");
  up[0].style.display = "none"
});

up[1].addEventListener("click", function () {
  var menu = document.querySelectorAll(".dropDown")[1];
  menu.classList.remove("visible");
  down[0].classList.toggle("hidden");
  up[0].style.display = "block"
});

up[2].addEventListener("click", function () {
  var menu = document.querySelectorAll(".dropDown")[2];
  menu.classList.remove("visible");
  down[2].classList.toggle("hidden");
  up[2].style.display = "none"
});

up[3].addEventListener("click", function () {
  var menu = document.querySelectorAll(".dropDown")[3];
  menu.classList.remove("visible");
  down[3].classList.toggle("hidden");
  up[3].style.display = "none"
});

var open = document.querySelector("#open");
var close = document.querySelector("#close");
var nav = document.querySelector(".mobile")
open.addEventListener("click", function () {
  open.style.display = "none";
  close.style.display = "block"
  nav.style.display = "flex";
})
close.addEventListener("click", function () {
  close.style.display = "none";
  open.style.display = "block"
  nav.style.display = "none"
})


