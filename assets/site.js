const ALLOWED_HOSTS = new Set([
  "linkedin.com",
  "www.linkedin.com",
  "github.com",
  "www.github.com",
  "apps.apple.com",
  "www.udacity.com",
  "udacity.com",
]);

const themeToggle = document.getElementById("theme-toggle");
const themeColor = document.querySelector('meta[name="theme-color"]');

function currentTheme() {
  return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
}

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  if (themeColor) themeColor.setAttribute("content", theme === "dark" ? "#14171e" : "#f4f0e6");
  if (themeToggle) {
    themeToggle.textContent = theme === "dark" ? "Light" : "Dark";
    themeToggle.setAttribute("aria-label", theme === "dark" ? "Switch to light mode" : "Switch to dark mode");
  }
  try {
    localStorage.setItem("theme", theme);
  } catch {
    /* Preference stays for this visit only. */
  }
}

applyTheme(currentTheme());

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    applyTheme(currentTheme() === "dark" ? "light" : "dark");
  });
}

const menuBtn = document.querySelector(".menu-btn");
const nav = document.getElementById("site-nav");
const navLinks = nav ? [...nav.querySelectorAll("a")] : [];
const sections = ["about", "experience", "projects", "skills", "education", "contact"]
  .map((id) => document.getElementById(id))
  .filter(Boolean);

function setMenu(open) {
  nav.classList.toggle("open", open);
  menuBtn.setAttribute("aria-expanded", String(open));
  menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
}

function contactAddress() {
  const user = "itsjoelsango";
  const host = ["gmail", "com"].join(".");
  return `${user}@${host}`;
}

function setStatus(message) {
  document.querySelectorAll(".js-email-status").forEach((node) => {
    node.hidden = !message;
    node.textContent = message || "";
  });
}

function revealEmail() {
  const address = contactAddress();
  document.querySelectorAll(".js-email-value").forEach((node) => {
    node.hidden = false;
    node.textContent = address;
  });
  document.querySelectorAll('.js-email[data-email-action="reveal"]').forEach((button) => {
    button.hidden = true;
  });
  return address;
}

async function copyEmail() {
  const address = revealEmail();
  try {
    await navigator.clipboard.writeText(address);
    setStatus("Email copied.");
  } catch {
    setStatus("Copy failed. Use Show email, then copy it yourself.");
  }
}

function openMail() {
  window.location.href = `mailto:${contactAddress()}`;
}

if (menuBtn && nav) {
  menuBtn.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
  navLinks.forEach((link) => link.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setMenu(false);
  });
}

document.querySelectorAll(".js-email").forEach((button) => {
  button.addEventListener("click", () => {
    const action = button.getAttribute("data-email-action");
    if (action === "mailto") openMail();
    else if (action === "copy") copyEmail();
    else revealEmail();
  });
});

document.querySelectorAll('a[target="_blank"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    let url;
    try {
      url = new URL(link.href, window.location.origin);
    } catch {
      event.preventDefault();
      return;
    }
    if (url.protocol !== "https:" || !ALLOWED_HOSTS.has(url.hostname)) {
      event.preventDefault();
    }
  });
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    navLinks.forEach((link) => {
      const current = link.getAttribute("href") === `#${entry.target.id}`;
      if (current) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    });
  });
}, { rootMargin: "-40% 0px -50% 0px", threshold: 0.01 });

sections.forEach((section) => observer.observe(section));
