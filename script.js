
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

// Testimonials Carousel
let currentTestimonialIndex = 0;
const totalTestimonials = 3;

function showTestimonial(index) {
  const track = document.getElementById('testimonialTrack');
  const dots = document.querySelectorAll('.dot');
  
  if (track) {
    track.style.transform = `translateX(-${index * 100}%)`;
    
    dots.forEach((dot, i) => {
      dot.classList.toggle('active', i === index);
    });
  }
}

function currentTestimonial(index) {
  currentTestimonialIndex = index - 1;
  showTestimonial(currentTestimonialIndex);
}

function nextTestimonial() {
  currentTestimonialIndex = (currentTestimonialIndex + 1) % totalTestimonials;
  showTestimonial(currentTestimonialIndex);
}

// Auto-advance testimonials
setInterval(nextTestimonial, 5000);

// Cycling prompts for Ask Oogway
let currentPromptIndex = 0;
const prompts = [
  "How do I start real estate investing?",
  "What's the best ROI strategy?",
  "Should I invest in rental properties?",
  "How to diversify my portfolio?"
];

function cyclePrompts() {
  const promptElements = document.querySelectorAll('.prompt-text');
  
  if (promptElements.length > 0) {
    promptElements[currentPromptIndex].classList.remove('active');
    currentPromptIndex = (currentPromptIndex + 1) % prompts.length;
    promptElements[currentPromptIndex].classList.add('active');
  }
}

// Cycle prompts every 3 seconds
setInterval(cyclePrompts, 3000);

// Ask Oogway responses
const oogwayResponses = [
  "Real estate investing requires patience and wisdom, young investor. Start with education, then take small steps.",
  "The best ROI strategy combines careful market research with understanding your risk tolerance. Diversification is key.",
  "Rental properties can provide steady income, but remember: location, location, location matters most.",
  "Diversify across different property types and markets. Don't put all your eggs in one basket.",
  "Cash flow is the river that feeds your wealth tree. Always analyze the numbers carefully.",
  "The best time to invest in real estate was yesterday. The second best time is now, with proper preparation.",
  "Knowledge is your greatest asset. Study the market before investing your money."
];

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
  const animateElements = document.querySelectorAll('.feature-card, .property-card, .testimonial-card, .blog-card');
  
  animateElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
  });

  // Ask Oogway functionality
  const oogwaySubmit = document.getElementById('oogwaySubmit');
  const oogwayInput = document.getElementById('oogwayInput');
  const oogwayResponse = document.getElementById('oogwayResponse');

  if (oogwaySubmit && oogwayInput && oogwayResponse) {
    oogwaySubmit.addEventListener('click', function() {
      const question = oogwayInput.value.trim();
      
      if (question) {
        const randomResponse = oogwayResponses[Math.floor(Math.random() * oogwayResponses.length)];
        oogwayResponse.querySelector('.response-text').textContent = randomResponse;
        oogwayResponse.style.display = 'block';
        oogwayInput.value = '';
      }
    });

    oogwayInput.addEventListener('keypress', function(e) {
      if (e.key === 'Enter') {
        oogwaySubmit.click();
      }
    });

    // Click on cycling prompts to use them
    document.addEventListener('click', function(e) {
      if (e.target.classList.contains('prompt-text')) {
        oogwayInput.value = e.target.textContent;
        oogwayInput.focus();
      }
    });
  }

  // Blog card interactions
  document.querySelectorAll('.blog-card').forEach(card => {
    card.addEventListener('click', function(e) {
      if (!e.target.classList.contains('blog-read-more')) {
        const title = this.querySelector('.blog-title').textContent;
        alert(`Opening article: "${title}". This would navigate to the full blog post.`);
      }
    });
  });
});
