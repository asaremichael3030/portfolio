# Michael Asare – Personal Developer Portfolio (Week 2)

A modern, responsive personal developer portfolio built for the **SkillMe Full Stack Engineering Internship**.

## Technologies Used
- **HTML5** (semantic structure)
- **CSS3** (mobile-first responsive design, Flexbox, CSS variables)
- **Vanilla JavaScript** (DOM rendering, filters, mobile menu)

## Week 2 Improvements
1. **Mobile-First Responsive Design** – Base styles target small screens (375px+), progressively enhanced with `min-width` media queries for tablets and desktops.
2. **Hamburger Navigation Menu** – Responsive mobile menu that opens/closes with a button and auto-closes when a navigation link is clicked.
3. **Dynamic Project Rendering** – All project data lives in a JavaScript array (`projects`) and is rendered dynamically via `renderProjects()`.
4. **Project Filters** – Filter buttons for **All**, **HTML/CSS**, and **JavaScript**, with an active button highlight.
5. **No Horizontal Overflow** – Verified on a 375px mobile screen with `overflow-x: hidden` and flexible wrapping.
6. **Console Clean** – Zero JavaScript errors in the browser console.

## Project Structure
```text
portfolio/
├── index.html
├── style.css
├── script.js
├── README.md
├── profile.jpeg
├── job connect.png
├── carehome.png
└── ecowatch.png