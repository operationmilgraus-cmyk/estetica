/* ===========================
   APEX DETAILING — SCRIPT.JS
=========================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ─── CUSTOM CURSOR ─── */
  const cursor = document.getElementById('cursor');
  const cursorDot = document.getElementById('cursorDot');
  let mouseX = 0, mouseY = 0;
  let cursorX = 0, cursorY = 0;

  document.addEventListener('mousemove', e => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursorDot.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%,-50%)`;
  });

  function animateCursor() {
    cursorX += (mouseX - cursorX) * 0.12;
    cursorY += (mouseY - cursorY) * 0.12;
    cursor.style.transform = `translate(${cursorX}px, ${cursorY}px) translate(-50%,-50%)`;
    requestAnimationFrame(animateCursor);
  }
  animateCursor();

  const interactives = document.querySelectorAll('a, button, select, input, textarea, .ba-slider, .portfolio-item');
  interactives.forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.style.width = '56px';
      cursor.style.height = '56px';
      cursor.style.background = 'rgba(0,98,255,0.12)';
    });
    el.addEventListener('mouseleave', () => {
      cursor.style.width = '38px';
      cursor.style.height = '38px';
      cursor.style.background = 'transparent';
    });
  });

  /* ─── NAV SCROLL ─── */
  const nav = document.getElementById('nav');
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 60);
  }, { passive: true });

  /* ─── MOBILE MENU ─── */
  const burger = document.getElementById('burger');
  const mobileMenu = document.getElementById('mobileMenu');
  const mmLinks = document.querySelectorAll('.mm-link');
  let menuOpen = false;

  burger.addEventListener('click', () => {
    menuOpen = !menuOpen;
    mobileMenu.classList.toggle('open', menuOpen);
    burger.querySelectorAll('span').forEach((s, i) => {
      if (menuOpen) {
        if (i === 0) s.style.transform = 'rotate(45deg) translate(5px, 5px)';
        if (i === 1) { s.style.opacity = '0'; }
        if (i === 2) s.style.transform = 'rotate(-45deg) translate(5px, -5px)';
      } else {
        s.style.transform = '';
        s.style.opacity = '';
      }
    });
  });

  mmLinks.forEach(link => {
    link.addEventListener('click', () => {
      menuOpen = false;
      mobileMenu.classList.remove('open');
      burger.querySelectorAll('span').forEach(s => {
        s.style.transform = '';
        s.style.opacity = '';
      });
    });
  });

  /* ─── HERO IMAGE LOAD ─── */
  const heroImg = document.querySelector('.hero-img');
  if (heroImg.complete) {
    heroImg.classList.add('loaded');
  } else {
    heroImg.addEventListener('load', () => heroImg.classList.add('loaded'));
  }

  /* ─── STATS COUNTER ─── */
  const statNums = document.querySelectorAll('.stat-num');
  let statsStarted = false;

  function startCounters() {
    statNums.forEach(el => {
      const target = parseInt(el.dataset.target, 10);
      const duration = 1800;
      const start = performance.now();
      function update(now) {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        const ease = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.floor(ease * target).toLocaleString('pt-PT');
        if (progress < 1) requestAnimationFrame(update);
      }
      requestAnimationFrame(update);
    });
  }

  const heroObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !statsStarted) {
        statsStarted = true;
        setTimeout(startCounters, 1400);
      }
    });
  }, { threshold: 0.3 });

  const heroSection = document.getElementById('hero');
  if (heroSection) heroObserver.observe(heroSection);

  /* ─── REVEAL ON SCROLL ─── */
  const reveals = document.querySelectorAll(
    '.service-card, .portfolio-item, .process-step, .testimonial-card, .contact-detail'
  );
  reveals.forEach(el => el.classList.add('reveal'));

  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  reveals.forEach(el => revealObserver.observe(el));

  /* ─── BEFORE / AFTER SLIDER ─── */
  function initSlider(sliderEl, beforeImg) {
    let dragging = false;
    const container = sliderEl.parentElement;

    function setPosition(x) {
      const rect = container.getBoundingClientRect();
      const pct = Math.min(Math.max(((x - rect.left) / rect.width) * 100, 2), 98);
      sliderEl.style.left = `${pct}%`;
      beforeImg.style.clipPath = `inset(0 ${100 - pct}% 0 0)`;
    }

    sliderEl.addEventListener('mousedown', () => dragging = true);
    sliderEl.addEventListener('touchstart', () => dragging = true, { passive: true });

    window.addEventListener('mousemove', e => {
      if (dragging) setPosition(e.clientX);
    });
    window.addEventListener('touchmove', e => {
      if (dragging) setPosition(e.touches[0].clientX);
    }, { passive: true });
    window.addEventListener('mouseup', () => dragging = false);
    window.addEventListener('touchend', () => dragging = false);
  }

  const slider1 = document.getElementById('slider1');
  const beforeImg1 = document.querySelector('.before-img');
  if (slider1 && beforeImg1) initSlider(slider1, beforeImg1);

  /* ─── TESTIMONIALS CAROUSEL ─── */
  const track = document.getElementById('testTrack');
  const dotsContainer = document.getElementById('testDots');
  const prevBtn = document.getElementById('prevTest');
  const nextBtn = document.getElementById('nextTest');

  if (track) {
    const cards = track.querySelectorAll('.testimonial-card');
    const total = cards.length;
    const perView = () => window.innerWidth < 768 ? 1 : window.innerWidth < 1100 ? 2 : 4;
    let current = 0;

    function buildDots() {
      dotsContainer.innerHTML = '';
      const pages = Math.ceil(total / perView());
      for (let i = 0; i < pages; i++) {
        const d = document.createElement('button');
        d.className = 'test-dot' + (i === current ? ' active' : '');
        d.setAttribute('aria-label', `página ${i + 1}`);
        d.addEventListener('click', () => { current = i; render(); });
        dotsContainer.appendChild(d);
      }
    }

    function render() {
      const pv = perView();
      const pages = Math.ceil(total / pv);
      current = Math.max(0, Math.min(current, pages - 1));
      const offset = current * pv;
      const cardW = 100 / pv;
      track.style.transform = `translateX(-${offset * cardW}%)`;
      track.style.gridTemplateColumns = `repeat(${total}, ${cardW}%)`;
      dotsContainer.querySelectorAll('.test-dot').forEach((d, i) =>
        d.classList.toggle('active', i === current)
      );
    }

    function goNext() { current++; const pv = perView(); if (current >= Math.ceil(total/pv)) current = 0; render(); }
    function goPrev() { current--; if (current < 0) { current = Math.ceil(total/perView()) - 1; } render(); }

    nextBtn.addEventListener('click', goNext);
    prevBtn.addEventListener('click', goPrev);

    // Auto-play
    let autoPlay = setInterval(goNext, 5000);
    [prevBtn, nextBtn].forEach(b => {
      b.addEventListener('click', () => { clearInterval(autoPlay); autoPlay = setInterval(goNext, 5000); });
    });

    buildDots();

    // Initial setup — override grid cols
    track.style.display = 'flex';
    track.style.transition = 'transform 0.55s cubic-bezier(0.23,1,0.32,1)';
    cards.forEach(c => {
      c.style.flex = `0 0 calc(${100/perView()}% - 18px)`;
      c.style.minWidth = '0';
    });

    function onResize() {
      cards.forEach(c => {
        c.style.flex = `0 0 calc(${100/perView()}% - 18px)`;
      });
      buildDots();
      render();
    }

    window.addEventListener('resize', onResize);
    render();
  }

  /* ─── CONTACT FORM ─── */
  const form = document.getElementById('contactForm');
  const formSuccess = document.getElementById('formSuccess');

  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const btn = form.querySelector('.btn-primary');
      const btnText = btn.querySelector('.btn-text');
      btnText.textContent = 'A enviar...';
      btn.disabled = true;
      setTimeout(() => {
        formSuccess.classList.add('show');
        btnText.textContent = 'Enviar Mensagem';
        btn.disabled = false;
        form.reset();
        setTimeout(() => formSuccess.classList.remove('show'), 5000);
      }, 1400);
    });
  }

  /* ─── PARALLAX HERO ─── */
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    if (heroImg) {
      heroImg.style.transform = `scale(1.04) translateY(${scrollY * 0.15}px)`;
    }
  }, { passive: true });

  /* ─── SMOOTH ANCHOR SCROLL ─── */
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      const target = document.querySelector(link.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offsetTop = target.getBoundingClientRect().top + window.scrollY - 72;
        window.scrollTo({ top: offsetTop, behavior: 'smooth' });
      }
    });
  });

});
