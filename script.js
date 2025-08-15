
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
  
  // Add click handlers to property action buttons
  document.querySelectorAll('.action-btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
      e.stopPropagation();
      const propertyCard = this.closest('.property-card');
      const title = propertyCard.querySelector('.property-title').textContent;
      const location = propertyCard.querySelector('.property-location').textContent;
      
      if (this.classList.contains('notes-btn')) {
        alert(`Opening notes for ${title} in ${location}. This would show detailed property analysis and notes.`);
      } else if (this.classList.contains('analyze-btn')) {
        alert(`Analyzing ${title} in ${location}. This would open a detailed financial analysis tool.`);
      } else if (this.classList.contains('request-btn')) {
        alert(`Requesting more information for ${title} in ${location}. A specialist will contact you soon.`);
      }
    });
  });

  // Keep general card click handler for the image area
  document.querySelectorAll('.property-card').forEach(card => {
    card.addEventListener('click', function(e) {
      // Only trigger if clicking on the card itself, not the buttons
      if (!e.target.closest('.action-btn')) {
        const title = this.querySelector('.property-title').textContent;
        const location = this.querySelector('.property-location').textContent;
        alert(`Viewing details for ${title} in ${location}. This would open the full property page.`);
      }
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
  const oogwayInput = document.getElementById('oogwayInput');
  if (oogwayInput) {
    oogwayInput.placeholder = prompts[currentPromptIndex];
    currentPromptIndex = (currentPromptIndex + 1) % prompts.length;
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
  const headings = document.querySelectorAll('h1, h2, h3, h4, h5, h6, .hero-title, .section-title, .feature-title, .property-title, .blog-title, .cta-title, .oogway-title, .modal-title, .form-title, .company-name, .font-selector-title');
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

// Turtle and Hare Race Parallax Effect
function initRaceParallax() {
  const turtle = document.getElementById('turtle');
  const hare = document.getElementById('hare');
  const raceSection = document.querySelector('.race-section');
  
  if (!turtle || !hare || !raceSection) return;
  
  let isRaceVisible = false;
  let turtleProgress = 10; // Start at same point (10%)
  let hareProgress = 10; // Start at same point (10%)
  
  // Check if race section is visible
  const raceObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      isRaceVisible = entry.isIntersecting;
    });
  }, { threshold: 0.1 });
  
  raceObserver.observe(raceSection);
  
  function updateRacePositions() {
    if (!isRaceVisible) return;
    
    const currentScrollY = window.scrollY;
    const raceRect = raceSection.getBoundingClientRect();
    const sectionTop = currentScrollY + raceRect.top;
    const sectionHeight = raceRect.height;
    
    // Calculate scroll progress through the race section
    const scrollProgress = Math.max(0, Math.min(1, (currentScrollY - sectionTop + window.innerHeight) / (sectionHeight + window.innerHeight)));
    
    // Turtle moves consistently and steadily
    turtleProgress = 10 + (scrollProgress * 70); // Moves from 10% to 80%
    
    // Hare moves faster but inconsistently (alternates between fast and slow)
    const hareSpeed = Math.sin(scrollProgress * Math.PI * 4) * 0.5 + 1; // Creates wave pattern for speed
    hareProgress = 10 + (scrollProgress * 60 * hareSpeed); // Variable speed movement
    
    // Ensure they don't go past reasonable bounds
    turtleProgress = Math.min(turtleProgress, 80);
    hareProgress = Math.min(hareProgress, 80);
    
    // Apply positions
    turtle.style.left = `${turtleProgress}%`;
    hare.style.left = `${hareProgress}%`;
  }
  
  // Throttled scroll listener for smooth performance
  let ticking = false;
  function onScroll() {
    if (!ticking) {
      requestAnimationFrame(() => {
        updateRacePositions();
        ticking = false;
      });
      ticking = true;
    }
  }
  
  window.addEventListener('scroll', onScroll, { passive: true });
  
  // Initialize positions
  updateRacePositions();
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
  const oogwayModal = document.getElementById('oogwayModal');
  const oogwayModalClose = document.getElementById('oogwayModalClose');
  const oogwayModalCancel = document.getElementById('oogwayModalCancel');
  const oogwayModalForm = document.getElementById('oogwayModalForm');

  if (oogwaySubmit && oogwayModal) {
    // Show modal when Ask button is clicked
    oogwaySubmit.addEventListener('click', function() {
      oogwayModal.style.display = 'flex';
    });

    // Close modal handlers
    if (oogwayModalClose) {
      oogwayModalClose.addEventListener('click', function() {
        oogwayModal.style.display = 'none';
      });
    }

    if (oogwayModalCancel) {
      oogwayModalCancel.addEventListener('click', function() {
        oogwayModal.style.display = 'none';
      });
    }

    // Close modal when clicking outside
    oogwayModal.addEventListener('click', function(e) {
      if (e.target === oogwayModal) {
        oogwayModal.style.display = 'none';
      }
    });

    // Handle modal form submission
    if (oogwayModalForm) {
      oogwayModalForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const emailInput = document.getElementById('oogwayEmail');
        const email = emailInput.value.trim();
        
        // Hide previous errors
        hideError('oogwayEmail', 'oogway-email-error');
        
        if (!email) {
          showError('oogwayEmail', 'oogway-email-error', 'Please enter your email address');
          return;
        }
        
        if (!validateEmail(email)) {
          showError('oogwayEmail', 'oogway-email-error', 'Please enter a valid email address');
          return;
        }
        
        // Success - show random response and close modal
        const randomResponse = oogwayResponses[Math.floor(Math.random() * oogwayResponses.length)];
        alert(`Oogway says: "${randomResponse}"\n\nWe've also sent more detailed insights to ${email}.`);
        
        oogwayModalForm.reset();
        oogwayModal.style.display = 'none';
      });

      // Real-time email validation for modal
      const oogwayEmailInput = document.getElementById('oogwayEmail');
      if (oogwayEmailInput) {
        oogwayEmailInput.addEventListener('input', function() {
          hideError('oogwayEmail', 'oogway-email-error');
        });
      }
    }
  }

  // Make input clickable to show modal
  if (oogwayInput) {
    oogwayInput.addEventListener('click', function() {
      oogwayModal.style.display = 'flex';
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

  // Initialize race parallax effect
  initRaceParallax();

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
});
