const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.getElementById("name");
        const email = document.getElementById("email");
        const message = document.getElementById("message");

        const nameError = document.getElementById("nameError");
        const emailError = document.getElementById("emailError");
        const messageError = document.getElementById("messageError");
        const formStatus = document.getElementById("formStatus");

        nameError.textContent = "";
        emailError.textContent = "";
        messageError.textContent = "";
        formStatus.textContent = "";

        let isValid = true;
        let firstInvalidField = null;

        if (name.value.trim().length < 2) {
            nameError.textContent = "Error: Please enter at least 2 characters.";
            isValid = false;
            firstInvalidField = firstInvalidField || name;
        }

        if (!email.validity.valid || email.value.trim() === "") {
            emailError.textContent = "Error: Please enter a valid email address.";
            isValid = false;
            firstInvalidField = firstInvalidField || email;
        }

        if (message.value.trim().length < 10) {
            messageError.textContent = "Error: Message must contain at least 10 characters.";
            isValid = false;
            firstInvalidField = firstInvalidField || message;
        }

        if (!isValid) {
            firstInvalidField.focus();
            return;
        }

        formStatus.textContent = "Thank you! Your message has been submitted successfully (demo only).";
        contactForm.reset();
    });
}