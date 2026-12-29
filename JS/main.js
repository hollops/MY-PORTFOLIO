document.getElementById('year').textContent = new Date().getFullYear();

// Gentle 3D tilt on the hero card (desktop pointers only, respects reduced motion)
const card = document.getElementById('tilt');
const fine = window.matchMedia('(pointer:fine)').matches;
const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (card && fine && !calm) {
  card.addEventListener('pointermove', (e) => {
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    card.style.transform = `rotateY(${x * 10}deg) rotateX(${-y * 10}deg)`;
  });
  card.addEventListener('pointerleave', () => { card.style.transform = ''; });
}

// Reveal on scroll
const io = new IntersectionObserver((entries) => {
  entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
