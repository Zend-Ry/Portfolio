const taglines = ["COM", "DEVELOPER", "DESIGNER", "PROGRAMMER", "ENTHUSIAST", "GAMER"];

const programmerQuotes = ["The best method for accelerating a computer is the one that boosts it by 9.8 m/s^2.", "// TODO: Make this fun.", "while(alive) { dev(); }", "Syntax errors build character.", "404: Quote not found", "It's not a bug, it's an emergent feature.", "\"99 little bugs in the code, 99 little bugs... take one down, patch it around, 117 little bugs in the code.", "Refactor until morale improves.", "Compiles on my machine.", "Peek behind the scenes - I dare you.",];
const designerQuotes = ["Good design is invisible.", "Players won't read - design accordingly.", "Design for intent, not control.", "Design is solving problems you didn't know you had in ways you don't understand.", "Give the player a choice-even if both options are explode.", "Game feel is 80% juice and 20% vibes.", "Everything you place tells a story. Even that barrel.", "Is this technically 'playtesting'?", "Not just a pretty interface.",];
const funnyQuotes = ["I guess we doin circles now.", "Rate my topology. \t&#10066", "Reviewing Cookies...", "Also try Terraria!", "Also try Minecraft!", "Yes, I made this. No, it's not done.", "Loading: Existential dread.", "NullReferenceException: Brain not found.", "Made with love... and bugs.", "Why yes, that is intentional jank.", "Achievement unlocked: Visited Portfolio", "Don't worry, it compiled once.", "This website is held together by tape and passion.", "Oh hey, you're actually reading this?", "You're looking at this way too closely.", "You found the secret quote. Congrats?", "Made with love, rage, and a few Google searches.", "Feel free to pretend this is impressive.", "This quote was handcrafted just for you.", "You look like someone who appreciates good kerning.", "That font? Totally intentional.",];
const jobHuntQuotes = ["Will code for snacks. Or salary. Preferably both.", "Looking for a job? So am I!", "References available... if you roll a nat 20.", "Dear recruiter, I made this for you.", "Everything here was totally intentional. Probably.", "100% r&#233sum&#233. 0% imposter syndrome. (Okay, maybe 20%)", ]

const quotePool = [programmerQuotes, designerQuotes, funnyQuotes, jobHuntQuotes];

const tld = document.getElementById("tagline");
const tagHeader = document.getElementById("tagline-quote");

let i = 1;
let displayed = true;

window.onload = function () {
    tld.innerHTML = taglines[0];
    changeQuote();
    setInterval(changeTld, 5000);
}

function changeTld() {
    if (displayed) {
        fadeOut();
    } else {
        swap();
        fadeIn();
    }
}

function swap() {
    tld.innerHTML = taglines[i];
    i++;
    if (i >= taglines.length) {
        i = 0;
    }
}

function fadeOut() {
    tld.style.animation = "slideUpFade 0.5s forwards";
    tld.display = "inline-block";
    displayed = false;
    setTimeout(changeTld, 250);
}

function fadeIn() {
    tld.style.animation = "slideDownFade 0.5s forwards";
    tld.display = "inline-block";
    displayed = true;
}

function changeQuote() {
    let quotePoolIndex = Math.floor(Math.random() * quotePool.length);
    let quote = Math.floor(Math.random() * quotePool[quotePoolIndex].length);

    tagHeader.innerHTML = quotePool[quotePoolIndex][quote];
}