// ...existing code...
document.addEventListener('DOMContentLoaded', () => {
  // theme toggle
  const themeBtn = document.getElementById('themeToggle');
  const root = document.documentElement;
  const saved = localStorage.getItem('theme');
  if (saved === 'dark') document.documentElement.setAttribute('data-theme','dark');
  themeBtn && themeBtn.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    if (current === 'dark') {
      document.documentElement.removeAttribute('data-theme');
      localStorage.removeItem('theme');
      themeBtn.textContent = '🌙';
    } else {
      document.documentElement.setAttribute('data-theme','dark');
      localStorage.setItem('theme','dark');
      themeBtn.textContent = '☀️';
    }
  });

  // smooth menu scroll
  document.querySelectorAll('.menu a').forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (!href.startsWith('#')) return;
      e.preventDefault();
      const el = document.querySelector(href);
      el && el.scrollIntoView({behavior:'smooth', block:'start'});
    });
  });

  // intersection observer for reveal animations
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(en => {
      if (en.isIntersecting) en.target.classList.add('visible');
    });
  }, {threshold: 0.25});
  document.querySelectorAll('.section').forEach(s => obs.observe(s));

  // share button: Web Share API fallback copy
  const shareBtn = document.getElementById('shareBtn');
  if (shareBtn) {
    shareBtn.addEventListener('click', async () => {
      const shareData = {
        title: document.title,
        text: 'Evento de hoje: Dia das Bruxas — Hoje na História',
        url: location.href
      };
      try {
        if (navigator.share) await navigator.share(shareData);
        else {
          await navigator.clipboard.writeText(location.href);
          alert('Link copiado para a área de transferência');
        }
      } catch (err) {
        console.warn('Compartilhar falhou', err);
      }
    });
  }

  // small UX: make mini-track scroll snap with keyboard arrows
  document.querySelectorAll('.mini-track').forEach(track => {
    track.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') track.scrollBy({left:260, behavior:'smooth'});
      if (e.key === 'ArrowLeft') track.scrollBy({left:-260, behavior:'smooth'});
    });
  });

  // optional: search input simple filter (client-side)
  const search = document.getElementById('search');
  if (search) {
    search.addEventListener('input', (e) => {
      const q = e.target.value.toLowerCase();
      document.querySelectorAll('#exploreGrid .event-card').forEach(card => {
        const t = card.textContent.toLowerCase();
        card.style.display = t.includes(q) ? '' : 'none';
      });
    });
  }
});
