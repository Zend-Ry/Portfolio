const buttonID = document.querySelector("#readMore-exp-btn");
const changeText = document.getElementById("_readMoreText");
const arrowImg = document.getElementById("js-read-more-arrow");

const infoScale = document.getElementById("js-aib");
const aboutParagraph3 = document.getElementById("about-p3");
const aboutSize = document.getElementById("about");
const aboutGradient = document.getElementById("about-gradient");


let Angle = 0;

buttonID.addEventListener("click", function () {

    Angle += 180;
    arrowImg.style.rotate = Angle + "deg";

    if (changeText.textContent === "read less about me") {
        changeText.textContent = "read more about me";

        infoScale.style.height = "550px";
        aboutSize.style.height = "600px";

        aboutGradient.style.animation = "fadeIn 0.3s forwards";
        aboutParagraph3.style.animation = "fadeOut 0.3s forwards";

        arrowImg.id = "js-read-more-arrow";

        setTimeout(() => {
            aboutParagraph3.style.display = "none";
        }, 100);
        return;
    }
    changeText.textContent = "read less about me";

    infoScale.style.height = "775px";
    aboutSize.style.height = "825px";

    aboutGradient.style.animation = "fadeOut 1s forwards";
    aboutParagraph3.style.animation = "fadeIn 1s forwards";

    arrowImg.id = "js-read-more-arrow-reverse";

    setTimeout(() => {
        aboutParagraph3.style.display = "block";
    }, 100);
    return;


    aboutParagraph3.style.display = "block";
});