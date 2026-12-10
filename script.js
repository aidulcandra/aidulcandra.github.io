// Auto update footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Smooth scroll + subtle reveal on scroll
const cards = document.querySelectorAll('.card');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

cards.forEach(card => {
  card.style.opacity = '0';
  card.style.transform = 'translateY(20px)';
  card.style.transition = 'opacity .6s, transform .6s';
  observer.observe(card);
});

// Neon mouse glow follow
document.addEventListener('mousemove', (e) => {
  const orb = document.querySelector('.orb1');
  orb.style.top = (e.clientY - 225) + 'px';
  orb.style.left = (e.clientX - 225) + 'px';
});