var algonquinBullets = ["Hands-On Experience - Developed 3D games in a studio-simulated environment",
    "Game Programming & Design - Gained expertise in gameplay programing, digital imaging, and asset creation",
    "Final Project & Competitions - Led a team to conceptualize, design, and develop a fully playable game",
    "Industry-Ready Skills - Trained in C++, C#, Unreal, Unity, and learned critical skills such as teamwork, communication, and time management",];
let index = 0;


document.body.onload =
    createExperience("2025", "Game Development - Advanced Diploma", "Algonquin College", "Ottawa, Ontario", "https://www.algonquincollege.com/mediaanddesign/program/game-development/", algonquinBullets);

function createExperience(date, position, title, location, path = null, bullets) {
    var container = document.createElement("div");
    var divLeft = document.createElement("div");
    divLeft.innerHTML = date;
    divLeft.classList.add("experience-date");
    divLeft.classList.add("fnt-styl-prmry");
    divLeft.classList.add("fnt-24px");

    var divRight = document.createElement("div");

    let pos = document.createElement("span");
    pos.innerHTML = position;
    pos.classList.add("exp-pos");
    pos.classList.add("clr-main-acnt");
    pos.classList.add("fnt-24px");
    pos.id = "exp-pos" + index.toString();

    let tit = document.createElement("span");
    tit.innerHTML = title;
    tit.classList.add("exp-title");
    tit.classList.add("clr-txt-prmry");
    tit.classList.add("fnt-18px");
    tit.id = "exp-title" + index.toString();

    let loc = document.createElement("span");
    loc.innerHTML = location;
    loc.classList.add("exp-loc");
    loc.classList.add("clr-txt-prmry");
    loc.classList.add("fnt-18px");
    loc.id = "exp-loc" + index.toString();

    divRight.appendChild(pos);
    divRight.appendChild(tit);
    divRight.appendChild(loc);
    divRight.classList.add("experience-text");
    divRight.classList.add("fnt-styl-scndry");

    for (let i = 0; i < bullets.length; i++) {
        divRight.innerHTML += "<li class='exp-bullet'>" + bullets[i] + "</li>";
    }

    if (path !== null) {
        var link = document.createElement("a");
        link.classList.add("exp-link");
        link.innerHTML = "<i class=\"fa-solid fa-xl fa-arrow-up-right-from-square clr-main-acnt\"></i>";
        link.href = path;
        link.target = "_blank";
        link.id = "exp-link" + index.toString();
    }

    container.appendChild(divLeft);
    container.appendChild(divRight);
    if (path !== null) {
        container.appendChild(link);
    }
    container.style.display = "flex";
    container.classList.add("experience-div");

    document.getElementById("edu" + index).appendChild(container);
    if (path !== null) {
        let lnk = document.getElementById("exp-link" + index).href = path;
    }

    index = index + 1;
}