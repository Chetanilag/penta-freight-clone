# Penta Freight Clone

A premium, responsive multi-page static clone of the **Penta Freight** corporate website and its specialized sub-brand **PentaKuhl** (pharma and biotech cold chain logistics division). Built with standard-compliant HTML5 semantic markup, robust CSS variables, and native vanilla JavaScript animations.

---

## Technical Context

This project contains **three fully responsive static pages**:
1. **Homepage (`index.html`)**: Featuring high-quality cargo/shipping hero banners, dynamic count milestone animations, bento features detailing logistics parameters, and an endless scrolling partners marquee.
2. **Industries Page (`industries.html`)**: Interactive cards highlighting specific industries (Pharmaceuticals, Hazmat Chemicals, Heavy Engineering, Oil & Energy, and Electronic tech care) and a dedicated high-fidelity Pharma Compliance spotlight block.
3. **PentaKuhl Division (`pentakuhl.html`)**: Cold-chain division layout detailing temperature-controlled shipping setups (AmbientCRT, Refrigerated, Frozen, and Cryogenic states), IoT active tracking sensors, and industry standard compliance chips.

---

## Design System Custom Variables (`css/style.css`)

```css
:root {
  --color-primary:    #0A1F44;   /* Deep Navy representing cargo trust and premium security */
  --color-accent:     #E8821A;   /* Amber Orange highlighting urgent, precise operational transit */
  --color-bg:         #FFFFFF;
  --color-bg-light:   #F5F7FA;
  --color-text:       #333333;
  --color-muted:      #666666;
  --color-white:      #FFFFFF;
  --font-main:        'Inter', sans-serif;
  --radius:           8px;
  --shadow-card:      0 4px 20px rgba(0,0,0,0.08);
  --shadow-hover:     0 8px 30px rgba(0,0,0,0.14);
  --transition:       all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
  --max-width:        1200px;
  --section-padding:  80px 24px;
}
```

---

## Core Interactive JavaScript Features (`js/`)

- **Sticky Header Navigation**: Header listens to scroll transitions; dynamically applies blur backing, slight opacity, and shadows on scroll past `50px`.
- **Preloader Overlay**: Smooth HTML/CSS load spinner that dismisses via fading opacity as soon as browser resources compile, ensuring an instant, optimized visual transition.
- **Scroll Milestone Counter**: Utilizes a highly calibrated `IntersectionObserver` on statistical numbers. When loaded into view, figures decelerate smoothly towards targets over exactly **2 seconds** using custom ease calculations of a `requestAnimationFrame` loop.
- **Micro-interactions & Active States**: Automatic URL reading highlighting valid navigation active state. Highlight hover curves and interactive scales inside industrial capabilities grids.
- **Infinite Loop Marquee Carousel**: Responsive CSS-based keyframe marquee sliding partner brand badges seamlessly with zero CPU overhead.
