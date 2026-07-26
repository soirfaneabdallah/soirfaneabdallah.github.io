// Menu mobile : toggle
const toggleBtn = document.getElementById('nav-toggle');
const navMenu = document.querySelector('.nav-menu');

if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });
}

// Fermer le menu après un clic sur un lien (mobile)
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        if (navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
        }
    });
});