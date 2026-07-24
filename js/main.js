// ===================== Automate Billing Software — Shared Interactions =====================

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Scroll progress bar ---------- */
  const progressBar = document.querySelector('.scroll-progress');
  function updateScrollProgress() {
    if (!progressBar) return;
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    progressBar.style.width = pct + '%';
  }

  /* ---------- Back to top button ---------- */
  const toTop = document.querySelector('.to-top');
  function toggleBackToTop() {
    if (!toTop) return;
    if (window.scrollY > 600) toTop.classList.add('show');
    else toTop.classList.remove('show');
  }
  toTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  /* ---------- Navbar scroll state + mobile menu ---------- */
  const navbar = document.querySelector('.navbar');
  const navToggle = document.querySelector('.nav-toggle');
  const mobileNav = document.querySelector('.mobile-nav');
  const navScrim = document.querySelector('.nav-scrim');

  const onScroll = () => {
    if (window.scrollY > 20) navbar?.classList.add('scrolled');
    else navbar?.classList.remove('scrolled');

    updateScrollProgress();
    toggleBackToTop();
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const closeMobileNav = () => {
    navToggle?.classList.remove('open');
    mobileNav?.classList.remove('open');
    navScrim?.classList.remove('open');
  };
  navToggle?.addEventListener('click', () => {
    navToggle.classList.toggle('open');
    mobileNav?.classList.toggle('open');
    navScrim?.classList.toggle('open');
  });
  navScrim?.addEventListener('click', closeMobileNav);
  mobileNav?.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMobileNav));

  /* ---------- Reveal on scroll ---------- */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(el => io.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('in'));
  }

  /* ---------- Tabs ---------- */
  document.querySelectorAll('.tabs').forEach(tabGroup => {
    const target = tabGroup.dataset.target;
    const panels = target ? document.querySelectorAll(`#${target} .tab-panel`) : [];
    tabGroup.querySelectorAll('.tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        tabGroup.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const key = btn.dataset.tab;
        panels.forEach(p => p.classList.toggle('active', p.dataset.panel === key));
      });
    });
  });

  /* ---------- Accordion (FAQ) ---------- */
  document.querySelectorAll('.accordion-item').forEach(item => {
    const head = item.querySelector('.accordion-head');
    const body = item.querySelector('.accordion-body');
    head?.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      item.parentElement.querySelectorAll('.accordion-item').forEach(other => {
        other.classList.remove('open');
        const ob = other.querySelector('.accordion-body');
        if (ob) ob.style.maxHeight = null;
      });
      if (!isOpen) {
        item.classList.add('open');
        if (body) body.style.maxHeight = body.scrollHeight + 'px';
      }
    });
  });

  /* ---------- Docs sidebar active-link tracking + search (scoped per .docs-wrap) ---------- */
  // Scoped per panel so multiple sidebars (e.g. General vs Medicine Billing docs)
  // can coexist on one page without one panel's search/highlighting affecting another.
  document.querySelectorAll('.docs-wrap').forEach(wrap => {
    const navLinks = wrap.querySelectorAll('.docs-nav a');
    const sections = Array.from(navLinks)
      .map(a => document.querySelector(a.getAttribute('href')))
      .filter(Boolean);

    if (navLinks.length && sections.length && 'IntersectionObserver' in window) {
      const docsIo = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          const id = '#' + entry.target.id;
          const link = wrap.querySelector(`.docs-nav a[href="${id}"]`);
          navLinks.forEach(l => l.classList.remove('active'));
          link?.classList.add('active');
        });
      }, { rootMargin: '-40% 0px -50% 0px', threshold: 0 });
      sections.forEach(sec => docsIo.observe(sec));
    }

    const search = wrap.querySelector('.docs-search');
    search?.addEventListener('input', (e) => {
      const q = e.target.value.trim().toLowerCase();
      navLinks.forEach(link => {
        const text = link.textContent.toLowerCase();
        link.style.display = !q || text.includes(q) ? '' : 'none';
      });
    });
  });

  /* ---------- Download buttons -> toast (placeholder installers) ---------- */
  // NOTE: Once real setup files are added to /downloads, swap this handler
  // for a plain <a href="downloads/xxx.exe" download> link.
  const toast = document.querySelector('.toast');
  let toastTimer;
  function showToast(message) {
    if (!toast) return;
    toast.querySelector('.toast-text').textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 3200);
  }
  document.querySelectorAll('[data-download]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const name = btn.dataset.download;
      const platform = btn.dataset.platform || 'Windows';
      showToast(`"${name}" setup for ${platform} will be available here soon.`);
    });
  });

});
