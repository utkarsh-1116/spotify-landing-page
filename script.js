// BUTTON RIPPLE EFFECT (FIXED)
const buttons = document.querySelectorAll("button");

buttons.forEach(btn => {
    btn.addEventListener("click", function (e) {
        const circle = document.createElement("span");

        const rect = this.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        circle.style.left = x + "px";
        circle.style.top = y + "px";

        this.appendChild(circle);

        setTimeout(() => {
            circle.remove();
        }, 600);
    });
});


// NAVBAR SCROLL EFFECT
const navbar = document.querySelector(".navbar");

if (navbar) {
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            navbar.style.background = "#000";
        } else {
            navbar.style.background = "transparent";
        }
    });
}


// FAKE LOGIN INTERACTION
const loginBtn = document.getElementById("loginBtn");

if (loginBtn) {
    loginBtn.addEventListener("click", () => {
        alert("Demo only – Authentication coming soon 🎧");
    });
}

const cards = document.querySelectorAll(".feature-card");

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = 1;
            entry.target.style.transform = "translateY(0)";
        }
    });
}, { threshold: 0.2 });

cards.forEach(card => {
    card.style.opacity = 0;
    card.style.transform = "translateY(40px)";
    observer.observe(card);
});
