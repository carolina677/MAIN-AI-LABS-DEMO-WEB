/* MAIN AI Projects demo site: small enhancements only. All content lives in index.html. */
{
  // Mobile menu
  const toggle = document.querySelector('.nav-toggle');
  const links = document.getElementById('nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', () => {
      const open = links.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.textContent = open ? 'Close' : 'Menu';
    });
    links.addEventListener('click', (e) => {
      if (e.target.closest('a')) {
        links.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.textContent = 'Menu';
      }
    });
  }

  // Nav turns white once the dark hero has scrolled away (like mainmaastricht.com)
  const nav = document.querySelector('.nav');
  const hero = document.querySelector('.hero');
  if (nav && hero && 'IntersectionObserver' in window) {
    const heroWatch = new IntersectionObserver(([entry]) => {
      nav.classList.toggle('scrolled', !entry.isIntersecting);
    }, { rootMargin: '-80px 0px 0px 0px' });
    heroWatch.observe(hero);
  }

  // Brochure: if assets/brochure/brochure.pdf is not in the repo yet, show a "coming soon" state
  const brochureLinks = document.querySelectorAll('.js-brochure');
  const missingNote = document.querySelector('.brochure-missing');
  const markMissing = () => {
    brochureLinks.forEach((a) => {
      a.removeAttribute('target');
      a.removeAttribute('rel');
      if (a.closest('.hero')) {
        // In the hero, point to the Work section instead of showing a dead button
        a.setAttribute('href', '#work');
        a.textContent = 'See our work';
        return;
      }
      a.setAttribute('aria-disabled', 'true');
      a.removeAttribute('href');
      a.textContent = 'Brochure coming soon';
    });
    if (missingNote) missingNote.hidden = false;
  };
  if (brochureLinks.length) {
    const url = brochureLinks[0].getAttribute('href');
    fetch(url, { method: 'HEAD' })
      .then((r) => { if (!r.ok) markMissing(); })
      .catch(markMissing);
  }

  // Contact form: demo only, nothing is sent until a form service is connected
  const form = document.getElementById('contact-form');
  if (form) {
    const status = form.querySelector('.form-status');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = form.elements.name.value.trim();
      const email = form.elements.email.value.trim();
      status.classList.remove('error');
      if (!name || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
        status.classList.add('error');
        status.textContent = 'Add your name and a valid email address, then send again.';
        (name ? form.elements.email : form.elements.name).focus();
        return;
      }
      status.textContent = 'This is the demo, so your request was not sent. Before launch this form is connected to Microsoft Forms or a shared inbox. For now, email info@mainmaastricht.com.';
    });
  }

  const year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());
}
