/**
 * main.js
 * Handles SPA routing and global UI events.
 */

document.addEventListener('DOMContentLoaded', () => {
    // Get all navigation triggers
    const navTriggers = document.querySelectorAll('[data-target]');
    const views = document.querySelectorAll('.view');
    const navLinksContainer = document.querySelector('.nav-links');
    const navLinks = document.querySelectorAll('.nav-links a');
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');

    // Function to switch active view
    const switchView = (targetId) => {
        // Hide all views
        views.forEach(view => {
            view.classList.remove('active');
        });

        // Show target view
        const targetView = document.getElementById(targetId);
        if (targetView) {
            targetView.classList.add('active');
        }

        // Update active link styling
        navLinks.forEach(link => {
            link.classList.remove('active-link');
            if (link.getAttribute('data-target') === targetId) {
                link.classList.add('active-link');
            }
        });

        // Close mobile nav if open and reset icon
        navLinksContainer.classList.remove('nav-active');
        mobileMenuBtn.textContent = '☰';

        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    // Add click listeners to all navigation triggers
    navTriggers.forEach(trigger => {
        trigger.addEventListener('click', (e) => {
            e.preventDefault();
            const target = e.currentTarget.getAttribute('data-target');
            switchView(target);
        });
    });

    // Toggle mobile navigation
    mobileMenuBtn.addEventListener('click', () => {
        navLinksContainer.classList.toggle('nav-active');
        if (navLinksContainer.classList.contains('nav-active')) {
            mobileMenuBtn.textContent = '✕';
        } else {
            mobileMenuBtn.textContent = '☰';
        }
    });

    // Set initial active link on page load for Home
    const homeLink = document.querySelector('.nav-links a[data-target="home-view"]');
    if (homeLink) homeLink.classList.add('active-link');
});