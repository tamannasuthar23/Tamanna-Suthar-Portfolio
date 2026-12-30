document.addEventListener('DOMContentLoaded', function () {
    setupHeader();
    setupMobileMenu();
    setupScrollReveal();
    setupNavigation();
    setupTimelineFilters();
    setupCertificateModal();
    setupBackToTop();
    setupContactForm();
});

function setupHeader() {
    const header = document.getElementById('header');
    if (!header) return;

    window.addEventListener('scroll', function () {
        header.classList.toggle('scrolled', window.scrollY > 40);
    });
}

function setupMobileMenu() {
    const button = document.getElementById('mobileToggle');
    const menu = document.getElementById('mobileNavDrawer');
    const links = document.querySelectorAll('.mobile-nav-link, .mobile-cta');

    if (!button || !menu) return;

    function closeMenu() {
        menu.classList.remove('open');
        button.classList.remove('active');
        button.setAttribute('aria-expanded', 'false');
        menu.setAttribute('aria-hidden', 'true');
    }

    button.addEventListener('click', function () {
        const isOpen = menu.classList.toggle('open');
        button.classList.toggle('active', isOpen);
        button.setAttribute('aria-expanded', isOpen);
        menu.setAttribute('aria-hidden', !isOpen);
    });

    links.forEach(function (link) {
        link.addEventListener('click', closeMenu);
    });

    document.addEventListener('click', function (event) {
        if (menu.classList.contains('open') &&
            !menu.contains(event.target) &&
            !button.contains(event.target)) {
            closeMenu();
        }
    });
}

function setupScrollReveal() {
    const items = document.querySelectorAll('.reveal-fade-up, .reveal-fade-left');

    if (!('IntersectionObserver' in window)) {
        items.forEach(function (item) {
            item.classList.add('revealed');
        });
        return;
    }

    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    items.forEach(function (item) {
        observer.observe(item);
    });
}

function setupNavigation() {
    const sections = document.querySelectorAll('section[id]');
    const links = document.querySelectorAll('.desktop-nav .nav-link');

    function updateActiveLink() {
        let currentSection = '';

        sections.forEach(function (section) {
            if (window.scrollY + 120 >= section.offsetTop) {
                currentSection = section.id;
            }
        });

        links.forEach(function (link) {
            link.classList.toggle('active', link.getAttribute('href') === '#' + currentSection);
        });
    }

    window.addEventListener('scroll', updateActiveLink);
    updateActiveLink();
}

function setupTimelineFilters() {
    const buttons = document.querySelectorAll('.timeline-filters .filter-pill');
    const items = document.querySelectorAll('.timeline-list .timeline-item');

    buttons.forEach(function (button) {
        button.addEventListener('click', function () {
            const filter = button.getAttribute('data-filter');

            buttons.forEach(function (item) {
                item.classList.remove('active');
            });
            button.classList.add('active');

            items.forEach(function (item) {
                const type = item.getAttribute('data-type');
                item.style.display = (filter === 'all' || filter === type) ? 'flex' : 'none';
            });
        });
    });
}

function setupCertificateModal() {
    const modal = document.getElementById('certificateModal');
    const modalImg = document.getElementById('certificateModalImg');
    const modalTitle = document.getElementById('certificateModalTitle');
    const modalIssuer = document.getElementById('certificateModalIssuer');
    const closeBtn = document.getElementById('certificateModalClose');
    const triggers = document.querySelectorAll('.certificate-preview-btn');

    if (!modal || !modalImg || !triggers.length) return;

    function openModal(src, title, issuer) {
        modalImg.src = src;
        modalImg.alt = title + ' - ' + issuer;
        modalTitle.textContent = title;
        modalIssuer.textContent = issuer;
        modal.classList.add('open');
        modal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    }

    function closeModal() {
        modal.classList.remove('open');
        modal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    }

    triggers.forEach(function (btn) {
        btn.addEventListener('click', function () {
            openModal(
                btn.getAttribute('data-cert-src'),
                btn.getAttribute('data-cert-title'),
                btn.getAttribute('data-cert-issuer')
            );
        });
    });

    if (closeBtn) {
        closeBtn.addEventListener('click', closeModal);
    }

    modal.querySelectorAll('[data-close-cert-modal]').forEach(function (el) {
        el.addEventListener('click', closeModal);
    });

    document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape' && modal.classList.contains('open')) {
            closeModal();
        }
    });
}

function setupBackToTop() {
    const button = document.getElementById('backToTop');
    if (!button) return;

    window.addEventListener('scroll', function () {
        button.classList.toggle('visible', window.scrollY > 400);
    });
}

function setupContactForm() {
    const form = document.getElementById('contactForm');
    const button = document.getElementById('submitBtn');
    if (!form || !button) return;

    form.addEventListener('submit', async function (event) {
        event.preventDefault();

        const name = form.querySelector('[name="name"]').value.trim();
        const email = form.querySelector('[name="email"]').value.trim();
        const subject = form.querySelector('[name="subject"]').value.trim();
        const message = form.querySelector('[name="message"]').value.trim();
        let hasError = false;

        clearErrors();

        if (name.length < 2) {
            showFieldError('name', 'Please enter your full name.');
            hasError = true;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            showFieldError('email', 'Please enter a valid email address.');
            hasError = true;
        }

        if (subject.length < 2) {
            showFieldError('subject', 'Please enter a subject.');
            hasError = true;
        }

        if (message.length < 10) {
            showFieldError('message', 'Please enter at least 10 characters.');
            hasError = true;
        }

        if (hasError) return;

        button.disabled = true;
        button.classList.add('loading');

        try {
            const response = await fetch(form.action, {
                method: 'POST',
                body: new FormData(form),
                headers: {
                    'X-Requested-With': 'XMLHttpRequest',
                    'Accept': 'application/json'
                }
            });

            const result = await response.json();

            if (response.ok && result.status === 'success') {
                showToast(result.message, 'success');
                form.reset();
            } else {
                if (result.errors) {
                    Object.keys(result.errors).forEach(function (field) {
                        showFieldError(field, result.errors[field].join(', '));
                    });
                }
                showToast(result.message || 'Please try again.', 'error');
            }
        } catch (error) {
            form.submit();
        } finally {
            button.disabled = false;
            button.classList.remove('loading');
        }
    });

    function showFieldError(field, message) {
        const error = document.getElementById(field + 'Error');
        if (error) {
            error.textContent = message;
            error.classList.add('active');
        }
    }

    function clearErrors() {
        form.querySelectorAll('.field-error').forEach(function (error) {
            error.textContent = '';
            error.classList.remove('active');
        });
    }
}

function showToast(message, type) {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = 'toast toast-' + type;
    toast.setAttribute('role', 'alert');
    toast.textContent = message;
    container.appendChild(toast);

    requestAnimationFrame(function () {
        toast.classList.add('show');
    });

    setTimeout(function () {
        toast.classList.remove('show');
        setTimeout(function () {
            toast.remove();
        }, 400);
    }, 5000);
}
