(() => {
  const header = document.getElementById('site-header');
  const menuToggle = document.querySelector('.menu-toggle');
  const menuClose = document.querySelector('.menu-close');
  const nav = document.getElementById('site-nav');
  const navGroups = Array.from(document.querySelectorAll('.nav-group'));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const setMenu = (open) => {
    document.body.classList.toggle('menu-open', open);
    menuToggle?.setAttribute('aria-expanded', String(open));
    menuToggle?.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    if (!open) {
      navGroups.forEach((group) => {
        group.classList.remove('is-open');
        group.querySelector('.nav-group-toggle')?.setAttribute('aria-expanded', 'false');
      });
    }
  };

  menuToggle?.addEventListener('click', () => {
    setMenu(!document.body.classList.contains('menu-open'));
  });

  menuClose?.addEventListener('click', () => setMenu(false));

  navGroups.forEach((group) => {
    const button = group.querySelector('.nav-group-toggle');
    button?.addEventListener('click', () => {
      const isOpen = group.classList.contains('is-open');
      navGroups.forEach((g) => {
        g.classList.remove('is-open');
        g.querySelector('.nav-group-toggle')?.setAttribute('aria-expanded', 'false');
      });
      group.classList.toggle('is-open', !isOpen);
      button.setAttribute('aria-expanded', String(!isOpen));
    });
  });

  nav?.addEventListener('click', (event) => {
    const link = event.target.closest('a[href^="#"]');
    if (link) setMenu(false);
  });

  document.addEventListener('click', (event) => {
    if (!document.body.classList.contains('menu-open')) return;
    if (nav?.contains(event.target) || menuToggle?.contains(event.target)) return;
    setMenu(false);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') setMenu(false);
  });

  const onScroll = () => {
    header?.classList.toggle('scrolled', window.scrollY > 24);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // Hero carousel
  const slides = Array.from(document.querySelectorAll('.hero-slide'));
  const dots = Array.from(document.querySelectorAll('.hero-dot'));
  let currentSlide = 0;
  let heroTimer;

  const showSlide = (index) => {
    currentSlide = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => slide.classList.toggle('is-active', i === currentSlide));
    dots.forEach((dot, i) => dot.classList.toggle('is-active', i === currentSlide));
  };

  const nextSlide = () => showSlide(currentSlide + 1);
  const prevSlide = () => showSlide(currentSlide - 1);

  const stopHero = () => {
    if (heroTimer) window.clearInterval(heroTimer);
  };

  const startHero = () => {
    stopHero();
    if (!reduceMotion && slides.length > 1) {
      heroTimer = window.setInterval(nextSlide, 5500);
    }
  };

  document.querySelector('[data-dir="next"]')?.addEventListener('click', () => {
    nextSlide();
    startHero();
  });
  document.querySelector('[data-dir="prev"]')?.addEventListener('click', () => {
    prevSlide();
    startHero();
  });
  dots.forEach((dot) => {
    dot.addEventListener('click', () => {
      showSlide(Number(dot.dataset.slide || 0));
      startHero();
    });
  });

  const hero = document.querySelector('.hero');
  hero?.addEventListener('mouseenter', stopHero);
  hero?.addEventListener('mouseleave', startHero);
  startHero();

  // Horizontal card tracks
  document.querySelectorAll('[data-carousel-prev]').forEach((button) => {
    const track = document.getElementById(button.dataset.carouselPrev);
    button.addEventListener('click', () => {
      track?.scrollBy({ left: -340, behavior: reduceMotion ? 'auto' : 'smooth' });
    });
  });
  document.querySelectorAll('[data-carousel-next]').forEach((button) => {
    const track = document.getElementById(button.dataset.carouselNext);
    button.addEventListener('click', () => {
      track?.scrollBy({ left: 340, behavior: reduceMotion ? 'auto' : 'smooth' });
    });
  });

  // Testimonials
  const testimonials = Array.from(document.querySelectorAll('.testimonial'));
  let currentTestimonial = 0;
  const showTestimonial = (index) => {
    currentTestimonial = (index + testimonials.length) % testimonials.length;
    testimonials.forEach((item, i) => item.classList.toggle('is-active', i === currentTestimonial));
  };
  document.getElementById('testimonial-prev')?.addEventListener('click', () => showTestimonial(currentTestimonial - 1));
  document.getElementById('testimonial-next')?.addEventListener('click', () => showTestimonial(currentTestimonial + 1));

  // Scroll reveal animations
  const revealTargets = Array.from(
    document.querySelectorAll(
      '.hero-content, .quick-action, .intro-grid > div, .section-head, .post-card, .story-media, .story-copy, .audience-card, .impact-card, .logo-placeholder, .testimonial-grid > div, .testimonial-shell, .contact-band-grid > div, .footer-grid > div, .footer-bottom'
    )
  );

  revealTargets.forEach((el, index) => {
    el.classList.add('reveal');
    const stagger = index % 4;
    el.style.transitionDelay = `${Math.min(stagger * 70, 210)}ms`;
  });

  if (!reduceMotion && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -8% 0px',
      }
    );

    revealTargets.forEach((el) => observer.observe(el));
  } else {
    revealTargets.forEach((el) => el.classList.add('is-visible'));
  }
})();
