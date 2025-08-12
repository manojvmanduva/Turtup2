
// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

// Add scroll effect to header
window.addEventListener('scroll', function() {
  const header = document.querySelector('.header');
  if (window.scrollY > 100) {
    header.style.background = 'rgba(255, 255, 255, 0.95)';
    header.style.backdropFilter = 'blur(10px)';
  } else {
    header.style.background = '#fff';
    header.style.backdropFilter = 'none';
  }
});

// Add click handlers to buttons
document.addEventListener('DOMContentLoaded', function() {
  const primaryBtn = document.querySelector('.btn-primary');
  const secondaryBtn = document.querySelector('.btn-secondary');
  
  if (primaryBtn) {
    primaryBtn.addEventListener('click', function() {
      alert('Welcome to Turtup! Contact us to get started with your investment journey.');
    });
  }
  
  if (secondaryBtn) {
    secondaryBtn.addEventListener('click', function() {
      document.querySelector('#properties').scrollIntoView({
        behavior: 'smooth'
      });
    });
  }
  
  // Add click handlers to property cards
  document.querySelectorAll('.property-card').forEach(card => {
    card.addEventListener('click', function() {
      const title = this.querySelector('.property-title').textContent;
      const location = this.querySelector('.property-location').textContent;
      alert(`Interested in ${title} in ${location}? Contact us for more details!`);
    });
  });
});

// Add intersection observer for animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', function() {
  const animateElements = document.querySelectorAll('.feature-card, .property-card');
  
  animateElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
  });
});
