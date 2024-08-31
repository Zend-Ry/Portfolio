const buttonID = document.querySelector("#readMore-exp-btn");
const changeText = document.getElementById("_readMoreText");
const arrowImg = document.getElementById("js-read-more-arrow");

const infoScale = document.getElementById("js-aib");
const aboutParagraph3 = document.getElementById("about-p3");
const aboutSize = document.getElementById("about");
const aboutGradient = document.getElementById("about-gradient");


let Angle = 0;

buttonID.addEventListener("click", function () {
    Angle += 180 % 360;

    arrowImg.style.transform = "rotate(" + Angle + "deg)";

    if (changeText.textContent === "read less about me") {
        changeText.textContent = "read more about me";
        infoScale.style.height = "550px";
        aboutSize.style.height = "600px";
        aboutGradient.style.animation = "fadeIn 0.3s forwards";
        aboutParagraph3.style.animation = "fadeOut 0.3s forwards";
        return;
    }
    changeText.textContent = "read less about me";
    infoScale.style.height = "825px";
    aboutSize.style.height = "875px";
    aboutParagraph3.style.display = "block";
    aboutGradient.style.animation = "fadeOut 1s forwards";
    aboutParagraph3.style.animation = "fadeIn 1s forwards";

});