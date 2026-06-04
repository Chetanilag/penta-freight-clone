/* 
================================================================
  PENTA FREIGHT CLONE - MAIN SHARED LOGIC (main.js)
  Handles: Preloader, Scroll triggers, Hamburger, Back-to-top,
            Active navigation & Scroll Fade-in IntersectionObserver
================================================================
*/

document.addEventListener('DOMContentLoaded', () => {
  // 1. PRELOADER
  const preloader = document.getElementById('preloader');
  if (preloader) {
    window.addEventListener('load', () => {
      setTimeout(() => {
        preloader.classList.add('fade-out');
        // Completely remove from DOM after transition completes to preserve performance
        setTimeout(() => {
          preloader.remove();
        }, 500);
      }, 300); // Small fluid delay for smooth presentation
    });
    
    // Safety fallback if load event already fired or fails to trigger
    setTimeout(() => {
      if (document.body.contains(preloader)) {
        preloader.classList.add('fade-out');
        setTimeout(() => preloader.remove(), 500);
      }
    }, 2500);
  }

  // 2. STICKY NAVBAR on Scroll
  const header = document.querySelector('.header');
  const handleScroll = () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', handleScroll);
  handleScroll(); // Trigger instantly in case of manual refreshing mid-page

  // 3. RESPONSIVE HAMBURGER MOBILE MENU
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('nav-menu');
  
  if (hamburger && navMenu) {
    hamburger.addEventListener('click', (e) => {
      e.stopPropagation();
      hamburger.classList.toggle('open');
      navMenu.classList.toggle('open');
    });

    // Close menu when clicking any nav link
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        navMenu.classList.remove('open');
      });
    });

    // Close menu when clicking outside of navbar menu boundaries
    document.addEventListener('click', (e) => {
      if (!navMenu.contains(e.target) && !hamburger.contains(e.target)) {
        hamburger.classList.remove('open');
        navMenu.classList.remove('open');
      }
    });
  }

  // 4. BACK TO TOP BUTTON
  const backToTopBtn = document.getElementById('back-to-top');
  if (backToTopBtn) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 300) {
        backToTopBtn.classList.add('show');
      } else {
        backToTopBtn.classList.remove('show');
      }
    });

    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // 5. AUTOMATIC ACTIVE NAVIGATION LINK HIGHLIGHTING
  const navLinksList = document.querySelectorAll('.nav-link');
  const currentPath = window.location.pathname;

  navLinksList.forEach(link => {
    link.classList.remove('active');
    
    // Get the href attribute values
    const hrefValue = link.getAttribute('href');
    
    if (currentPath.includes('industries.html') && hrefValue.includes('industries')) {
      link.classList.add('active');
    } else if (currentPath.includes('pentakuhl.html') && hrefValue.includes('pentakuhl')) {
      link.classList.add('active');
    } else if ((currentPath.includes('index.html') || currentPath === '/' || currentPath.endsWith('/')) && hrefValue.endsWith('index.html')) {
      link.classList.add('active');
    }
  });

  // 6. SCROLL FADE-IN INTERSECTION OBSERVER (.fade-in-up)
  const animatedElements = document.querySelectorAll('.fade-in-up');
  
  if ('IntersectionObserver' in window) {
    const animationObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target); // Unobserve after triggering to run animation only once
        }
      });
    }, {
      root: null, // Viewport
      threshold: 0.12, // Trigger when 12% of card enters visible space
      rootMargin: '0px 0px -40px 0px' // Offset target margin bottom for comfortable fluid viewport entry
    });

    animatedElements.forEach(item => {
      animationObserver.observe(item);
    });
  } else {
    // Fallback: show immediately if browser doesn't support IntersectionObserver
    animatedElements.forEach(item => {
      item.classList.add('visible');
    });
  }
});
