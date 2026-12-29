document.getElementById('year').textContent = new Date().getFullYear();

// Reveal on scroll (opacity/transform only, phone-light)
const io = new IntersectionObserver((entries) => {
  entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
}, { threshold: 0.1 });
document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
