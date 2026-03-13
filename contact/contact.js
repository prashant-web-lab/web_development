document.addEventListener('DOMContentLoaded', () => {

    // --- Newsletter Form ---
    const newsletterForm = document.getElementById('newsletterForm');
    const newsletterEmail = document.getElementById('newsletterEmail');
    const newsletterMsg = document.getElementById('newsletterMsg');

    // --- Contact Form ---
    const contactForm = document.getElementById('contactForm');
    const contactName = document.getElementById('name');
    const contactEmail = document.getElementById('email');
    const contactPhone = document.getElementById('phone');
    const contactMessage = document.getElementById('message');
    const contactMsg = document.getElementById('contactMsg');

    // --- Helper: show message with auto-hide ---
    function showMessage(element, message, color){
        element.textContent = message;
        element.style.color = color;

        // Hide after 3 seconds
        const timeout = setTimeout(() => {
            element.textContent = "";
        }, 3000);

        // Return the timeout id so it can be cleared if needed
        return timeout;
    }

    // --- Helper: validate email ---
    function validateEmail(email){
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }

    // --- Newsletter Form Submission ---
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = newsletterEmail.value.trim();

        if(!validateEmail(email)){
            showMessage(newsletterMsg, "Please enter a valid email!", "red");
            return;
        }

        showMessage(newsletterMsg, "Subscribed successfully!", "green");
        newsletterForm.reset();
    });

    // --- Contact Form Submission ---
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = contactName.value.trim();
        const email = contactEmail.value.trim();
        const phone = contactPhone.value.trim();
        const message = contactMessage.value.trim();

        if(name === "" || email === "" || phone === "" || message === ""){
            showMessage(contactMsg, "All fields are required!", "red");
            return;
        }

        if(!validateEmail(email)){
            showMessage(contactMsg, "Please enter a valid email!", "red");
            return;
        }

        const phoneRegex = /^[0-9]{7,15}$/;
        if(!phoneRegex.test(phone)){
            showMessage(contactMsg, "Please enter a valid phone number!", "red");
            return;
        }

        showMessage(contactMsg, "Message sent successfully!", "green");
        contactForm.reset();
    });

    // --- Clear message when user focuses any input or textarea ---
    const allInputs = document.querySelectorAll('input, textarea');

    allInputs.forEach(input => {
        input.addEventListener('focus', () => {
            // Clear both newsletter and contact messages if any
            newsletterMsg.textContent = "";
            contactMsg.textContent = "";
        });
    });

});