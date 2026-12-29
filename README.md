# Michael Asare – Personal Developer Portfolio

A modern, responsive, accessible personal portfolio website built for the **SkillMe Full Stack Engineering Internship** (Weeks 1–4).

## Project Description

This portfolio showcases my skills, featured projects, and live GitHub repositories. It is built with pure **HTML5, CSS3, and Vanilla JavaScript** — no frameworks or libraries — and includes a validated contact form, dark mode with `localStorage`, and full keyboard accessibility.

## Main Features

### Week 1 – Foundation
- Semantic HTML5 structure (`header`, `nav`, `main`, `section`, `article`, `footer`)
- Navy, blue, and white colour palette using CSS variables in `:root`
- Flexbox layouts, rounded cards, subtle shadows, smooth scrolling
- Hero, About Me, Technical Skills, Featured Projects, Contact, Footer

### Week 2 – Responsive & Dynamic
- Mobile-first CSS with media queries (no horizontal overflow at 375px)
- Responsive hamburger navigation menu that auto-closes when a link is clicked
- Project data stored in a JavaScript array and rendered dynamically with `renderProjects()`
- Project filter buttons: **All**, **HTML/CSS**, **JavaScript** with active button highlighting

### Week 3 – GitHub API & Dark Mode
- Live GitHub Repositories section fetching real public repos via the **GitHub REST API** and `fetch()`
- Displays repo **name**, **description**, **main language**, **star count**, and **GitHub link**
- `"Loading repositories..."` state and `try/catch` error handling with a friendly error message
- **Dark mode toggle** using CSS variables and `html[data-theme="dark"]`
- Theme preference saved in **`localStorage`** and automatically applied on page refresh

### Week 4 – Contact Form, Accessibility & Going Live
- Validated contact form (**Full Name**, **Email Address**, **Message**) with client-side JavaScript validation
- Specific inline error messages beside invalid fields (empty name, invalid email format, message under 20 characters)
- `event.preventDefault()` prevents page reload on invalid submission
- Success feedback with `role="status"` and `aria-live="polite"`, followed by automatic form reset
- Accessible labels (`<label for="...">`), `aria-required`, `aria-describedby`, `aria-invalid`, and `role="alert"`
- Keyboard navigation with visible `:focus-visible` outlines and a skip-to-content link
- Improved SEO with meta description, Open Graph tags, canonical link, and `theme-color`
- Live deployment on **GitHub Pages**

## Technologies Used

- **HTML5** – semantic structure, accessible form labels, ARIA attributes
- **CSS3** – mobile-first responsive design, Flexbox, CSS variables, dark mode
- **Vanilla JavaScript** – DOM rendering, filters, mobile menu, `fetch()`, `try/catch`, `localStorage`, form validation
- **GitHub REST API** – live public repository data

## Screenshots

Add your screenshots inside an `images/` folder (or root) and reference them here:

```markdown
![Portfolio Home – Light Mode](c:\Users\ASUS\OneDrive\Pictures\Screenshots\Screenshot (403).png)
![Featured Projects & Filters](c:\Users\ASUS\OneDrive\Pictures\Screenshots\Screenshot (403).png)
![Live GitHub Repositories](c:\Users\ASUS\OneDrive\Pictures\Screenshots\Screenshot (407).png)
![Contact Form Validation](c:\Users\ASUS\OneDrive\Pictures\Screenshots\Screenshot (410).png)

Installation Instructions
Clone the repository:

bash
git clone https://github.com/asaremichael3030/portfolio.git

Open the folder:
bash
cd portfolio

Open index.html in any modern browser — no build step or server required.
Live Website
🔗 GitHub Pages: https://asaremichael3030.github.io/portfolio/

Featured Projects
JobConnect: https://jobconnect11.netlify.app/
Care Home Management System: https://carehomesystem.netlify.app/
Galamsey EcoWatch Ghana: https://ecowatch-ghana.netlify.app/

What I Learned During Development
How to structure a responsive, mobile-first layout using Flexbox and CSS custom properties.
How to dynamically generate and filter DOM elements from a JavaScript data array.
How to fetch live data from a public REST API (fetch() + async/await) and handle loading and error states cleanly with try/catch.
How to implement dark mode with CSS variables and persist user preference with localStorage.
How to build accessible forms with semantic labels, inline validation errors, keyboard focus styles, and aria-live feedback.
How to deploy a static site for free using GitHub Pages and verify accessibility with Lighthouse.

Author
Michael Asare
Full-Stack Developer | Mobile & Web Application Developer
Accra, Ghana

GitHub: https://github.com/asaremichael3030
LinkedIn: https://www.linkedin.com/in/michael-asare-b52931363/