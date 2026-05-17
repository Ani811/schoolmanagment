/* Main JavaScript for Bright Future School website */
const heroImages = [
  'url(https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=1600&q=80)',
  'url(https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1600&q=80)',
  'url(https://images.unsplash.com/photo-1513377888125-0f0d71d7f8aa?auto=format&fit=crop&w=1600&q=80)'
];
const heroSlider = document.getElementById('heroSlider');
let heroIndex = 0;
const updateHero = () => {
  if (!heroSlider) return;
  heroSlider.style.backgroundImage = heroImages[heroIndex];
  heroIndex = (heroIndex + 1) % heroImages.length;
};
updateHero();
setInterval(updateHero, 3000);

const navToggle = document.getElementById('navToggle');
const navbar = document.getElementById('navbar');
if (navToggle && navbar) {
  navToggle.addEventListener('click', () => {
    navbar.classList.toggle('open');
  });
}

const revealElements = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.2 }
);
revealElements.forEach(el => revealObserver.observe(el));

const counters = document.querySelectorAll('.counter');
const animateCounter = counter => {
  const target = +counter.dataset.target;
  const duration = 2000;
  const stepTime = Math.max(Math.floor(duration / target), 15);
  let current = 0;
  const timer = setInterval(() => {
    current += 1;
    counter.textContent = current;
    if (current >= target) {
      clearInterval(timer);
      counter.textContent = target;
    }
  }, stepTime);
};
const countersObserver = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        countersObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.4 }
);
counters.forEach(counter => countersObserver.observe(counter));

const testimonials = document.querySelectorAll('.testimonial-card');
let testimonialIndex = 0;
const updateTestimonials = () => {
  if (!testimonials.length) return;
  testimonials.forEach((card, index) => {
    card.classList.toggle('active', index === testimonialIndex);
  });
  testimonialIndex = (testimonialIndex + 1) % testimonials.length;
};
updateTestimonials();
setInterval(updateTestimonials, 4500);

const galleryGrid = document.getElementById('galleryGrid');
const filterButtons = document.querySelectorAll('.filter-button');
if (galleryGrid && filterButtons.length) {
  const galleryItems = Array.from(galleryGrid.querySelectorAll('.gallery-item'));
  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      filterButtons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');
      const filter = button.dataset.filter;
      galleryItems.forEach(item => {
        const category = item.dataset.category;
        item.style.display = filter === 'all' || filter === category ? 'block' : 'none';
      });
    });
  });
  galleryItems.forEach(item => {
    item.addEventListener('click', () => {
      const lightbox = document.getElementById('lightbox');
      const lightboxImage = document.getElementById('lightboxImage');
      if (lightbox && lightboxImage) {
        lightboxImage.src = item.querySelector('img').src;
        lightbox.classList.add('active');
        lightbox.setAttribute('aria-hidden', 'false');
      }
    });
  });
}
const lightbox = document.getElementById('lightbox');
const lightboxClose = document.getElementById('lightboxClose');
if (lightbox && lightboxClose) {
  lightboxClose.addEventListener('click', () => {
    lightbox.classList.remove('active');
    lightbox.setAttribute('aria-hidden', 'true');
  });
  lightbox.addEventListener('click', e => {
    if (e.target === lightbox) {
      lightbox.classList.remove('active');
      lightbox.setAttribute('aria-hidden', 'true');
    }
  });
}

const faqItems = document.querySelectorAll('.faq-item');
faqItems.forEach(item => {
  const button = item.querySelector('.faq-question');
  button?.addEventListener('click', () => {
    item.classList.toggle('active');
  });
});

const backToTop = document.getElementById('backToTop');
window.addEventListener('scroll', () => {
  if (window.scrollY > 500) {
    backToTop?.classList.add('show');
  } else {
    backToTop?.classList.remove('show');
  }
});
backToTop?.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', e => {
    e.preventDefault();
    const name = contactForm.querySelector('#name');
    const email = contactForm.querySelector('#email');
    const subject = contactForm.querySelector('#subject');
    const message = contactForm.querySelector('#message');
    const status = document.getElementById('formStatus');
    const fields = [name, email, subject, message];
    let valid = true;
    fields.forEach(field => {
      const error = field.parentElement.querySelector('.error-message');
      if (!field.value.trim()) {
        valid = false;
        field.classList.add('error');
        error.textContent = 'This field is required.';
      } else {
        field.classList.remove('error');
        error.textContent = '';
      }
    });
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email.value && !emailPattern.test(email.value)) {
      valid = false;
      email.classList.add('error');
      email.parentElement.querySelector('.error-message').textContent = 'Enter a valid email address.';
    }
    if (valid) {
      status.textContent = 'Thank you! Your message has been submitted successfully.';
      contactForm.reset();
      setTimeout(() => {
        status.textContent = '';
      }, 6000);
    } else {
      status.textContent = 'Please correct the highlighted fields.';
    }
  });
}

const tabButtons = document.querySelectorAll('.tab-button');
const tabPanels = document.querySelectorAll('.course-panel');
if (tabButtons.length) {
  tabButtons.forEach(button => {
    button.addEventListener('click', () => {
      tabButtons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');
      const targetId = button.dataset.target;
      tabPanels.forEach(panel => {
        panel.classList.toggle('active', panel.id === targetId);
      });
    });
  });
}
