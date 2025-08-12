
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

// Email validation function
function validateEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// Show error message
function showError(inputId, errorId, message) {
  const input = document.getElementById(inputId);
  const error = document.getElementById(errorId);
  input.classList.add('invalid');
  error.textContent = message;
  error.classList.add('show');
}

// Hide error message
function hideError(inputId, errorId) {
  const input = document.getElementById(inputId);
  const error = document.getElementById(errorId);
  input.classList.remove('invalid');
  error.classList.remove('show');
}

// Handle form submission success
function handleFormSuccess(email, formType) {
  alert(`Thank you! We've received your email: ${email}. You'll hear from us soon with exclusive investment opportunities.`);
}

// Add click handlers to buttons
document.addEventListener('DOMContentLoaded', function() {
  const getStartedBtn = document.getElementById('get-started-btn');
  const secondaryBtn = document.querySelector('.btn-secondary');
  
  if (getStartedBtn) {
    getStartedBtn.addEventListener('click', function() {
      const emailForm = document.getElementById('email-form');
      emailForm.style.display = emailForm.style.display === 'none' ? 'block' : 'none';
      
      if (emailForm.style.display === 'block') {
        emailForm.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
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

  // Cancel form button
  const cancelFormBtn = document.getElementById('cancel-form');
  if (cancelFormBtn) {
    cancelFormBtn.addEventListener('click', function() {
      document.getElementById('email-form').style.display = 'none';
    });
  }

  // Hero email form submission
  const investorForm = document.getElementById('investorForm');
  if (investorForm) {
    investorForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      const emailInput = document.getElementById('investorEmail');
      const email = emailInput.value.trim();
      
      // Hide previous errors
      hideError('investorEmail', 'email-error');
      
      if (!email) {
        showError('investorEmail', 'email-error', 'Please enter your email address');
        return;
      }
      
      if (!validateEmail(email)) {
        showError('investorEmail', 'email-error', 'Please enter a valid email address');
        return;
      }
      
      // Success
      handleFormSuccess(email, 'hero');
      investorForm.reset();
      document.getElementById('email-form').style.display = 'none';
    });
  }

  // CTA form submission
  const ctaForm = document.getElementById('ctaForm');
  if (ctaForm) {
    ctaForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      const emailInput = document.getElementById('ctaEmail');
      const email = emailInput.value.trim();
      
      // Hide previous errors
      hideError('ctaEmail', 'cta-email-error');
      
      if (!email) {
        showError('ctaEmail', 'cta-email-error', 'Please enter your email address');
        return;
      }
      
      if (!validateEmail(email)) {
        showError('ctaEmail', 'cta-email-error', 'Please enter a valid email address');
        return;
      }
      
      // Success
      handleFormSuccess(email, 'cta');
      ctaForm.reset();
    });
  }

  // Real-time email validation
  const emailInputs = ['investorEmail', 'ctaEmail'];
  const errorIds = ['email-error', 'cta-email-error'];
  
  emailInputs.forEach((inputId, index) => {
    const input = document.getElementById(inputId);
    if (input) {
      input.addEventListener('input', function() {
        hideError(inputId, errorIds[index]);
      });
    }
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
