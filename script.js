
const form = document.getElementById("registrationForm");
const successBox = document.getElementById("successBox");

const phoneInput = document.getElementById("phone");

// Allow only numbers in phone field
phoneInput.addEventListener("input", function () {
    this.value = this.value.replace(/[^0-9]/g, "");
});

// Form submission
form.addEventListener("submit", function (event) {

    event.preventDefault();

    // Get form details
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const department = document.getElementById("department").value;
    const year = document.getElementById("year").value;

    const selectedBatch = document.querySelector(
        'input[name="batch"]:checked'
    );

    // Create success message safely
    successBox.replaceChildren();

    const heading = document.createElement("h3");
    heading.textContent = "Registration Successful!";

    const message = document.createElement("p");
    message.textContent = "Welcome, " + name + "! Your registration details have been received.";

    const details = document.createElement("p");
    details.textContent =
        "Email: " + email +
        " | Department: " + department +
        " | Year: " + year +
        " | Batch: " + selectedBatch.value;

    successBox.appendChild(heading);
    successBox.appendChild(message);
    successBox.appendChild(details);

    successBox.style.display = "block";

    successBox.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

    // Reset form after successful registration
    form.reset();

});
