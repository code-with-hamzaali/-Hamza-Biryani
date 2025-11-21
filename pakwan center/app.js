// Loader
window.addEventListener("load", () => {
  document.getElementById("loader").style.display = "none";
});

// Form Validation
document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();
  alert("Message sent! Shukriya for contacting.");
});

// Scroll animations
ScrollReveal().reveal('.about, .dishes, .menu, .testimonials, .contact', {
  delay: 200,
  duration: 1000,
  distance: '50px',
  origin: 'bottom',
});


<form id="contactForm">
  <input type="text" id="name" placeholder="Your Name" required />
  <input type="email" id="email" placeholder="Your Email" required />
  <textarea id="message" placeholder="Your Message" required></textarea>
  <button type="submit">Send</button>
</form>


  document.getElementById('contactForm').addEventListener('submit', function (e) {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    if (!name || !email || !message) {
      alert('Please fill all fields!');
      return;
    }

    alert('Thank you, ' + name + '! We will contact you shortly.');
    this.reset();
  });


