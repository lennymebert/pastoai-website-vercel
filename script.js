document.addEventListener('DOMContentLoaded', () => {

  // --- Nav scroll effect ---
  const nav = document.getElementById('nav');
  let lastScroll = 0;

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    nav.classList.toggle('nav--scrolled', scrollY > 60);
    lastScroll = scrollY;
  }, { passive: true });

  // --- Mobile menu ---
  const burger = document.getElementById('navBurger');
  const mobileMenu = document.getElementById('mobileMenu');

  burger.addEventListener('click', () => {
    burger.classList.toggle('active');
    mobileMenu.classList.toggle('active');
    document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
  });

  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      burger.classList.remove('active');
      mobileMenu.classList.remove('active');
      document.body.style.overflow = '';
    });
  });

  // --- Scroll reveal with IntersectionObserver ---
  const revealElements = document.querySelectorAll('.reveal, .reveal-phone');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        const delay = entry.target.dataset.delay || 0;
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, delay);
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -40px 0px'
  });

  revealElements.forEach((el, i) => {
    const parent = el.closest('.steps, .features__grid');
    if (parent) {
      const siblings = parent.querySelectorAll('.reveal');
      const index = Array.from(siblings).indexOf(el);
      el.dataset.delay = index * 100;
    }
    revealObserver.observe(el);
  });

  // --- Parallax food items on scroll ---
  const foods = document.querySelectorAll('.hero__food');
  let parallaxTicking = false;

  function updateParallax() {
    const scrollY = window.scrollY;
    if (scrollY <= window.innerHeight) {
      foods.forEach((food, i) => {
        // varied depth: alternating direction + per-item speed
        const speed = 0.08 + (i % 5) * 0.045;
        const dir = (i % 2 === 0) ? -1 : 1;
        const y = scrollY * speed * dir;
        const rotation = Math.sin(scrollY * 0.0016 + i) * 4;
        food.style.transform = `translate3d(0, ${y}px, 0) rotate(${rotation}deg)`;
      });
    }
    parallaxTicking = false;
  }

  window.addEventListener('scroll', () => {
    if (!parallaxTicking) {
      requestAnimationFrame(updateParallax);
      parallaxTicking = true;
    }
  }, { passive: true });

  // --- Video play/pause ---
  const video = document.querySelector('.demo__video');
  const playBtn = document.getElementById('playBtn');

  if (video && playBtn) {
    playBtn.addEventListener('click', () => {
      if (video.paused) {
        video.play();
        playBtn.classList.add('hidden');
      } else {
        video.pause();
        playBtn.classList.remove('hidden');
      }
    });

    video.addEventListener('click', () => {
      if (video.paused) {
        video.play();
        playBtn.classList.add('hidden');
      } else {
        video.pause();
        playBtn.classList.remove('hidden');
      }
    });

    video.addEventListener('ended', () => {
      playBtn.classList.remove('hidden');
    });
  }

  // --- Smooth scroll for anchor links ---
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // --- Magnetic button hover effect ---
  document.querySelectorAll('.btn--primary, .btn--ghost').forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      btn.style.transform = `translate(${x * 0.1}px, ${y * 0.1}px) translateY(-2px)`;
    });

    btn.addEventListener('mouseleave', () => {
      btn.style.transform = '';
    });
  });

});
