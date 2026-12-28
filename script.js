/* =========================================================
   Michael Asare Portfolio - Week 2 & Week 3 Vanilla JavaScript
   Week 2: Mobile menu, dynamic project cards, project filters
   Week 3: Live GitHub API repos, loading/error states, dark mode
   ========================================================= */

/* ---------------------------------------------------------
   1. WEEK 2: PROJECT DATA ARRAY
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

// Week 3 elements
const themeToggle = document.getElementById("theme-toggle");
const githubContainer = document.getElementById("github-container");
const githubLoading = document.getElementById("github-loading");
const githubError = document.getElementById("github-error");

/* ---------------------------------------------------------
   3. WEEK 2: MOBILE HAMBURGER MENU
   --------------------------------------------------------- */
menuToggle.addEventListener("click", function () {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", isOpen);
});

/* ---------------------------------------------------------
   4. WEEK 2: CLOSE MOBILE MENU WHEN A LINK IS CLICKED
   --------------------------------------------------------- */
const navLinkItems = navLinks.querySelectorAll("a");

navLinkItems.forEach(function (link) {
  link.addEventListener("click", function () {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

/* ---------------------------------------------------------
   5. WEEK 2: RENDER PROJECTS FUNCTION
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
   6. WEEK 2: FILTER BUTTONS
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
   7. WEEK 3: DARK MODE & LOCALSTORAGE
   --------------------------------------------------------- */
function applyTheme(theme) {
  if (theme === "dark") {
    document.documentElement.setAttribute("data-theme", "dark");
    themeToggle.textContent = "☀️";
    themeToggle.setAttribute("aria-label", "Switch to light mode");
  } else {
    document.documentElement.removeAttribute("data-theme");
    themeToggle.textContent = "🌙";
    themeToggle.setAttribute("aria-label", "Switch to dark mode");
  }
}

// Apply saved theme on initial load (defaults to light if nothing saved)
const savedTheme = localStorage.getItem("theme");
if (savedTheme === "dark") {
  applyTheme("dark");
} else {
  applyTheme("light");
}

// Toggle theme on button click and save choice in localStorage
themeToggle.addEventListener("click", function () {
  const isDark = document.documentElement.getAttribute("data-theme") === "dark";
  const newTheme = isDark ? "light" : "dark";

  applyTheme(newTheme);
  localStorage.setItem("theme", newTheme);
});

/* ---------------------------------------------------------
   8. WEEK 3: FETCH LIVE GITHUB REPOSITORIES
   Fetches public repos for @asaremichael3030 and renders at least 5.
   Uses loading state and try/catch error handling.
   --------------------------------------------------------- */
const GITHUB_USERNAME = "asaremichael3030";
const GITHUB_API_URL = `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=10`;

async function fetchGitHubRepos() {
  // Show loading message and clear old cards/errors
  githubLoading.hidden = false;
  githubError.hidden = true;
  githubError.textContent = "";
  githubContainer.innerHTML = "";

  try {
    const response = await fetch(GITHUB_API_URL);

    // GitHub returns an error status if rate-limited or user not found
    if (!response.ok) {
      throw new Error(`GitHub API responded with status ${response.status}`);
    }

    const repos = await response.json();

    // Hide loading once data arrives
    githubLoading.hidden = true;

    // If user has no public repos
    if (!Array.isArray(repos) || repos.length === 0) {
      githubError.textContent = "No public repositories found on this GitHub account yet.";
      githubError.hidden = false;
      return;
    }

    // Render up to 6 most recently updated repositories
    const reposToShow = repos.slice(0, 6);
    renderGitHubRepos(reposToShow);
  } catch (error) {
    // Hide loading and show friendly error message
    githubLoading.hidden = true;
    githubError.textContent =
      "Sorry, unable to load GitHub repositories right now. Please check your internet connection and try again later.";
    githubError.hidden = false;
    console.error("GitHub fetch error:", error);
  }
}

/* ---------------------------------------------------------
   9. WEEK 3: RENDER GITHUB REPO CARDS
   Each card shows: name, description, language, stars, and link.
   --------------------------------------------------------- */
function renderGitHubRepos(repos) {
  githubContainer.innerHTML = "";

  repos.forEach(function (repo) {
    const card = document.createElement("article");
    card.className = "github-card";

    const description = repo.description || "No description provided for this repository.";
    const language = repo.language || "Not specified";
    const stars = repo.stargazers_count;

    card.innerHTML = `
      <h3>${repo.name}</h3>
      <p>${description}</p>
      <div class="repo-meta">
        <span class="repo-lang">${language}</span>
        <span class="repo-stars">★ ${stars} ${stars === 1 ? "star" : "stars"}</span>
      </div>
      <div class="project-actions">
        <a
          href="${repo.html_url}"
          class="btn btn-primary btn-small"
          target="_blank"
          rel="noopener noreferrer"
        >
          View on GitHub
        </a>
      </div>
    `;

    githubContainer.appendChild(card);
  });
}

/* ---------------------------------------------------------
   10. INITIAL LOAD
   Render Week 2 projects and fetch Week 3 GitHub repos.
   --------------------------------------------------------- */
renderProjects("all");
fetchGitHubRepos();