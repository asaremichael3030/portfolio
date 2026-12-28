# Michael Asare – Personal Developer Portfolio (Weeks 1–3)

A modern, responsive personal developer portfolio built for the **SkillMe Full Stack Engineering Internship**.

## Technologies Used
- **HTML5** (semantic structure)
- **CSS3** (mobile-first responsive design, Flexbox, CSS variables, dark mode)
- **Vanilla JavaScript** (DOM rendering, filters, mobile menu, GitHub REST API, `localStorage`)
- **GitHub REST API** (live repository fetching)

## Features by Week

### Week 1
- Semantic HTML5 structure and clean navy/blue/white design
- CSS variables in `:root`, Flexbox layouts, smooth scrolling
- About Me, Technical Skills, Featured Projects, Contact, Footer

### Week 2
- Mobile-first responsive CSS with media queries (no horizontal overflow at 375px)
- Hamburger navigation menu that opens/closes and auto-closes on link click
- Project data moved into a JavaScript array and rendered via `renderProjects()`
- Project filter buttons: **All**, **HTML/CSS**, **JavaScript** with active highlight

### Week 3
- **Live GitHub Repositories** section fetching real public repos from `@asaremichael3030` using `fetch()`
- Displays repo **name**, **description**, **main language**, **star count**, and **GitHub link**
- **Loading state** (`"Loading repositories..."`) while data is fetched
- **Error handling** using `try / catch` with a friendly error message
- **Dark mode toggle** using CSS variables and `html[data-theme="dark"]`
- **`localStorage` persistence** — remembers `dark` or `light` across page refreshes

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