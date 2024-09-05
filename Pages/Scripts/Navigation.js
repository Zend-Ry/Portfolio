window.onscroll = function () {
    adjustNav()
};
const nav = document.getElementById("navigation");
const navLinks = document.querySelectorAll(".nav-link");

const home = document.getElementById("home");
const about = document.getElementById("about");
const projects = document.getElementById("projects");
const contact = document.getElementById("contact");

function adjustNav() {
    if (document.body.scrollTop > 50 || document.documentElement.scrollTop > 50) {
        navLinks.forEach(link => {
            link.style.transform = "translateY(0.25em)";
            if (document.body.scrollTop > 100 || document.documentElement.scrollTop > 100) {
                nav.classList.add("nav-narrow");
                nav.classList.remove("nav-wide");
            }
        });
    } else {
        navLinks.forEach(link => {
            link.style.transform = "translateY(1.25em)";
        });
        nav.classList.add("nav-wide");
        nav.classList.remove("nav-narrow");
    }
}