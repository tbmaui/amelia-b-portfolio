import './style.css'

document.addEventListener('DOMContentLoaded', () => {
    // Navigation Scroll Effect - Always visible, subtle shadow on scroll works best or just static
    const nav = document.querySelector('nav');
    // Ensure initial state is visible
    nav.classList.remove('bg-transparent', 'py-6');
    nav.classList.add('bg-primary/95', 'backdrop-blur-sm', 'shadow-md', 'py-4');

    // Optional: Only toggle shadow/padding if desired, but user wants it visible "the whole time".
    // We'll keep it static solid for consistency as requested.

    // Reveal on Scroll
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const revealCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal-active');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    };

    const observer = new IntersectionObserver(revealCallback, observerOptions);
    const revealElements = document.querySelectorAll('.reveal');
    revealElements.forEach(el => observer.observe(el));
});
