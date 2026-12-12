/* ========================================
   script.js  — Portfolio interactions
======================================== */

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ── Custom cursor ──────────────────────── */
document.addEventListener('mousemove', (e) => {
  document.documentElement.style.setProperty('--cx', e.clientX + 'px');
  document.documentElement.style.setProperty('--cy', e.clientY + 'px');
  const spotlight = document.getElementById('spotlight');
  if (spotlight) {
    spotlight.style.left = e.clientX + 'px';
    spotlight.style.top = e.clientY + 'px';
  }
});

/* ── Navbar scroll ─────────────────────── */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
}, { passive: true });

/* ── Mobile menu ───────────────────────── */
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
const closeMenu = document.getElementById('closeMenu');
const mobLinks = document.querySelectorAll('.mob-link');

function setMenu(open) {
  mobileMenu.classList.toggle('open', open);
  hamburger.setAttribute('aria-expanded', String(open));
  document.body.classList.toggle('no-scroll', open);
}
hamburger.addEventListener('click', () => setMenu(true));
closeMenu.addEventListener('click', () => setMenu(false));
mobLinks.forEach(l => l.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  if (mobileMenu.classList.contains('open')) setMenu(false);
  else if (lightboxModal?.classList.contains('open')) closeLightbox();
  else if (galleryModal?.classList.contains('open')) closeGallery();
});

/* ── Intersection Observer: fade-in-up ─── */
const fadeEls = document.querySelectorAll(
  '#about .about-grid, #about .about-text > *, .skill-card, .work-item, .contact-left, .contact-right'
);
fadeEls.forEach(el => el.classList.add('fade-in-up'));

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 80);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

fadeEls.forEach(el => observer.observe(el));

/* ── Skill bars animation ──────────────── */
const barObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.bar-fill').forEach(bar => {
        const w = bar.dataset.w;
        bar.style.width = w + '%';
      });
      barObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

document.querySelectorAll('.skill-card').forEach(card => barObserver.observe(card));

/* ── Stat counter animation ────────────── */
function animateCounter(el, target, duration = 1800) {
  let start = null;
  const decimals = (String(target).split('.')[1] || '').length;
  const step = (ts) => {
    if (!start) start = ts;
    const progress = Math.min((ts - start) / duration, 1);
    const ease = 1 - Math.pow(1 - progress, 3);
    el.textContent = (ease * target).toFixed(decimals);
    if (progress < 1) requestAnimationFrame(step);
    else el.textContent = target;
  };
  requestAnimationFrame(step);
}

const statObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.stat-num').forEach(num => {
        animateCounter(num, Number(num.dataset.target));
      });
      statObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.about-card').forEach(card => statObserver.observe(card));

/* ── Work filter ───────────────────────── */
const filterBtns = document.querySelectorAll('.filter-btn');
const workItems = document.querySelectorAll('.work-item');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => {
      b.classList.toggle('active', b === btn);
      b.setAttribute('aria-pressed', String(b === btn));
    });

    const filter = btn.dataset.filter;
    workItems.forEach(item => {
      const cat = item.dataset.cat;
      if (filter === 'all' || cat === filter) {
        item.classList.remove('hide');
      } else {
        item.classList.add('hide');
      }
    });
  });
});

/* ── Project carousels for each item ── */
const carousels = {
  neon: {
    slides: [
      './work/for the lucky 50th cutomer.png',
      './work/shet1/travel/4.png',
      './work/shet1/travel/7.png',
      './work/shet1/travel/10.png',
      './work/shet1/travel/1.png',
      './work/shet1/travel/8.png',
      './work/for the lucky 50th cutomer (2).png',
      './work/shet1/travel/11.png',
      './work/shet1/travel/2.png',
      './work/shet1/travel/9.png',
      './work/shet1/travel/5.png',
      './work/shet1/travel/3.png',
      './work/shet1/travel/6.png',
    ],
    index: 0,
    frameId: 'neonCarouselFrame',
    imgId: 'neonCarouselImg',
    viewId: 'neonViewProject',
    timer: null
  },
  web: {
    slides: [
      './work/shet1/magazine/10.png',
      './work/shet1/magazine/5.png',
      './work/shet1/magazine/1.png',
      './work/shet1/magazine/2.png',
      './work/shet1/magazine/3.png',
      './work/shet1/magazine/4.png',
      './work/shet1/magazine/6.png',
      './work/shet1/magazine/7.png',
      './work/shet1/magazine/8.png',
      './work/shet1/magazine/9.png',
      './work/shet1/magazine/11.png',

    ],
    index: 0,
    frameId: 'webCarouselFrame',
    imgId: 'webCarouselImg',
    viewId: 'webViewProject',
    timer: null
  },
  ui: {
    slides: [
      './work/shet1/1.png',
      './work/shet1/1 (1).png',
      './work/shet1/1 (2).png',

    ],
    index: 0,
    frameId: 'uiCarouselFrame',
    imgId: 'uiCarouselImg',
    viewId: 'uiViewProject',
    timer: null
  },
  coffee: {
    slides: [
      './work/figma1.png',
      './work/figma2.png',

    ],
    links: [
      'https://www.figma.com/proto/4BqODrzg0HkuE9OO3AdbKU/ITPM-Figma?node-id=177-1286&p=f&t=oMjvAxt92BpiZRGj-0&scaling=contain&content-scaling=fixed&page-id=0%3A1',
      'https://www.figma.com/proto/Tue3D8YQldfCqa1ro0QfbT/Requestify-App?node-id=76-40&p=f&t=6qVEhHs66ho6osxK-0&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=76%3A40&show-proto-sidebar=1',

    ],
    index: 0,
    frameId: 'coffeeCarouselFrame',
    imgId: 'coffeeCarouselImg',
    viewId: 'coffeeViewProject',
    timer: null
  }
};

