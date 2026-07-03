document.addEventListener("DOMContentLoaded", () => {
    const revealItems = document.querySelectorAll(".management-page-content .reveal");

    if (!revealItems.length) {
        return;
    }

    const observerOptions = { threshold: 0.15 };
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
            }
        });
    }, observerOptions);

    revealItems.forEach((item) => observer.observe(item));
});
