document.addEventListener('DOMContentLoaded', function() {
    // Contact form button hover color effect
    const buttons = document.querySelectorAll('.contact-form button');
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.backgroundColor = '#ff7e5f';
        });
        button.addEventListener('mouseleave', function() {
            this.style.backgroundColor = ''; // CSS default
        });
    });

    // Mobile menu toggle (hamburger)
    function toggleMenu() {
        const navMenu = document.getElementById('navMenu');
        const hamburger = document.querySelector('.hamburger');

        if (navMenu && hamburger) {
            console.log('Hamburger clicked');  // Log to confirm toggleMenu is triggered

            // Toggle menu visibility
            navMenu.classList.toggle('show');

            // Toggle hamburger active state (X animation)
            hamburger.classList.toggle('active');
        } else {
            console.log('Navigation menu or hamburger button not found!');
        }
    }

    // Ensure hamburger button exists before attaching the event listener
    const hamburger = document.querySelector('.hamburger');
    if (hamburger) {
        // Attach the click event to the hamburger menu
        hamburger.addEventListener('click', toggleMenu);
    } else {
        console.log('Hamburger button not found!');
    }

    // Check if the navMenu is available on DOMContentLoaded
    const navMenu = document.getElementById('navMenu');
    if (!navMenu) {
        console.log('Navigation menu not found!');
    }
});
