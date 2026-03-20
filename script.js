/* ============================================
   SPOT ARCHITECTS — JavaScript Interactions
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  // ---- Preloader ----
  const preloader = document.getElementById('preloader');
  window.addEventListener('load', () => {
    setTimeout(() => {
      preloader.classList.add('hidden');
    }, 1800);
  });

  // Fallback: hide preloader after 3 seconds even if load event doesn't fire
  setTimeout(() => {
    if (preloader && !preloader.classList.contains('hidden')) {
      preloader.classList.add('hidden');
    }
  }, 3000);

  // ---- Navbar Scroll Behavior ----
  const navbar = document.getElementById('navbar');
  let lastScroll = 0;

  const handleNavbarScroll = () => {
    const currentScroll = window.pageYOffset;
    if (currentScroll > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    lastScroll = currentScroll;
  };

  window.addEventListener('scroll', handleNavbarScroll, { passive: true });
  handleNavbarScroll(); // Initial check

  // ---- Mobile Menu Toggle ----
  const navToggle = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = navMenu.querySelectorAll('.navbar__link, .navbar__cta');

  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navMenu.classList.toggle('open');
    document.body.style.overflow = navMenu.classList.contains('open') ? 'hidden' : '';
  });

  // Close mobile menu when clicking a link
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navToggle.classList.remove('active');
      navMenu.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  // ---- Smooth Scroll for Anchor Links ----
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href === '#') return;

      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        const navHeight = navbar.offsetHeight;
        const targetPos = target.getBoundingClientRect().top + window.pageYOffset - navHeight;
        
        window.scrollTo({
          top: targetPos,
          behavior: 'smooth'
        });
      }
    });
  });

  // ---- Scroll Animations with IntersectionObserver ----
  const animatedElements = document.querySelectorAll(
    '.animate-on-scroll, .animate-fade-in, .animate-slide-left, .animate-slide-right'
  );

  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -80px 0px',
    threshold: 0.1
  };

  const scrollObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        scrollObserver.unobserve(entry.target);
      }
    });
  }, observerOptions);

  animatedElements.forEach(el => scrollObserver.observe(el));

  // ---- Portfolio Filter ----
  const filterBtns = document.querySelectorAll('.portfolio__filter-btn');
  const portfolioCards = document.querySelectorAll('.portfolio-card');
  const portfolioGrid = document.getElementById('portfolio-grid');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Update active state
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;

      // Animate cards
      portfolioCards.forEach(card => {
        const category = card.dataset.category;

        if (filter === 'all' || category === filter) {
          card.style.opacity = '0';
          card.style.transform = 'scale(0.9)';
          card.style.display = '';

          requestAnimationFrame(() => {
            setTimeout(() => {
              card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
              card.style.opacity = '1';
              card.style.transform = 'scale(1)';
            }, 50);
          });
        } else {
          card.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
          card.style.opacity = '0';
          card.style.transform = 'scale(0.9)';

          setTimeout(() => {
            card.style.display = 'none';
          }, 300);
        }
      });
    });
  });

  // ---- Contact Form Validation ----
  const contactForm = document.getElementById('contact-form');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let isValid = true;

      // Reset errors
      contactForm.querySelectorAll('.form-group').forEach(group => {
        group.classList.remove('error');
      });

      // Validate Name
      const nameInput = document.getElementById('form-name');
      if (!nameInput.value.trim()) {
        nameInput.closest('.form-group').classList.add('error');
        isValid = false;
      }

      // Validate Phone
      const phoneInput = document.getElementById('form-phone');
      const phoneRegex = /^[+]?[\d\s-]{10,}$/;
      if (!phoneInput.value.trim() || !phoneRegex.test(phoneInput.value.trim())) {
        phoneInput.closest('.form-group').classList.add('error');
        isValid = false;
      }

      // Validate Project Type
      const projectSelect = document.getElementById('form-project');
      if (!projectSelect.value) {
        projectSelect.closest('.form-group').classList.add('error');
        isValid = false;
      }

      if (isValid) {
        // Show success state
        const formContainer = contactForm.parentElement;
        contactForm.style.display = 'none';

        const successDiv = document.createElement('div');
        successDiv.className = 'contact-form form-success';
        successDiv.innerHTML = `
          <div class="form-success__icon">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M20 6L9 17l-5-5"/>
            </svg>
          </div>
          <h3 class="form-success__title">Thank You!</h3>
          <p class="form-success__text">We've received your inquiry. Our team will contact you within 24 hours to discuss your project.</p>
        `;
        formContainer.appendChild(successDiv);

        // Also construct WhatsApp message with form data
        const name = nameInput.value.trim();
        const phone = phoneInput.value.trim();
        const project = projectSelect.options[projectSelect.selectedIndex].text;
        const budget = document.getElementById('form-budget').value 
          ? document.getElementById('form-budget').options[document.getElementById('form-budget').selectedIndex].text
          : 'Not specified';
        const message = document.getElementById('form-message').value.trim();

        const whatsappMessage = encodeURIComponent(
          `Hi, I'm ${name}.\n\nProject: ${project}\nBudget: ${budget}\nPhone: ${phone}${message ? '\n\nMessage: ' + message : ''}`
        );

        console.log(`Form submitted. WhatsApp link: https://wa.me/919876543210?text=${whatsappMessage}`);
      }
    });

    // Real-time validation: remove error on input
    contactForm.querySelectorAll('input, select, textarea').forEach(field => {
      field.addEventListener('input', () => {
        field.closest('.form-group').classList.remove('error');
      });
      field.addEventListener('change', () => {
        field.closest('.form-group').classList.remove('error');
      });
    });
  }

  // ---- Active Nav Highlighting ----
  const sections = document.querySelectorAll('section[id]');
  
  const highlightNav = () => {
    const scrollPos = window.pageYOffset + navbar.offsetHeight + 100;

    sections.forEach(section => {
      const top = section.offsetTop;
      const bottom = top + section.offsetHeight;
      const id = section.getAttribute('id');
      const navLink = document.querySelector(`.navbar__link[href="#${id}"]`);

      if (navLink) {
        if (scrollPos >= top && scrollPos < bottom) {
          navLink.style.color = '#FFFFFF';
          navLink.style.setProperty('--underline-width', '100%');
        } else {
          navLink.style.color = '';
          navLink.style.setProperty('--underline-width', '0%');
        }
      }
    });
  };

  window.addEventListener('scroll', highlightNav, { passive: true });

  // ---- Stats Counter Animation ----
  const animateCounter = (element, target, duration = 2000) => {
    let start = 0;
    const step = target / (duration / 16);
    
    const update = () => {
      start += step;
      if (start >= target) {
        element.textContent = target + '+';
        return;
      }
      element.textContent = Math.floor(start) + '+';
      requestAnimationFrame(update);
    };
    
    update();
  };

  // ---- Parallax Effect on Hero ----
  const heroBackground = document.querySelector('.hero__background img');
  
  if (heroBackground && window.innerWidth > 768) {
    window.addEventListener('scroll', () => {
      const scrolled = window.pageYOffset;
      if (scrolled < window.innerHeight) {
        heroBackground.style.transform = `scale(1.05) translateY(${scrolled * 0.15}px)`;
      }
    }, { passive: true });
  }

  // ---- Cursor follower for portfolio cards (desktop only) ----
  if (window.innerWidth > 1024) {
    const portfolioSection = document.querySelector('.portfolio');
    
    if (portfolioSection) {
      portfolioCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
          const rect = card.getBoundingClientRect();
          const x = e.clientX - rect.left;
          const y = e.clientY - rect.top;
          
          const centerX = rect.width / 2;
          const centerY = rect.height / 2;
          
          const rotateX = (y - centerY) / 20;
          const rotateY = (centerX - x) / 20;
          
          card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
        });

        card.addEventListener('mouseleave', () => {
          card.style.transform = '';
          card.style.transition = 'transform 0.5s ease';
          setTimeout(() => {
            card.style.transition = '';
          }, 500);
        });
      });
    }
  }
});
