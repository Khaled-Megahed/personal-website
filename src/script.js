import aiConciergeImg from "./assets/imgs/ai-revenue-concierge.png";
import stackLabImg from "./assets/imgs/stack-lab.png";
import azmImg from "./assets/imgs/azm.webp";
import mechifyImg from "./assets/imgs/mechify.svg";
import homelyImg from "./assets/imgs/homely.png";
import veloceImg from "./assets/imgs/veloce.png";
import greenMarketImg from "./assets/imgs/the-green-market.png";
import peakClubImg from "./assets/imgs/the-peak-club.png";

const EMAIL_ADDRESS = "khaled00megahed@gmail.com";

// Optional Formspree / Web3Forms endpoint. Leave empty for instant client-side brief composer.
const FORM_ENDPOINT = "";

const PROJECTS = [
  {
    id: "ai-revenue-concierge",
    featured: true,
    featuredPillClass:
      "bg-violet-50 dark:bg-violet-950/60 border-violet-200 dark:border-violet-800/70 text-violet-700 dark:text-violet-300",
    filterCategory: "app",
    title: "AI Revenue Concierge",
    category: "Featured AI App · Hospitality",
    categoryClass: "text-violet-600 dark:text-violet-400",
    image: aiConciergeImg,
    imageAlt: "AI Revenue Concierge interactive hotel assistant interface",
    liveUrl: "https://ai-revenue-concierge.vercel.app/",
    githubUrl: null,
    summary:
      "Bilingual (AR/EN) mobile-first AI hotel concierge reached via QR code, featuring an animated talking avatar, voice interaction, department handoff, and an admin panel.",
    highlights: [
      "Interactive talking SVG avatar (Layla) with lip-sync, voice recognition, Web Speech / Piper TTS, and Arabic/English i18n.",
      "Grounded Gemini AI assistant with automatic local fallback engine and guardrails preventing hallucinated pricing or availability.",
      "End-to-end hospitality flow including QR entry, WhatsApp/email department handoff, and an admin dashboard for services and guest requests.",
    ],
    stack: ["Gemini API", "Node.js", "Express", "Web Speech / TTS", "ONNX", "QR & i18n"],
  },
  {
    id: "stack-lab",
    featured: true,
    featuredPillClass:
      "bg-cyan-50 dark:bg-cyan-950/60 border-cyan-200 dark:border-cyan-800/70 text-cyan-700 dark:text-cyan-300",
    filterCategory: "app",
    title: "Stack Lab",
    category: "Featured Web App · CS Education",
    categoryClass: "text-cyan-600 dark:text-cyan-400",
    image: stackLabImg,
    imageAlt: "Stack Lab interactive CS learning platform interface",
    liveUrl: "https://khaled-megahed.github.io/prototype/",
    githubUrl: "https://github.com/Khaled-Megahed/prototype",
    summary:
      "Interactive Computer Science learning platform for mastering the Stack (LIFO) data structure with live in-browser Python execution.",
    highlights: [
      "6-step guided interactive flow covering LIFO visuals, push, pop, peek, is_empty, and stack overflow/underflow.",
      "Runs real Python code directly in the browser via Pyodide WebAssembly isolated inside a dedicated Web Worker.",
      "Integrates Monaco Editor with smooth Motion for React visual animations.",
    ],
    stack: ["React", "Vite", "Monaco Editor", "Pyodide (WASM)", "Web Workers", "Motion"],
  },
  {
    id: "azm",
    featured: false,
    filterCategory: "app",
    title: "Azm",
    category: "Web App · Productivity",
    categoryClass: "text-blue-600 dark:text-blue-400",
    image: azmImg,
    imageAlt: "Azm Eisenhower Matrix goal tracker interface",
    liveUrl: "https://azm-app.netlify.app/",
    githubUrl: "https://github.com/Khaled-Megahed/azm-app",
    summary:
      "Strategic goal tracker built on the Eisenhower Matrix to turn scattered to-do lists into prioritized execution quadrants.",
    highlights: [
      "Clean Model-View-Controller (MVC) separation for predictable state and UI updates.",
      "Four-quadrant Eisenhower prioritization (Do First, Schedule, Delegate, Eliminate).",
      "Distraction-free responsive interface built without heavy framework overhead.",
    ],
    stack: ["Vanilla JS", "MVC Architecture", "CSS3", "Parcel"],
  },
  {
    id: "mechify",
    featured: false,
    filterCategory: "app",
    title: "Mechify",
    category: "Web App · Shop Management",
    categoryClass: "text-emerald-600 dark:text-emerald-400",
    image: mechifyImg,
    imageAlt: "Mechify mechanic shop operations system preview",
    liveUrl: null,
    githubUrl: "https://github.com/Khaled-Megahed/mechify",
    summary:
      "Internal workflow and operations system for modern mechanic shops to streamline repair tickets and customer management.",
    highlights: [
      "Multi-page shop management workflow including authentication and repair operations UI.",
      "Backed by automated Jest unit tests using jsdom for reliable frontend logic.",
      "High-contrast dark-slate and emerald design system tailored for shop-floor readability.",
    ],
    stack: ["JavaScript", "Tailwind CSS", "Vite", "Jest Testing"],
  },
  {
    id: "homely",
    featured: false,
    filterCategory: "landing",
    title: "Homely",
    category: "Real Estate · Landing",
    categoryClass: "text-orange-600 dark:text-orange-400",
    image: homelyImg,
    imageAlt: "Homely real estate showcase landing page",
    liveUrl: "https://homely-tan-iota.vercel.app/",
    githubUrl: "https://github.com/Khaled-Megahed/Homely",
    summary:
      "Modern real estate and luxury living showcase built around a bento hero layout, warm aesthetics, and crisp visual storytelling.",
    highlights: [
      "Bento-inspired multi-row hero grid with layered full-bleed architectural photography.",
      "Built with Tailwind CSS v4 and Vite for ultra-fast builds and lean production CSS.",
      "Warm editorial palette pairing deep slate framing with sky-blue and amber accents.",
    ],
    stack: ["Tailwind CSS v4", "Vite", "HTML5", "Responsive Grid"],
  },
  {
    id: "veloce",
    featured: false,
    filterCategory: "landing",
    title: "Veloce",
    category: "Developer Tool · AI Context",
    categoryClass: "text-purple-600 dark:text-purple-400",
    image: veloceImg,
    imageAlt: "Veloce developer context platform landing page",
    liveUrl: "https://veloce-ai-two.vercel.app/",
    githubUrl: "https://github.com/Khaled-Megahed/Veloce.ai",
    summary:
      "Developer intelligence platform mapping codebase context and memory—built with dark grid depth and crisp SaaS conversion flow.",
    highlights: [
      "Conversion-first hero section designed to communicate value above the fold.",
      "Glassmorphic surfaces with crisp contrast and responsive motion polish.",
      "Optimized static assets for fast initial page render on Vercel.",
    ],
    stack: ["HTML5", "Tailwind CSS", "JavaScript", "Motion UI"],
  },
  {
    id: "green-market",
    featured: false,
    filterCategory: "landing",
    title: "Green Market",
    category: "E-Commerce UI",
    categoryClass: "text-green-600 dark:text-green-400",
    image: greenMarketImg,
    imageAlt: "Green Market organic e-commerce storefront",
    liveUrl: "https://the-green-market.vercel.app/",
    githubUrl: "https://github.com/Khaled-Megahed/the-green-market",
    summary:
      "Organic farm-to-table storefront concept uniting editorial product storytelling with accessible browsing flows.",
    highlights: [
      "Warm organic palette and clear typographic contrast for fresh produce merchandising.",
      "Structured responsive product cards with scannable categories and pricing.",
      "Mobile-friendly navigation and streamlined shopping UI patterns.",
    ],
    stack: ["HTML5", "CSS3", "Tailwind CSS", "JavaScript"],
  },
  {
    id: "peak-club",
    featured: false,
    filterCategory: "landing",
    title: "Peak Club",
    category: "Fitness & Coaching · Landing",
    categoryClass: "text-amber-600 dark:text-amber-400",
    image: peakClubImg,
    imageAlt: "Peak Club fitness and coaching landing page",
    liveUrl: "https://the-peak-club.vercel.app/",
    githubUrl: "https://github.com/Khaled-Megahed/the-peak-club",
    summary:
      "High-energy strength and transformation coaching landing page featuring bold athletic typography, social-proof KPIs, and clear CTAs.",
    highlights: [
      "High-contrast dark athletic palette pairing bold display type with vibrant amber CTAs.",
      "Floating social-proof KPI cards highlighting community trust and results.",
      "Responsive layout adapting cleanly from mobile viewports to wide monitors.",
    ],
    stack: ["HTML5", "Tailwind CSS", "JavaScript", "UI Craft"],
  },
];

