let projIndex = 0;

let imgPath0 = "../Assets/Images/gameplay.gif";
let projTitle0 = "Pantry Raid | Unity-Based Game Project";
let projDescript0 = "As the Design Contact and Acting Project Lead, I was responsible for overseeing the development process, contributing to both art assets and gameplay programming. This game, developed in Unity using C#, showcases engaging gameplay mechanics and a cohesive design. My work includes: art direction, game design, and collaborating with the development team to refine mechanics and visuals."
let projBullets0 = ["Unity", "UI", "UX", "Project Management", "Level Design", "C#", "Team Leadership", "Gameplay Programming", "Art Direction" ];

let imgPath1 = "../Assets/Images/luftrausers-clone.gif";
let projTitle1 = "Luftrausers-Inspired Aerial Combat Game";
let projDescript1 = "This fast-paced 2D aerial combat game was developed as my final project for Programming Essentials II, using C++ and the GDI+ library. Inspired by LUFTRAUSERS, I created all the artwork and implemented core gameplay mechanics such as physics-based movement, shooting, and enemy AI.";
let projBullets1 = ["C++", "GDI+", "Game Design", "Graphics Programming", "Collision Detection", "Procedural Motion", "AI"];

let imgPath2 = "../Assets/Images/TinkersToolOptim.gif";
let projTitle2 = "Tinker's Tool Optimizer | XAML Application";
let projDescript2 = "This application was developed in collaboration with my friend during a 2-week Minecraft phase. The tool is designed to optimize the creation process of tools for a Minecraft mod known as Tinkers' Construct. It allows users to select various materials and which tool desired, and will calculate the optimal combinations for durability, speed, and other attributes. The application was built using C# and XAML, showcasing my ability to create user-friendly interfaces and implement complex logic.";
let projBullets2 = ["C#", "XAML", "UI Design","UX Design", "Application Development", "User Input Handling", "Data Processing", "Custom Algorithm", "Minecraft Modding", "Tool Optimization", "Front-End Development"];

let imgPath3 = "../Assets/Images/websitePhoto.png";
let projTitle3 = "Personal Portfolio Website";
let projDescript3 = "This site! The one you are reading this on was developed and designed by myself using HTML, CSS/SCSS, and JavaScript. It showcases my projects, skills, and experience in game development and programming. The design emphasizes user experience and accessibility, ensuring that visitors can easily navigate and find information.";
let projBullets3 = ["HTML", "CSS/SCSS", "JavaScript", "Web Design", "Responsive Design", "Accessibility", "User Experience", "Web Development", "Portfolio"];

let imgPath4 = "../Assets/Images/caffiendSite.png";
let projTitle4 = "Caffiend Games | Capstone Project Website";
let projDescript4 = "This website was developed as part of my capstone project for the Game Development program. It showcases the 'Caffiend Games' studio and the 'Pantry Raid' project, this site let me fully develop more proficiency with HTML, CSS/SCSS, and Mobile Responsive Design, as well as taking the time to learn React, and TypeScript. I was responsible for the design and development of the site, ensuring a cohesive and engaging user experience.";
let projBullets4 = ["HTML", "CSS/SCSS", "TypeScript", "React", "Web Design", "Mobile Support", "Responsive Design", "Accessibility", "User Experience", "Web Development"];

let imgPath5 = "../Assets/Images/AsteroidsClone.gif";
let projTitle5 = "Asteroids Clone | C++ Game Project";
let projDescript5 = "This project is a clone of the classic Asteroids game, developed in GameDev2D, a proprietary game engine provided by Algonquin College written in C++. The game features classic gameplay mechanics, including player movement, shooting, and enemy spawning. I was responsible for implementing the core gameplay logic, including collision detection and game state management.";
let projBullets5 = ["C++", "GameDev2D", "Game Design", "Object Pooling", "Physics Programming", "Collision Detection", "Game State Management", "2D Graphics", "Gameplay Programming"];

let imgPath6 = "../Assets/Images/GunGame.gif";
let projTitle6 = "Roguelike PvP Shooter | Unreal-Based Project";
let projDescript6 = "This project is a networked roguelike PvP shooter developed in Unreal Engine 5.3, where two players compete against each other in round based combat, the loser of the round would receive an option to upgrade their weapon, changing the visual as rounds progress. I was responsible for leading the group and for implementing the core weapon mechanics, projectiles, and modularity. The project showcases my ability to work with Unreal Engine and C++ to create engaging gameplay experiences.";
let projBullets6 = ["Unreal Engine 5.3", "C++", "Game Design", "Gameplay Programming", "Network Programming", "Weapon Mechanics", "Projectile Systems", "Modularity", "Multiplayer Design", "Round-Based Combat", "Roguelike Elements"];

document.body.onload = createProject(imgPath0, projTitle0, "Sept. 2024 - April 2025", projDescript0, projBullets0, "https://store.steampowered.com/app/3582510/Pantry_Raid/", "Steam Page") +
    createProject(imgPath4, projTitle4, "Jan. 2025 - April 2025", projDescript4, projBullets4, "https://caffiendgames.com/", "View Site") +
    createProject(imgPath3, projTitle3, "May 2025", projDescript3, projBullets3, null) +
    createProject(imgPath2, projTitle2, "April 2024", projDescript2, projBullets2, null) +
    createProject(imgPath6, projTitle6, "Jan. 2024 - April 2024", projDescript6, projBullets6, null) +
    createProject(imgPath5, projTitle5, "June 2023", projDescript5, projBullets5, null) +
    createProject(imgPath1, projTitle1, "April 2023", projDescript1, projBullets1, null);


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