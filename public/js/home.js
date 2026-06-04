/* 
================================================================
  PENTA FREIGHT CLONE - HOMEPAGE SPECIFIC LOGIC (home.js)
  Handles: IntersectionObserver stats counters, Hero parallax effect
================================================================
*/

document.addEventListener('DOMContentLoaded', () => {
  // 1. DYNAMIC NUMBER COUNTER ANIMATION UNDER INTERSECTIONOBSERVER
  const statsSection = document.getElementById('stats-bar-section');
  
  if (statsSection) {
    const statsCounters = document.querySelectorAll('.stat-num[data-target]');
    
    const animateCounters = () => {
      statsCounters.forEach(counter => {
        const targetValue = parseInt(counter.getAttribute('data-target'), 10);
        const formatSuffix = counter.getAttribute('data-suffix') || '';
        const duration = 2000; // 2 seconds animation
        let animationStart = null;
        
        const countStep = (timestamp) => {
          if (!animationStart) animationStart = timestamp;
          const elapsed = timestamp - animationStart;
          const progress = Math.min(elapsed / duration, 1);
          
          // Easing formula (easeOutQuad) for professional deceleration velocity
          const easeProgress = progress * (2 - progress);
          const currentCount = Math.floor(easeProgress * targetValue);
          
          // Render with locale string grouping for large quantities (e.g. 10,000)
          if (targetValue >= 10000) {
            counter.textContent = currentCount.toLocaleString() + formatSuffix;
          } else {
            counter.textContent = currentCount + formatSuffix;
          }
          
          if (progress < 1) {
            requestAnimationFrame(countStep);
          } else {
            // Set precise final value on complete
            if (targetValue >= 10000) {
              counter.textContent = targetValue.toLocaleString() + formatSuffix;
            } else {
              counter.textContent = targetValue + formatSuffix;
            }
          }
        };
        
        requestAnimationFrame(countStep);
      });
    };

    if ('IntersectionObserver' in window) {
      const statsObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            animateCounters();
            observer.unobserve(entry.target); // Run only once
          }
        });
      }, {
        threshold: 0.25 // Trigger when a quarter of the stats block is visible
      });
      
      statsObserver.observe(statsSection);
    } else {
      // Emergency fallback for legacy engines
      animateCounters();
    }
  }

  // 2. HERO PARALLAX COLLAPSING SCROLL EFFECT
  const heroElement = document.querySelector('.hero');
  if (heroElement) {
    window.addEventListener('scroll', () => {
      const scrollPosition = window.pageYOffset;
      // Gently move background slower than scrolling rate (0.4f scale factor)
      if (scrollPosition < window.innerHeight) {
        heroElement.style.backgroundPositionY = `${scrollPosition * 0.4}px`;
      }
    });
  }
});
