/* Portfolio Website JavaScript */

document.addEventListener('DOMContentLoaded', () => {
    const header = document.querySelector('[data-header]');
    const toggle = document.querySelector('[data-toggle-menu]');
    const nav = document.getElementById('navigation');
    const navLinks = nav ? Array.from(nav.querySelectorAll('a[href^="#"]')) : [];
    const sections = navLinks.map(link => document.querySelector(link.getAttribute('href'))).filter(Boolean);
    const animated = document.querySelectorAll('[data-animate]');

    function setActiveLink(id) {
        navLinks.forEach(link => {
            const isActive = link.getAttribute('href') === `#${id}`;
            link.classList.toggle('is-active', isActive);
        });
    }

    if (toggle && nav) {
        toggle.addEventListener('click', () => {
            const isOpen = toggle.getAttribute('aria-expanded') === 'true';
            toggle.setAttribute('aria-expanded', String(!isOpen));
            nav.setAttribute('aria-expanded', String(!isOpen));
        });

        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                toggle.setAttribute('aria-expanded', 'false');
                nav.setAttribute('aria-expanded', 'false');
                const target = link.getAttribute('href').replace('#', '');
                setActiveLink(target);
            });
        });
    }

    const highlightOnScroll = () => {
        const scrollPos = window.scrollY + 160;
        let currentSection = sections[0];

        sections.forEach(section => {
            if (section && section.offsetTop <= scrollPos) {
                currentSection = section;
            }
        });

        if (currentSection) {
            setActiveLink(currentSection.id);
        }
    };

    highlightOnScroll();
    window.addEventListener('scroll', highlightOnScroll, { passive: true });

    let lastScroll = 0;
    window.addEventListener('scroll', () => {
        const current = window.scrollY;
        if (header) {
            header.classList.toggle('is-condensed', current > 24);
            header.classList.toggle('is-hidden', current > lastScroll && current > 120);
        }
        lastScroll = current;
    }, { passive: true });

    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.2 });

        animated.forEach(el => observer.observe(el));
    } else {
        animated.forEach(el => el.classList.add('is-visible'));
    }
});