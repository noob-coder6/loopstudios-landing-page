# Frontend Mentor - Loopstudios Landing Page Solution

This is a solution to the [Loopstudios landing page challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/loopstudios-landing-page-N88J5Onjw). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

## Table of Contents

- [Overview](#overview)
  - [The Challenge](#the-challenge)
  - [Links](#links)
- [My Process](#my-process)
  - [Built With](#built-with)
  - [What I Learned](#what-i-learned)
  - [Continued Development](#continued-development)
  - [Useful Resources](#useful-resources)
- [Author](#author)

## Overview

### The Challenge

Users should be able to:

- View the optimal layout for the site depending on their device's screen size
- See hover states for all interactive elements on the page
- Open and close the mobile navigation menu

### Links

- Solution URL: [GitHub Repository](https://github.com/noob-coder6/loopstudios-landing-page.git)
- Live Site URL: [Live Demo](https://noob-coder6.github.io/loopstudios-landing-page/)

## My Process

### Built With

- Semantic HTML5 markup
- CSS custom properties (CSS variables)
- Flexbox for layout alignment
- CSS Grid for complex layouts
- Mobile-first workflow
- Vanilla JavaScript for interactivity
- CSS pseudo-elements (::before, ::after)
- CSS transitions for smooth animations

### What I Learned

This project helped me solidify my understanding of several key CSS concepts:

#### 1. CSS Pseudo-elements for Interactive Effects

I learned how to create animated underline effects using `::after` pseudo-elements:

```css
.header__nav-link::after {
  content: '';
  position: absolute;
  bottom: -8px;
  left: 50%;
  transform: translateX(-50%);
  width: 0;
  height: 2px;
  background-color: var(--clr-white);
  transition: width 0.3s ease;
}

.header__nav-link:hover::after {
  width: 40%;
}
```

This creates a smooth growing underline effect from the center when hovering over navigation links.

#### 2. Full-Screen Mobile Menu with Position Fixed

Creating an overlay mobile menu that covers the entire screen:

```css
.header__nav {
  display: none;
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: var(--clr-black);
  padding: 4rem 1.5rem;
}

.header__nav.open {
  display: block;
}
```

JavaScript toggles the `.open` class to show/hide the menu.

#### 3. Image Overlays with Gradient Effects

Using `::before` pseudo-elements to create gradient overlays on images:

```css
.creation-item::before {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(to top, rgba(0,0,0,0.7), transparent);
  z-index: 1;
  transition: background-color 0.3s ease;
}

.creation-item:hover::before {
  background-color: rgba(255, 255, 255, 0.7);
}
```

This creates a dark-to-light gradient that transforms to a white overlay on hover.

#### 4. Overlapping Layouts with Position Absolute

Creating the overlapping text box on the "About" section for desktop:

```css
.about__content {
  position: absolute;
  bottom: 6rem;
  right: 0;
  background-color: var(--clr-white);
  padding: 6rem 6rem 0 6rem;
  width: 50%;
}
```

The text box overlaps the bottom-right corner of the image, creating a modern layout.

#### 5. CSS Grid for Footer Layout

Using CSS Grid with named template areas for complex layouts:

```css
.footer .container {
  display: grid;
  grid-template-columns: auto 1fr;
  grid-template-areas:
    "logo nav"
    "socials copyright";
  align-items: center;
  row-gap: 1.5rem;
}
```

This creates a clean 2-column, 2-row layout that's easy to maintain.

#### 6. Mobile Menu JavaScript Implementation

Simple but effective toggle functionality:

```js
menuOpenBtn.addEventListener('click', () => {
    navMenu.classList.add('open');
    menuOpenBtn.style.display = 'none';
    menuCloseBtn.style.display = 'block';
});
```

### Continued Development

Areas I want to focus on in future projects:

- **CSS Animations**: Explore more complex keyframe animations for entrance effects
- **Accessibility**: Add proper focus states and keyboard navigation for mobile menu
- **Performance**: Optimize images with modern formats (WebP, AVIF)
- **Advanced Grid**: Experiment with more complex CSS Grid layouts
- **JavaScript**: Implement smooth scroll behavior and add scroll-triggered animations
- **Responsive Images**: Better utilize `<picture>` element for art direction

### Useful Resources

- [MDN - CSS Pseudo-elements](https://developer.mozilla.org/en-US/docs/Web/CSS/Pseudo-elements) - Comprehensive guide to ::before and ::after
- [CSS-Tricks - A Complete Guide to Flexbox](https://css-tricks.com/snippets/css/a-guide-to-flexbox/) - My go-to reference for Flexbox
- [CSS-Tricks - A Complete Guide to Grid](https://css-tricks.com/snippets/css/complete-guide-grid/) - Helped me understand CSS Grid layout
- [Google Fonts](https://fonts.google.com/) - Used Alata and Josefin Sans fonts
- [MDN - Position](https://developer.mozilla.org/en-US/docs/Web/CSS/position) - Clarified how absolute and fixed positioning work

## Author

- Frontend Mentor - [@noob-coder6e](https://www.frontendmentor.io/profile/noob-coder6)
- GitHub - [@noob-coder6](https://github.com/noob-coder6)

---
