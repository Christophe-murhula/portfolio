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
  