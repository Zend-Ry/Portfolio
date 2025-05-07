let projIndex = 0;

let imgPath = "../Assets/Images/gameplay.gif";
let projTitle = "Unity-Based Game Project | Design & Leadership";
let projDescript = "As the Design Contact and Acting Project Lead, I have been responsible for overseeing the development process, contributing to both art assets and gameplay programming. This game, developed in Unity using C#, showcases engaging gameplay mechanics and a cohesive design. My work includes: art direction, game design, and collaborating with the development team to refine mechanics and visuals."
let projBullets = ["Unity", "UI", "UX", "Project Management", "Level Design", "C#", "Team Leadership", "Gameplay Programming", "Art Direction" ];

document.body.onload = createProject(imgPath, projTitle, projDescript, projBullets);

function createProject(imgPath, title, desc, bullets)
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

    var divDesc = document.createElement("span");
    divDesc.innerHTML = desc;
    divDesc.classList.add("project-desc");
    divDesc.classList.add("clr-txt-scndry");
    divDesc.classList.add("fnt-16px");
    divDesc.classList.add("fnt-styl-scndry");
    divDesc.id = "proj-desc" + projIndex.toString();

    var divTags = document.createElement("div");
    divTags.classList.add("project-tags");

    for (let n = 0; n < projBullets.length; n++) {
        var divTag = document.createElement("span");
        divTag.innerHTML = bullets[n];
        divTag.classList.add("project-tag");
        divTag.classList.add("clr-txt-prmry");
        divTag.classList.add("fnt-14px");
        divTag.classList.add("fnt-styl-scndry");
        divTag.id = "proj-tag" + projIndex.toString() + n.toString();
        divTags.appendChild(divTag);
    }

    var divLink = document.createElement("a");
    divLink.classList.add("project-link");
    divLink.innerHTML = "<span>Read More</span>";
    divLink.classList.add("clr-main-acnt");
    divLink.classList.add("fnt-16px");
    divLink.classList.add("fnt-styl-prmry");
    divLink.classList.add("z-index-1");
    divLink.classList.add("btn");
    divLink.href = "";

    container.appendChild(divImg);
    container.appendChild(divTitle);
    container.appendChild(divDesc);
    container.appendChild(divTags);
    container.appendChild(divLink);
    document.getElementById("proj" + projIndex).appendChild(container);

    projIndex = projIndex + 1;
}