# LlamaIndex Animation Patterns

## Overview
Based on inspection of https://www.llamaindex.ai/, here are the key animation patterns and techniques used:

## Animation Libraries
- **Lottie Web** (v5.12.2) - Used for complex animations in diagram sections
- **CSS Transitions** - Primary method for smooth interactions
- **Transform-based animations** - For parallax and scroll effects

## Key Animation Patterns

### 1. CSS Transitions
- **Duration**: Mostly 75ms for quick interactions
- **Easing**: `ease-in-out`, `ease-out`
- **Properties**: `color`, `background`, `transform`, `opacity`

```css
/* Example patterns found */
transition: color 75ms, background 75ms;
transition: transform 75ms ease-in-out;
transition: opacity 75ms ease-out;
transition: transform 0.35s ease-out;
```

### 2. Transform Animations
- **Translate**: Used for parallax effects (`.DataChaosParallax`)
- **Rotate**: Used for chevron icons and hamburger menus
- **Scale**: Used for hover effects

```css
/* Parallax example */
.DataChaosParallax {
  transform: translate(-360px);
}

/* Rotate example */
.LinksTopLevelChevron:hover {
  transform: rotate(180deg);
}
```

### 3. Background Animations
- **Gradient transitions**: CSS custom properties with transitions
- **Background transforms**: Using `transform-origin: center center`

```css
.Background {
  transform-origin: center center;
  transition: transform 0.35s ease-out;
}
```

### 4. Scroll Animations
- **Smooth scrolling**: `scroll-behavior: smooth`
- **Intersection Observer**: Likely used for scroll-triggered animations
- **Parallax effects**: Transform-based scroll parallax

### 5. Lottie Animations
- Used in diagram sections with canvas rendering
- ID: `diagram-animation`
- Canvas-based rendering for complex animations

## Implementation Recommendations

### For LoopMind:

1. **Keep 75ms transitions** for quick interactions
2. **Use transform-based animations** for performance
3. **Implement IntersectionObserver** for scroll-triggered animations
4. **Consider Lottie** for complex diagram animations
5. **Use CSS custom properties** for gradient animations
6. **Smooth scrolling** for better UX

## Specific Techniques Found

### Navigation Animations
- Dropdown menus: `opacity` + `transform` transitions
- Mobile menu: `translateY(-20px)` to `translate(0px)`
- Chevron rotation: `rotate(180deg)` on hover

### Section Animations
- Hero section: Fade-in on load
- Diagram section: Lottie canvas animation
- Stats section: Likely scroll-triggered fade-in

### Interactive Elements
- Buttons: `background` color transitions (75ms)
- Links: `color` transitions (75ms)
- Icons: `transform` transitions for hover effects

