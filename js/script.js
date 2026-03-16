/* ============================================================
   NUTRICE — Main JavaScript
   ============================================================ */

'use strict';

// ---- Config ----
const WA_NUMBER  = '919790106025';
const WA_BASE    = 'https://wa.me/' + WA_NUMBER + '?text=';

/* ============================================================
   UTILITY FUNCTIONS
   ============================================================ */

/**
 * Build a pre-filled WhatsApp URL from form data
 */
function buildWhatsAppURL(name, phone, city, interest) {
  const message =
    `Hello,\nI visited the Nutrice website.\n\n` +
    `Name: ${name}\n` +
    `Phone: ${phone}\n` +
    `City: ${city}\n\n` +
    (interest ? `Enquiry: ${interest}\n\n` : '') +
    `I am interested in starting a Nutrice franchise. Please share more details.`;
  return WA_BASE + encodeURIComponent(message);
}

/**
 * Open WhatsApp with a quick franchise enquiry
 */
function quickFranchiseEnquiry() {
  const message =
    `Hello,\nI visited the Nutrice website.\n\n` +
    `I am interested in starting a Nutrice franchise. Please share more details about:\n` +
    `• Setup costs\n• Profit margins\n• Franchise process\n\nThank you!`;
  window.open(WA_BASE + encodeURIComponent(message), '_blank');
}

/* ============================================================
   NAVBAR
   ============================================================ */
document.addEventListener('DOMContentLoaded', function () {

  // ---- Navbar scroll effect ----
  const navbar = document.getElementById('navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 20);
    });
  }

  // ---- Mobile menu toggle ----
  const hamburger   = document.getElementById('hamburger');
  const mobileNav   = document.getElementById('mobileNav');
  const hamSpans    = hamburger ? hamburger.querySelectorAll('span') : [];

  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', () => {
      const isOpen = mobileNav.classList.toggle('open');
      if (isOpen) {
        hamSpans[0].style.transform = 'rotate(45deg) translate(5px,5px)';
        hamSpans[1].style.opacity   = '0';
        hamSpans[2].style.transform = 'rotate(-45deg) translate(5px,-5px)';
      } else {
        hamSpans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
      }
    });
    // Close on nav link click
    mobileNav.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        mobileNav.classList.remove('open');
        hamSpans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
      });
    });
  }

  // ---- Active nav link ----
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-nav a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  /* ============================================================
     SCROLL ANIMATIONS (Intersection Observer)
     ============================================================ */
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('visible'), i * 80);
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

  /* ============================================================
     COUNTER ANIMATION
     ============================================================ */
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('[data-count]').forEach(el => counterObserver.observe(el));

  function animateCounter(el) {
    const target   = parseInt(el.dataset.count);
    const suffix   = el.dataset.suffix  || '';
    const prefix   = el.dataset.prefix  || '';
    const duration = 1800;
    const steps    = 60;
    const step     = target / steps;
    let   current  = 0;
    const interval = setInterval(() => {
      current += step;
      if (current >= target) {
        el.textContent = prefix + target + suffix;
        clearInterval(interval);
      } else {
        el.textContent = prefix + Math.floor(current) + suffix;
      }
    }, duration / steps);
  }

  /* ============================================================
     CONTACT FORM → WHATSAPP
     ============================================================ */
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();

      const name     = (this.querySelector('[name="name"]')?.value     || '').trim();
      const phone    = (this.querySelector('[name="phone"]')?.value    || '').trim();
      const city     = (this.querySelector('[name="city"]')?.value     || '').trim();
      const interest = (this.querySelector('[name="interest"]')?.value || '').trim();

      // Validation
      if (!name || !phone || !city) {
        showToast('Please fill in all required fields.', 'error');
        return;
      }
      if (!/^[6-9]\d{9}$/.test(phone.replace(/[\s\-()]/g, ''))) {
        showToast('Please enter a valid 10-digit Indian mobile number.', 'error');
        return;
      }

      const url = buildWhatsAppURL(name, phone, city, interest);
      window.open(url, '_blank');
      this.reset();
      showToast('Opening WhatsApp... 🎉', 'success');
    });
  }

  /* ============================================================
     PRODUCTS PAGE — TAB FILTER
     ============================================================ */
  const tabBtns = document.querySelectorAll('.tab-btn');
  if (tabBtns.length) {
    tabBtns.forEach(btn => {
      btn.addEventListener('click', function () {
        tabBtns.forEach(b => b.classList.remove('active'));
        this.classList.add('active');

        const filter = this.dataset.filter;
        document.querySelectorAll('.product-section').forEach(sec => {
          sec.style.display = (filter === 'all' || sec.dataset.tier === filter) ? '' : 'none';
        });
      });
    });
  }

  /* ============================================================
     TOAST NOTIFICATION
     ============================================================ */
  window.showToast = function (msg, type = 'success') {
    const existing = document.querySelector('.toast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.style.cssText = `
      position:fixed; bottom:100px; left:50%; transform:translateX(-50%);
      background:${type === 'success' ? '#25D366' : '#E74C3C'};
      color:#fff; padding:14px 28px; border-radius:100px;
      font-family:'Nunito',sans-serif; font-size:0.9rem; font-weight:800;
      z-index:9999; box-shadow:0 8px 30px rgba(0,0,0,0.2);
      animation:fadeInUp 0.35s ease;
      white-space:nowrap;
    `;
    toast.textContent = msg;
    document.body.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transition = 'opacity 0.4s';
      setTimeout(() => toast.remove(), 400);
    }, 3000);
  };

  /* ============================================================
     SMOOTH SCROLL for anchor links
     ============================================================ */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        window.scrollTo({ top: target.offsetTop - 80, behavior: 'smooth' });
      }
    });
  });

  /* ============================================================
     NUMBER TICKER on hero stats (home page)
     ============================================================ */
  setTimeout(() => {
    document.querySelectorAll('[data-count]').forEach(el => {
      if (isInViewport(el)) animateCounter(el);
    });
  }, 800);

  function isInViewport(el) {
    const rect = el.getBoundingClientRect();
    return rect.top < window.innerHeight && rect.bottom > 0;
  }

});

/* ============================================================
   QUICK ENQUIRY BUTTONS
   ============================================================ */
function openWAEnquiry(type) {
  let message = '';
  if (type === 'shop') {
    message = `Hello,\nI visited the Nutrice website.\n\nI am interested in the *Shop Setup (₹4 Lakhs)* franchise package.\n\nPlease share more details about the franchise process and requirements.\n\nThank you!`;
  } else if (type === 'kiosk') {
    message = `Hello,\nI visited the Nutrice website.\n\nI am interested in the *Kiosk Setup (₹3.5 Lakhs)* franchise package.\n\nPlease share more details about the franchise process and requirements.\n\nThank you!`;
  } else {
    message = `Hello,\nI visited the Nutrice website.\n\nI am interested in the Nutrice franchise opportunity. Please share more details.\n\nThank you!`;
  }
  window.open(WA_BASE + encodeURIComponent(message), '_blank');
}
