// CTA buttons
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
            // check if any works container is expanded, and close it
            worksContainers.forEach((worksContainer) => {
                if (worksContainer.classList.contains("expanded")) {
                    worksContainer.classList.remove("expanded");
                }
            });
            // expand the clicked works container
            let worksContent = worksButton.parentElement;
            worksContent.classList.add("expanded");
        });
    });
}
  