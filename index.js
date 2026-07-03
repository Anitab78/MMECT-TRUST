document.addEventListener("DOMContentLoaded", () => {
    
    /* 1. ACTIVE PAGE IDENTIFIER (Yellow Pill Logic) */
    // Ensures the correct button is yellow based on the page you are viewing
    const currentLocation = window.location.pathname.split("/").pop();
    const navLinks = document.querySelectorAll(".nav-links a");

    navLinks.forEach(link => {
        const linkHref = link.getAttribute("href");
        link.classList.remove("active"); // Clean start
        
        if (linkHref === currentLocation) {
            link.classList.add("active");
        }
        
        // Default to 'Home' if the path is empty or index.html
        if ((currentLocation === "" || currentLocation === "index.html") && linkHref === "home.html") {
            link.classList.add("active");
        }
    });

    /* 2. SCROLL EFFECT (Header Shrink) */
    // Toggles the 'scrolled' class to shrink the header slightly without losing visibility
    const navbar = document.querySelector(".navbar");
    if (navbar) {
        let isScrollTicking = false;
        const syncNavbarOnScroll = () => {
            navbar.classList.toggle("scrolled", window.scrollY > 50);
            isScrollTicking = false;
        };

        syncNavbarOnScroll();
        window.addEventListener("scroll", () => {
            if (isScrollTicking) return;
            isScrollTicking = true;
            requestAnimationFrame(syncNavbarOnScroll);
        }, { passive: true });
    }

    /* 3. COUNTERS LOGIC */
    const counters = document.querySelectorAll(".count");
    const runCounter = (el) => {
        const target = +el.dataset.target;
        let value = 0;
        const step = Math.max(1, Math.round(target / 120));
        const tick = () => {
            value += step;
            if (value < target) {
                el.textContent = Math.floor(value);
                requestAnimationFrame(tick);
            } else {
                el.textContent = target.toLocaleString();
            }
        };
        tick();
    };

    const counterObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                runCounter(entry.target);
                counterObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.6 });
    counters.forEach(c => counterObserver.observe(c));

    /* 4. INTRO OVERLAY HANDLER */
    const intro = document.getElementById('mmct-intro-overlay');
    const skip = document.getElementById('skip-intro');

    if (intro && skip) {
        const introStyles = getComputedStyle(intro);
        const totalDuration = parseFloat(introStyles.getPropertyValue('--intro-total-duration')) || 3500;
        const exitDuration = parseFloat(introStyles.getPropertyValue('--intro-exit-duration')) || 600;
        const autoCloseDelay = Math.max(totalDuration - exitDuration, 0);

        let isIntroClosed = false;

        const closeIntro = () => {
            if (isIntroClosed) return;
            isIntroClosed = true;
            intro.classList.add('exit');
            setTimeout(() => {
                intro.style.display = 'none';
                document.body.style.overflow = 'auto';
            }, exitDuration); 
        };
        const autoCloseTimeout = setTimeout(closeIntro, autoCloseDelay);
        skip.addEventListener('click', () => {
            clearTimeout(autoCloseTimeout);
            closeIntro();
        });
        document.body.style.overflow = 'hidden';
    }

    /* 5. MOBILE MENU HANDLER */
    const menuOverlay = document.getElementById('full-screen-menu');
    const openBtn = document.getElementById('menu-toggle-btn');
    const closeBtn = document.getElementById('menu-close-btn');

    const openMenu = () => {
        if (!menuOverlay) return;
        menuOverlay.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    };

    const closeMenu = () => {
        if (!menuOverlay) return;
        menuOverlay.style.display = 'none';
        document.body.style.overflow = '';
    };

    if (openBtn) openBtn.addEventListener('click', openMenu);
    if (closeBtn) closeBtn.addEventListener('click', closeMenu);

    if (menuOverlay) {
        const links = menuOverlay.querySelectorAll('a');
        links.forEach(link => link.addEventListener('click', closeMenu));
    }

    /* 6. FAST SMOOTH SCROLLING FOR ANCHOR LINKS */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset;
                const startPosition = window.pageYOffset;
                const distance = targetPosition - startPosition;
                const duration = 280;
                let start = null;

                function animation(currentTime) {
                    if (start === null) start = currentTime;
                    const timeElapsed = currentTime - start;
                    const run = easeInOutQuad(timeElapsed, startPosition, distance, duration);
                    window.scrollTo(0, run);
                    if (timeElapsed < duration) requestAnimationFrame(animation);
                }

                function easeInOutQuad(t, b, c, d) {
                    t /= d / 2;
                    if (t < 1) return c / 2 * t * t + b;
                    t--;
                    return -c / 2 * (t * (t - 2) - 1) + b;
                }

                requestAnimationFrame(animation);
            }
        });
    });
});
