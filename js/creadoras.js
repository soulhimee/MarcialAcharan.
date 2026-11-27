(() => {
    const main = document.querySelector('main');
    if (!main) return;

    /* El enlace "Saltar al contenido principal" no se muestra en esta página */
    document.querySelectorAll('.a11y-skip-link, .skip-link')
        .forEach((link) => link.remove());

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* ===== Aparición al desplazarse ===== */
    const revealItems = [...main.querySelectorAll('[data-reveal]')];
    if (revealItems.length) {
        revealItems.forEach((item, index) => {
            item.style.setProperty('--reveal-delay', `${(index % 4) * 90}ms`);
        });

        if (reduceMotion || !('IntersectionObserver' in window)) {
            revealItems.forEach((item) => item.classList.add('is-visible'));
        } else {
            const revealObserver = new IntersectionObserver((entries, observer) => {
                entries.forEach((entry) => {
                    if (!entry.isIntersecting) return;
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target);
                });
            }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });

            revealItems.forEach((item) => revealObserver.observe(item));
        }
    }

    /* ===== Modales ===== */
    const modals = [...main.querySelectorAll('.cr-modal')];
    let lastFocused = null;

    const openModal = (modal) => {
        if (!modal) return;
        lastFocused = document.activeElement;
        modal.hidden = false;
        document.body.style.overflow = 'hidden';
        const closeButton = modal.querySelector('.cr-modal-close');
        if (closeButton) closeButton.focus();
    };

    const closeModal = (modal) => {
        if (!modal || modal.hidden) return;
        modal.hidden = true;
        if (!main.querySelector('.cr-modal:not([hidden])')) {
            document.body.style.overflow = '';
        }
        if (lastFocused instanceof HTMLElement) lastFocused.focus();
    };

    modals.forEach((modal) => {
        modal.addEventListener('click', (event) => {
            if (!(event.target instanceof Element)) return;
            if (event.target.closest('[data-modal-close]')) closeModal(modal);
        });
    });

    main.querySelectorAll('[data-modal-open]').forEach((button) => {
        button.addEventListener('click', () => {
            const target = main.querySelector(`#${button.dataset.modalOpen}`);
            openModal(target);
        });
    });

    /* ===== Lightbox ===== */
    const lightbox = main.querySelector('#cr-lightbox');
    const lightboxImg = lightbox ? lightbox.querySelector('.cr-lightbox-img') : null;

    const openLightbox = (src, alt) => {
        if (!lightbox || !lightboxImg) return;
        lightboxImg.src = src;
        lightboxImg.alt = alt || 'Fotografía ampliada';
        lightbox.hidden = false;
        document.body.style.overflow = 'hidden';
        const closeButton = lightbox.querySelector('.cr-lightbox-close');
        if (closeButton) closeButton.focus();
    };

    const closeLightbox = () => {
        if (!lightbox || lightbox.hidden) return;
        lightbox.hidden = true;
        lightboxImg.removeAttribute('src');
        document.body.style.overflow = '';
    };

    main.querySelectorAll('.cr-gal-item img').forEach((image) => {
        const open = () => openLightbox(image.currentSrc || image.src, image.alt);
        image.style.cursor = 'zoom-in';
        image.addEventListener('click', open);
    });

    /* Espacios editables de la galería: aviso en lugar de imagen inventada */
    main.querySelectorAll('[data-lightbox-empty]').forEach((placeholder) => {
        const notify = () => {
            const note = placeholder.querySelector('span');
            if (!note) return;
            const original = note.dataset.original || note.textContent;
            note.dataset.original = original;
            note.textContent = 'Aquí irá tu fotografía';
            placeholder.classList.add('is-notified');
            window.setTimeout(() => {
                note.textContent = note.dataset.original;
                placeholder.classList.remove('is-notified');
            }, 1600);
        };
        placeholder.addEventListener('click', notify);
        if (placeholder.tagName !== 'BUTTON') {
            placeholder.addEventListener('keydown', (event) => {
                if (event.key !== 'Enter' && event.key !== ' ') return;
                event.preventDefault();
                notify();
            });
        }
    });

    if (lightbox) {
        lightbox.addEventListener('click', (event) => {
            if (!(event.target instanceof Element)) return;
            if (event.target.closest('[data-lightbox-close]')) closeLightbox();
        });
    }

    /* ===== Teclado: Escape cierra paneles ===== */
    document.addEventListener('keydown', (event) => {
        if (event.key !== 'Escape') return;
        const openModalEl = main.querySelector('.cr-modal:not([hidden])');
        if (openModalEl) {
            closeModal(openModalEl);
            return;
        }
        if (lightbox && !lightbox.hidden) closeLightbox();
    });
})();