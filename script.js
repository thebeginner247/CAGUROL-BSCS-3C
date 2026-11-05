const menuIcon = document.querySelector('#menu-icon');
const navbar = document.querySelector('.navbar');

// Keep the compact navigation in sync with its accessible button state.
if (menuIcon && navbar) {
  menuIcon.addEventListener('click', () => {
    const isOpen = navbar.classList.toggle('active');
    menuIcon.setAttribute('aria-expanded', String(isOpen));
    menuIcon.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
    menuIcon.querySelector('i')?.classList.toggle('bx-x', isOpen);
    menuIcon.querySelector('i')?.classList.toggle('bx-menu', !isOpen);
  });

  navbar.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navbar.classList.remove('active');
      menuIcon.setAttribute('aria-expanded', 'false');
      menuIcon.setAttribute('aria-label', 'Open navigation');
      menuIcon.querySelector('i')?.classList.replace('bx-x', 'bx-menu');
    });
  });
}

// Open project images in a keyboard-dismissable lightbox.
const projectsBox = document.querySelector('.projects-box');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxClose = document.querySelector('.lightbox-close');

function closeLightbox() {
  if (!lightbox || !lightboxImg) return;
  lightbox.classList.remove('active');
  lightboxImg.removeAttribute('src');
  document.body.style.overflow = '';
}

if (projectsBox && lightbox && lightboxImg) {
  const showPreview = (image) => {
    lightboxImg.src = image.src;
    lightboxImg.alt = image.alt;
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
    lightboxClose?.focus();
  };

  projectsBox.addEventListener('click', (event) => {
    const image = event.target.closest('img.zoomable');
    if (!image) return;
    showPreview(image);
  });
  projectsBox.addEventListener('keydown', (event) => {
    const image = event.target.closest('img.zoomable');
    if (!image || (event.key !== 'Enter' && event.key !== ' ')) return;
    event.preventDefault();
    showPreview(image);
  });

  lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) closeLightbox();
  });
  lightboxClose?.addEventListener('click', closeLightbox);
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && lightbox.classList.contains('active')) closeLightbox();
  });
}

// Create a prefilled email draft; the visitor chooses the recipient in their mail app.
const contactForm = document.getElementById('contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!contactForm.reportValidity()) return;

    const formData = new FormData(contactForm);
    const subject = `Portfolio message from ${formData.get('name')}`;
    const body = `${formData.get('message')}\n\nReply to: ${formData.get('email')}`;
    const mailto = `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;
  });
}

const year = document.getElementById('current-year');
if (year) year.textContent = String(new Date().getFullYear());
