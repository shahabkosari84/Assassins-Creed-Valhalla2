// THE VALHALLA ARCHIVE — DinoWeb
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

// Reading progress indicator.
const progress = $('#readingProgress');
function updateProgress() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = `${max > 0 ? (window.scrollY / max) * 100 : 0}%`;
}
window.addEventListener('scroll', updateProgress, { passive: true });
updateProgress();

// Switch between the warm parchment archive and dark ink reading mode.
$('#themeToggle').addEventListener('click', () => {
  document.body.classList.toggle('ink-mode');
  $('#themeToggle b').textContent = document.body.classList.contains('ink-mode') ? 'INK' : 'PAPER';
});

// Highlight the side-rail chapter link currently in view.
const chapterLinks = $$('.rail-link');
const chapters = chapterLinks.map(link => $(link.getAttribute('href'))).filter(Boolean);
const chapterObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      chapterLinks.forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`));
    }
  });
}, { rootMargin: '-30% 0px -55% 0px' });
chapters.forEach(section => chapterObserver.observe(section));

// Interactive gameplay tabs.
$$('.system-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    $$('.system-tab').forEach(item => item.classList.toggle('active', item === tab));
    $$('.system-panel').forEach(panel => panel.classList.toggle('active', panel.id === tab.dataset.tab));
  });
});

// Evidence image viewer.
const viewer = $('#imageViewer');
const viewerImage = $('#viewerImage');
function closeViewer() {
  viewer.classList.remove('open');
  viewer.setAttribute('aria-hidden', 'true');
}
$$('.evidence-grid button').forEach(button => {
  button.addEventListener('click', () => {
    viewerImage.src = button.dataset.full;
    viewer.classList.add('open');
    viewer.setAttribute('aria-hidden', 'false');
  });
});
$('#viewerClose').addEventListener('click', closeViewer);
viewer.addEventListener('click', event => { if (event.target === viewer) closeViewer(); });
document.addEventListener('keydown', event => { if (event.key === 'Escape') closeViewer(); });

// Gentle reveal for long editorial sections.
const revealTargets = $$('.section-tag, .time-card, .character-card, .realm, .system-panel, .expansion-grid article, .evidence-grid button');
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.08 });
revealTargets.forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(16px)';
  el.style.transition = 'opacity .65s ease, transform .65s ease';
  revealObserver.observe(el);
});
const revealStyle = document.createElement('style');
revealStyle.textContent = '.in-view{opacity:1!important;transform:translateY(0)!important}';
document.head.appendChild(revealStyle);
