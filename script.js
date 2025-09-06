document.addEventListener("DOMContentLoaded", function () {
  // Initialize Splide slider
  new Splide("#image-slider", {
      type: "loop",
      perPage: 3,
      perMove: 1,
      gap: "20px",
      focus: "center",
      autoplay: true,
      interval: 4000,
      speed: 1000,
      arrows: true,
      pagination: true,
      breakpoints: {
          992: {
              perPage: 2,
              gap: "15px"
          },
          768: {
              perPage: 1,
              gap: "10px"
          }
      }
  }).mount();

  // Header hide/show on scroll
  let lastScrollTop = 0;
  const header = document.getElementById("main-header");
  const scrollThreshold = 100;

  window.addEventListener("scroll", function () {
      let currentScroll = window.pageYOffset || document.documentElement.scrollTop;

      if (currentScroll > scrollThreshold) {
          if (currentScroll > lastScrollTop) {
              header.style.transform = "translateY(-100%)";
          } else {
              header.style.transform = "translateY(0)";
          }
      } else {
          header.style.transform = "translateY(0)";
      }

      lastScrollTop = currentScroll <= 0 ? 0 : currentScroll;
  });

  // Add animations on scroll
  const animateOnScroll = function() {
      const elements = document.querySelectorAll('.service-card, .slide-card, .formular');
      
      elements.forEach(element => {
          const elementPosition = element.getBoundingClientRect().top;
          const screenPosition = window.innerHeight / 1.3;
          
          if (elementPosition < screenPosition) {
              element.style.opacity = "1";
              element.style.transform = "translateY(0)";
          }
      });
  };

  // Set initial state for animated elements
  const animatedElements = document.querySelectorAll('.service-card, .slide-card, .formular');
  animatedElements.forEach(element => {
      element.style.opacity = "0";
      element.style.transform = "translateY(20px)";
      element.style.transition = "opacity 0.6s ease, transform 0.6s ease";
  });

  // Listen for scroll events
  window.addEventListener('scroll', animateOnScroll);
  // Trigger once on load
  animateOnScroll();

  // Add subtle hover effects to all buttons
  const buttons = document.querySelectorAll('.button');
  buttons.forEach(button => {
      button.addEventListener('mouseenter', function() {
          this.style.transform = 'translateY(-3px)';
      });
      
      button.addEventListener('mouseleave', function() {
          this.style.transform = 'translateY(0)';
      });
  });
});