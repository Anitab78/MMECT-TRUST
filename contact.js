document.addEventListener('DOMContentLoaded', () => {
    const observerOptions = {
        threshold: 0.1, // Trigger earlier so the user doesn't see a blank screen
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Optional: stop observing once it's visible
                observer.unobserve(entry.target); 
            }
        });
    }, observerOptions);

    const reveals = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-up');
    
    reveals.forEach(el => {
        observer.observe(el);
    });

    // Handle the Form submission
    const form = document.getElementById('mmect-contact-form');
    if(form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const btnSpan = form.querySelector('.submit-btn span');
            btnSpan.innerText = "Sending...";
            
            setTimeout(() => {
                btnSpan.innerText = "Message Sent! ✓";
                form.reset();
            }, 2000);
        });
    }
});