/**
* Template Name: SR PEZ Landing
* Updated: Oct 21 2025 with Bootstrap v5.3
* Author: Gemini
* License: MIT
*/

(function() {
  "use strict";

  /**
   * Easy selector helper function
   */
  const select = (el, all = false) => {
    el = el.trim()
    if (all) {
      return [...document.querySelectorAll(el)]
    } else {
      return document.querySelector(el)
    }
  }

  /**
   * Easy event listener function
   */
  const on = (type, el, listener, all = false) => {
    let selectEl = select(el, all)
    if (selectEl) {
      if (all) {
        selectEl.forEach(e => e.addEventListener(type, listener))
      } else {
        selectEl.addEventListener(type, listener)
      }
    }
  }

  /**
   * Easy on scroll event listener 
   */
  const onscroll = (el, listener) => {
    el.addEventListener('scroll', listener)
  }

  /**
   * Navbar links active state on scroll
   */
  let navbarlinks = select('#navbar .scrollto', true)
  const navbarlinksActive = () => {
    let position = window.scrollY + 200
    navbarlinks.forEach(navbarlink => {
      if (!navbarlink.hash) return
      let section = select(navbarlink.hash)
      if (!section) return
      if (position >= section.offsetTop && position <= (section.offsetTop + section.offsetHeight)) {
        navbarlink.classList.add('active')
      } else {
        navbarlink.classList.remove('active')
      }
    })
  }
  window.addEventListener('load', navbarlinksActive)
  onscroll(document, navbarlinksActive)

  /**
   * Scrolls to an element with header offset
   */
  const scrollto = (el) => {
    let header = select('#header')
    let offset = header.offsetHeight

    let elementPos = select(el).offsetTop
    window.scrollTo({
      top: elementPos - offset,
      behavior: 'smooth'
    })
  }

  /**
   * Toggle .header-scrolled class to #header when page is scrolled
   */
  let selectHeader = select('#header')
  if (selectHeader) {
    const headerScrolled = () => {
      if (window.scrollY > 100) {
        selectHeader.classList.add('header-scrolled')
      } else {
        selectHeader.classList.remove('header-scrolled')
      }
    }
    window.addEventListener('load', headerScrolled)
    onscroll(document, headerScrolled)
  }

  /**
   * Back to top button
   */
  let backtotop = select('.back-to-top')
  if (backtotop) {
    const toggleBacktotop = () => {
      if (window.scrollY > 100) {
        backtotop.classList.add('active')
      } else {
        backtotop.classList.remove('active')
      }
    }
    window.addEventListener('load', toggleBacktotop)
    onscroll(document, toggleBacktotop)
  }

  /**
   * Mobile nav toggle
   */
  on('click', '.mobile-nav-toggle', function(e) {
    select('#navbar').classList.toggle('navbar-mobile')
    this.classList.toggle('bi-list')
    this.classList.toggle('bi-x')
  })

  /**
   * Mobile nav dropdowns activate
   */
  on('click', '.navbar .dropdown > a', function(e) {
    if (select('#navbar').classList.contains('navbar-mobile')) {
      e.preventDefault()
      this.nextElementSibling.classList.toggle('dropdown-active')
    }
  }, true)

  /**
   * Scrool with ofset on links with a class name .scrollto
   */
  on('click', '.scrollto', function(e) {
    if (select(this.hash)) {
      e.preventDefault()

      let navbar = select('#navbar')
      if (navbar.classList.contains('navbar-mobile')) {
        navbar.classList.remove('navbar-mobile')
        let navbarToggle = select('.mobile-nav-toggle')
        navbarToggle.classList.toggle('bi-list')
        navbarToggle.classList.toggle('bi-x')
      }
      scrollto(this.hash)
    }
  }, true)

  /**
   * Scroll with ofset on page load with hash links in the url
   */
  window.addEventListener('load', () => {
    if (window.location.hash) {
      if (select(window.location.hash)) {
        scrollto(window.location.hash)
      }
    }
  });

  /**
   * Animation on scroll
   */
  window.addEventListener('load', () => {
    AOS.init({
      duration: 1000,
      easing: 'ease-in-out',
      once: true,
      mirror: false
    })
  });

  /**
   * Dark Mode Toggle
   */
  const themeToggle = select('#theme-toggle');
  const themeIcon = select('#theme-icon');
  
  // Check saved theme (default to dark since page is already dark)
  const savedTheme = localStorage.getItem('theme') || 'dark';
  document.documentElement.setAttribute('data-theme', savedTheme);
  updateThemeIcon(savedTheme);

  function updateThemeIcon(theme) {
    if (theme === 'dark') {
      themeIcon.classList.remove('fa-moon');
      themeIcon.classList.add('fa-sun');
    } else {
      themeIcon.classList.remove('fa-sun');
      themeIcon.classList.add('fa-moon');
    }
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const currentTheme = document.documentElement.getAttribute('data-theme');
      const newTheme = currentTheme === 'light' ? 'dark' : 'light';
      
      document.documentElement.setAttribute('data-theme', newTheme);
      localStorage.setItem('theme', newTheme);
      updateThemeIcon(newTheme);
      
      // Animation effect
      themeToggle.style.transform = 'rotate(360deg)';
      setTimeout(() => {
        themeToggle.style.transform = 'rotate(0deg)';
      }, 300);
      
      // Show toast
      Toastify({
        text: newTheme === 'dark' ? '🌙 Modo oscuro activado' : '☀️ Modo claro activado',
        duration: 2000,
        gravity: "top",
        position: "right",
        style: {
          background: newTheme === 'dark' ? 
            "linear-gradient(135deg, #2c3e50, #34495e)" : 
            "linear-gradient(135deg, #f39c12, #f1c40f)",
          borderRadius: "12px"
        }
      }).showToast();
    });
  }

  /**
   * Parallax Effect on Hero - DISABLED
   * Uncomment if you want parallax effect
   */
  /*
  window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = select('.hero');
    
    if (hero) {
      hero.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
  });
  */

  /**
   * Animated Counter for Stats
   */
  const animateCounters = () => {
    const counters = document.querySelectorAll('.stat-number');
    const speed = 200; // Lower is faster

    counters.forEach(counter => {
      const updateCount = () => {
        const target = +counter.getAttribute('data-target');
        const count = +counter.innerText;
        const increment = target / speed;

        if (count < target) {
          counter.innerText = Math.ceil(count + increment);
          setTimeout(updateCount, 1);
        } else {
          counter.innerText = target;
        }
      };

      updateCount();
    });
  };

  // Trigger counter animation when stats section is in view
  const statsSection = select('.stats-section');
  if (statsSection) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounters();
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    observer.observe(statsSection);
  }

  /**
   * Back to top button
   */
  const backToTop = select('#backToTop');
  if (backToTop) {
    const toggleBackToTop = () => {
      if (window.scrollY > 300) {
        backToTop.classList.add('show');
      } else {
        backToTop.classList.remove('show');
      }
    };

    window.addEventListener('scroll', toggleBackToTop);

    backToTop.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  /**
   * Scroll Progress Bar
   */
  const progressBar = select('#progressBar');
  if (progressBar) {
    window.addEventListener('scroll', () => {
      const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
      const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scrolled = (winScroll / height) * 100;
      progressBar.style.width = scrolled + '%';
    });
  }

  /**
   * Contact Form Submission
   */
  const contactForm = select('#contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      // Validate form
      if (!contactForm.checkValidity()) {
        e.stopPropagation();
        contactForm.classList.add('was-validated');
        return;
      }

      const submitBtn = select('#submit-btn');
      const originalText = submitBtn.innerHTML;

      // Get form data
      const formData = {
        name: select('#contact-name').value,
        phone: select('#contact-phone').value,
        email: select('#contact-email').value,
        type: select('#contact-type').value,
        message: select('#contact-message').value
      };

      // Show loading
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Enviando...';

      try {
        // Send to API
        const response = await fetch('api/contact.php', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(formData)
        });

        const result = await response.json();

        if (!result.success) {
          throw new Error(result.message || 'Error al enviar el mensaje');
        }

        // Success notification
        Toastify({
          text: "✅ ¡Mensaje enviado exitosamente! Nos pondremos en contacto pronto.",
          duration: 5000,
          gravity: "top",
          position: "right",
          style: {
            background: "linear-gradient(135deg, #28a745, #20c997)",
            borderRadius: "12px",
            fontSize: "16px",
            fontWeight: "600"
          }
        }).showToast();

        // Reset form
        contactForm.reset();
        contactForm.classList.remove('was-validated');

        // Optional: Send to WhatsApp
        const whatsappMessage = `Hola, soy ${formData.name}. ${formData.message}`;
        const whatsappUrl = `https://wa.me/573001234567?text=${encodeURIComponent(whatsappMessage)}`;
        
        setTimeout(() => {
          if (confirm('¿Deseas continuar la conversación por WhatsApp?')) {
            window.open(whatsappUrl, '_blank');
          }
        }, 1000);

      } catch (error) {
        // Error notification
        Toastify({
          text: "❌ Error al enviar el mensaje. Por favor intenta de nuevo.",
          duration: 5000,
          gravity: "top",
          position: "right",
          style: {
            background: "linear-gradient(135deg, #dc3545, #c82333)",
            borderRadius: "12px",
            fontSize: "16px",
            fontWeight: "600"
          }
        }).showToast();
      } finally {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;
      }
    });

    // Real-time validation
    const inputs = contactForm.querySelectorAll('input, select, textarea');
    inputs.forEach(input => {
      input.addEventListener('blur', () => {
        if (input.checkValidity()) {
          input.classList.add('is-valid');
          input.classList.remove('is-invalid');
        } else {
          input.classList.add('is-invalid');
          input.classList.remove('is-valid');
        }
      });

      input.addEventListener('input', () => {
        if (contactForm.classList.contains('was-validated')) {
          if (input.checkValidity()) {
            input.classList.add('is-valid');
            input.classList.remove('is-invalid');
          } else {
            input.classList.add('is-invalid');
            input.classList.remove('is-valid');
          }
        }
      });
    });
  }

  /**
   * Testimonials Swiper
   */
  if (document.querySelector('.testimonials-swiper')) {
    new Swiper('.testimonials-swiper', {
      loop: true,
      speed: 600,
      autoplay: {
        delay: 5000,
        disableOnInteraction: false
      },
      slidesPerView: 1,
      spaceBetween: 30,
      pagination: {
        el: '.swiper-pagination',
        clickable: true
      },
      navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev'
      },
      breakpoints: {
        768: {
          slidesPerView: 2,
          spaceBetween: 30
        },
        1024: {
          slidesPerView: 3,
          spaceBetween: 30
        }
      }
    });
  }

  /**
   * Product Gallery Lightbox
   */
  const lightbox = GLightbox({
    selector: '.glightbox',
    touchNavigation: true,
    loop: true,
    autoplayVideos: true
  });

  /**
   * Newsletter Form
   */
  const newsletterForm = select('#newsletter-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      const emailInput = select('#newsletter-email');
      const submitBtn = select('#newsletter-btn');
      const originalText = submitBtn.innerHTML;

      // Validate email
      if (!emailInput.checkValidity()) {
        emailInput.focus();
        return;
      }

      const email = emailInput.value;

      // Show loading
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Enviando...';

      try {
        // Send to API (you can implement this later)
        await new Promise(resolve => setTimeout(resolve, 1500));

        // Success notification
        Toastify({
          text: "✅ ¡Suscripción exitosa! Revisa tu email para confirmar.",
          duration: 5000,
          gravity: "top",
          position: "right",
          style: {
            background: "linear-gradient(135deg, #28a745, #20c997)",
            borderRadius: "12px",
            fontSize: "16px",
            fontWeight: "600"
          }
        }).showToast();

        // Reset form
        newsletterForm.reset();

      } catch (error) {
        // Error notification
        Toastify({
          text: "❌ Error al suscribirse. Por favor intenta de nuevo.",
          duration: 5000,
          gravity: "top",
          position: "right",
          style: {
            background: "linear-gradient(135deg, #dc3545, #c82333)",
            borderRadius: "12px",
            fontSize: "16px",
            fontWeight: "600"
          }
        }).showToast();
      } finally {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;
      }
    });
  }

  /**
   * Video Player Enhancements
   */
  function setupVideoPlayer() {
    const video = document.getElementById('srpezVideo');
    if (!video) return;

    // Pausar video cuando sale del viewport (ahorra batería y datos)
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting && !video.paused) {
          video.pause();
        }
      });
    }, { threshold: 0.5 });

    observer.observe(video);

    // Logging opcional
    video.addEventListener('play', () => console.log('▶️ Video reproduciendo'));
    video.addEventListener('ended', () => console.log('✅ Video finalizado'));
  }

  /**
   * Map initialization
   */
  document.addEventListener('DOMContentLoaded', function() {
    // Setup video player
    setupVideoPlayer();
    
    if (document.getElementById('map')) {
      fetch('../../config/get_mapbox_token.php')
        .then(response => response.json())
        .then(config => {
          if (config.accessToken) {
            mapboxgl.accessToken = config.accessToken;
            const map = new mapboxgl.Map({
              container: 'map',
              style: config.styleUrl || 'mapbox://styles/mapbox/streets-v11',
              center: [-75.5658, 6.2476], // Medellin coordinates
              zoom: 12
            });

            const locations = [
              {
                name: 'Sede Medellín Centro',
                coordinates: [-75.5812, 6.2442],
                address: 'Calle 45 #50-12, Medellín'
              },
              {
                name: 'Sede Bello',
                coordinates: [-75.5652, 6.3015],
                address: 'Carrera 70 #80-45, Bello'
              }
            ];

            locations.forEach(location => {
              new mapboxgl.Marker()
                .setLngLat(location.coordinates)
                .setPopup(new mapboxgl.Popup({ offset: 25 })
                .setHTML(`<h3>${location.name}</h3><p>${location.address}</p>`))
                .addTo(map);
            });
          } else {
            console.error('Mapbox access token not found.');
          }
        })
        .catch(error => console.error('Error fetching Mapbox token:', error));
    }
  });

})()