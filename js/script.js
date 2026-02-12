// Theme Toggle Logic
const themeToggleBtn = document.getElementById('theme-toggle');
const themeIcon = document.getElementById('theme-icon');
const htmlElement = document.documentElement;

// Check Local Storage for theme preference
const currentTheme = localStorage.getItem('theme') || 'light';
setTheme(currentTheme);

themeToggleBtn.addEventListener('click', () => {
    let newTheme = htmlElement.getAttribute('data-bs-theme') === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
});

function setTheme(theme) {
    htmlElement.setAttribute('data-bs-theme', theme);
    localStorage.setItem('theme', theme);
    
    // Update Icon
    if (theme === 'dark') {
        themeIcon.classList.remove('bi-moon-fill');
        themeIcon.classList.add('bi-sun-fill');
        themeToggleBtn.classList.replace('btn-outline-brown', 'btn-outline-light');
    } else {
        themeIcon.classList.remove('bi-sun-fill');
        themeIcon.classList.add('bi-moon-fill');
        themeToggleBtn.classList.replace('btn-outline-light', 'btn-outline-brown');
    }
}

// Navbar Scroll Effect
const navbar = document.getElementById('mainNavbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
        navbar.classList.add('bg-white'); 
        navbar.classList.add('shadow-sm');
        // If dark mode, handle background
        if (htmlElement.getAttribute('data-bs-theme') === 'dark') {
            navbar.classList.remove('bg-white');
            navbar.classList.add('bg-dark');
        }
    } else {
        navbar.classList.remove('scrolled');
        navbar.classList.remove('bg-white');
        navbar.classList.remove('bg-dark');
        navbar.classList.remove('shadow-sm');
    }
});

// Cart Logic Initialization
function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const count = cart.reduce((total, item) => total + item.quantity, 0);
    const badge = document.getElementById('nav-cart-count');
    if (badge) {
        badge.textContent = count;
        // Animation pop
        badge.classList.add('animate__animated', 'animate__bounceIn');
        setTimeout(() => badge.classList.remove('animate__animated', 'animate__bounceIn'), 1000);
    }
}

// Initial Call
document.addEventListener('DOMContentLoaded', () => {
    updateCartCount();
    
    // Animate elements on scroll if needed (using Intersection Observer for simpler approach)
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = 1;
                entry.target.style.transform = 'translateY(0)';
            }
        });
    });

    document.querySelectorAll('.animate-up').forEach((el) => observer.observe(el));
});
