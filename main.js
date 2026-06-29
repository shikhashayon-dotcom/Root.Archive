/* ===========================
   ROOT THEORY — MAIN JS
   =========================== */

// ── MOBILE NAV ──────────────────────────────────────
const navToggle  = document.getElementById('navToggle');
const mobileNav  = document.getElementById('mobileNav');
const navClose   = document.getElementById('navClose');
const navOverlay = document.getElementById('navOverlay');

function openMobileNav() {
  mobileNav.classList.add('open');
  navOverlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeMobileNav() {
  mobileNav.classList.remove('open');
  navOverlay.classList.remove('active');
  document.body.style.overflow = '';
}

navToggle?.addEventListener('click', openMobileNav);
navClose?.addEventListener('click', closeMobileNav);
navOverlay?.addEventListener('click', closeMobileNav);

// Mobile submenu accordion
document.querySelectorAll('.mobile-submenu-toggle > span').forEach(el => {
  el.addEventListener('click', () => {
    const parent = el.parentElement;
    parent.classList.toggle('open');
    const sub = parent.querySelector('ul');
    if (sub) sub.style.display = parent.classList.contains('open') ? 'block' : 'none';
  });
});
// Init: hide submenus
document.querySelectorAll('.mobile-submenu-toggle ul').forEach(ul => {
  ul.style.display = 'none';
});


// ── STICKY HEADER SHADOW ────────────────────────────
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  header?.classList.toggle('scrolled', window.scrollY > 60);
}, { passive: true });


// ── SCROLL REVEAL ───────────────────────────────────
const revealEls = document.querySelectorAll('.drop-card, .cat-tile, .sus-item');

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Stagger delay based on index within its parent
        const siblings = Array.from(entry.target.parentElement.children);
        const idx = siblings.indexOf(entry.target);
        entry.target.style.transitionDelay = `${idx * 80}ms`;
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  revealEls.forEach(el => observer.observe(el));
}


// ── EMAIL FORM ──────────────────────────────────────
function handleEmail(e) {
  e.preventDefault();
  const input = e.target.querySelector('.email-input');
  const btn = e.target.querySelector('button');
  const email = input.value.trim();

  if (!email) return;

  btn.textContent = 'SUBSCRIBED ✓';
  btn.style.background = '#A66E38';
  btn.style.borderColor = '#A66E38';
  input.value = '';
  input.placeholder = 'You\'re on the list!';

  setTimeout(() => {
    btn.textContent = 'SUBSCRIBE';
    btn.style.background = '';
    btn.style.borderColor = '';
    input.placeholder = 'your@email.com';
  }, 4000);
}


// ── CART COUNT (placeholder) ────────────────────────
let cartCount = 0;
document.querySelector('.cart-btn')?.addEventListener('click', () => {
  // In production: open cart drawer
  // For now: visual feedback
  const countEl = document.querySelector('.cart-count');
  if (countEl) {
    cartCount++;
    countEl.textContent = cartCount;
    countEl.style.transform = 'scale(1.4)';
    setTimeout(() => { countEl.style.transform = 'scale(1)'; }, 200);
  }
});


// ── SMOOTH SCROLL FOR ANCHOR LINKS ──────────────────
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});


// ── TICKER pause on hover ────────────────────────────
const tickerTrack = document.querySelector('.ticker-track');
document.querySelector('.ticker')?.addEventListener('mouseenter', () => {
  if (tickerTrack) tickerTrack.style.animationPlayState = 'paused';
});
document.querySelector('.ticker')?.addEventListener('mouseleave', () => {
  if (tickerTrack) tickerTrack.style.animationPlayState = 'running';
});


// ── NOTIFY ME btn ────────────────────────────────────
document.querySelectorAll('.btn-ghost.btn-sm').forEach(btn => {
  if (btn.textContent.trim() === 'NOTIFY ME') {
    btn.addEventListener('click', e => {
      e.preventDefault();
      const email = prompt('Enter your email to be notified when DROP 005 — SAHARA launches:');
      if (email && email.includes('@')) {
        alert(`You're on the list! We'll notify you at ${email} when SAHARA drops.`);
      }
    });
  }
});
