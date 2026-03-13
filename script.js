// ======================
// MENÚ HAMBURGUESA
// ======================

const hamburger = document.getElementById("hamburger");
const menu = document.getElementById("nav-menu");

hamburger.addEventListener("click", () => {

menu.classList.toggle("active");

});


// ======================
// SCROLL SUAVE
// ======================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

anchor.addEventListener("click", function(e){

e.preventDefault();

document.querySelector(this.getAttribute("href")).scrollIntoView({

behavior:"smooth"

});

});

});


// ======================
// ANIMACIÓN AL SCROLL
// ======================

const sections = document.querySelectorAll(".section");

const observer = new IntersectionObserver(entries => {

entries.forEach(entry => {

if(entry.isIntersecting){

entry.target.classList.add("fade-in");

}

});

});

sections.forEach(section => {

observer.observe(section);

});