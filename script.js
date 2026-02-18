// =========================
// ANIMAÇÃO DE CARDS (PERFORMANCE REFINADA)
// =========================
const cards = document.querySelectorAll('.card');
let ticking = false;

function animateCards() {
    const trigger = window.innerHeight * 0.85;

    cards.forEach(card => {
        const top = card.getBoundingClientRect().top;

        if (top < trigger) {
            card.classList.add('show');
        }
    });

    ticking = false;
}

window.addEventListener('scroll', () => {
    if (!ticking) {
        window.requestAnimationFrame(animateCards);
        ticking = true;
    }
});

window.addEventListener('load', animateCards);

// =========================
// SCROLL SUAVE DO MENU
// =========================
const menuLinks = document.querySelectorAll('nav a');

menuLinks.forEach(link => {
    link.addEventListener('click', function(e) {
        const targetId = this.getAttribute('href');

        if (targetId.startsWith('#')) {
            e.preventDefault();

            document.querySelector(targetId).scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});
