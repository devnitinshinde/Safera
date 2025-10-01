// Theme Toggle
(function() {
  const themeToggle = document.getElementById('theme-toggle');
  const themeIcon = document.querySelector('.theme-icon');
  const body = document.body;
  
  // Check for saved theme preference or default to light mode
  const currentTheme = localStorage.getItem('theme') || 'light';
  body.setAttribute('data-theme', currentTheme);
  updateThemeIcon(currentTheme);
  
  themeToggle.addEventListener('click', () => {
    const currentTheme = body.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    body.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
  });
  
  function updateThemeIcon(theme) {
    themeIcon.textContent = theme === 'dark' ? '☀️' : '🌙';
  }
})();

// Navigation
(function() {
  const navToggle = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');
  
  // Mobile menu toggle
  navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    navToggle.classList.toggle('active');
  });
  
  // Close mobile menu when clicking on links
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('active');
      navToggle.classList.remove('active');
    });
  });
  
  // Close mobile menu when clicking outside
  document.addEventListener('click', (e) => {
    if (!navMenu.contains(e.target) && !navToggle.contains(e.target)) {
      navMenu.classList.remove('active');
      navToggle.classList.remove('active');
    }
  });
  
  // Navbar scroll effect
  const navbar = document.getElementById('navbar');
  let lastScrollY = window.scrollY;
  
  window.addEventListener('scroll', () => {
    const currentScrollY = window.scrollY;
    
    if (currentScrollY > 100) {
      navbar.style.background = 'var(--nav-bg)';
      navbar.style.backdropFilter = 'blur(20px)';
    } else {
      navbar.style.background = 'var(--nav-bg)';
      navbar.style.backdropFilter = 'blur(10px)';
    }
    
    lastScrollY = currentScrollY;
  });
})();

// Reveal on scroll using IntersectionObserver
(function() {
  const revealEls = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // If we only want to animate once
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  revealEls.forEach((el) => observer.observe(el));
})();

// Smooth anchor scrolling for internal links
(function() {
  const internalLinks = document.querySelectorAll('a[href^="#"]');
  internalLinks.forEach((link) => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
})();

// Progressive image loading enhancement (optional placeholder fade)
(function() {
  const imgs = document.querySelectorAll('img[loading="lazy"]');
  imgs.forEach((img) => {
    img.style.opacity = '0';
    img.style.transition = 'opacity .5s ease';
    if (img.complete) {
      requestAnimationFrame(() => img.style.opacity = '1');
    } else {
      img.addEventListener('load', () => {
        img.style.opacity = '1';
      });
      img.addEventListener('error', () => {
        img.style.opacity = '1';
      });
    }
  });
})();

// Auto-detect long images and make phone screens scrollable
(function() {
  const phoneScreens = document.querySelectorAll('.phone__screen');
  
  phoneScreens.forEach((screen) => {
    const img = screen.querySelector('img');
    if (!img) return;
    
    const checkImageHeight = () => {
      if (img.complete && img.naturalHeight > 0) {
        const screenHeight = screen.clientHeight;
        const imgHeight = img.naturalHeight;
        
        // If image is taller than screen, make it scrollable
        if (imgHeight > screenHeight) {
          screen.classList.add('scrollable');
          screen.style.overflowY = 'auto';
        }
      }
    };
    
    // Check immediately if image is already loaded
    checkImageHeight();
    
    // Check again when image loads
    img.addEventListener('load', checkImageHeight);
    
    // Also check on window resize
    window.addEventListener('resize', checkImageHeight);
  });
})();



