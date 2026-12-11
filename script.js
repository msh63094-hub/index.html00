const menuBtn = document.getElementById('menu-btn');
const navLinks = document.getElementById('nav-links');

menuBtn.addEventListener('click', function() {
  navLinks.classList.toggle('show');
});

const form = document.getElementById('contact-form');

if (form) {
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    document.getElementById('form-msg').textContent = 'شكراً لتواصلك معي، رح أرد عليك قريباً ❤️';
    form.reset();
  });
}