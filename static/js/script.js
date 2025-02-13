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

// ===================== humburger menu click, expand/collapse the menu =====================
const header = document.querySelector('header');
{
    const hamburger = document.getElementById("menu-btn");
    const nav = document.querySelector('nav.menu');
    hamburger.addEventListener("click", function (event) {
        event.preventDefault();
        nav.classList.toggle("expanded");

        // add a border bottom to the header when the menu is expanded
        header.classList.toggle("expanded");
    });
}
// close the menu when a menu item is clicked
{
    const menuItems = document.querySelectorAll('nav.menu a');
    menuItems.forEach((menuItem) => {
        // add pseudo-class content value
        menuItem.style.setProperty("--content", `'${menuItem.textContent}'`);
        menuItem.addEventListener("click", function (event) {
            // event.preventDefault();
            let nav = document.querySelector('nav.menu');
            nav.classList.remove("expanded");
            header.classList.remove("expanded");
        });
    });
}
// close the menu when the user clicks outside the header
{
    const header = document.querySelector('header');
    document.addEventListener("click", function (event) {
        if (!header.contains(event.target)) {
            let nav = document.querySelector('nav.menu');
            nav.classList.remove("expanded");
            header.classList.remove("expanded");
        }
    });
}

// ======================================= FORM TREATEMENTS =======================================

/** 
 * Function to simulate sending email (Replace this with actual API call)
 * @param {object} data - Object containing name, email and message
 * @returns {Promise} - Returns a promise that resolves if email is sent successfully, rejects otherwise
*/
function sendEmail(data) {
    emailjs.init(PUBLIC_KEY); // Replace with your actual EmailJS Public Key

    return emailjs.send(SERVICE_ID, TEMPLATE_ID, {
        name: data.name,
        email: data.email,
        message: data.message,
    })
    .then(() => console.log(""))
        .catch((error) => { throw error; });
}

/**
 * Validate email, name and message fields
 * @param {string} name - Name input value
 * @param {string} email - Email input value
 * @param {string} message - Message input value
 * @returns {boolean} - Returns true if all fields are valid, false otherwise
*/
function validateEmail(name, email, message) {
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    // Init the error message
    let errorMessage = "";
    // Get the fields labels
    const nameField = document.querySelector("label[for='name']");
    const emailField = document.querySelector("label[for='email']");
    const messageField = document.querySelector("label[for='message']");
    if (name === "" && email === "" && message === "") {
        errorMessage = "Please fill in all fields";
        nameField.innerHTML = `name <span class="error">(${errorMessage})</span>`;
        emailField.innerHTML = `email <span class="error">(${errorMessage})</span>`;
        messageField.innerHTML = `message <span class="error">(${errorMessage})</span>`;
        return false;
    } else if (!emailRegex.test(email)) {
        errorMessage = "Please enter a valid email address";
        emailField.innerHTML = `email <span class="error">(${errorMessage})</span>`;
        // reinitialize the error message for other fields
        nameField.innerHTML = "name";
        messageField.innerHTML = "message";
        return false;
    } else if (message.length < 10) {
        errorMessage = "Too short message";
        messageField.innerHTML = `message <span class="error">(${errorMessage})</span>`;
        // reinitialize the error message for other fields
        nameField.innerHTML = "name";
        emailField.innerHTML = "email";
        return false;
    } else if (name.length < 2) {
        errorMessage = "Please enter a valid name.";
        nameField.innerHTML = `name <span class="error">(${errorMessage})</span>`;
        // reinitialize the error message for other fields
        emailField.innerHTML = "email";
        messageField.innerHTML = "message";
        return false;
    }
    // reinitialize the error message for all fields
    nameField.innerHTML = "name";
    emailField.innerHTML = "email";
    messageField.innerHTML = "message";

    return true;
}

document.addEventListener("DOMContentLoaded", () => {
    const form = document.querySelector(".contact__form");
    const emailInput = document.querySelector(".contact__form--email");
    const submitButton = document.querySelector(".contact__form--submit");
    
    const spinner = document.querySelector(".contact__form--submit .spinner");

    form.addEventListener("submit", async (e) => {
        e.preventDefault(); // Prevent page reload

        const name = document.querySelector("#name").value.trim();
        const email = emailInput.value.trim();
        const message = document.querySelector("#message").value.trim();

        // validate email, name & message
        if (!validateEmail(name, email, message)) return;
        // Form data

        const data = {
            name: e.target.name.value.trim(),
            email: e.target.email.value.trim(),
            message: e.target.message.value.trim(),
        };

        // Hide text & how spinner effect
        let textSpan = document.querySelector(".contact__form--submit .text");
        textSpan.classList.add("check");
        submitButton.disabled = true;
        spinner.classList.add("spin");
        // wait 500 milliseconds before sending the email
        await new Promise((resolve) => setTimeout(resolve, 500));

        // Send email
        sendEmail(data).then(() => {
            // alert("Email sent successfully!");
            form.reset(); // Reset form fields

            // Reset button state
            submitButton.disabled = false;
            spinner.classList.remove("spin");
            // add check
            let checkSpan = document.querySelector(".contact__form--submit .material-symbols-rounded");
            checkSpan.classList.add("check");

            // toggle check class after 2 seconds
            setTimeout(() => {
                textSpan.classList.remove("check");
                checkSpan.classList.remove("check");
            }, 2000);
        })
        .catch((error) => {
            // Reset button state
            submitButton.disabled = false;
            spinner.classList.remove("spin");
            // change text to error message
            textSpan.classList.remove("check");
            textSpan.innerHTML = "Error";
            // reset text after 2 seconds
            setTimeout(() => {
                 textSpan.innerHTML = "Send";
             }, 2000);
        })
        });
});

