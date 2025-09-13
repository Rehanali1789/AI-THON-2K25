// Smooth Scroll for Nav Links
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      window.scrollTo({
        top: target.offsetTop - 60,
        behavior: 'smooth'
      });
    }
  });
});

// Form Validation
const form = document.querySelector('.signup-form form');
form.addEventListener('submit', e => {
  e.preventDefault();

  const name = document.querySelector('#name').value.trim();
  const email = document.querySelector('#email').value.trim();
  const phone = document.querySelector('#ph').value.trim();
  const terms = document.querySelector('#terms').checked;

  if (!name || !email || !phone || !terms) {
    alert("Please fill out all required fields and accept the terms.");
    return;
  }

  // Basic Email Validation
  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!emailPattern.test(email)) {
    alert("Enter a valid email address.");
    return;
  }

  alert("Form submitted successfully!");
  form.reset();
});