let currentCarousel = 'neon';

const galleryModal = document.getElementById('galleryModal');
const modalClose = document.getElementById('modalClose');
const galleryGrid = document.getElementById('galleryGrid');

const lightboxModal = document.getElementById('lightboxModal');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxClose = document.getElementById('lightboxClose');

let lastFocused = null;
function rememberFocus() {
  if (!document.querySelector('.gallery-modal.open, .lightbox-modal.open')) lastFocused = document.activeElement;
}
function restoreFocus() {
  document.body.classList.remove('no-scroll');
  lastFocused?.focus({ preventScroll: true });
}

function openGallery(carouselName) {
  if (!galleryModal || !galleryGrid) return;
  currentCarousel = carouselName;
  rememberFocus();
  galleryGrid.innerHTML = '';

  const gallerySlides = carousels[carouselName].slides;
  gallerySlides.forEach((src, i) => {
    const thumb = document.createElement('button');
    thumb.type = 'button';
    thumb.className = 'gallery-thumb';
    thumb.innerHTML = `<img src="${src}" alt="Project image ${i + 1}" loading="lazy" />`;
    thumb.addEventListener('click', () => {
      carousels[carouselName].index = i;
      document.getElementById(carousels[carouselName].imgId).src = src;
      galleryModal.classList.remove('open');
      galleryModal.setAttribute('aria-hidden', 'true');
      openLightboxWithImg(src);
    });
    galleryGrid.appendChild(thumb);
  });

  galleryModal.classList.add('open');
  galleryModal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('no-scroll');
  modalClose.focus();
}

function closeGallery() {
  if (!galleryModal) return;
  galleryModal.classList.remove('open');
  galleryModal.setAttribute('aria-hidden', 'true');
  restoreFocus();
}

function openLightboxWithImg(imgSrc) {
  if (!lightboxModal || !lightboxImg) return;
  rememberFocus();
  lightboxImg.src = imgSrc;
  document.body.classList.add('no-scroll');
  lightboxModal.classList.add('open');
  lightboxModal.setAttribute('aria-hidden', 'false');
  lightboxClose.focus();
}

function closeLightbox() {
  if (!lightboxModal) return;
  lightboxModal.classList.remove('open');
  lightboxModal.setAttribute('aria-hidden', 'true');
  restoreFocus();
}

if (modalClose) {
  modalClose.addEventListener('click', closeGallery);
}

if (galleryModal) {
  galleryModal.addEventListener('click', (e) => {
    if (e.target === galleryModal) closeGallery();
  });
}

if (lightboxClose) {
  lightboxClose.addEventListener('click', closeLightbox);
}

if (lightboxModal) {
  lightboxModal.addEventListener('click', (e) => {
    if (e.target === lightboxModal) closeLightbox();
  });
}

function setupCarousel(carouselName) {
  const carousel = carousels[carouselName];
  const imgEl = document.getElementById(carousel.imgId);
  const frameEl = document.getElementById(carousel.frameId);
  const viewEl = document.getElementById(carousel.viewId);

  if (!imgEl || !frameEl) return;

  function updateImg() {
    imgEl.src = carousel.slides[carousel.index];

    if (carouselName === 'coffee') {
      const linkEl = document.getElementById('coffeePrototypeLink');
      if (linkEl && carousel.links && carousel.links.length) {
        linkEl.href = carousel.links[carousel.index];
        linkEl.textContent = `Figma Prototype ${carousel.index + 1}`;
      }
    }
  }

  function goNext() {
    if (document.hidden || document.querySelector('.gallery-modal.open, .lightbox-modal.open')) return;
    carousel.index = (carousel.index + 1) % carousel.slides.length;
    updateImg();
  }

  function startSlide() {
    if (reducedMotion) return;
    if (carousel.timer) clearInterval(carousel.timer);
    carousel.timer = setInterval(goNext, 3200);
  }

  function stopSlide() {
    if (carousel.timer) {
      clearInterval(carousel.timer);
      carousel.timer = null;
    }
  }

  // The hover overlay covers the image, so listen on the whole card.
  const item = frameEl.closest('.work-item');
  item.addEventListener('mouseenter', stopSlide);
  item.addEventListener('mouseleave', startSlide);
  viewEl?.querySelector('a')?.addEventListener('click', (e) => e.stopPropagation());
  const prototypeLink = item?.dataset?.prototypeLink;

  frameEl.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    e.preventDefault();
    openGallery(carouselName);
  });

  if (viewEl) {
    if (prototypeLink) {
      viewEl.addEventListener('click', () => window.open(prototypeLink, '_blank', 'noopener,noreferrer'));
    } else {
      viewEl.addEventListener('click', () => openGallery(carouselName));
    }
  }

  imgEl.addEventListener('click', () => openLightboxWithImg(imgEl.src));

  updateImg();
  startSlide();
}

