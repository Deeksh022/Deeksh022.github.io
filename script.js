// ===========================
// Mobile nav toggle
// ===========================
const navToggle = document.querySelector('.nav__toggle');
const nav = document.querySelector('.nav');

if (navToggle) {
  navToggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', isOpen);
  });

  // Close mobile menu after clicking a link
  document.querySelectorAll('.nav__links a').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// Show the portrait when profile.jpg is present beside index.html.
const profilePhoto = document.querySelector('.profile-photo__image');

if (profilePhoto) {
  const revealProfilePhoto = () => {
    if (profilePhoto.naturalWidth > 0) {
      profilePhoto.classList.add('is-loaded');
      profilePhoto.closest('.profile-photo').classList.add('has-image');
    }
  };

  profilePhoto.addEventListener('load', revealProfilePhoto);
  revealProfilePhoto();
}

// Show project images when their files are added to project-images/.
document.querySelectorAll('.project__image').forEach(image => {
  const revealProjectImage = () => {
    if (image.naturalWidth > 0) image.classList.add('is-loaded');
  };

  image.addEventListener('load', revealProjectImage);
  revealProjectImage();
});

// Filter project cards by area.
const projectFilters = document.querySelectorAll('.project-filter');
const projects = document.querySelectorAll('.project[data-category]');

projectFilters.forEach(button => {
  button.addEventListener('click', () => {
    const filter = button.dataset.filter;

    projectFilters.forEach(filterButton => {
      const isActive = filterButton === button;
      filterButton.classList.toggle('is-active', isActive);
      filterButton.setAttribute('aria-pressed', isActive);
    });

    projects.forEach(project => {
      project.hidden = filter !== 'all' && project.dataset.category !== filter;
    });
  });
});

// ===========================
// Scroll-triggered skill bar fill
// ===========================
const skillFills = document.querySelectorAll('.skill__fill');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

skillFills.forEach(fill => observer.observe(fill));

// ===========================
// Section reveal on scroll
// ===========================
const revealEls = document.querySelectorAll('.project, .cert, .about__text, .about__facts');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      entry.target.style.transitionDelay = `${(i % 4) * 60}ms`;
      entry.target.classList.add('revealed');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

revealEls.forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(16px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  revealObserver.observe(el);
});

// Add revealed state via a small stylesheet rule injected at runtime
const style = document.createElement('style');
style.textContent = `.revealed { opacity: 1 !important; transform: translateY(0) !important; }`;
document.head.appendChild(style);

// Safety net: ensure everything is visible even if an observer never fires
setTimeout(() => {
  document.querySelectorAll('.project, .cert, .about__text, .about__facts').forEach(el => {
    el.classList.add('revealed');
  });
  document.querySelectorAll('.skill__fill').forEach(el => {
    el.classList.add('in-view');
  });
}, 2500);