let openProjectModalById = () => {};
let toggleTheme = () => {};
let copyEmailAddress = () => {};

document.addEventListener("DOMContentLoaded", () => {
  initThemeToggle();
  initMobileMenu();
  initProjectsGallery();
  initProjectModal();
  initCommandPalette();
  initScrollReveal();
  initScrollUI();
  initCopyEmail();
  initCairoClock();
  initContactForm();
  initFooterYear();
});

function initThemeToggle() {
  const darkToggle = document.getElementById("dark-toggle");
  if (!darkToggle) return;

  const syncPressed = () => {
    const isDark = document.documentElement.classList.contains("dark");
    darkToggle.setAttribute("aria-pressed", String(isDark));
  };

  toggleTheme = () => {
    const willBeDark = !document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", willBeDark);
    try {
      localStorage.setItem("theme", willBeDark ? "dark" : "light");
    } catch {
      // Ignore storage errors
    }
    syncPressed();
    showToast(willBeDark ? "Switched to dark theme" : "Switched to light theme");
  };

  syncPressed();
  darkToggle.addEventListener("click", toggleTheme);
}

function initMobileMenu() {
  const menuBtn = document.getElementById("menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");
  const overlay = document.getElementById("overlay");
  const mobileLinks = document.querySelectorAll(".mobile-link");
  const lines = [
    document.getElementById("line1"),
    document.getElementById("line2"),
    document.getElementById("line3"),
  ].filter(Boolean);

  if (!menuBtn || !mobileMenu) return;

  const setOpen = (isOpen, restoreFocus = false) => {
    mobileMenu.classList.toggle("opacity-100", isOpen);
    mobileMenu.classList.toggle("visible", isOpen);
    mobileMenu.classList.toggle("pointer-events-auto", isOpen);
    mobileMenu.classList.toggle("opacity-0", !isOpen);
    mobileMenu.classList.toggle("invisible", !isOpen);
    mobileMenu.classList.toggle("pointer-events-none", !isOpen);
    mobileMenu.setAttribute("aria-hidden", String(!isOpen));
    menuBtn.setAttribute("aria-expanded", String(isOpen));
    document.body.style.overflow = isOpen ? "hidden" : "";

    if (lines.length === 3) {
      lines[0].style.transform = isOpen ? "translateY(8px) rotate(45deg)" : "none";
      lines[1].style.opacity = isOpen ? "0" : "1";
      lines[1].style.transform = isOpen ? "translateX(16px)" : "translateX(0)";
      lines[2].style.transform = isOpen ? "translateY(-8px) rotate(-45deg)" : "none";
    }

    if (!isOpen && restoreFocus) {
      menuBtn.focus();
    }
  };

  menuBtn.addEventListener("click", (event) => {
    event.stopPropagation();
    const currentlyOpen = menuBtn.getAttribute("aria-expanded") === "true";
    setOpen(!currentlyOpen, false);
  });

  overlay?.addEventListener("click", () => setOpen(false, false));

  mobileLinks.forEach((link) => {
    link.addEventListener("click", () => {
      setTimeout(() => setOpen(false, false), 60);
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuBtn.getAttribute("aria-expanded") === "true") {
      setOpen(false, true);
    }
  });
}

function createProjectCard(project) {
  const article = document.createElement("article");
  const isFeatured = project.featured;

  article.className = isFeatured
    ? "project-card--featured md:col-span-2 group"
    : "project-card group";
  article.setAttribute("data-category", project.filterCategory);

  // Image container
  const mediaWrap = document.createElement("div");
  mediaWrap.className = isFeatured
    ? "w-full h-full lg:col-span-7 overflow-hidden bg-gray-100 dark:bg-gray-900 aspect-[16/10] lg:aspect-auto lg:min-h-[300px]"
    : "w-full overflow-hidden bg-gray-100 dark:bg-gray-900 aspect-[16/10]";

  const img = document.createElement("img");
  img.src = project.image;
  img.alt = project.imageAlt;
  img.loading = "lazy";
  img.decoding = "async";
  img.className = "project-img w-full h-full block object-cover object-top";
  mediaWrap.appendChild(img);

  // Card body
  const body = document.createElement("div");
  body.className = isFeatured
    ? "lg:col-span-5 p-6 sm:p-7 flex flex-col"
    : "p-5 sm:p-6 flex flex-col flex-1";

  if (isFeatured) {
    const badgeRow = document.createElement("div");
    badgeRow.className = "mb-3";
    const featuredPill = document.createElement("span");
    const pillTone =
      project.featuredPillClass ||
      "bg-cyan-50 dark:bg-cyan-950/60 border-cyan-200 dark:border-cyan-800/70 text-cyan-700 dark:text-cyan-300";
    featuredPill.className = `inline-flex items-center gap-1.5 px-3 py-1 rounded-full border font-mono text-[10px] font-semibold uppercase tracking-widest ${pillTone}`;
    featuredPill.textContent = "Flagship Build";
    badgeRow.appendChild(featuredPill);
    body.appendChild(badgeRow);
  }

  const catSpan = document.createElement("span");
  catSpan.className = `card-category ${project.categoryClass}`;
  catSpan.textContent = project.category;

  const titleEl = document.createElement("h3");
  titleEl.className = isFeatured
    ? "mb-2.5 font-serif italic text-3xl sm:text-[2.15rem] leading-[1.05] text-gray-950 dark:text-white"
    : "card-title";
  titleEl.textContent = project.title;

  const descEl = document.createElement("p");
  descEl.className = "card-description";
  descEl.textContent = project.summary;

  const stackWrap = document.createElement("div");
  stackWrap.className = "flex flex-wrap gap-1.5 mb-6";
  project.stack.forEach((tech) => {
    const tag = document.createElement("span");
    tag.className = "badge";
    tag.textContent = tech;
    stackWrap.appendChild(tag);
  });

  // Footer
  const footer = document.createElement("div");
  footer.className = "card-footer";

  if (project.liveUrl) {
    const liveLink = document.createElement("a");
    liveLink.href = project.liveUrl;
    liveLink.target = "_blank";
    liveLink.rel = "noopener noreferrer";
    liveLink.className = "link";
    liveLink.append("Live Demo ");
    const arrow = document.createElement("span");
    arrow.setAttribute("aria-hidden", "true");
    arrow.textContent = "↗";
    liveLink.appendChild(arrow);
    footer.appendChild(liveLink);
  }

  if (project.githubUrl) {
    const codeLink = document.createElement("a");
    codeLink.href = project.githubUrl;
    codeLink.target = "_blank";
    codeLink.rel = "noopener noreferrer";
    codeLink.className =
      "inline-flex items-center gap-1.5 text-xs font-semibold text-gray-600 dark:text-gray-400 hover:text-gray-950 dark:hover:text-white transition-colors";
    codeLink.textContent = project.liveUrl ? "Code ↗" : "GitHub Repo ↗";
    footer.appendChild(codeLink);
  } else {
    const privateTag = document.createElement("span");
    privateTag.className = "font-mono text-[11px] text-gray-400 dark:text-gray-500";
    privateTag.textContent = "Private Repo";
    footer.appendChild(privateTag);
  }

  const detailsBtn = document.createElement("button");
  detailsBtn.type = "button";
  detailsBtn.setAttribute("data-project-id", project.id);
  detailsBtn.className =
    "ml-auto inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-gray-100 dark:bg-gray-800/90 hover:bg-gray-950 hover:text-white dark:hover:bg-white dark:hover:text-gray-950 text-xs font-semibold text-gray-800 dark:text-gray-200 transition-colors";
  detailsBtn.textContent = "Case Details";
  footer.appendChild(detailsBtn);

  body.append(catSpan, titleEl, descEl, stackWrap, footer);
  article.append(mediaWrap, body);
  return article;
}

function initProjectsGallery() {
  const grid = document.getElementById("projects-grid");
  const filterButtons = document.querySelectorAll(".filter-btn[data-filter]");
  if (!grid) return;

  let activeFilter = "all";
  let filterToken = 0;

  const renderGrid = (filter) => {
    const items = PROJECTS.filter(
      (project) => filter === "all" || project.filterCategory === filter
    );
    grid.textContent = "";
    items.forEach((project) => {
      grid.appendChild(createProjectCard(project));
    });
  };

  renderGrid(activeFilter);

  grid.addEventListener("click", (event) => {
    const target = event.target.closest("[data-project-id]");
    if (!target) return;
    const projectId = target.getAttribute("data-project-id");
    if (projectId) openProjectModalById(projectId, target);
  });

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const nextFilter = button.getAttribute("data-filter") || "all";
      if (nextFilter === activeFilter) return;

      activeFilter = nextFilter;
      const currentToken = ++filterToken;

      filterButtons.forEach((btn) => {
        btn.setAttribute("aria-pressed", String(btn === button));
      });

      grid.style.opacity = "0";
      grid.style.transform = "translateY(8px)";

      setTimeout(() => {
        if (currentToken !== filterToken) return;
        renderGrid(activeFilter);
        requestAnimationFrame(() => {
          if (currentToken !== filterToken) return;
          grid.style.transition = "opacity 0.25s ease, transform 0.25s ease";
          grid.style.opacity = "1";
          grid.style.transform = "translateY(0)";
        });
      }, 140);
    });
  });
}

