/**
 * PROMO RELÂMPAGO - Main Behavior
 * Minimal JavaScript focused on performance and interaction tracking.
 */

document.addEventListener('DOMContentLoaded', () => {

    // 1. Simple Intersection Observer to fade in elements on scroll
    // This creates a smoother, premium feel
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Stop observing once animated in to save performance
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Apply baseline opacity and transform via CSS dynamically instead of a hardcoded class 
    // to strictly elements we want to "pop" in
    const fadeElements = document.querySelectorAll('.section-title, .product-card, .phone-tier, .trust-item');
    
    fadeElements.forEach(el => {
        // Pre-setup css for transition
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        observer.observe(el);
    });

    // We must ensure the 'visible' class triggers the end state
    // Injecting a simple style ruleset dynamically to keep the JS self-contained
    const style = document.createElement('style');
    style.innerHTML = `
        .visible {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
    `;
    document.head.appendChild(style);

    // 2. Track outgoing affiliate clicks (Simulation)
    const affiliateLinks = document.querySelectorAll('a[target="_blank"]');
    affiliateLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            // Here we could plug in FB Pixel or Google Tag Manager logic
            console.log(`Click tracked: Redirecionando para ${link.href}`);
            // Optional micro-delay for visual feedback before leaving
        });
    });

    // 3. Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if(targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
});
