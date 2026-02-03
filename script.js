// AuraRetreat Logic

document.addEventListener('DOMContentLoaded', () => {
    // Loader Logic
    const loader = document.querySelector('.loader-overlay');
    setTimeout(() => {
        loader.classList.add('hidden');
    }, 1000); // Fake load time

    // Navbar Scroll Effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Parallax Effect for Hero BG
    const heroBg = document.querySelector('.hero-bg-parallax');
    window.addEventListener('scroll', () => {
        const scrollPosition = window.scrollY;
        // Move background slower than scroll
        heroBg.style.transform = `translateY(${scrollPosition * 0.5}px)`;
    });

    // Fade In on Scroll (Intersection Observer)
    const observerOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    const fadeElements = document.querySelectorAll('.fade-in-up');
    fadeElements.forEach(el => observer.observe(el));

    // Mobile Menu Toggle
    const menuBtn = document.querySelector('.menu-btn');
    const navLinks = document.querySelector('.nav-links');

    if (menuBtn) {
        menuBtn.addEventListener('click', () => {
            if (navLinks.style.display === 'flex') {
                navLinks.style.display = 'none';
            } else {
                navLinks.style.display = 'flex';
            }
        });
    }

    // Smooth Scroll for specific anchor limits (optional refinement)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                // If on mobile, close menu
                if (window.innerWidth <= 768) {
                    navLinks.style.display = 'none';
                }

                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
});
