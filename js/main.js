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

// Submit contact messages to the Web3Forms endpoint.
const contactForm = document.querySelector('#contact-form');
const contactStatus = document.querySelector('#form-status');

contactForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  contactStatus.textContent = 'Sending your message...';
  contactStatus.classList.remove('is-error');

  try {
    const response = await fetch(contactForm.action, {
      method: 'POST',
      body: new FormData(contactForm),
      headers: { Accept: 'application/json' },
    });
    const result = await response.json();

    if (!response.ok || !result.success) {
      throw new Error(result.message || 'The message could not be sent.');
    }

    contactForm.reset();
    contactStatus.textContent = 'Thanks! Your message has been sent.';
  } catch (error) {
    contactStatus.textContent = 'Sorry, the message could not be sent. Please try again later.';
    contactStatus.classList.add('is-error');
  }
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
