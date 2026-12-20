const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#primary-nav');

// Keep the mobile navigation button and menu state in sync.
menuButton.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
  navigation.classList.toggle('is-open', !isOpen);
});

// Close the menu after a visitor chooses a section.
navigation.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation');
    navigation.classList.remove('is-open');
  });
});

document.querySelector('#year').textContent = new Date().getFullYear();

// A static GitHub Pages site has no server endpoint, so prepare a message in
// the visitor's email app instead of claiming that the form was sent.
const contactForm = document.querySelector('#contact-form');
const contactStatus = document.querySelector('#form-status');
const contactEmail = 'replace-with-your-email@example.com';

contactForm.addEventListener('submit', (event) => {
  event.preventDefault();

  if (contactEmail === 'replace-with-your-email@example.com') {
    contactStatus.textContent = 'Add your café email address in js/main.js to activate this form.';
    contactStatus.classList.add('is-error');
    return;
  }

  const fields = new FormData(contactForm);
  const subject = fields.get('subject');
  const body = [
    `Name: ${fields.get('name')}`,
    `Email: ${fields.get('email')}`,
    '',
    fields.get('message'),
  ].join('\n');

  window.location.href = `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  contactStatus.textContent = 'Your email app is opening with your message ready to send.';
  contactStatus.classList.remove('is-error');
});

// Reveal the main sections, hero image, and coffee cards as they enter view.
const revealElements = document.querySelectorAll('.story, .menu-section, .menu-card, .quote-section, .visit, .coffee-card, .hero-copy, .hero-image');
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if ('IntersectionObserver' in window && !prefersReducedMotion) {
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  revealElements.forEach((element) => {
    element.classList.add('reveal');
    observer.observe(element);
  });
}
