/**
 * Pizza Hut Premium - Interactivity Logic
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // --- Navbar Scroll Effect ---
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // --- Mobile Menu Toggle ---
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if(hamburger) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            
            // Toggle icon between list and X
            const icon = hamburger.querySelector('i');
            if(navLinks.classList.contains('active')) {
                icon.classList.remove('ph-list');
                icon.classList.add('ph-x');
                navbar.classList.add('scrolled'); // Force solid background when menu open
            } else {
                icon.classList.remove('ph-x');
                icon.classList.add('ph-list');
                if(window.scrollY <= 50) {
                    navbar.classList.remove('scrolled');
                }
            }
        });
    }

    // --- Cart Logic & Toast Notification ---
    let cartCount = 0;
    const cartCountElement = document.querySelector('.cart-count');
    const addButtons = document.querySelectorAll('.add-to-cart-btn');
    const toast = document.getElementById('toast');
    const toastItemName = document.getElementById('toast-item');
    let toastTimeout;

    addButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault(); // Prevent default if wrapped in an anchor
            
            // Increment cart
            cartCount++;
            cartCountElement.textContent = cartCount;

            // Animate cart icon
            const cartBtn = document.querySelector('.cart-btn');
            cartBtn.style.transform = 'scale(1.3)';
            setTimeout(() => {
                cartBtn.style.transform = 'scale(1)';
            }, 200);

            // Show Toast Notification
            const itemName = btn.getAttribute('data-item');
            toastItemName.textContent = itemName;
            
            clearTimeout(toastTimeout);
            toast.classList.add('show');
            
            toastTimeout = setTimeout(() => {
                toast.classList.remove('show');
            }, 3000);
        });
    });

    // --- Scroll Reveal Animation ---
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Determine delay if specified directly in HTML for staggered animations
                const delay = entry.target.style.getPropertyValue('--delay') || '0s';
                entry.target.style.transitionDelay = delay;
                entry.target.classList.add('show-element');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const hiddenElements = document.querySelectorAll('.hidden');
    hiddenElements.forEach((el) => observer.observe(el));
});
