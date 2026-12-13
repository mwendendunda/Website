// Shared behaviour across all Tali pages

document.addEventListener('DOMContentLoaded', () => {
  // Mobile menu toggle
  const menuToggle = document.getElementById('menuToggle');
  const mobilePanel = document.getElementById('mobile-panel');
  if (menuToggle && mobilePanel) {
    menuToggle.addEventListener('click', () => {
      const isOpen = mobilePanel.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
    mobilePanel.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        mobilePanel.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // FAQ accordion
  document.querySelectorAll('.faq-item').forEach(item => {
    const btn = item.querySelector('button');
    if (!btn) return;
    btn.addEventListener('click', () => {
      const isOpen = item.getAttribute('data-open') === 'true';
      document.querySelectorAll('.faq-item').forEach(i => i.setAttribute('data-open', 'false'));
      item.setAttribute('data-open', isOpen ? 'false' : 'true');
    });
  });

  // Interactive service explorer (tabs)
  const tabs = document.querySelectorAll('.explorer-tab');
  const panels = document.querySelectorAll('.explorer-panel');
  function activateTab(key) {
    tabs.forEach(t => t.classList.toggle('active', t.dataset.tab === key));
    panels.forEach(p => p.classList.toggle('active', p.dataset.panel === key));
  }
  tabs.forEach(tab => {
    tab.addEventListener('click', () => activateTab(tab.dataset.tab));
  });

  // Quick-start chips jump straight to the matching service tab
  document.querySelectorAll('.chip[data-goto]').forEach(chip => {
    chip.addEventListener('click', () => {
      const key = chip.dataset.goto;
      activateTab(key);
      document.querySelectorAll('.chip[data-goto]').forEach(c => c.classList.toggle('active', c === chip));
      const explorer = document.getElementById('services');
      if (explorer) explorer.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  // Contact form fake submit (no backend wired up yet)
  const form = document.getElementById('briefForm');
  const note = document.getElementById('formNote');
  if (form && note) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      note.classList.add('show');
      form.reset();
    });
  }

  // Footer year
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
});
