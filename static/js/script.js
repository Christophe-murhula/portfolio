// CTA buttons click redirect to the input (name) field
const ctaButtons = document.querySelectorAll('button.CTA');
ctaButtons.forEach((ctaButton) => {
    ctaButton.addEventListener("click", function (event) {
        event.preventDefault();
        let input = document.getElementById("name");
  input.focus();
  input.click();
    });
});

// works button clicked, add effect class toggle
{
    const worksButtons = document.querySelectorAll('button.plusBtn');
    const worksContainers = document.querySelectorAll('.works__container__work');
    worksButtons.forEach((worksButton) => {
        worksButton.addEventListener("click", function (event) {
            event.preventDefault();
            let worksContent = worksButton.parentElement;
            // check if any works container is expanded, and close it
            worksContainers.forEach((worksContainer) => {
                if (worksContainer!== worksContent && worksContainer.classList.contains("expanded")) {
                    worksContainer.classList.remove("expanded");
                }
            });
            // expand the clicked works container
            worksContent.classList.toggle("expanded");
        });
    });
}

// skills title hover effect (change text description)
{
    const skillsTitles = document.querySelectorAll('.skills__titles h3');
    const skillsDescriptions = document.querySelectorAll('.skills__desc p');
    skillsTitles.forEach((skillsTitle, index) => {
        skillsTitle.addEventListener("mouseover", function (event) {
            event.preventDefault();
            let skillDescription = skillsDescriptions[index];
            // remove any active class from other skills titles
            skillsTitles.forEach((skillsTitle) => {
                if (skillsTitle !== event.target && skillsTitle.classList.contains("active")) {
                    skillsTitle.classList.remove("active");
                }
            });
            // remove any active class from other skills descriptions
            skillsDescriptions.forEach((skillsDescription) => {
                if (skillsDescription !== skillsDescriptions[index] && skillsDescription.classList.contains("active")) {
                    skillsDescription.classList.remove("active");
                }
            });
            // add active class to the hovered skills description
            skillDescription.classList.add("active");
            // add active class to the hovered skills title
            skillsTitle.classList.add("active");
        });
    });
}

// humburger menu click, expand/collapse the menu
{
    const hamburger = document.getElementById("menu-btn");
    const nav = document.querySelector('nav.menu');
    hamburger.addEventListener("click", function (event) {
        event.preventDefault();
        nav.classList.toggle("expanded");
    });
}
