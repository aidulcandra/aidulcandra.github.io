// Year
document.getElementById('year').textContent = new Date().getFullYear();

// Shelf scroll arrows
function scrollShelf(id, dir){
  const el = document.getElementById(id);
  el.scrollBy({ left: dir * 500, behavior: 'smooth' });
}

// Search filter
const searchInput = document.getElementById('searchInput');
searchInput.addEventListener('input', () => {
  const q = searchInput.value.toLowerCase();
  document.querySelectorAll('.app-card').forEach(card => {
    const name = card.dataset.name || '';
    card.style.display = name.includes(q) ? 'block' : 'none';
  });
});

// Filter tabs
document.querySelectorAll('.tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    const filter = tab.dataset.filter;
    document.querySelectorAll('.app-card').forEach(card => {
      const cat = card.dataset.category || '';
      const show = filter === 'all' || cat.includes(filter);
      card.style.display = show ? 'block' : 'none';
    });
    // Scroll to section
    if(filter === 'games') document.getElementById('games').scrollIntoView({behavior:'smooth'});
    if(filter === 'tools') document.getElementById('tools').scrollIntoView({behavior:'smooth'});
  });
});

// GET button -> toast effect
document.querySelectorAll('.get-btn').forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    const old = btn.textContent;
    btn.textContent = '✓ ADDED';
    btn.style.background = '#00e5ff';
    btn.style.color = '#001018';
    setTimeout(() => { btn.textContent = old; btn.style.background=''; btn.style.color=''; }, 1500);
  });
});

// Mobile menu (simple)
document.getElementById('menuBtn').addEventListener('click', () => {
  const nav = document.querySelector('.nav');
  nav.style.display = nav.style.display === 'flex' ? 'none' : 'flex';
  nav.style.flexDirection = 'column';
  nav.style.position = 'absolute';
  nav.style.top = '65px';
  nav.style.right = '20px';
  nav.style.background = '#0e1829';
  nav.style.padding = '16px';
  nav.style.borderRadius = '14px';
  nav.style.border = '1px solid rgba(0,240,255,.2)';
});