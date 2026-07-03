document.addEventListener('DOMContentLoaded', () => {
    const gallerySections = document.querySelectorAll('.gallery-section');
    const clickableImages = document.querySelectorAll('.gallery-card img, .gallery-feature-image');
    const lightbox = document.createElement('div');

    lightbox.className = 'gallery-lightbox';
    lightbox.hidden = true;
    lightbox.innerHTML = `
        <div class="gallery-lightbox-dialog" role="dialog" aria-modal="true" aria-label="Expanded gallery image">
            <button class="gallery-lightbox-close" type="button" aria-label="Close image popup">Back</button>
            <img class="gallery-lightbox-image" src="" alt="">
        </div>
    `;

    document.body.appendChild(lightbox);

    const lightboxImage = lightbox.querySelector('.gallery-lightbox-image');
    const lightboxClose = lightbox.querySelector('.gallery-lightbox-close');

    const openLightbox = (image) => {
        if (!lightboxImage) {
            return;
        }

        lightboxImage.src = image.currentSrc || image.src;
        lightboxImage.alt = image.alt || 'Gallery image';
        lightbox.hidden = false;
        document.body.style.overflow = 'hidden';
    };

    const closeLightbox = () => {
        if (!lightboxImage) {
            return;
        }

        lightbox.hidden = true;
        lightboxImage.src = '';
        document.body.style.overflow = '';
    };

    gallerySections.forEach((section, index) => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(24px)';
        section.style.transition = `opacity 0.45s ease ${index * 0.06}s, transform 0.45s ease ${index * 0.06}s`;
    });

    const revealSections = () => {
        gallerySections.forEach((section) => {
            const top = section.getBoundingClientRect().top;
            if (top < window.innerHeight - 70) {
                section.style.opacity = '1';
                section.style.transform = 'translateY(0)';
            }
        });
    };

    revealSections();
    window.addEventListener('scroll', revealSections, { passive: true });

    clickableImages.forEach((image) => {
        image.addEventListener('click', () => openLightbox(image));
    });

    if (lightboxClose) {
        lightboxClose.addEventListener('click', closeLightbox);
    }

    lightbox.addEventListener('click', (event) => {
        if (event.target === lightbox) {
            closeLightbox();
        }
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && !lightbox.hidden) {
            closeLightbox();
        }
    });
});
