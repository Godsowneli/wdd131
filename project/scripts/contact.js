
const contactForm = document.querySelector("#contact-form");
const formMessage = document.querySelector("#form-message");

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

    let savedMessages = JSON.parse(localStorage.getItem("contactMessages")) || [];

    savedMessages.push(contactDetails);

    localStorage.setItem("contactMessages", JSON.stringify(savedMessages));

    formMessage.textContent = `Thank you, ${name}! Your message has been saved in this browser.`;

    contactForm.reset();
});
