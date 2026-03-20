locomotiveScroll = new LocomotiveScroll();

const cards = document.querySelectorAll('.card');
const images = document.querySelectorAll('.hover-images img');

cards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        const target = card.getAttribute('data-target');

        images.forEach(img => {
            img.classList.remove('active');
        });

        document.querySelector('.' + target).classList.add('active');
    });
});