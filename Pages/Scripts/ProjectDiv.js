let projIndex = 0;

let imgPath = "../Assets/Images/gameplay.gif";
let projTitle = "Pantry Raid | Unity-Based Game Project";
let projDescript = "As the Design Contact and Acting Project Lead, I was responsible for overseeing the development process, contributing to both art assets and gameplay programming. This game, developed in Unity using C#, showcases engaging gameplay mechanics and a cohesive design. My work includes: art direction, game design, and collaborating with the development team to refine mechanics and visuals."
let projBullets = ["Unity", "UI", "UX", "Project Management", "Level Design", "C#", "Team Leadership", "Gameplay Programming", "Art Direction" ];
let imgPath1 = "../Assets/Images/luftrausers-clone.gif";
let projTitle1 = "Luftrausers-Inspired Aerial Combat Game";
let projDescript1 = "This fast-paced 2D aerial combat game was developed as my final project for Programming Essentials II, using C++ and the GDI+ library. Inspired by LUFTRAUSERS, I created all the artwork and implemented core gameplay mechanics such as physics-based movement, shooting, and enemy AI.";
let projBullets1 = ["C++", "GDI+", "Game Design", "Graphics Programming", "Collision Detection", "Procedural Motion", "AI"];
let imgPath3 = "../Assets/Images/websitePhoto.png";
let projTitle3 = "Personal Portfolio Website";
let projDescript3 = "This site! The one you are reading this on was developed and designed by myself using HTML, CSS/SCSS, and JavaScript. It showcases my projects, skills, and experience in game development and programming. The design emphasizes user experience and accessibility, ensuring that visitors can easily navigate and find information.";
let projBullets3 = ["HTML", "CSS/SCSS", "JavaScript", "Web Design", "Responsive Design", "Accessibility", "User Experience", "Web Development", "Portfolio"];
let imgPath4 = "../Assets/Images/caffiendSite.png";
let projTitle4 = "Caffiend Games | Capstone Project Website";
let projDescript4 = "This website was developed as part of my capstone project for the Game Development program. It showcases the 'Caffiend Games' studio and the 'Pantry Raid' project, this site let me fully develop more proficiency with HTML, CSS/SCSS, and Mobile Responsive Design, as well as taking the time to learn React, and TypeScript. I was responsible for the design and development of the site, ensuring a cohesive and engaging user experience.";
let projBullets4 = ["HTML", "CSS/SCSS", "TypeScript", "React", "Web Design", "Mobile Support", "Responsive Design", "Accessibility", "User Experience", "Web Development"];


document.body.onload = createProject(imgPath, projTitle, "Sept. 2024 - April 2025", projDescript, projBullets, "https://store.steampowered.com/app/3582510/Pantry_Raid/", "Steam Page") +
    createProject(imgPath1, projTitle1, "April 2023", projDescript1, projBullets1, null) +
    createProject(imgPath3, projTitle3, "May 2025", projDescript3, projBullets3, null) +
    createProject(imgPath4, projTitle4, "Jan. 2025 - April 2025", projDescript4, projBullets4, "https://caffiendgames.com/", "View Site");

function createProject(imgPath, title, year, desc, bullets, link, linkButtonContent)
{
    var container = document.createElement("div");
    container.style.display = "flex";
    container.style.flexDirection = "column";
    container.classList.add("project-item");

    var divImg = document.createElement("img");
    divImg.classList.add("project-img");
    divImg.classList.add("z-index-1");
    divImg.src = imgPath;

    var divTitle = document.createElement("span");
    divTitle.innerHTML = title;
    divTitle.classList.add("project-title");
    divTitle.classList.add("clr-txt-prmry");
    divTitle.classList.add("fnt-24px");
    divTitle.classList.add("fnt-styl-prmry");
    divTitle.id = "proj-title" + projIndex.toString();

    var divYear = document.createElement("span");
    divYear.innerHTML = year;
    divYear.classList.add("project-year");
    divYear.classList.add("clr-txt-prmry");
    divYear.classList.add("fnt-18px");
    divYear.classList.add("fnt-styl-scndry");
    divYear.id = "proj-year" + projIndex.toString();

    var divDesc = document.createElement("span");
    divDesc.innerHTML = desc;
    divDesc.classList.add("project-desc");
    divDesc.classList.add("clr-txt-scndry");
    divDesc.classList.add("fnt-16px");
    divDesc.classList.add("fnt-styl-scndry");
    divDesc.id = "proj-desc" + projIndex.toString();

    var divTags = document.createElement("div");
    divTags.classList.add("project-tags");

    for (let n = 0; n < bullets.length; n++) {
        var divTag = document.createElement("span");
        divTag.innerHTML = bullets[n];
        divTag.classList.add("project-tag");
        divTag.classList.add("clr-txt-prmry");
        divTag.classList.add("fnt-14px");
        divTag.classList.add("fnt-styl-scndry");
        divTag.id = "proj-tag" + projIndex.toString() + n.toString();
        divTags.appendChild(divTag);
    }

    if (link !== null) {
        var divLink = document.createElement("a");
        divLink.classList.add("project-link");
        divLink.innerHTML = linkButtonContent.toString();
        divLink.classList.add("clr-main-acnt");
        divLink.classList.add("fnt-16px");
        divLink.classList.add("fnt-styl-prmry");
        divLink.classList.add("z-index-1");
        divLink.classList.add("btn");
        divLink.href = link;
        divLink.target = "_blank";
    }

    container.appendChild(divImg);
    container.appendChild(divTitle);
    container.appendChild(divYear);
    container.appendChild(divDesc);
    container.appendChild(divTags);
    if (link !== null)
    {
        container.appendChild(divLink);
    }
    document.getElementById("proj" + projIndex).appendChild(container);

    projIndex = projIndex + 1;
}