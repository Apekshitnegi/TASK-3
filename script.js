// ================= CONTACT FORM =================

const form = document.getElementById("contactForm");

if (form) {

    form.addEventListener("submit", function (e) {

        e.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();

        // Validation
        if (name === "" || email === "" || message === "") {
            alert("Please fill all fields.");
            return;
        }

        // Email Validation
        const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

        if (!email.match(emailPattern)) {
            alert("Please enter a valid email.");
            return;
        }

        // Get Existing Data
        let contacts = JSON.parse(localStorage.getItem("contacts")) || [];

        // Add New Data
        contacts.push({
            name: name,
            email: email,
            message: message
        });

        // Save in LocalStorage
        localStorage.setItem("contacts", JSON.stringify(contacts));

        alert("Message Sent Successfully!");

        form.reset();

    });

}