document.addEventListener('DOMContentLoaded', () => {
    // --- 1. SELECTIONS ---
    const unlocker = document.getElementById("pillar-unlocker");
    const grid = document.getElementById("impact-grid-container");
    const statNumbers = document.querySelectorAll('.stat-number');
    const welcomeCard = document.querySelector('.welcome-card');
    const heroSlides = document.querySelectorAll('.hero-slide');
    const heroPrefix = document.querySelector('.hero-wing-text');
    const heroName = document.querySelector('.hero-wing-name');
    const heroTagline = document.querySelector('.hero-tagline');
    const heroPrevButton = document.querySelector('.hero-nav-prev');
    const heroNextButton = document.querySelector('.hero-nav-next');
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let heroIndex = 0;
    let heroTimer = null;

    const updateHeroText = (slide) => {
        if (!slide || !heroPrefix || !heroName || !heroTagline) return;

        const prefix = slide.dataset.heroPrefix || '';
        const title = slide.dataset.heroTitle || '';
        const tagline = slide.dataset.heroTagline || '';
        const formattedTitle = title
            .split('<br>')
            .map((line) => `<span class="hero-wing-name-line">${line.trim()}</span>`)
            .join('');

        heroPrefix.textContent = prefix;
        heroName.innerHTML = formattedTitle;
        heroTagline.textContent = tagline;
    };

    const showHeroSlide = (index) => {
        if (!heroSlides.length) return;
        heroSlides.forEach((slide, slideIndex) => {
            slide.classList.toggle('is-active', slideIndex === index);
        });
        updateHeroText(heroSlides[index]);
        heroIndex = index;
    };

    const startHeroSlideshow = () => {
        if (heroSlides.length < 2 || prefersReducedMotion) return;
        clearInterval(heroTimer);
        heroTimer = setInterval(() => {
            const nextIndex = (heroIndex + 1) % heroSlides.length;
            showHeroSlide(nextIndex);
        }, 5000);
    };

    const changeHeroSlide = (direction) => {
        if (!heroSlides.length) return;
        const nextIndex = (heroIndex + direction + heroSlides.length) % heroSlides.length;
        showHeroSlide(nextIndex);
        startHeroSlideshow();
    };

    if (heroSlides.length) {
        showHeroSlide(0);
        startHeroSlideshow();
    }

    if (heroPrevButton) {
        heroPrevButton.addEventListener('click', () => {
            changeHeroSlide(-1);
        });
    }

    if (heroNextButton) {
        heroNextButton.addEventListener('click', () => {
            changeHeroSlide(1);
        });
    }

    // --- 2. THE COUNTER LOGIC ---
    const countUp = (el) => {
        const target = +el.getAttribute('data-target');
        const duration = 1000;
        const startTime = performance.now();

        const updateCount = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const easeOutQuad = (t) => t * (2 - t);
            const currentNum = Math.floor(easeOutQuad(progress) * target);

            el.innerText = currentNum;

            if (progress < 1) {
                el.animationFrame = requestAnimationFrame(updateCount);
            } else {
                el.innerText = target;
            }
        };
        el.animationFrame = requestAnimationFrame(updateCount);
    };

    // --- 3. THE OBSERVERS ---
    const statObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            const el = entry.target;
            if (entry.isIntersecting) {
                cancelAnimationFrame(el.animationFrame);
                countUp(el);
            } else {
                cancelAnimationFrame(el.animationFrame);
                el.innerText = "0";
            }
        });
    }, { threshold: 0.3 });

    statNumbers.forEach(num => statObserver.observe(num));

    const welcomeObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
                welcomeObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2 });

    if (welcomeCard) welcomeObserver.observe(welcomeCard);

    // --- 4. INTERACTION LOGIC ---

    // Consolidated Core Values Interaction (Fixed Double-Click)
    if (unlocker && grid) {
        unlocker.addEventListener("click", () => {
            // Force visible immediately
            grid.style.display = 'block';

            // Allow a tiny frame for display to register before animating
            requestAnimationFrame(() => {
                grid.classList.remove("hidden");
                grid.classList.add("active");
                grid.scrollIntoView({ behavior: 'smooth', block: 'start' });
            });
        });
    }

    // REMOVED: The window scroll listener that was hiding the grid automatically.
    // This allows the section to stay visible once opened.

});

const observerOptions = {
    threshold: 0.2
};

document.addEventListener('DOMContentLoaded', () => {
    // Only run this script on pages with the legendary welcome section.
    const legendarySection = document.querySelector('.legendary-welcome');
    if (!legendarySection) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let waveTime = 0;
    const waves = document.querySelectorAll('.energy-wave');
    let wavesActive = false;
    let wavesFrame = null;

    function updateWaves() {
        if (!wavesActive || waves.length === 0) return;
        waveTime += 0.02;
        waves.forEach((wave, i) => {
            const progress = (waveTime + i * 0.5) % 4;
            wave.style.transform = `translateX(${progress * 25 - 100}%)`;
            wave.style.opacity = progress < 0.25 || progress > 0.75 ? 0 : 1;
        });
        wavesFrame = requestAnimationFrame(updateWaves);
    }

    const waveObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.target !== legendarySection) return;
            wavesActive = entry.isIntersecting;

            if (wavesActive && !wavesFrame) {
                wavesFrame = requestAnimationFrame(updateWaves);
            }

            if (!wavesActive && wavesFrame) {
                cancelAnimationFrame(wavesFrame);
                wavesFrame = null;
            }
        });
    }, { threshold: 0.05 });

    waveObserver.observe(legendarySection);

    const particles = document.querySelectorAll('.legendary-welcome .particle');
    particles.forEach((particle, i) => {
        particle.style.animationDuration = `${20 + i * 2}s`;
        particle.style.animationDelay = `${-i * 2}s`;
    });
});
