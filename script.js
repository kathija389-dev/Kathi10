// Fade-in scroll animation

const faders = document.querySelectorAll('.fade-in');

const appearOptions = { threshold: 0.2 };

const appearOnScroll = new IntersectionObserver((entries, observer) => {

  entries.forEach(entry => {

    if (!entry.isIntersecting) return;

    entry.target.classList.add('show');

    observer.unobserve(entry.target);

  });

}, appearOptions);

faders.forEach(fader => {

  appearOnScroll.observe(fader);

});

// Contact form submission

document.getElementById('contactForm').addEventListener('submit', function(e){

  e.preventDefault();

  alert("Thank you for contacting me! I will reply soon.");

  this.reset();

});