function initProjectModal() {
  const modal = document.getElementById("project-modal");
  const closeBtn = document.getElementById("modal-close");
  const closeSecondaryBtn = document.getElementById("modal-close-secondary");

  const categoryEl = document.getElementById("modal-category");
  const titleEl = document.getElementById("modal-title");
  const imageEl = document.getElementById("modal-image");
  const overviewEl = document.getElementById("modal-overview");
  const highlightsEl = document.getElementById("modal-highlights");
  const stackEl = document.getElementById("modal-stack");
  const liveLinkEl = document.getElementById("modal-live-link");
  const githubLinkEl = document.getElementById("modal-github-link");

  if (!modal) return;

  let lastTrigger = null;

  openProjectModalById = (projectId, trigger = null) => {
    const project = PROJECTS.find((p) => p.id === projectId);
    if (!project) return;

    lastTrigger = trigger;

    if (categoryEl) {
      categoryEl.className = `font-mono text-xs font-semibold uppercase tracking-[0.2em] ${project.categoryClass}`;
      categoryEl.textContent = project.category;
    }
    if (titleEl) titleEl.textContent = project.title;
    if (imageEl) {
      imageEl.src = project.image;
      imageEl.alt = project.imageAlt;
    }
    if (overviewEl) overviewEl.textContent = project.summary;

    if (liveLinkEl) {
      if (project.liveUrl) {
        liveLinkEl.href = project.liveUrl;
        liveLinkEl.classList.remove("hidden");
      } else {
        liveLinkEl.classList.add("hidden");
      }
    }

    if (githubLinkEl) {
      if (project.githubUrl) {
        githubLinkEl.href = project.githubUrl;
        githubLinkEl.classList.remove("hidden");
      } else {
        githubLinkEl.classList.add("hidden");
      }
    }

    if (highlightsEl) {
      highlightsEl.textContent = "";
      project.highlights.forEach((text) => {
        const li = document.createElement("li");
        li.className = "flex items-start gap-2.5";

        const bullet = document.createElement("span");
        bullet.className = "text-blue-600 dark:text-blue-400 font-bold mt-0.5";
        bullet.setAttribute("aria-hidden", "true");
        bullet.textContent = "→";

        const copy = document.createElement("span");
        copy.textContent = text;

        li.append(bullet, copy);
        highlightsEl.appendChild(li);
      });
    }

    if (stackEl) {
      stackEl.textContent = "";
      project.stack.forEach((tag) => {
        const span = document.createElement("span");
        span.className = "badge";
        span.textContent = tag;
        stackEl.appendChild(span);
      });
    }

    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    closeBtn?.focus();
  };

  const closeModal = () => {
    if (!modal.classList.contains("is-open")) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    lastTrigger?.focus();
    lastTrigger = null;
  };

  closeBtn?.addEventListener("click", closeModal);
  closeSecondaryBtn?.addEventListener("click", closeModal);

  modal.addEventListener("click", (event) => {
    if (event.target === modal) {
      closeModal();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal.classList.contains("is-open")) {
      closeModal();
    }
  });
}

