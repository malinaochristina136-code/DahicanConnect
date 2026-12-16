
// Loaded as an ES module, so these constants are module-scoped
// (not global variables).
// Mobile navigation elements
const menuToggle = document.querySelector('#menuToggle');
const navLinks = document.querySelector('#navLinks');

// Toggle the mobile navigation
function toggleMenu() {
    if (!menuToggle || !navLinks) return;

    const isOpen = navLinks.classList.toggle('open');

    menuToggle.setAttribute(
        'aria-expanded',
        String(isOpen)
    );
}

// Initialize mobile navigation
if (menuToggle && navLinks) {

    menuToggle.addEventListener(
        'click',
        toggleMenu
    );

    // Close navigation after selecting a link
    navLinks.querySelectorAll('a').forEach(link => {

        link.addEventListener('click', () => {

            navLinks.classList.remove('open');

            menuToggle.setAttribute(
                'aria-expanded',
                'false'
            );

        });

    });

}

// Automatically update the footer year
const yearElement =
    document.querySelector('#currentYear');

if (yearElement) {
    yearElement.textContent =
        new Date().getFullYear();
}
