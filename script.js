const form = document.getElementById("contactForm");

form.addEventListener("submit", function(e) {
    e.preventDefault();

    let valid = true;

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();

    document.getElementById("nameError").textContent = "";
    document.getElementById("emailError").textContent = "";

    if (name === "") {
        document.getElementById("nameError").textContent = "Name required";
        valid = false;
    }

    if (email === "" || !email.includes("@")) {
        document.getElementById("emailError").textContent = "Valid email required";
        valid = false;
    }

    if (valid) {
        alert("Form submitted successfully!");
        form.reset();
    }
});