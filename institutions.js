

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. DYNAMIC MOUSE-FOLLOWING AURORA GLOW
    const wrapper = document.querySelector('.premium-inst-wrapper');
    if (wrapper && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        let mouseX = 0;
        let mouseY = 0;
        let glowFrame = null;

        const applyGlow = () => {
            wrapper.style.setProperty('--mouse-x', `${mouseX}px`);
            wrapper.style.setProperty('--mouse-y', `${mouseY}px`);
            glowFrame = null;
        };

        wrapper.addEventListener('mousemove', (e) => {
            const rect = wrapper.getBoundingClientRect();
            mouseX = e.clientX - rect.left;
            mouseY = e.clientY - rect.top;

            if (glowFrame) return;
            glowFrame = requestAnimationFrame(applyGlow);
        }, { passive: true });
    }

    // 2. INTERSECTION OBSERVER (SMOOTH REVEAL)
    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal-active');
                // Once it reveals, we can stop observing
                revealObserver.unobserve(entry.target);
            }
        });
    }, revealOptions);

    document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));
});
