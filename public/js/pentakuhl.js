/* 
================================================================
  PENTA FREIGHT CLONE - PENTA KUHL PAGE LOGIC (pentakuhl.html)
================================================================
*/

document.addEventListener('DOMContentLoaded', () => {
  console.log('PentaKuhl Cold Chain Division systems initialized successfully.');

  // Smooth scroll for the "Learn More" hero button to structural content
  const heroBtn = document.getElementById('kuhl-learn-more-btn');
  const targetAboutSection = document.getElementById('kuhl-about-section');

  if (heroBtn && targetAboutSection) {
    heroBtn.addEventListener('click', (e) => {
      e.preventDefault();
      targetAboutSection.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    });
  }

  // Double click or click hover feedback on temperature tiles
  const tempTiles = document.querySelectorAll('.temp-tile');
  tempTiles.forEach(tile => {
    tile.addEventListener('click', () => {
      tile.style.transform = 'scale(0.98)';
      setTimeout(() => {
        tile.style.transform = '';
      }, 150);
    });
  });
});
