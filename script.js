
const toggleBtn = document.getElementById("menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
        navLinks.style.display =
            navLinks.style.display === "flex" ? "none" : "flex";
    });
}
const form = document.getElementById("contactForm");

if (form) {
    form.addEventListener("submit", function (e) {
        e.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();
        const formMessage = document.getElementById("formMessage");

        if (name.length < 3) {
            formMessage.textContent = "Name must be at least 3 characters.";
            return;
        }

        if (!email.includes("@")) {
            formMessage.textContent = "Enter a valid email.";
            return;
        }

        formMessage.textContent = "Message sent successfully!";
        form.reset();
    });
}
