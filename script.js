const year = document.getElementById('year');
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
const coffeeFill = document.querySelector('.coffee-fill');
const filterButtons = document.querySelectorAll('.filter-btn');
const menuCards = document.querySelectorAll('.menu-card');
const revealItems = document.querySelectorAll('.reveal');

year.textContent = new Date().getFullYear();

menuToggle.addEventListener('click', () => navLinks.classList.toggle('active'));
navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', () => navLinks.classList.remove('active')));

function updateCoffeeFill() {
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const progress = maxScroll > 0 ? window.scrollY / maxScroll : 0;
  const fillHeight = Math.min(100, Math.max(0, progress * 118));
  coffeeFill.style.height = `${fillHeight}vh`;
  document.body.classList.toggle('coffee-mode', progress > 0.42);
}

window.addEventListener('scroll', updateCoffeeFill, { passive: true });
window.addEventListener('resize', updateCoffeeFill);
updateCoffeeFill();

filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    filterButtons.forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');

    menuCards.forEach(card => {
      const categories = card.dataset.category.split(' ');
      const show = filter === 'all' || categories.includes(filter);
      card.classList.toggle('hidden', !show);
    });
  });
});

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('show');
  });
}, { threshold: 0.16 });

revealItems.forEach(item => observer.observe(item));
