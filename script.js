/* ==========================================================================
   STUDENT HUB PORTAL - SIMPLE DYNAMIC UI & FORM VALIDATION JAVASCRIPT
   ========================================================================== */

// 1. LIGHT / DARK THEME SWITCHER
function toggleTheme() {
  document.body.classList.toggle('light-theme');
  const isLight = document.body.classList.contains('light-theme');
  localStorage.setItem('theme', isLight ? 'light' : 'dark');
}

// Load saved theme on startup
if (localStorage.getItem('theme') === 'light') {
  document.body.classList.add('light-theme');
}

// 2. HAMBURGER MENU (MOBILE NAVIGATION)
function toggleMenu() {
  const menu = document.getElementById('nav-menu');
  if (menu) {
    menu.classList.toggle('show');
  }
}

// 3. NOTIFICATION BANNER
function closeBanner() {
  const banner = document.getElementById('notification-banner');
  if (banner) {
    banner.style.display = 'none';
  }
}

// 4. COLLAPSIBLE FAQ ACCORDION
function toggleFaq(btn) {
  const answer = btn.nextElementSibling;
  const icon = btn.querySelector('.faq-icon');
  
  if (answer.style.display === 'block') {
    answer.style.display = 'none';
    if (icon) icon.textContent = '+';
  } else {
    answer.style.display = 'block';
    if (icon) icon.textContent = '−';
  }
}

// 5. MODAL POPUP (OPEN / CLOSE)
function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.style.display = 'flex';
  }
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.style.display = 'none';
  }
}

// Close modal if user clicks outside the modal box
window.onclick = function(event) {
  if (event.target.classList.contains('modal')) {
    event.target.style.display = 'none';
  }
};

// 6. IMAGE / CONTENT SLIDER
let currentSlide = 0;

function showSlide(index) {
  const slides = document.querySelectorAll('.slide');
  if (slides.length === 0) return;

  if (index >= slides.length) {
    currentSlide = 0;
  } else if (index < 0) {
    currentSlide = slides.length - 1;
  } else {
    currentSlide = index;
  }

  slides.forEach((slide, i) => {
    slide.style.display = (i === currentSlide) ? 'block' : 'none';
  });
}

function changeSlide(step) {
  showSlide(currentSlide + step);
}

// Initialize first slide on page load
document.addEventListener('DOMContentLoaded', () => {
  showSlide(0);
});

// 7. STUDENT REGISTRATION FORM VALIDATION (REGEX)
function validateRegistration(event) {
  event.preventDefault(); // Stop normal form submission

  let isValid = true;

  // Helper functions for displaying error / success
  function setError(id, message) {
    const errorElem = document.getElementById(id + 'Error');
    const inputElem = document.getElementById(id);
    if (errorElem) errorElem.textContent = message;
    if (inputElem) {
      inputElem.classList.add('input-error');
      inputElem.classList.remove('input-success');
    }
    isValid = false;
  }

  function setSuccess(id) {
    const errorElem = document.getElementById(id + 'Error');
    const inputElem = document.getElementById(id);
    if (errorElem) errorElem.textContent = '';
    if (inputElem) {
      inputElem.classList.remove('input-error');
      inputElem.classList.add('input-success');
    }
  }

  // 1. Name Validation (Letters & spaces, 3-30 characters)
  const name = document.getElementById('name').value.trim();
  const nameRegex = /^[A-Za-z\s]{3,30}$/;
  if (!nameRegex.test(name)) {
    setError('name', 'Name must be 3-30 letters without numbers/symbols');
  } else {
    setSuccess('name');
  }

  // 2. Email Validation (Standard email pattern)
  const email = document.getElementById('email').value.trim();
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  if (!emailRegex.test(email)) {
    setError('email', 'Please enter a valid email address');
  } else {
    setSuccess('email');
  }

  // 3. Mobile Number Validation (10-digit mobile number)
  const mobile = document.getElementById('mobile').value.trim();
  const mobileRegex = /^[6-9]\d{9}$/;
  if (!mobileRegex.test(mobile)) {
    setError('mobile', 'Enter a valid 10-digit mobile number');
  } else {
    setSuccess('mobile');
  }

  // 4. Course Validation (Selection required)
  const course = document.getElementById('course').value;
  if (!course) {
    setError('course', 'Please select your course');
  } else {
    setSuccess('course');
  }

  // 5. Year Validation (1 to 4)
  const year = document.getElementById('year').value.trim();
  const yearRegex = /^[1-4]$/;
  if (!yearRegex.test(year)) {
    setError('year', 'Enter a valid year (1 to 4)');
  } else {
    setSuccess('year');
  }

  // 6. Gender Validation (Radio button checked)
  const genderChecked = document.querySelector('input[name="gender"]:checked');
  const genderError = document.getElementById('genderError');
  if (!genderChecked) {
    if (genderError) genderError.textContent = 'Please select your gender';
    isValid = false;
  } else {
    if (genderError) genderError.textContent = '';
  }

  // 7. Password Validation (At least 6 characters with letters and numbers)
  const password = document.getElementById('password').value;
  const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d@$!%*#?&]{6,}$/;
  if (!passwordRegex.test(password)) {
    setError('password', 'Password must have at least 6 characters (letters & numbers)');
  } else {
    setSuccess('password');
  }

  // 8. Confirm Password Validation (Must match password)
  const confirmPassword = document.getElementById('confirmPassword').value;
  if (confirmPassword === '' || confirmPassword !== password) {
    setError('confirmPassword', 'Passwords do not match');
  } else {
    setSuccess('confirmPassword');
  }

  // 9. Terms Acceptance (Checkbox must be checked)
  const terms = document.getElementById('terms');
  const termsError = document.getElementById('termsError');
  if (!terms.checked) {
    if (termsError) termsError.textContent = 'You must accept the Terms & Conditions';
    isValid = false;
  } else {
    if (termsError) termsError.textContent = '';
  }

  // Final Action on Successful Validation
  if (isValid) {
    alert('🎉 Student Registration Successful! Redirecting to Dashboard...');
    window.location.href = 'dashboard.html';
  }

  return isValid;
}
