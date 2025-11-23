const form = document.getElementById("contactForm");
const successMsg = document.getElementById("successMsg");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");

const nameRegex = /^[A-Za-z ]+$/;
const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[A-Za-z]{2,}$/;

nameInput.addEventListener("input", () => {
    !nameRegex.test(nameInput.value.trim())
        ? setError(nameInput, "Only letters and spaces allowed")
        : clearError(nameInput);
});

emailInput.addEventListener("input", () => {
    !emailRegex.test(emailInput.value.trim())
        ? setError(emailInput, "Enter a valid email (example: correctmail123@example.com)")
        : clearError(emailInput);
});

messageInput.addEventListener("input", () => {
    messageInput.value.trim() === ""
        ? setError(messageInput, "Message cannot be empty")
        : clearError(messageInput);
});

document.querySelectorAll('input[name="topic"]').forEach(box => {
    box.addEventListener("change", () => {
        document.getElementById("checkboxError").textContent = "";
    });
});

form.addEventListener("submit", (e) => {
    e.preventDefault();
    let valid = true;

    document.querySelectorAll(".error-message").forEach(el => el.textContent = "");
    successMsg.style.display = "none";

    if (!nameRegex.test(nameInput.value.trim())) {
        setError(nameInput, "Only letters and spaces allowed");
        valid = false;
    }

    if (!emailRegex.test(emailInput.value.trim())) {
        setError(emailInput, "Enter a valid email");
        valid = false;
    }

    if (messageInput.value.trim() === "") {
        setError(messageInput, "Message cannot be empty");
        valid = false;
    }

    const selectedTopics = document.querySelectorAll('input[name="topic"]:checked');
    if (selectedTopics.length === 0) {
        document.getElementById("checkboxError").textContent =
            "Please select at least one option.";
        valid = false;
    }

    if (valid) {
        successMsg.textContent = "Form submitted successfully!";
        successMsg.style.display = "block";

        form.reset();
        setTimeout(() => successMsg.style.display = "none", 3000);
    }
});

function setError(input, message) {
    input.nextElementSibling.textContent = message;
}

function clearError(input) {
    input.nextElementSibling.textContent = "";
}
