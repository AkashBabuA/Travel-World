 // Toggle mobile menu
function toggleMenu() {
    document.getElementById("menu").classList.toggle("show");
}

// Form validation
function validateForm() {
    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let message = document.getElementById("message").value.trim();

    if (name === "" || email === "" || message === "") {
        alert("Please fill all fields");
        return false;
    }

    if (!email.includes("@")) {
        alert("Please enter a valid email");
        return false;
    }

    alert("Message sent successfully!");
    return true;
}
