// скрытие-откртытие

document.querySelectorAll('.collapsible').forEach(section => {
    const title = section.querySelector('.section-title');
    if (!title) return;

    title.addEventListener('click', () => {
        Array.from(section.children).forEach(child => {
            if (child !== title) {
                child.classList.toggle('hidden');
            }
        });

        title.classList.toggle('collapsed');
    });
});



// карусель

const images = [
    'assets/images/cert1.jpg',
    'assets/images/cert2.jpg',
    'assets/images/cert3.jpg',
	'assets/images/cert4.jpg',
	'assets/images/cert5.jpg',
	'assets/images/cert6.jpg',
	'assets/images/cert7.jpg',
	'assets/images/cert8.jpg',
	'assets/images/cert9.jpg',
];

let currentIndex = 0;

const img = document.getElementById('carouselImage');
const nextBtn = document.getElementById('next');
const prevBtn = document.getElementById('prev');

if (img && nextBtn && prevBtn) {

    nextBtn.addEventListener('click', () => {
        currentIndex = (currentIndex + 1) % images.length;
        img.src = images[currentIndex];
    });

    prevBtn.addEventListener('click', () => {
        currentIndex =
            (currentIndex - 1 + images.length) % images.length;
        img.src = images[currentIndex];
    });

}

