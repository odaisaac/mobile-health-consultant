// Mobile Health Consultant — Interactive Behaviour, Animations & WhatsApp Booking
(function () {
  const WA_NUMBER = '2347054628347';

  // Footer year
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Full-screen mobile menu
  const navToggle = document.getElementById('nav-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileMenuClose = document.getElementById('mobile-menu-close');

  function setMenuOpen(open) {
    if (!navToggle || !mobileMenu) return;
    mobileMenu.classList.toggle('is-open', open);
    mobileMenu.setAttribute('aria-hidden', String(!open));
    navToggle.setAttribute('aria-expanded', String(open));
    document.body.classList.toggle('menu-open', open);
  }

  if (navToggle && mobileMenu) {
    navToggle.addEventListener('click', () => {
      const isOpen = mobileMenu.classList.contains('is-open');
      setMenuOpen(!isOpen);
    });

    if (mobileMenuClose) {
      mobileMenuClose.addEventListener('click', () => setMenuOpen(false));
    }

    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setMenuOpen(false));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileMenu.classList.contains('is-open')) {
        setMenuOpen(false);
      }
    });
  }

  // Scroll progress bar, sticky header shadow & active nav scrollspy
  const progressBar = document.getElementById('scroll-progress');
  const header = document.querySelector('.site-header');
  const navLinks = Array.from(document.querySelectorAll('.nav-links a'));
  const sections = navLinks
    .map((a) => document.querySelector(a.getAttribute('href')))
    .filter(Boolean);

  let ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(() => {
      const y = window.scrollY;
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      if (progressBar && docH > 0) {
        progressBar.style.transform = `scaleX(${Math.min(1, Math.max(0, y / docH))})`;
      }
      if (header) {
        header.classList.toggle('is-scrolled', y > 12);
      }

      let currentId = '';
      for (const sec of sections) {
        if (sec.offsetTop - 140 <= y) {
          currentId = sec.id;
        }
      }
      navLinks.forEach((a) => {
        a.classList.toggle('is-active', a.getAttribute('href') === `#${currentId}`);
      });

      ticking = false;
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Scroll reveal animations
  const revealSelectors = [
    '.section-head',
    '.trust-card',
    '.service-card',
    '.hours-card',
    '.step-card',
    '.about-media',
    '.product-item',
    '.loc-card',
    '.booking-wrap',
    '.faq-item'
  ];
  const revealEls = document.querySelectorAll(revealSelectors.join(','));
  if ('IntersectionObserver' in window && revealEls.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    revealEls.forEach((el) => {
      el.classList.add('reveal-target');
      observer.observe(el);
    });
  }

  // FAQ accordion
  const faqList = document.getElementById('faq-list');
  if (faqList) {
    faqList.addEventListener('click', (e) => {
      const btn = e.target.closest('.faq-btn');
      if (!btn) return;
      const item = btn.closest('.faq-item');
      const isOpen = item.getAttribute('data-open') === 'true';

      faqList.querySelectorAll('.faq-item').forEach((el) => {
        el.setAttribute('data-open', 'false');
        const b = el.querySelector('.faq-btn');
        if (b) b.setAttribute('aria-expanded', 'false');
      });

      if (!isOpen) {
        item.setAttribute('data-open', 'true');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  }

  // WhatsApp booking form
  const form = document.getElementById('wa-booking-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = (document.getElementById('f-name').value || '').trim();
      const phone = (document.getElementById('f-phone').value || '').trim();
      const city = document.getElementById('f-city').value;
      const service = document.getElementById('f-service').value;
      const day = (document.getElementById('f-day').value || '').trim();
      const notes = (document.getElementById('f-notes').value || '').trim();

      const lines = [
        'Hello Mobile Health Consultant,',
        `Name: ${name}`,
        `Phone/WhatsApp: ${phone}`,
        `Location: ${city}`,
        `Enquiry: ${service}`,
      ];
      if (day) lines.push(`Preferred Day/Time: ${day}`);
      if (notes) lines.push(`Details: ${notes}`);

      if (typeof window.gtag === 'function') {
        window.gtag('event', 'generate_lead', {
          event_category: 'WhatsApp Booking',
          event_label: `${city} - ${service}`,
        });
      }

      const url = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
      window.open(url, '_blank', 'noopener');
    });
  }

  // Timothy Ricks style Swiper.js product slider
  if (typeof window.Swiper === 'function' && document.querySelector('.products-swiper')) {
    new window.Swiper('.products-swiper', {
      slidesPerView: 1.12,
      spaceBetween: 16,
      speed: 650,
      grabCursor: true,
      watchSlidesProgress: true,
      keyboard: {
        enabled: true,
      },
      navigation: {
        nextEl: '#products-next',
        prevEl: '#products-prev',
      },
      pagination: {
        el: '#products-pagination',
        clickable: true,
      },
      breakpoints: {
        640: {
          slidesPerView: 2.1,
          spaceBetween: 20,
        },
        1024: {
          slidesPerView: 3,
          spaceBetween: 24,
        },
      },
    });
  }

  // Conversion Popups: Exit-Intent & 80% Scroll (with 24-hour dismissal cooldown)
  const popup = document.getElementById('mhc-popup');
  const popupClose = document.getElementById('mhc-modal-close');
  const popupDismiss = document.getElementById('mhc-modal-dismiss');
  const popupBadge = document.getElementById('mhc-modal-badge');
  const popupTitle = document.getElementById('mhc-modal-title');
  const popupDesc = document.getElementById('mhc-modal-desc');
  const popupPrimary = document.getElementById('mhc-modal-primary');
  const popupSecondary = document.getElementById('mhc-modal-secondary');

  const DISMISS_KEY = 'mhc_popup_dismissed_at';
  const COOLDOWN_MS = 24 * 60 * 60 * 1000; // 24 hours (long session cooldown)
  const pageLoadedAt = Date.now();
  let popupShownThisSession = false;

  function isDismissedRecently() {
    try {
      const ts = Number(localStorage.getItem(DISMISS_KEY) || '0');
      return ts > 0 && (Date.now() - ts) < COOLDOWN_MS;
    } catch (err) {
      return false;
    }
  }

  function markDismissed() {
    popupShownThisSession = true;
    try {
      localStorage.setItem(DISMISS_KEY, String(Date.now()));
    } catch (err) {}
  }

  function openPopup(mode) {
    if (!popup || popupShownThisSession || isDismissedRecently()) return;
    if (mobileMenu && mobileMenu.classList.contains('is-open')) return;

    popupShownThisSession = true;
    if (mode === 'scroll') {
      popupBadge.textContent = 'Ready When You Are';
      popupTitle.textContent = 'Book Your Morning Check-up or Order Today';
      popupDesc.textContent = 'You’ve seen how we work. Message Rev. Sr. Marcellina’s team on WhatsApp to reserve an 8 AM – 12 noon slot or get pricing on our wellness products.';
    } else {
      popupBadge.textContent = 'Before You Go · 8 AM – 12 Noon';
      popupTitle.textContent = 'Wait — Know Your Numbers This Week';
      popupDesc.textContent = 'Have a quick question about blood pressure, blood sugar checks, Vitamin B Complex, Organic Fruits Elite Extra, Organic Castor Oil, or the Minna course? Chat with us directly on WhatsApp.';
    }

    popup.classList.add('is-open');
    popup.setAttribute('aria-hidden', 'false');
    document.body.classList.add('menu-open');
  }

  function closePopup() {
    if (!popup) return;
    popup.classList.remove('is-open');
    popup.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('menu-open');
    markDismissed();
  }

  if (popup) {
    if (popupClose) popupClose.addEventListener('click', closePopup);
    if (popupDismiss) popupDismiss.addEventListener('click', closePopup);
    if (popupPrimary) popupPrimary.addEventListener('click', markDismissed);
    if (popupSecondary) popupSecondary.addEventListener('click', markDismissed);

    popup.addEventListener('click', (e) => {
      if (e.target === popup) closePopup();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && popup.classList.contains('is-open')) {
        closePopup();
      }
    });

    // Exit-intent trigger (desktop cursor leaving top of viewport after 4s)
    document.addEventListener('mouseleave', (e) => {
      if (e.clientY <= 12 && Date.now() - pageLoadedAt > 4000) {
        openPopup('exit');
      }
    });

    // 80% scroll trigger
    window.addEventListener('scroll', () => {
      if (popupShownThisSession || isDismissedRecently()) return;
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      if (docH > 0 && (window.scrollY / docH) >= 0.80) {
        openPopup('scroll');
      }
    }, { passive: true });
  }
})();
