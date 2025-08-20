function initCarousel(carousel) {
  const track = carousel.querySelector('.carousel__track');
  const viewport = carousel.querySelector('.carousel__viewport');
  const slides = Array.from(carousel.querySelectorAll('.carousel__slide'));
  const btnPrev = carousel.querySelector('.prev');
  const btnNext = carousel.querySelector('.next');

  let index = 0;

  function update() {
    const slideWidth = viewport.clientWidth;
    track.style.transform = `translateX(${-index * slideWidth}px)`;
  }

  btnNext.addEventListener('click', () => {
    index = (index + 1) % slides.length;
    update();
  });

  btnPrev.addEventListener('click', () => {
    index = (index - 1 + slides.length) % slides.length;
    update();
  });

  window.addEventListener('resize', update);
  update();
}

// Inicializa todos os carrosséis da página
document.querySelectorAll('.carousel').forEach(initCarousel);