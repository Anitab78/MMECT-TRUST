document.addEventListener('DOMContentLoaded', () => {
    const galleryData = {
        'annual-day-celebrations': {
            title: 'Annual Day & Celebrations',
            images: [
                { src: 'assets/annualday1.jpeg', alt: 'Annual day stage programme' },
                { src: 'assets/annualday2.jpeg', alt: 'Students during annual celebration' },
                { src: 'assets/annualday3.jpeg', alt: 'Cultural programme during annual day' },
                { src: 'assets/annualday4.jpeg', alt: 'Institutional annual day gathering' },
                { src: 'assets/annualday5.jpeg', alt: 'Annual day participants on stage' },
                { src: 'assets/annualday6.jpeg', alt: 'Audience and annual day participants' },
                { src: 'assets/annualday7.jpeg', alt: 'Special event performance at annual day' },
                { src: 'assets/annualday8.jpeg', alt: 'Students during annual celebration programme' },
                { src: 'assets/annualday9.jpeg', alt: 'Annual day celebration moment 9' },
                { src: 'assets/annualday10.jpeg', alt: 'Annual day celebration moment 10' },
                { src: 'assets/annualday11.jpeg', alt: 'Annual day celebration moment 11' },
                { src: 'assets/annualday12.jpeg', alt: 'Annual day celebration moment 12' },
                { src: 'assets/annualday13.jpeg', alt: 'Annual day celebration moment 13' },
                { src: 'assets/annualday14.jpeg', alt: 'Annual day celebration moment 14' },
                { src: 'assets/annualday15.jpeg', alt: 'Annual day celebration moment 15' },
                { src: 'assets/annualday16.jpeg', alt: 'Annual day celebration moment 16' },
                { src: 'assets/annualday17.jpeg', alt: 'Annual day celebration moment 17' },
                { src: 'assets/annualday18.jpeg', alt: 'Annual day celebration moment 18' },
                { src: 'assets/annualday19.jpeg', alt: 'Annual day celebration moment 19' },
                { src: 'assets/annualday20.jpeg', alt: 'Annual day celebration moment 20' },
                { src: 'assets/annualday21.jpeg', alt: 'Annual day celebration moment 21' },
                { src: 'assets/annualday22.jpeg', alt: 'Annual day celebration moment 22' },
                { src: 'assets/annualday23.jpeg', alt: 'Annual day celebration moment 23' },
                { src: 'assets/annualday24.jpeg', alt: 'Annual day celebration moment 24' },
                { src: 'assets/annualday25.jpeg', alt: 'Annual day celebration moment 25' }
            ]
        },
        'sports-athletics': {
            title: 'Sports & Athletics',
            images: [
                { src: 'assets/sport1.jpeg', alt: 'Sports activity at school' },
                { src: 'assets/sport2.jpeg', alt: 'Students during athletics event' },
                { src: 'assets/sport3.jpeg', alt: 'Sports event participation' },
                { src: 'assets/sport4.jpeg', alt: 'Students gathered for sports programme' },
                { src: 'assets/sport5.jpeg', alt: 'Outdoor student event' },
                { src: 'assets/sport6.jpeg', alt: 'Sports day activity' },
                { src: 'assets/sport7.jpeg', alt: 'Athletic participation by students' },
                { src: 'assets/sport8.jpeg', alt: 'Team gathering during sports programme' },
                { src: 'assets/sport10.jpeg', alt: 'Students in sports formation' },
                { src: 'assets/sports11.png', alt: 'Sports event moment 11' },
                { src: 'assets/sports12.png', alt: 'Sports event moment 12' },
                { src: 'assets/sports13.png', alt: 'Sports event moment 13' },
                { src: 'assets/sports14.png', alt: 'Sports event moment 14' },
                { src: 'assets/sports15.png', alt: 'Sports event moment 15' },
                { src: 'assets/sports16.png', alt: 'Sports event moment 16' },
                { src: 'assets/sports17.png', alt: 'Sports event moment 17' },
                { src: 'assets/sports18.png', alt: 'Sports event moment 18' },
                { src: 'assets/sports19.png', alt: 'Sports event moment 19' },
                { src: 'assets/sports20.png', alt: 'Sports event moment 20' },
                { src: 'assets/sports21.png', alt: 'Sports event moment 21' },
                { src: 'assets/sports22.png', alt: 'Sports event moment 22' },
                { src: 'assets/sports23.png', alt: 'Sports event moment 23' },
                { src: 'assets/sports24.png', alt: 'Sports event moment 24' },
                { src: 'assets/sports25.png', alt: 'Sports event moment 25' },
                { src: 'assets/sports26.png', alt: 'Sports event moment 26' },
                { src: 'assets/sports27.png', alt: 'Sports event moment 27' },
                { src: 'assets/sports28.png', alt: 'Sports event moment 28' },
                { src: 'assets/sports29.png', alt: 'Sports event moment 29' },
                { src: 'assets/sports30.png', alt: 'Sports event moment 30' },
                { src: 'assets/sports31.png', alt: 'Sports event moment 31' },
                { src: 'assets/sports32.png', alt: 'Sports event moment 32' },
                { src: 'assets/sports33.png', alt: 'Sports event moment 33' },
                { src: 'assets/sports34.png', alt: 'Sports event moment 34' },
                { src: 'assets/sports35.png', alt: 'Sports event moment 35' },
                { src: 'assets/sports36.png', alt: 'Sports event moment 36' },
                { src: 'assets/sports37.png', alt: 'Sports event moment 37' },
                { src: 'assets/sports38.png', alt: 'Sports event moment 38' },
                { src: 'assets/sports39.png', alt: 'Sports event moment 39' },
                { src: 'assets/sports40.png', alt: 'Sports event moment 40' },
                { src: 'assets/sports41.png', alt: 'Sports event moment 41' }
            ]
        },
        'scouts-guides': {
            title: 'Scouts & Guides',
            images: [
                { src: 'assets/scout1.jpeg', alt: 'Students in scouts and guides activity' },
                { src: 'assets/scout2.jpeg', alt: 'Group participation in scouts programme' },
                { src: 'assets/scout3.jpeg', alt: 'Students assembled for scout activity' },
                { src: 'assets/scout4.jpeg', alt: 'Students in co-curricular activity' },
                { src: 'assets/scout5.jpeg', alt: 'Scouts and guides team gathering' },
                { src: 'assets/scout6.jpeg', alt: 'Students in disciplined formation' },
                { src: 'assets/scout7.jpeg', alt: 'Group presentation during scout activity' },
                { src: 'assets/scout8.jpeg', alt: 'School scouts gathering' },
                { src: 'assets/scout9.jpeg', alt: 'Institutional scout team activity' },
                { src: 'assets/scout10.jpeg', alt: 'Student participation in service activity' },
                // { src: 'assets/scout16.jpeg', alt: 'Scouts and guides activity moment 16' },
                // { src: 'assets/scout17.jpeg', alt: 'Scouts and guides activity moment 17' },
                { src: 'assets/scout18.jpeg', alt: 'Scouts and guides activity moment 18' },
                { src: 'assets/scout19.jpeg', alt: 'Scouts and guides activity moment 19' },
                { src: 'assets/scout20.jpeg', alt: 'Scouts and guides activity moment 20' },
                { src: 'assets/scout21.jpeg', alt: 'Scouts and guides activity moment 21' },
                { src: 'assets/scout22.jpeg', alt: 'Scouts and guides activity moment 22' },
                { src: 'assets/scout23.jpeg', alt: 'Scouts and guides activity moment 23' },
                { src: 'assets/scout24.jpeg', alt: 'Scouts and guides activity moment 24' },
                { src: 'assets/scout25.jpeg', alt: 'Scouts and guides activity moment 25' },
                { src: 'assets/scout26.jpeg', alt: 'Scouts and guides activity moment 26' },
                { src: 'assets/scout27.jpeg', alt: 'Scouts and guides activity moment 27' },
                { src: 'assets/scout28.jpeg', alt: 'Scouts and guides activity moment 28' },
                { src: 'assets/scout29.jpeg', alt: 'Scouts and guides activity moment 29' },
                { src: 'assets/scout30.jpeg', alt: 'Scouts and guides activity moment 30' },
                { src: 'assets/scout31.jpeg', alt: 'Scouts and guides activity moment 31' },
                { src: 'assets/scout32.jpeg', alt: 'Scouts and guides activity moment 32' },
                { src: 'assets/scout33.jpeg', alt: 'Scouts and guides activity moment 33' },
                { src: 'assets/scout34.jpeg', alt: 'Scouts and guides activity moment 34' },
                { src: 'assets/scout35.jpeg', alt: 'Scouts and guides activity moment 35' },
                { src: 'assets/scout36.jpeg', alt: 'Scouts and guides activity moment 36' },
                { src: 'assets/scout37.jpeg', alt: 'Scouts and guides activity moment 37' },
                { src: 'assets/scout38.jpeg', alt: 'Scouts and guides activity moment 38' },
                { src: 'assets/scout39.jpeg', alt: 'Scouts and guides activity moment 39' },
                { src: 'assets/scout40.jpeg', alt: 'Scouts and guides activity moment 40' },
                { src: 'assets/scout41.jpeg', alt: 'Scouts and guides activity moment 41' },
                { src: 'assets/scout42.jpeg', alt: 'Scouts and guides activity moment 42' },
                { src: 'assets/scout43.jpeg', alt: 'Scouts and guides activity moment 43' }
            ]
        },
        'classroom-learning': {
            title: 'Academic Programmes',
            images: [
                { src: 'assets/Academic1.jpeg', alt: 'Students in an academic session' },
                { src: 'assets/Academic2.jpeg', alt: 'Students participating in academic activity' },
                { src: 'assets/Academic3.jpeg', alt: 'Academic learning environment' },
                { src: 'assets/Academic4.jpeg', alt: 'Students engaged in study' },
                { src: 'assets/Academic5.jpeg', alt: 'Teacher with students in class' },
                { src: 'assets/Academic6.jpeg', alt: 'Student participation in academic programme' },
                { src: 'assets/Academic7.jpeg', alt: 'Academic interaction inside classroom' },
                { src: 'assets/Academic8.jpeg', alt: 'Focused classroom session' },
                { src: 'assets/Academic9.jpeg', alt: 'Students listening during lesson' },
                { src: 'assets/Academic10.jpeg', alt: 'Learners during academic programme' },
                { src: 'assets/academic11.jpeg', alt: 'Academic programme moment 11' },
                { src: 'assets/academic12.jpeg', alt: 'Academic programme moment 12' },
                { src: 'assets/academic13.jpeg', alt: 'Academic programme moment 13' }
            ]
        },
        'leadership-legacy': {
            title: 'Moments of Leadership & Legacy',
            groups: [
                {
                    images: [
                        { src: 'assets/legacy1.jpeg', alt: 'Leadership and ceremonial moment 1' },
                        { src: 'assets/legacy2.jpeg', alt: 'Leadership and ceremonial moment 2' },
                        { src: 'assets/legacy3.jpeg', alt: 'Leadership and ceremonial moment 3' },
                        { src: 'assets/legacy4.jpeg', alt: 'Leadership and ceremonial moment 4' },
                        { src: 'assets/legacy5.jpeg', alt: 'Leadership and ceremonial moment 5' },
                        { src: 'assets/legacy6.jpeg', alt: 'Leadership and ceremonial moment 6' },
                        { src: 'assets/legacy7.png', alt: 'Leadership and ceremonial moment 7' },
                        { src: 'assets/legacy8.png', alt: 'Leadership and ceremonial moment 8' },
                        { src: 'assets/legacy9.png', alt: 'Leadership and ceremonial moment 9' },
                        { src: 'assets/legacy10.png', alt: 'Leadership and ceremonial moment 10' },
                        { src: 'assets/legacy11.png', alt: 'Leadership and ceremonial moment 11' },
                        { src: 'assets/legacy12.png', alt: 'Leadership and ceremonial moment 12' },
                        { src: 'assets/legacy13.png', alt: 'Leadership and ceremonial moment 13' },
                        { src: 'assets/legacy14.png', alt: 'Leadership and ceremonial moment 14' }
                    ]
                },
                {
                    title: 'Moments of Leadership',
                    images: [
                        { src: 'assets/legacypro1.png', alt: 'Moment of leadership 1' },
                        { src: 'assets/legacypro2.png', alt: 'Moment of leadership 2' },
                        { src: 'assets/legacypro3.png', alt: 'Moment of leadership 3' },
                        { src: 'assets/legacypro4.png', alt: 'Moment of leadership 4' },
                        { src: 'assets/legacypro5.png', alt: 'Moment of leadership 5' },
                        { src: 'assets/legacypro6.png', alt: 'Moment of leadership 6' },
                        { src: 'assets/legacypro7.png', alt: 'Moment of leadership 7' },
                        { src: 'assets/legacypro8.png', alt: 'Moment of leadership 8' },
                        { src: 'assets/legacypro9.png', alt: 'Moment of leadership 9' },
                        { src: 'assets/legacypro10.png', alt: 'Moment of leadership 10' },
                        { src: 'assets/legacypro11.png', alt: 'Moment of leadership 11' },
                        { src: 'assets/legacypro12.png', alt: 'Moment of leadership 12' },
                        { src: 'assets/legacypro13.png', alt: 'Moment of leadership 13' },
                        { src: 'assets/legacypro14.png', alt: 'Moment of leadership 14' },
                        { src: 'assets/legacypro15.png', alt: 'Moment of leadership 15' },
                        { src: 'assets/legacypro16.png', alt: 'Moment of leadership 16' },
                        { src: 'assets/legacypro17.png', alt: 'Moment of leadership 17' },
                        { src: 'assets/legacypro18.png', alt: 'Moment of leadership 18' },
                        { src: 'assets/legacypro19.png', alt: 'Moment of leadership 19' },
                        { src: 'assets/legacypro20.png', alt: 'Moment of leadership 20' },
                        { src: 'assets/legacypro21.png', alt: 'Moment of leadership 21' },
                        { src: 'assets/legacypro22.png', alt: 'Moment of leadership 22' },
                        { src: 'assets/legacypro23.png', alt: 'Moment of leadership 23' },
                        { src: 'assets/legacypro24.png', alt: 'Moment of leadership 24' },
                        { src: 'assets/legacypro26.png', alt: 'Moment of leadership 26' },
                        { src: 'assets/legacypro27.png', alt: 'Moment of leadership 27' }
                    ]
                }
            ]
        }
    };

    const params = new URLSearchParams(window.location.search);
    const sectionKey = params.get('section');
    const section = galleryData[sectionKey] || galleryData['annual-day-celebrations'];

    const titleEl = document.getElementById('detail-title');
    const gridEl = document.getElementById('detail-grid');
    const bottomBackButton = document.getElementById('detail-bottom-back');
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

    if (!titleEl || !gridEl) {
        return;
    }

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

    document.title = `${section.title} - Gallery - MMECT`;
    titleEl.textContent = section.title;

    const escapeHtml = (value) => {
        if (typeof value !== 'string') {
            return '';
        }

        return value
            .replaceAll('&', '&amp;')
            .replaceAll('<', '&lt;')
            .replaceAll('>', '&gt;')
            .replaceAll('"', '&quot;')
            .replaceAll("'", '&#39;');
    };

    const sectionImages = Array.isArray(section.images) ? section.images : [];
    const sectionGroups = Array.isArray(section.groups) ? section.groups : [];
    const allImages = sectionGroups.length
        ? sectionGroups.flatMap((group) => (Array.isArray(group.images) ? group.images : []))
        : sectionImages;

    if (!allImages.length) {
        gridEl.innerHTML = '<div class="gallery-detail-empty">No images available for this section right now.</div>';
        return;
    }

    if (sectionGroups.length) {
        gridEl.classList.remove('gallery-grid', 'gallery-detail-grid');
        gridEl.classList.add('gallery-detail-groups');

        gridEl.innerHTML = sectionGroups.map((group) => {
            const groupImages = Array.isArray(group.images) ? group.images : [];

            if (!groupImages.length) {
                return '';
            }

            const groupTitle = typeof group.title === 'string' ? group.title : '';
            const titleMarkup = groupTitle
                ? `<h2 class="gallery-subtitle gallery-detail-subtitle">${escapeHtml(groupTitle)}</h2>`
                : '';

            const gridMarkup = `
                <div class="gallery-grid gallery-detail-grid">
                    ${groupImages.map((image) => `
                        <figure class="gallery-card">
                            <img src="${image.src}" alt="${image.alt}" loading="lazy" decoding="async">
                        </figure>
                    `).join('')}
                </div>
            `;

            return `<div class="gallery-detail-group">${titleMarkup}${gridMarkup}</div>`;
        }).join('');
    } else {
        gridEl.classList.add('gallery-grid', 'gallery-detail-grid');
        gridEl.classList.remove('gallery-detail-groups');

        gridEl.innerHTML = sectionImages.map((image) => `
            <figure class="gallery-card">
                <img src="${image.src}" alt="${image.alt}" loading="lazy" decoding="async">
            </figure>
        `).join('');
    }

    gridEl.querySelectorAll('img').forEach((image) => {
        image.addEventListener('click', () => openLightbox(image));
    });

    if (lightboxClose) {
        lightboxClose.addEventListener('click', closeLightbox);
    }

    if (bottomBackButton) {
        bottomBackButton.addEventListener('click', () => {
            if (window.history.length > 1) {
                window.history.back();
                return;
            }

            window.location.href = 'gallery.html';
        });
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
