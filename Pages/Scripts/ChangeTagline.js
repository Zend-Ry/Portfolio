const taglines = [ "COM", "DEVELOPER", "DESIGNER", "PROGRAMMER", "ENTHUSIAST", "GAMER" ];

const programmerQuotes = [ "The best method for accelerating a computer is the one that boosts it by 9.8 m/s^2. [PROGRAMMER QUOTE]" ];
const designerQuotes = [ "[DESIGNER QUOTE]"];
const funnyQuotes = [ "I guess we doin circles now. [FUNNY QUOTE]" ];

const quotePool = [ programmerQuotes, designerQuotes, funnyQuotes ];

const tld = document.getElementById("tagline");
const tagHeader = document.getElementById("tagline-quote");

let i = 1;
let displayed = true;

let quotePoolIndex = Math.floor(Math.random() * quotePool.length);
let quote = Math.floor(Math.random() * quotePool[quotePoolIndex].length);

window.onload = function ()
{
    tld.innerHTML = taglines[0];
    tagHeader.innerHTML = quotePool[quotePoolIndex][quote];
    setInterval(changeTld, 5000);
}

function changeTld()
{
    if (displayed)
    {
        fadeOut();
    }
    else
    {
        swap();
        fadeIn();
    }
}

function swap()
{
    tld.innerHTML = taglines[i];
    i++;
    if (i >= taglines.length)
    {
        i = 0;
    }
}

function fadeOut()
{
    tld.style.animation = "slideUpFade 0.5s forwards";
    tld.display = "inline-block";
    displayed = false;
    setTimeout(changeTld, 250);
}

function fadeIn()
{
    tld.style.animation = "slideDownFade 0.5s forwards";
    tld.display = "inline-block";
    displayed = true;
}