function initCommandPalette() {
  const palette = document.getElementById("command-palette");
  const triggerBtn = document.getElementById("cmd-trigger");
  const closeBtn = document.getElementById("cmd-close");
  const input = document.getElementById("cmd-input");
  const list = document.getElementById("cmd-list");

  if (!palette || !input || !list) return;

  const commands = [
    { label: "Jump to Home", meta: "Section", run: () => navigateTo("#home") },
    { label: "Jump to About & Evolution", meta: "Section", run: () => navigateTo("#about") },
    { label: "Jump to Projects", meta: "Section", run: () => navigateTo("#projects") },
    { label: "Jump to Services", meta: "Section", run: () => navigateTo("#services") },
    { label: "Jump to Contact", meta: "Section", run: () => navigateTo("#contact") },
    ...PROJECTS.map((project) => ({
      label: `Case Study: ${project.title}`,
      meta: project.category,
      run: () => openProjectModalById(project.id),
    })),
    { label: "Toggle Dark / Light Theme", meta: "Action", run: () => toggleTheme() },
    { label: "Copy Email Address", meta: EMAIL_ADDRESS, run: () => copyEmailAddress() },
    {
      label: "Open GitHub Profile",
      meta: "External",
      run: () => window.open("https://github.com/Khaled-Megahed", "_blank", "noopener,noreferrer"),
    },
    {
      label: "Open LinkedIn Profile",
      meta: "External",
      run: () => window.open("https://www.linkedin.com/in/khaled-megahed0", "_blank", "noopener,noreferrer"),
    },
    {
      label: "Open Upwork Profile",
      meta: "External",
      run: () =>
        window.open(
          "https://www.upwork.com/freelancers/~018100558f8cf38181",
          "_blank",
          "noopener,noreferrer"
        ),
    },
  ];

  let filtered = [...commands];
  let selectedIndex = 0;

  const navigateTo = (hash) => {
    const el = document.querySelector(hash);
    el?.scrollIntoView({ behavior: "smooth" });
  };

  const renderList = () => {
    list.textContent = "";

    if (!filtered.length) {
      const empty = document.createElement("p");
      empty.className = "px-4 py-6 text-center text-xs text-gray-500 dark:text-gray-400";
      empty.textContent = "No matching commands found.";
      list.appendChild(empty);
      return;
    }

    filtered.forEach((cmd, index) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.setAttribute("role", "option");
      btn.setAttribute("aria-selected", String(index === selectedIndex));
      btn.className = "cmd-item";

      const title = document.createElement("span");
      title.className = "font-medium";
      title.textContent = cmd.label;

      const meta = document.createElement("span");
      meta.className = "font-mono text-[11px] text-gray-400 dark:text-gray-500 shrink-0";
      meta.textContent = cmd.meta;

      btn.append(title, meta);
      btn.addEventListener("click", () => {
        closePalette();
        cmd.run();
      });
      list.appendChild(btn);
    });
  };

  const openPalette = () => {
    input.value = "";
    filtered = [...commands];
    selectedIndex = 0;
    renderList();
    palette.classList.add("is-open");
    palette.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    requestAnimationFrame(() => input.focus());
  };

  const closePalette = () => {
    if (!palette.classList.contains("is-open")) return;
    palette.classList.remove("is-open");
    palette.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  triggerBtn?.addEventListener("click", openPalette);
  closeBtn?.addEventListener("click", closePalette);

  palette.addEventListener("click", (event) => {
    if (event.target === palette) closePalette();
  });

  input.addEventListener("input", () => {
    const query = input.value.trim().toLowerCase();
    filtered = commands.filter(
      (cmd) =>
        cmd.label.toLowerCase().includes(query) || cmd.meta.toLowerCase().includes(query)
    );
    selectedIndex = 0;
    renderList();
  });

  input.addEventListener("keydown", (event) => {
    if (!filtered.length) return;
    if (event.key === "ArrowDown") {
      event.preventDefault();
      selectedIndex = (selectedIndex + 1) % filtered.length;
      renderList();
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      selectedIndex = (selectedIndex - 1 + filtered.length) % filtered.length;
      renderList();
    } else if (event.key === "Enter") {
      event.preventDefault();
      const chosen = filtered[selectedIndex];
      if (chosen) {
        closePalette();
        chosen.run();
      }
    }
  });

  document.addEventListener("keydown", (event) => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      if (palette.classList.contains("is-open")) {
        closePalette();
      } else {
        openPalette();
      }
    } else if (event.key === "Escape" && palette.classList.contains("is-open")) {
      closePalette();
    }
  });
}

