document.addEventListener('DOMContentLoaded', () => {
    const slides = document.querySelectorAll('.mmect-image-slide');
    const prevButton = document.querySelector('.mmect-slider-btn-prev');
    const nextButton = document.querySelector('.mmect-slider-btn-next');

    if (slides.length > 1) {
        let currentIndex = 0;
        let sliderInterval;

        function clearSlideClasses() {
            slides.forEach(slide => {
                slide.classList.remove('is-active', 'is-prev', 'is-next');
            });
        }

        function showSlide(newIndex, direction = 1) {
            clearSlideClasses();
            const prevIndex = currentIndex;
            currentIndex = (newIndex + slides.length) % slides.length;
            if (direction === -1) {
                slides[prevIndex].classList.add('is-next'); // slide down
            } else {
                slides[prevIndex].classList.add('is-prev'); // slide up
            }
            slides[currentIndex].classList.add('is-active');
        }

        const startSlider = () => {
            sliderInterval = setInterval(() => {
                showSlide(currentIndex + 1, 1);
            }, 5000);
        };

        const restartSlider = () => {
            clearInterval(sliderInterval);
            startSlider();
        };

        if (prevButton) {
            prevButton.addEventListener('click', () => {
                showSlide(currentIndex - 1, -1);
                restartSlider();
            });
        }

        if (nextButton) {
            nextButton.addEventListener('click', () => {
                showSlide(currentIndex + 1, 1);
                restartSlider();
            });
        }

        // Initial state
        clearSlideClasses();
        slides[0].classList.add('is-active');
        startSlider();
    }

    const cards = document.querySelectorAll('.vm-card');

    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            card.style.setProperty('--x', `${x}px`);
            card.style.setProperty('--y', `${y}px`);

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = (y - centerY) / 35;
            const rotateY = (centerX - x) / 35;

            card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'rotateX(0deg) rotateY(0deg)';
        });
    });

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, { threshold: 0.1 });

    const items = document.querySelectorAll('.roadmap-item');
    items.forEach((el, index) => {
        el.style.transitionDelay = `${index * 0.15}s`;
        observer.observe(el);
    });
});
