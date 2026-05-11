/* ═══════════════════════════════════════════════
   learnwithTLB — Main JavaScript
   ═══════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', function () {

    /* ── NAVIGATION TOGGLE (Mobile) ──────────────── */
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const navbar = document.getElementById('navbar');

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function () {
            const isOpen = navMenu.classList.toggle('nav__menu--open');
            navToggle.classList.toggle('nav__toggle--open', isOpen);
            navToggle.setAttribute('aria-expanded', isOpen);
            document.body.style.overflow = isOpen ? 'hidden' : '';
        });

        // Close menu when a nav link is clicked (but not dropdown toggles)
        navMenu.querySelectorAll('.nav__link:not(.nav__dropdown-toggle), .nav__dropdown-item').forEach(link => {
            link.addEventListener('click', function () {
                navMenu.classList.remove('nav__menu--open');
                navToggle.classList.remove('nav__toggle--open');
                navToggle.setAttribute('aria-expanded', 'false');
                document.body.style.overflow = '';
            });
        });
    }

    /* ── DROPDOWN TOGGLES (Mobile) ──────────────── */
    const dropdownToggles = document.querySelectorAll('.nav__dropdown-toggle');

    dropdownToggles.forEach(toggle => {
        toggle.addEventListener('click', function (e) {
            if (window.innerWidth <= 768) {
                e.preventDefault();
                const parent = this.closest('.nav__dropdown');
                parent.classList.toggle('nav__dropdown--open');
            }
        });
    });

    /* ── SCROLL EFFECTS ─────────────────────────── */
    let scrollTimeout;
    window.addEventListener('scroll', function () {
        if (!scrollTimeout) {
            scrollTimeout = setTimeout(function () {
                scrollTimeout = null;

                // Navbar shadow on scroll
                if (navbar) {
                    if (window.scrollY > 20) {
                        navbar.classList.add('nav--scrolled');
                    } else {
                        navbar.classList.remove('nav--scrolled');
                    }
                }

                // Active nav link based on scroll position
                updateActiveNavLink();
            }, 50);
        }
    }, { passive: true });

    /* ── ACTIVE NAV LINK ────────────────────────── */
    function updateActiveNavLink() {
        const currentPath = window.location.pathname.split('/').pop() || 'index.html';
        const navLinks = document.querySelectorAll('.nav__link');

        navLinks.forEach(link => {
            link.classList.remove('active');
            const href = link.getAttribute('href');
            if (href === currentPath ||
                (currentPath === '' && href === 'index.html') ||
                (currentPath === '/' && href === 'index.html')) {
                link.classList.add('active');
            }
        });
    }

    // Set active on load
    updateActiveNavLink();

    /* ── SMOOTH SCROLL FOR ANCHOR LINKS ─────────── */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href').substring(1);
            const target = document.getElementById(targetId);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    /* ── FADE-UP INTERSECTION OBSERVER ──────────── */
    const fadeElements = document.querySelectorAll('.fade-up');

    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver(function (entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.animationPlayState = 'running';
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

        fadeElements.forEach(el => {
            el.style.animationPlayState = 'paused';
            observer.observe(el);
        });
    } else {
        // Fallback: play all animations immediately
        fadeElements.forEach(el => {
            el.style.animationPlayState = 'running';
        });
    }

    /* ── FORM HANDLING ──────────────────────────── */
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'Sending...';
            submitBtn.disabled = true;

            // Simulate submission (replace with actual fetch/AJAX)
            setTimeout(function () {
                submitBtn.textContent = 'Message Sent ✓';
                submitBtn.style.background = 'var(--green)';
                contactForm.reset();

                setTimeout(function () {
                    submitBtn.textContent = originalText;
                    submitBtn.style.background = '';
                    submitBtn.disabled = false;
                }, 3000);
            }, 1200);
        });
    }

    /* ── NEWSLETTER FORM ────────────────────────── */
    const newsletterForms = document.querySelectorAll('.newsletter__form');
    newsletterForms.forEach(form => {
        form.addEventListener('submit', function (e) {
            e.preventDefault();
            const input = form.querySelector('input[type="email"]');
            const button = form.querySelector('button');
            if (input && button) {
                const originalText = button.textContent;
                button.textContent = 'Subscribed ✓';
                button.style.background = 'var(--green)';
                input.value = '';
                setTimeout(function () {
                    button.textContent = originalText;
                    button.style.background = '';
                }, 3000);
            }
        });
    });

    /* ── CURRENT YEAR ───────────────────────────── */
    const yearElements = document.querySelectorAll('[data-year]');
    const currentYear = new Date().getFullYear();
    yearElements.forEach(el => {
        el.textContent = currentYear;
    });

}); // End DOMContentLoaded