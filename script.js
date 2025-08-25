document.addEventListener('DOMContentLoaded', function() {
    // Theme: init from localStorage or system preference
    const root = document.documentElement;
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    const initialTheme = savedTheme || (systemPrefersDark ? 'dark' : 'light');
    const themeToggle = document.getElementById('theme-toggle');
    const themeIcon = themeToggle ? themeToggle.querySelector('.theme-icon') : null;

    function applyTheme(theme) {
        if (theme === 'dark') {
            root.setAttribute('data-theme', 'dark');
            if (themeIcon) themeIcon.textContent = '🌞';
        } else {
            root.removeAttribute('data-theme');
            if (themeIcon) themeIcon.textContent = '🌙';
        }
        localStorage.setItem('theme', theme);
    }

    applyTheme(initialTheme);

    if (themeToggle) {
        themeToggle.addEventListener('click', function() {
            const isDark = root.getAttribute('data-theme') === 'dark';
            applyTheme(isDark ? 'light' : 'dark');
        });
    }

    // Button Hover Effects for Contact Form using design tokens
    const buttons = document.querySelectorAll('.contact-form button');
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.background = 'var(--button-gradient-hover)';
        });
        button.addEventListener('mouseleave', function() {
            this.style.background = '';
        });
    });

    // Hamburger Menu Toggle
    function toggleMenu() {
        const navLinks = document.querySelector('.nav-links');
        if (navLinks) {
            navLinks.classList.toggle('active');
        }
    }
    window.toggleMenu = toggleMenu;
});
