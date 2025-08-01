// This script adds simple animations or interactivity to the website
document.addEventListener('DOMContentLoaded', function() {
    // Example: Make the buttons change color on hover
    const buttons = document.querySelectorAll('.contact-form button');
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.backgroundColor = '#ff7e5f';
        });
        button.addEventListener('mouseleave', function() {
            this.style.backgroundColor = '#ff8c00';
        });
    });
});
