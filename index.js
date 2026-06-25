const track = document.querySelector('.imagens-track');
const images = document.querySelectorAll('.imagens-track img');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');

let index = 0;
const totalImages = images.length;

function updateCarousel() {
  // Corrigido: Pegamos a largura exata da primeira imagem renderizada
  const width = images[0].clientWidth; 
  track.style.transform = `translateX(${-index * width}px)`;
}

nextBtn.addEventListener('click', () => {
  index++;
  if (index >= totalImages) {
    index = 0; // Volta para o início
  }
  updateCarousel();
});

prevBtn.addEventListener('click', () => {
  index--;
  if (index < 0) {
    index = totalImages - 1; // Vai para o final
  }
  updateCarousel();
});

// Garante que o carrossel funcione mesmo se a janela mudar de tamanho
window.addEventListener('resize', updateCarousel);


const menuBtn = document.getElementById('menu-btn')
const navLinks = document.getElementById('nav-links')

menuBtn.addEventListener('click', (e) => {
    e.preventDefault()
    navLinks.classList.toggle('active')
})


document.addEventListener("DOMContentLoaded", () => {
    const tracker2 = document.querySelector(".contain-tracker ul");
    const prevButton2 = document.getElementById("prev2");
    const nextButton2 = document.getElementById("next2");
    const items2 = document.querySelectorAll(".contain-carrosel");

    if (!tracker2 || !prevButton2 || !nextButton2 || items2.length === 0) return;

    let index2 = 0;

    function updateCarousel2() {
        if(window.innerWidth >= 621){
            tracker2.style.transform = "translateX(0px)";
            return
        }
        const itemWidth = tracker2.parentElement.parentElement.getBoundingClientRect().width; // .contain-wrapper
        tracker2.style.transform = `translateX(-${index2 * itemWidth}px)`;
    }

    // ← garante que o transform começa em 0 depois do layout estar pronto
    requestAnimationFrame(() => {
        tracker2.style.transform = "translateX(0px)";
    });

    nextButton2.addEventListener("click", () => {
        index2 = index2 < items2.length - 1 ? index2 + 1 : 0;
        updateCarousel2();
    });

    prevButton2.addEventListener("click", () => {
        index2 = index2 > 0 ? index2 - 1 : items2.length - 1;
        updateCarousel2();
    });

    window.addEventListener("resize", () => {
        if(window.innerWidth >= 621 ) {
            index2 = 0
        }

        updateCarousel2()
    });
});