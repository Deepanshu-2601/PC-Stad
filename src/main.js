// PC Stad Main Logic

document.addEventListener('DOMContentLoaded', () => {
  // Scroll reveal logic
  const reveals = document.querySelectorAll('.reveal');
  
  const revealOnScroll = () => {
    for (let i = 0; i < reveals.length; i++) {
      const windowHeight = window.innerHeight;
      const elementTop = reveals[i].getBoundingClientRect().top;
      const elementVisible = 150;
      
      if (elementTop < windowHeight - elementVisible) {
        reveals[i].classList.add('visible');
      }
    }
  };

  window.addEventListener('scroll', revealOnScroll);
  
  // Initial check
  revealOnScroll();

  // Smooth scroll for nav links (if any added later)
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      document.querySelector(this.getAttribute('href')).scrollIntoView({
        behavior: 'smooth'
      });
    });
  });
});