function initScrollReveal() {
  const revealTargets = document.querySelectorAll("[data-reveal]");
  if (!revealTargets.length) return;

  if (!("IntersectionObserver" in window)) {
    revealTargets.forEach((el) => el.classList.add("reveal-visible"));
    return;
  }

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("reveal-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.05, rootMargin: "0px 0px -40px 0px" }
  );

  revealTargets.forEach((el) => revealObserver.observe(el));
}

function initScrollUI() {
  const progressBar = document.getElementById("scroll-progress");
  const backToTopBtn = document.getElementById("back-to-top");
  const sections = Array.from(document.querySelectorAll("main section[id]"));
  const navLinks = document.querySelectorAll(".nav-link");
  const mobileLinks = document.querySelectorAll(".mobile-link");

  let ticking = false;

  const updateScrollState = () => {
    ticking = false;
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight =
      document.documentElement.scrollHeight - document.documentElement.clientHeight;

    if (progressBar && docHeight > 0) {
      const pct = Math.min(100, Math.max(0, (scrollTop / docHeight) * 100));
      progressBar.style.width = `${pct}%`;
    }

    if (backToTopBtn) {
      const showTop = scrollTop > 400;
      backToTopBtn.classList.toggle("opacity-100", showTop);
      backToTopBtn.classList.toggle("pointer-events-auto", showTop);
      backToTopBtn.classList.toggle("translate-y-0", showTop);
      backToTopBtn.classList.toggle("opacity-0", !showTop);
      backToTopBtn.classList.toggle("pointer-events-none", !showTop);
      backToTopBtn.classList.toggle("translate-y-3", !showTop);
    }

    if (sections.length) {
      const offset = scrollTop + 140;
      let activeId = sections[0].id;

      for (const section of sections) {
        if (section.offsetTop <= offset) {
          activeId = section.id;
        }
      }

      if (window.innerHeight + scrollTop >= document.documentElement.scrollHeight - 24) {
        activeId = sections[sections.length - 1].id;
      }

      navLinks.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${activeId}`);
      });

      mobileLinks.forEach((link) => {
        link.classList.toggle("active-mobile", link.getAttribute("href") === `#${activeId}`);
      });
    }
  };

  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateScrollState);
      }
    },
    { passive: true }
  );

  backToTopBtn?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  updateScrollState();
}

