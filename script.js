// Tab switching
function showTab(id, btn) {
  document.querySelectorAll('.tab-content').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  document.getElementById('tab-' + id).classList.add('active');
  btn.classList.add('active');
}

// CTA handler
function handleCTA() {
  const email = document.getElementById('email-input').value;
  if (email && email.includes('@')) {
    document.getElementById('cta-success').style.display = 'block';
    document.getElementById('email-input').value = '';
  } else {
    document.getElementById('email-input').style.borderColor = '#FF6B6B';
    setTimeout(() => { document.getElementById('email-input').style.borderColor = ''; }, 1500);
  }
}

// Scroll reveal
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      observer.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// Stagger children of reveal grids
document.querySelectorAll('.features-grid, .stats-grid, .tech-grid, .problem-list').forEach(grid => {
  grid.querySelectorAll(':scope > *').forEach((child, i) => {
    child.style.transitionDelay = (i * 0.07) + 's';
  });
});

// Navbar scroll effect
window.addEventListener('scroll', () => {
  const nav = document.querySelector('nav');
  nav.style.boxShadow = window.scrollY > 20 ? '0 2px 20px rgba(91,79,207,0.12)' : 'none';
});
