
// Mobile navigation elements
const menuToggle = document.querySelector('#menuToggle');
const navLinks = document.querySelector('#navLinks');

// Toggle the mobile navigation
const toggleMenu = () => {
    const isOpen = navLinks.classList.toggle('open');

    menuToggle.setAttribute('aria-expanded', String(isOpen));
};

// Register navigation event
if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', toggleMenu);

    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('open');
            menuToggle.setAttribute('aria-expanded', 'false');
        });
    });
}

// Automatically update the footer year
const yearElement = document.querySelector('#currentYear');

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}