let toastTimer = null;

function showToast(message) {
  const toast = document.getElementById("toast");
  const toastMessage = document.getElementById("toast-message");
  if (!toast || !toastMessage) return;

  toastMessage.textContent = message;
  toast.classList.add("is-visible");

  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("is-visible");
  }, 2600);
}

async function copyText(text) {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return;
    }
  } catch {
    // Fall back to execCommand below
  }
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();
  document.execCommand("copy");
  document.body.removeChild(textarea);
}

function initCopyEmail() {
  const copyBtn = document.getElementById("copy-email-btn");
  const copyLabel = document.getElementById("copy-email-label");

  let labelTimer = null;

  copyEmailAddress = async () => {
    await copyText(EMAIL_ADDRESS);

    if (copyLabel) {
      copyLabel.textContent = "Copied!";
      if (labelTimer) clearTimeout(labelTimer);
      labelTimer = setTimeout(() => {
        copyLabel.textContent = "Copy";
      }, 2000);
    }

    showToast("Email copied to clipboard");
  };

  copyBtn?.addEventListener("click", copyEmailAddress);
}

function initCairoClock() {
  const clockEl = document.getElementById("cairo-time");
  if (!clockEl) return;

  const formatter = new Intl.DateTimeFormat("en-US", {
    timeZone: "Africa/Cairo",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });

  const updateClock = () => {
    clockEl.textContent = `GMT+2 · Cairo · ${formatter.format(new Date())}`;
  };

  updateClock();
  setInterval(updateClock, 30000);
}

