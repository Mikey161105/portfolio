document.getElementById('contact-form').addEventListener('submit', function(event) {
    event.preventDefault();
    const name = document.getElementById('name').value;
    alert(`Thank you, ${name}! Your message has been sent.`);
    this.reset();
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.fade-in').forEach(section => {
    observer.observe(section);
  });

  function toggleTheme() {
    document.body.classList.toggle('light');
  }

  new Typed('#typed', {
    strings: ['Urvil Shah', 'Web Developer', 'Frontend Developer'],
    typeSpeed: 50,
    backSpeed: 30,
    loop: true
  });