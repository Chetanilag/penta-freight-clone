/* 
================================================================
  PENTA FREIGHT CLONE - INDUSTRIES PAGE LOGIC (industries.html)
================================================================
*/

document.addEventListener('DOMContentLoaded', () => {
  console.log('Penta Freight Industries system initialized successfully.');

  // Small interactivity: highlight capabilities on hover
  const capabilityItems = document.querySelectorAll('.industry-capabilities li');
  
  capabilityItems.forEach(item => {
    item.addEventListener('mouseenter', () => {
      const checkIcon = item.querySelector('i');
      if (checkIcon) {
        checkIcon.style.transform = 'scale(1.2) rotate(10deg)';
        checkIcon.style.color = 'var(--color-primary)';
      }
    });

    item.addEventListener('mouseleave', () => {
      const checkIcon = item.querySelector('i');
      if (checkIcon) {
        checkIcon.style.transform = 'scale(1) rotate(0)';
        checkIcon.style.color = 'var(--color-accent)';
      }
    });
  });
});
