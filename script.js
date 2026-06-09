/* ═══════════════════════════════════════════════
   PORTFOLIO SCRIPT — Rupam Das
═══════════════════════════════════════════════ */

/* ─── 1. Navbar scroll effect ─────────────────── */
const navbar = document.getElementById('navbar');
const backToTop = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
    const scrolled = window.scrollY > 60;
    navbar.classList.toggle('scrolled', scrolled);
    backToTop.classList.toggle('visible', window.scrollY > 400);
    highlightNavLink();
});

/* ─── 2. Active nav link on scroll ───────────────*/
function highlightNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const links = document.querySelectorAll('.nav-link');
    let current = '';

    sections.forEach(section => {
        if (window.scrollY >= section.offsetTop - 120) {
            current = section.getAttribute('id');
        }
    });

    links.forEach(link => {
        link.classList.toggle('active', link.dataset.section === current);
    });
}

/* ─── 3. Mobile menu toggle ──────────────────────*/
const menuToggle = document.getElementById('menuToggle');
const mobileMenu = document.getElementById('mobileMenu');
const mobLinks = document.querySelectorAll('.mob-link');

menuToggle.addEventListener('click', () => {
    mobileMenu.classList.toggle('open');
});
mobLinks.forEach(link => {
    link.addEventListener('click', () => mobileMenu.classList.remove('open'));
});

/* ─── 4. Scroll reveal (Intersection Observer) ─── */
const revealEls = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver(
    (entries, observer) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('active');
            observer.unobserve(entry.target);
        });
    },
    { threshold: 0.12, rootMargin: '0px 0px -60px 0px' }
);
revealEls.forEach(el => revealObserver.observe(el));

/* ─── 5. Skill bar animation ─────────────────────*/
const barFills = document.querySelectorAll('.bar-fill');
const barObserver = new IntersectionObserver(
    (entries, observer) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            const bar = entry.target;
            const width = bar.dataset.width || '0';
            bar.style.width = width + '%';
            observer.unobserve(bar);
        });
    },
    { threshold: 0.3 }
);
barFills.forEach(bar => barObserver.observe(bar));

/* ─── 6. Typing animation ────────────────────────*/
const phrases = [
    'Beautiful UIs.',
    'React Apps.',
    'FastAPI Backends.',
    'Next.js Experiences.',
    'Clean Code.',
];
let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typedEl = document.getElementById('typed');

function typeLoop() {
    if (!typedEl) return;
    const currentPhrase = phrases[phraseIndex];

    if (isDeleting) {
        typedEl.textContent = currentPhrase.slice(0, charIndex--);
    } else {
        typedEl.textContent = currentPhrase.slice(0, charIndex++);
    }

    let speed = isDeleting ? 50 : 100;

    if (!isDeleting && charIndex > currentPhrase.length) {
        isDeleting = true;
        speed = 1800; // pause before deleting
    } else if (isDeleting && charIndex < 0) {
        isDeleting = false;
        charIndex = 0;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        speed = 300;
    }

    setTimeout(typeLoop, speed);
}
typeLoop();

/* ─── 7. Contact form feedback ───────────────────*/
const contactForm = document.getElementById('contactForm');
const submitBtn   = document.getElementById('submitBtn');
const btnText     = document.getElementById('btnText');
const btnIcon     = document.getElementById('btnIcon');

if (contactForm) {
    contactForm.addEventListener('submit', e => {
        e.preventDefault();

        // Loading state
        submitBtn.disabled = true;
        btnText.textContent = 'Sending…';
        btnIcon.className = 'fas fa-spinner fa-spin';
        submitBtn.style.opacity = '0.8';

        // Simulate network request
        setTimeout(() => {
            // Success state
            btnText.textContent = 'Message Sent!';
            btnIcon.className = 'fas fa-check';
            submitBtn.style.opacity = '1';
            submitBtn.style.background = 'linear-gradient(135deg, #22c55e, #16a34a)';
            contactForm.reset();

            // Reset button after 3 seconds
            setTimeout(() => {
                submitBtn.disabled = false;
                btnText.textContent = 'Send Message';
                btnIcon.className = 'fas fa-paper-plane';
                submitBtn.style.background = '';
            }, 3000);
        }, 1500);
    });
}

/* ─── 8. Smooth scroll for anchor links ──────────*/
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});