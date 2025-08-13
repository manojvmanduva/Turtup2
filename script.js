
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
    header.style.background = 'rgba(248, 241, 233, 0.98)';
    header.style.backdropFilter = 'blur(15px)';
  } else {
    header.style.background = 'rgba(248, 241, 233, 0.95)';
    header.style.backdropFilter = 'blur(10px)';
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
  if (input && error) {
    input.classList.add('invalid');
    error.textContent = message;
    error.classList.add('show');
  }
}

// Hide error message
function hideError(inputId, errorId) {
  const input = document.getElementById(inputId);
  const error = document.getElementById(errorId);
  if (input && error) {
    input.classList.remove('invalid');
    error.classList.remove('show');
  }
}

// Handle form submission success
function handleFormSuccess(email, formType) {
  alert(`Thank you! We've received your email: ${email}. You'll hear from us soon with exclusive investment opportunities.`);
}

// Font Selector Functionality
let originalFont = 'Montserrat';
let currentFont = originalFont;

function loadGoogleFont(fontFamily) {
  // Check if font link already exists
  const existingLink = document.querySelector(`link[data-font="${fontFamily}"]`);
  if (existingLink) return;

  // Create and append font link
  const link = document.createElement('link');
  link.href = `https://fonts.googleapis.com/css2?family=${fontFamily.replace(/ /g, '+')}:wght@400;500;600;700&display=swap`;
  link.rel = 'stylesheet';
  link.setAttribute('data-font', fontFamily);
  document.head.appendChild(link);
}

function loadSerifFont(fontFamily) {
  // Check if font link already exists
  const existingLink = document.querySelector(`link[data-serif-font="${fontFamily}"]`);
  if (existingLink) return;

  // Create and append font link
  const link = document.createElement('link');
  link.href = `https://fonts.googleapis.com/css2?family=${fontFamily.replace(/ /g, '+')}:wght@400;500;600;700&display=swap`;
  link.rel = 'stylesheet';
  link.setAttribute('data-serif-font', fontFamily);
  document.head.appendChild(link);
}

function applyFont(fontFamily) {
  currentFont = fontFamily;
  document.body.style.fontFamily = `'${fontFamily}', sans-serif`;
  
  // Update preview text
  const previewText = document.querySelector('.preview-text');
  if (previewText) {
    previewText.style.fontFamily = `'${fontFamily}', sans-serif`;
  }
}

function applyHeadingFont(fontFamily) {
  const headings = document.querySelectorAll('h1, h2, h3, h4, h5, h6, .hero-title, .section-title, .feature-title, .property-title, .testimonials-title, .form-card-title, .company-name, .font-selector-title');
  headings.forEach(heading => {
    heading.style.fontFamily = `'${fontFamily}', serif`;
  });
  
  // Update heading preview
  const headingPreview = document.querySelector('.heading-preview');
  if (headingPreview) {
    headingPreview.style.fontFamily = `'${fontFamily}', serif`;
  }
}

function resetFont() {
  applyFont(originalFont);
  applyHeadingFont('Playfair Display');
  const fontSelector = document.getElementById('fontSelector');
  const headingFontSelector = document.getElementById('headingFontSelector');
  if (fontSelector) {
    fontSelector.value = originalFont;
  }
  if (headingFontSelector) {
    headingFontSelector.value = 'Playfair Display';
  }
}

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

// Main DOMContentLoaded event
document.addEventListener('DOMContentLoaded', function() {
  // Animate elements on scroll
  const animateElements = document.querySelectorAll('.property-card, .testimonial-card, .app-mockup');
  
  animateElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
  });

  // Hero form submission
  const heroForm = document.getElementById('heroForm');
  if (heroForm) {
    heroForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      const emailInput = document.getElementById('heroEmail');
      const email = emailInput.value.trim();
      
      // Hide previous errors
      hideError('heroEmail', 'hero-form-error');
      
      if (!email) {
        showError('heroEmail', 'hero-form-error', 'Please enter your email address');
        return;
      }
      
      if (!validateEmail(email)) {
        showError('heroEmail', 'hero-form-error', 'Please enter a valid email address');
        return;
      }
      
      // Success
      handleFormSuccess(email, 'hero');
      heroForm.reset();
    });

    // Real-time email validation
    const heroEmailInput = document.getElementById('heroEmail');
    if (heroEmailInput) {
      heroEmailInput.addEventListener('input', function() {
        hideError('heroEmail', 'hero-form-error');
      });
    }
  }

  // Get Started button
  const getStartedBtn = document.getElementById('get-started-btn');
  if (getStartedBtn) {
    getStartedBtn.addEventListener('click', function() {
      const heroForm = document.querySelector('.hero-form-card');
      if (heroForm) {
        heroForm.scrollIntoView({ behavior: 'smooth', block: 'center' });
        
        // Highlight the form
        heroForm.style.transform = 'scale(1.02)';
        heroForm.style.transition = 'transform 0.3s ease';
        
        setTimeout(() => {
          heroForm.style.transform = 'scale(1)';
        }, 600);
      }
    });
  }

  // Property card interactions
  document.querySelectorAll('.property-card').forEach(card => {
    card.addEventListener('click', function() {
      const title = this.querySelector('.property-title').textContent;
      const location = this.querySelector('.property-location').textContent;
      alert(`Interested in ${title} in ${location}? Contact us for more details!`);
    });
  });

  // Font Selector functionality
  const fontSelector = document.getElementById('fontSelector');
  const headingFontSelector = document.getElementById('headingFontSelector');
  const resetFontBtn = document.getElementById('resetFont');

  if (fontSelector) {
    // Pre-load all Google Fonts
    const fonts = [
      'Lato', 'Open Sans', 'Inter', 'Roboto', 'Poppins', 
      'Source Sans Pro', 'Nunito', 'PT Sans', 'Raleway', 
      'Ubuntu', 'Work Sans'
    ];
    
    fonts.forEach(font => loadGoogleFont(font));

    fontSelector.addEventListener('change', function() {
      const selectedFont = this.value;
      loadGoogleFont(selectedFont);
      
      // Small delay to ensure font is loaded
      setTimeout(() => {
        applyFont(selectedFont);
      }, 100);
    });
  }

  if (headingFontSelector) {
    // Pre-load serif fonts
    const serifFonts = [
      'Playfair Display', 'Crimson Text', 'Merriweather', 'Lora', 
      'Georgia', 'Source Serif Pro', 'Libre Baskerville', 'Cormorant Garamond',
      'Vollkorn', 'Neuton', 'Bitter'
    ];
    
    serifFonts.forEach(font => loadSerifFont(font));

    headingFontSelector.addEventListener('change', function() {
      const selectedFont = this.value;
      loadSerifFont(selectedFont);
      
      // Small delay to ensure font is loaded
      setTimeout(() => {
        applyHeadingFont(selectedFont);
      }, 100);
    });

    // Set default heading font
    setTimeout(() => {
      applyHeadingFont('Playfair Display');
    }, 100);
  }

  if (resetFontBtn) {
    resetFontBtn.addEventListener('click', resetFont);
  }

  // Testimonials auto-scroll
  const testimonialsFeed = document.querySelector('.testimonials-feed');
  if (testimonialsFeed) {
    setInterval(() => {
      testimonialsFeed.scrollTop += 1;
      if (testimonialsFeed.scrollTop >= testimonialsFeed.scrollHeight - testimonialsFeed.clientHeight) {
        testimonialsFeed.scrollTop = 0;
      }
    }, 50);
  }
});
