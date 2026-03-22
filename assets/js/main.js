// Sticky Navigation
const header = document.querySelector('header');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.classList.add('sticky');
        header.style.padding = '0.5rem 0';
        header.style.background = 'rgba(15, 23, 42, 0.95)';
    } else {
        header.classList.remove('sticky');
        header.style.padding = '1rem 0';
        header.style.background = 'rgba(30, 41, 59, 0.7)';
    }
});

// Mobile Menu Toggle
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');

if (navToggle) {
    navToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        navToggle.classList.toggle('fa-bars');
        navToggle.classList.toggle('fa-xmark');
    });
}

// Close menu when link is clicked
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        if (navToggle) {
            navToggle.classList.add('fa-bars');
            navToggle.classList.remove('fa-xmark');
        }
    });
});

// Scroll Reveal Animation
const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target); // Only reveal once
        }
    });
}, observerOptions);

// Select all elements to reveal
const revealElements = document.querySelectorAll('.service-card, .stat-item, .hero-content, .section-header, .reveal-init, section > div');
revealElements.forEach(el => {
    el.classList.add('reveal');
    observer.observe(el);
});

// Fallback: If observer fails or elements are already in view, show them
setTimeout(() => {
    revealElements.forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight) {
            el.classList.add('visible');
        }
    });
}, 1000);

// Smooth Scrolling for all internal links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});
