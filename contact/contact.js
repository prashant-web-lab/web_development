// Wait for DOM to load
document.addEventListener('DOMContentLoaded', () => {

    // --- Contact Form ---
    const contactForm = document.getElementById('contactForm');
    const contactName = document.getElementById('name');
    const contactEmail = document.getElementById('email');
    const contactPhone = document.getElementById('phone');
    const contactMessage = document.getElementById('message');
    const contactMsg = document.getElementById('contactMsg');

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = contactName.value.trim();
        const email = contactEmail.value.trim();
        const phone = contactPhone.value.trim();
        const message = contactMessage.value.trim();
        // Validation
        if(name === "" || email === "" || phone === "" || message === ""){
            contactMsg.textContent = "All fields are required!";
            contactMsg.style.color = "red";
            return;
        }

        if(!validateEmail(email)){
            contactMsg.textContent = "Please enter a valid email!";
            contactMsg.style.color = "red";
            return;
        }

        // Optional: phone number validation (basic)
        const phoneRegex = /^[0-9]{7,15}$/;
        if(!phoneRegex.test(phone)){
            contactMsg.textContent = "Please enter a valid phone number!";
            contactMsg.style.color = "red";
            return;
        }

        // If all valid
        contactMsg.textContent = "Message sent successfully!";
        contactMsg.style.color = "green";

        // Optional: reset form
        contactForm.reset();

        // --- Optional: AJAX submission ---
        /*
        fetch('submit_form.php', {
            method: 'POST',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            body: `username=${encodeURIComponent(name)}&email=${encodeURIComponent(email)}&p_number=${encodeURIComponent(phone)}&message=${encodeURIComponent(message)}`
        })
        .then(response => response.text())
        .then(data => contactMsg.textContent = data)
        .catch(err => contactMsg.textContent = "Error submitting form.");
        */
    });

    // --- Helper function: email validation ---
    function validateEmail(email){
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }

});