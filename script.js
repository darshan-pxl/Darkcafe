// script.js

document.addEventListener('DOMContentLoaded', () => {
    // 1. Get the button element by its ID
    const orderButton = document.getElementById('orderButton');

    // 2. Add an event listener for the click event
    if (orderButton) {
        orderButton.addEventListener('click', () => {
            // 3. Select the target section (Menu)
            const menuSection = document.getElementById('menu');

            // 4. Smoothly scroll to the menu section
            if (menuSection) {
                menuSection.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    }

    // Optional: Add a console log to confirm script loading
    console.log("Dark Coffee website script loaded!");
});