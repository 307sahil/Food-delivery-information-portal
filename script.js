// Shared interactions for the FoodPortal pages.
document.addEventListener('DOMContentLoaded', function () {
  const menuButton = document.querySelector('.menu-toggle');
  const navContent = document.querySelector('.nav-content');

  if (menuButton && navContent) {
    menuButton.addEventListener('click', function () {
      const isOpen = navContent.classList.toggle('show');
      menuButton.setAttribute('aria-expanded', String(isOpen));
      menuButton.textContent = isOpen ? '×' : '☰';
    });
  }

  const searchInput = document.getElementById('foodSearch');
  const foodCards = document.querySelectorAll('.food-card');
  const noResults = document.getElementById('noResults');
  if (searchInput && foodCards.length) {
    searchInput.addEventListener('input', function () {
      const query = this.value.toLowerCase().trim();
      let visibleCards = 0;
      foodCards.forEach(function (card) {
        const matches = card.dataset.food.includes(query);
        card.hidden = !matches;
        if (matches) visibleCards += 1;
      });
      if (noResults) noResults.hidden = visibleCards !== 0;
    });
  }

  const slides = document.querySelectorAll('.slide');
  const dots = document.querySelectorAll('.dot');
  let currentSlide = 0;
  function showSlide(index) {
    if (!slides.length) return;
    currentSlide = (index + slides.length) % slides.length;
    slides.forEach(function (slide, i) {
      slide.classList.toggle('active', i === currentSlide);
    });
    dots.forEach(function (dot, i) {
      dot.classList.toggle('active', i === currentSlide);
    });
  }
  if (slides.length) {
    const next = document.querySelector('.next');
    const previous = document.querySelector('.previous');
    if (next) next.addEventListener('click', function () { showSlide(currentSlide + 1); });
    if (previous) previous.addEventListener('click', function () { showSlide(currentSlide - 1); });
    dots.forEach(function (dot, i) { dot.addEventListener('click', function () { showSlide(i); }); });
    setInterval(function () { showSlide(currentSlide + 1); }, 4500);
  }

  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      const fields = ['name', 'email', 'phone', 'address', 'message'];
      let isValid = true;
      const success = document.getElementById('formSuccess');
      if (success) success.textContent = '';

      fields.forEach(function (id) {
        const input = document.getElementById(id);
        const error = input.parentElement.querySelector('.error');
        let message = '';
        if (!input.value.trim()) message = 'This field is required.';
        else if (id === 'email' && !/^\S+@\S+\.\S+$/.test(input.value.trim())) message = 'Enter a valid email address.';
        else if (id === 'phone' && !/^\d{10}$/.test(input.value.trim())) message = 'Phone number must be 10 digits.';
        error.textContent = message;
        input.classList.toggle('input-error', Boolean(message));
        if (message) isValid = false;
      });

      if (isValid) {
        const contactInfo = {
          name: document.getElementById('name').value.trim(),
          email: document.getElementById('email').value.trim(),
          phone: document.getElementById('phone').value.trim(),
          address: document.getElementById('address').value.trim(),
          message: document.getElementById('message').value.trim()
        };
        localStorage.setItem('foodPortalContact', JSON.stringify(contactInfo));
        if (success) success.textContent = 'Your message has been saved successfully.';
        form.reset();
      }
    });
  }
});
