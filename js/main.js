/* =============================================
   MURTA ATELIER — JAVASCRIPT PRINCIPAL
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* ---- Navbar: scroll behavior ---- */
  const navbar    = document.getElementById('navbar');
  const navToggle = document.getElementById('navToggle');
  const navLinks  = document.getElementById('navLinks');

  const onScroll = () => {
    navbar.classList.toggle('navbar--scrolled', window.scrollY > 40);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---- Navbar: menú móvil ---- */
  navToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    navToggle.classList.toggle('is-active', isOpen);
    navToggle.setAttribute('aria-expanded', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      navToggle.classList.remove('is-active');
      navToggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });

  /* ---- Scroll animations: fade-up ---- */
  const fadeEls = document.querySelectorAll('.fade-up');

  const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        fadeObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -36px 0px' });

  fadeEls.forEach(el => fadeObserver.observe(el));

  /* ---- Navbar: enlace activo según sección visible ---- */
  const sections = document.querySelectorAll('section[id]');
  const navAnchors = navLinks.querySelectorAll('a[href^="#"]');

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navAnchors.forEach(a => {
          a.classList.toggle('active', a.getAttribute('href') === `#${id}`);
        });
      }
    });
  }, { rootMargin: '-40% 0px -50% 0px' });

  sections.forEach(s => sectionObserver.observe(s));

  /* ---- Galería: accesibilidad teclado ---- */
  document.querySelectorAll('.galeria-item').forEach(item => {
    item.setAttribute('tabindex', '0');
    item.setAttribute('role', 'img');
    item.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') item.click();
    });
  });

  /* ---- Enlace WhatsApp dinámico ---- */
  const WA_NUMBER = '56900000000'; // ← Reemplazar con número real
  const defaultMsg = encodeURIComponent('Hola Murta! Me gustaría hacer una consulta 😊');

  document.querySelectorAll('[data-wa]').forEach(el => {
    const msg = el.dataset.wa ? encodeURIComponent(el.dataset.wa) : defaultMsg;
    el.href = `https://wa.me/${WA_NUMBER}?text=${msg}`;
  });

});
