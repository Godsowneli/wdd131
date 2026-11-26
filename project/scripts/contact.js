
const contactForm = document.querySelector("#contact-form");
const formMessage = document.querySelector("#form-message");

// Function 1: Get saved messages from Local Storage
function getSavedMessages() {
    return JSON.parse(localStorage.getItem("contactMessages")) || [];
}

// Function 2: Save a new message
function saveMessage(contactDetails) {
    const savedMessages = getSavedMessages();

    savedMessages.push(contactDetails);

    localStorage.setItem("contactMessages", JSON.stringify(savedMessages));
}

// Function 3: Display a confirmation message
function displayMessage(name) {
    formMessage.textContent = `Thank you, ${name}! Your message has been saved in this browser.`;
}

// Listen for contact form submission
contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.querySelector("#name").value.trim();
    const email = document.querySelector("#email").value.trim();
    const subject = document.querySelector("#subject").value.trim();
    const message = document.querySelector("#message").value.trim();

    if (name === "" || email === "" || subject === "" || message === "") {
        formMessage.textContent = "Please complete all fields.";
        return;
    }

    const contactDetails = {
        name: name,
        email: email,
        subject: subject,
        message: message,
        date: new Date().toLocaleString()
    };

    saveMessage(contactDetails);
    displayMessage(name);

    contactForm.reset();
});
