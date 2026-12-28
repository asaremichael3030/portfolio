/* =========================================================
   Michael Asare Portfolio - Week 2 Vanilla JavaScript
   ========================================================= */

/* ---------------------------------------------------------
   1. PROJECT DATA ARRAY
   Matches your exact project screenshots, tags, and links.
   --------------------------------------------------------- */
const projects = [
  {
    title: "JobConnect",
    description:
      "A job recruitment platform connecting job seekers with employers through job listings, applications, dashboards, CV uploads and application tracking.",
    tags: ["Flutter", "Node.js", "Express.js", "PostgreSQL", "TypeScript"],
    link: "https://jobconnect11.netlify.app/",
    category: "javascript",
    image: "job connect.png"
  },
  {
    title: "Care Home Management System",
    description:
      "A digital care home management solution designed to support administrators, managers, care workers and family members with organised care management.",
    tags: ["Flutter", "Node.js", "Express.js", "PostgreSQL", "JavaScript"],
    link: "https://carehomesystem.netlify.app/",
    category: "htmlcss",
    image: "carehome.png"
  },
  {
    title: "Galamsey EcoWatch Ghana",
    description:
      "A digital environmental reporting platform designed to support reporting and awareness of illegal mining activities in Ghana.",
    tags: ["Flutter", "Node.js", "Express.js", "PostgreSQL", "JavaScript"],
    link: "https://ecowatch-ghana.netlify.app/",
    category: "javascript",
    image: "ecowatch.png"
  }
];

/* ---------------------------------------------------------
   2. DOM ELEMENTS
   --------------------------------------------------------- */
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");
const projectsContainer = document.getElementById("projects-container");
const filterButtons = document.querySelectorAll(".filter-btn");

/* ---------------------------------------------------------
   3. MOBILE HAMBURGER MENU
   --------------------------------------------------------- */
menuToggle.addEventListener("click", function () {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", isOpen);
});

/* ---------------------------------------------------------
   4. CLOSE MOBILE MENU WHEN A LINK IS CLICKED
   --------------------------------------------------------- */
const navLinkItems = navLinks.querySelectorAll("a");

navLinkItems.forEach(function (link) {
  link.addEventListener("click", function () {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

/* ---------------------------------------------------------
   5. RENDER PROJECTS FUNCTION
   --------------------------------------------------------- */
function renderProjects(filter) {
  projectsContainer.innerHTML = "";

  const filteredProjects =
    filter === "all" || !filter
      ? projects
      : projects.filter(function (project) {
          return project.category === filter;
        });

  filteredProjects.forEach(function (project) {
    const card = document.createElement("article");
    card.className = "project-card";

    const tagsHTML = project.tags
      .map(function (tag) {
        return `<li>${tag}</li>`;
      })
      .join("");

    card.innerHTML = `
      <div class="project-visual" role="img" aria-label="${project.title} preview">
        <img src="${project.image}" alt="${project.title} screenshot" class="project-image" />
      </div>
      <div class="project-body">
        <h3>${project.title}</h3>
        <p class="project-description">${project.description}</p>
        <ul class="tech-tags">${tagsHTML}</ul>
        <div class="project-actions">
          <a
            href="${project.link}"
            class="btn btn-primary btn-small"
            target="_blank"
            rel="noopener noreferrer"
          >
            View Project
          </a>
        </div>
      </div>
    `;

    projectsContainer.appendChild(card);
  });
}

/* ---------------------------------------------------------
   6. FILTER BUTTONS
   --------------------------------------------------------- */
filterButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    const selectedFilter = button.getAttribute("data-filter");

    filterButtons.forEach(function (btn) {
      btn.classList.remove("active-filter");
    });
    button.classList.add("active-filter");

    renderProjects(selectedFilter);
  });
});

/* ---------------------------------------------------------
   7. INITIAL RENDER
   --------------------------------------------------------- */
renderProjects("all");