function initContactForm() {
  const form = document.getElementById("contact-form");
  const submitBtn = document.getElementById("contact-submit");
  const statusEl = document.getElementById("form-status");
  if (!form || !submitBtn || !statusEl) return;

  const showBriefActions = (name, email, service, message) => {
    const subject = encodeURIComponent(`[Portfolio] ${service} — ${name}`);
    const bodyText = `Name: ${name}\nEmail: ${email}\nService: ${service}\n\n${message}`;
    const mailtoHref = `mailto:${EMAIL_ADDRESS}?subject=${subject}&body=${encodeURIComponent(bodyText)}`;

    statusEl.className =
      "text-xs rounded-xl p-4 border bg-blue-50 dark:bg-blue-950/40 border-blue-200 dark:border-blue-800/70 text-blue-950 dark:text-blue-100";
    statusEl.textContent = "";

    const msgSpan = document.createElement("p");
    msgSpan.textContent =
      "Your project brief is ready! Launch your email client pre-filled or copy the brief to your clipboard:";
    statusEl.appendChild(msgSpan);

    const actions = document.createElement("div");
    actions.className = "flex flex-wrap gap-2.5 mt-3";

    const mailLink = document.createElement("a");
    mailLink.href = mailtoHref;
    mailLink.className =
      "inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-gray-950 dark:bg-blue-600 text-white font-semibold";
    mailLink.textContent = "Open Pre-filled Email ↗";

    const copyBriefBtn = document.createElement("button");
    copyBriefBtn.type = "button";
    copyBriefBtn.className =
      "inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-gray-100 font-semibold";
    copyBriefBtn.textContent = "Copy Brief";
    copyBriefBtn.addEventListener("click", async () => {
      await copyText(bodyText);
      copyBriefBtn.textContent = "Brief Copied!";
      showToast("Project brief copied to clipboard");
    });

    actions.append(mailLink, copyBriefBtn);
    statusEl.appendChild(actions);
  };

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const formData = new FormData(form);
    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const service = String(formData.get("service") || "Project Inquiry").trim();
    const message = String(formData.get("message") || "").trim();

    if (!FORM_ENDPOINT) {
      showBriefActions(name, email, service, message);
      showToast("Brief ready to send");
      return;
    }

    submitBtn.disabled = true;
    const btnLabel = submitBtn.querySelector("span");
    if (btnLabel) btnLabel.textContent = "Sending...";

    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json", "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, service, message }),
      });

      if (response.ok) {
        statusEl.className =
          "text-xs rounded-xl p-4 border bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800/70 text-emerald-800 dark:text-emerald-200";
        statusEl.textContent =
          "Thanks for reaching out! Your message has been sent and I’ll reply within 24 hours.";
        form.reset();
        showToast("Message sent successfully");
        return;
      }
      throw new Error(`HTTP ${response.status}`);
    } catch {
      showBriefActions(name, email, service, message);
    } finally {
      submitBtn.disabled = false;
      if (btnLabel) btnLabel.textContent = "Prepare Inquiry";
    }
  });
}

function initFooterYear() {
  const yearEl = document.getElementById("footer-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}