setupCarousel('neon');
setupCarousel('web');
setupCarousel('ui');
setupCarousel('coffee');

/* ── Active nav highlight on scroll ────── */
const sections = document.querySelectorAll('section[id]');
const navAs = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 140) current = sec.id;
  });
  navAs.forEach(a => {
    a.style.color = a.getAttribute('href') === '#' + current ? '#fff' : '';
  });
}, { passive: true });

/* ── Contact form (EmailJS) ────────────── */

// The EmailJS public key is meant to be visible. Never put your private key here.
const EMAILJS_PUBLIC_KEY = 'SsofbgmaPkCfbScjT';   // Account → Public Key
const EMAILJS_SERVICE_ID = 'service_binl7gg';   // Email Services → Service ID
const EMAILJS_TEMPLATE_ID = 'template_8dv4k2m';  // Email Templates → Template ID

const emailjsAvailable = typeof emailjs !== 'undefined';

if (emailjsAvailable) {
  emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });
}

const contactForm = document.getElementById('contactForm');
const submitBtn = document.getElementById('submitBtn');
const formSuccess = document.getElementById('formSuccess');

function showContactFormMessage(message, isError = false) {
  formSuccess.textContent = message;
  formSuccess.classList.toggle('error', isError);
  formSuccess.classList.add('show');
}

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const name = document.getElementById('nameInput').value.trim();
  const email = document.getElementById('emailInput').value.trim();
  const subject = document.getElementById('subjectInput').value.trim();
  const message = document.getElementById('msgInput').value.trim();

  if (!name || !email || !subject || !message) return;
  if (contactForm.elements.website.value) return; // honeypot filled in: a bot

  // Simple cooldown: one message per minute from this browser.
  let last = 0;
  try { last = Number(localStorage.getItem('lastSent')) || 0; } catch { }
  if (Date.now() - last < 60000) {
    showContactFormMessage('Please wait a minute before sending another message.', true);
    return;
  }

  if (!emailjsAvailable) {
    showContactFormMessage('Email service could not load. Check your internet connection and try again.', true);
    return;
  }

  submitBtn.disabled = true;
  submitBtn.querySelector('.btn-text').textContent = 'Sending…';
  formSuccess.classList.remove('show', 'error');

  emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
    from_name: name,
    from_email: email,
    subject: subject,
    message: message,
    reply_to: email,
  }, { publicKey: EMAILJS_PUBLIC_KEY })
    .then(() => {
      try { localStorage.setItem('lastSent', Date.now()); } catch { }
      submitBtn.innerHTML = `<span class="btn-text">Sent! ✓</span>`;
      showContactFormMessage("Message sent! I'll get back to you soon.");
      contactForm.reset();
      setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.innerHTML = `<span class="btn-text">Send Message</span>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>
        </svg>`;
        formSuccess.classList.remove('show');
      }, 4000);
    })
    .catch((err) => {
      console.error('EmailJS error:', err);
      submitBtn.disabled = false;
      submitBtn.querySelector('.btn-text').textContent = 'Send Message';
      showContactFormMessage('Error ' + (err.status || '') + ': ' + (err.text || err.message || err), true);
    });
});

/* ── Smooth tilt on skill cards ─────────── */
document.querySelectorAll('.skill-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    const tiltX = -(y / rect.height) * 8;
    const tiltY = (x / rect.width) * 8;
    card.style.transform = `translateY(-6px) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

/* ── Parallax orbs on scroll ───────────── */
window.addEventListener('scroll', () => {
  const y = window.scrollY;
  document.querySelector('.orb1').style.transform = `translateY(${y * 0.10}px)`;
  document.querySelector('.orb2').style.transform = `translateY(${-y * 0.07}px)`;
}, { passive: true });

/* ── Typed subtitle animation ───────────── */
const roles = ['Graphic Designer.', 'Brand Strategist.', 'Visual Storyteller.', 'Front-End Developer.'];
let roleIndex = 0, charIndex = 0, isDeleting = false;

function typeRole() {
  // Only run role cycling on the eyebrow
  const eyebrow = document.querySelector('.hero-eyebrow');
  if (!eyebrow) return;

  const role = roles[roleIndex];
  const displayed = isDeleting ? role.substring(0, charIndex--) : role.substring(0, charIndex++);

  eyebrow.innerHTML = `<span class="eyebrow-dot"></span> ${displayed}`;

  let delay = isDeleting ? 60 : 110;
  if (!isDeleting && charIndex === role.length + 1) {
    delay = 1800;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    delay = 400;
  }
  setTimeout(typeRole, delay);
}

// Start typing after intro animations settle
if (!reducedMotion) setTimeout(typeRole, 2200);
