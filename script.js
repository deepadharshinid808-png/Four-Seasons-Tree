const images = [...document.querySelectorAll('.season-image')];
const sections = [...document.querySelectorAll('.scroll-sections section')];
const counter = document.getElementById('counter');
const progressBar = document.getElementById('progressBar');
const menuButton = document.getElementById('menuButton');
const seasonMenu = document.getElementById('seasonMenu');
const menuLinks = [...document.querySelectorAll('.season-menu a')];

let activeIndex = 0;
let ticking = false;

function setSeason(index) {
  index = Math.max(0, Math.min(images.length - 1, index));
  if (index !== activeIndex) {
    images[activeIndex].classList.remove('is-active');
    images[index].classList.add('is-active');
    activeIndex = index;
  }
  counter.textContent = `${String(index + 1).padStart(2, '0')} / 04`;
  progressBar.style.width = `${((index + 1) / 4) * 100}%`;
  menuLinks.forEach((link, i) => {
    link.setAttribute('aria-current', i === index ? 'true' : 'false');
  });
}

function updateFromScroll() {
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const progress = maxScroll > 0 ? window.scrollY / maxScroll : 0;
  const index = Math.min(3, Math.floor(progress * 4));
  setSeason(index);
  ticking = false;
}

window.addEventListener('scroll', () => {
  if (!ticking) {
    window.requestAnimationFrame(updateFromScroll);
    ticking = true;
  }
}, { passive: true });

menuButton.addEventListener('click', () => {
  const isOpen = seasonMenu.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
});

menuLinks.forEach(link => {
  link.addEventListener('click', event => {
    event.preventDefault();
    const index = Number(link.dataset.go);
    sections[index].scrollIntoView({ behavior: 'smooth' });
    seasonMenu.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  });
});

updateFromScroll();
