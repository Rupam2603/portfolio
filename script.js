/* ═══════════════════════════════════════════════
   PORTFOLIO MOTION & INTERACTION SCRIPT
═══════════════════════════════════════════════ */

// 1. Mouse Follower Glow
const cursorGlow = document.getElementById('cursorGlow');
document.addEventListener('mousemove', (e) => {
    if (cursorGlow) {
        cursorGlow.style.left = `${e.clientX}px`;
        cursorGlow.style.top = `${e.clientY}px`;
    }
});

// 2. Magnetic Buttons Effect
const magneticElements = document.querySelectorAll('.btn, .nav-inner, .photo-ring');
magneticElements.forEach(el => {
    el.addEventListener('mousemove', (e) => {
        const rect = el.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        el.style.transform = `translate(${x * 0.15}px, ${y * 0.15}px)`;
    });

    el.addEventListener('mouseleave', () => {
        el.style.transform = 'translate(0px, 0px)';
    });
});

// 3. Scroll Navbar & Back to Top Indicator
const navbar = document.getElementById('navbar');
const backToTop = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
    backToTop.classList.toggle('visible', window.scrollY > 400);
    highlightNavLink();
});

function highlightNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const links = document.querySelectorAll('.nav-link');
    let current = '';

    sections.forEach(section => {
        if (window.scrollY >= section.offsetTop - 150) {
            current = section.getAttribute('id');
        }
    });

    links.forEach(link => {
        link.classList.toggle('active', link.dataset.section === current);
    });
}

// 4. Mobile Menu Toggle
const menuToggle = document.getElementById('menuToggle');
const mobileMenu = document.getElementById('mobileMenu');
const mobLinks = document.querySelectorAll('.mob-link');

if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', () => {
        mobileMenu.classList.toggle('open');
    });
    mobLinks.forEach(link => {
        link.addEventListener('click', () => mobileMenu.classList.remove('open'));
    });
}

// 5. Scroll Reveal Observer (Staggered Spring Physics)
const revealEls = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver(
    (entries, observer) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('active');
            observer.unobserve(entry.target);
        });
    },
    { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
);
revealEls.forEach(el => revealObserver.observe(el));

// 6. Skill Bar Filling Animation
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
    { threshold: 0.2 }
);
barFills.forEach(bar => barObserver.observe(bar));

// 7. Dynamic Typing Effect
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

    let speed = isDeleting ? 40 : 80;

    if (!isDeleting && charIndex > currentPhrase.length) {
        isDeleting = true;
        speed = 2000;
    } else if (isDeleting && charIndex < 0) {
        isDeleting = false;
        charIndex = 0;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        speed = 300;
    }

    setTimeout(typeLoop, speed);
}
typeLoop();

// 8. Contact Form Interaction
const contactForm = document.getElementById('contactForm');
const submitBtn   = document.getElementById('submitBtn');
const btnText     = document.getElementById('btnText');
const btnIcon     = document.getElementById('btnIcon');

if (contactForm) {
    contactForm.addEventListener('submit', e => {
        e.preventDefault();
        submitBtn.disabled = true;
        btnText.textContent = 'Sending…';
        btnIcon.className = 'fas fa-spinner fa-spin';

        setTimeout(() => {
            btnText.textContent = 'Message Sent!';
            btnIcon.className = 'fas fa-check';
            submitBtn.style.background = 'linear-gradient(135deg, #10b981, #059669)';
            contactForm.reset();

            setTimeout(() => {
                submitBtn.disabled = false;
                btnText.textContent = 'Send Message';
                btnIcon.className = 'fas fa-paper-plane';
                submitBtn.style.background = '';
            }, 3000);
        }, 1200);
    });
}
