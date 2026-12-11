/* ==========================================================================
   Campus Connect — Mock Data & Modular Multi-Page Interactive Logic
   Pure Vanilla JS · Zero Dependencies · Team NexDevs
   ========================================================================== */

/* ============ Centralized Mock Data (swap for fetch('/api/...') later) ============ */
const CAMPUS_CONNECT_DATA = {
  categories: [
    {
      id: "cultural",
      sector: "01",
      name: "Cultural",
      desc: "Pro-Nite concerts, dance battles & stage nights",
      count: 482,
      img: "/static/img/cultural.png",
      alt: "Students performing choreography under colorful stage lights at the cultural fest",
    },
    {
      id: "sports",
      sector: "02",
      name: "Sports",
      desc: "Annual athletics meet, track finals & relays",
      count: 356,
      img: "/static/img/sports.png",
      alt: "College track athletes sprinting around the stadium curve during the annual sports meet",
    },
    {
      id: "technical",
      sector: "03",
      name: "Technical",
      desc: "24h hackathons, robotics builds & tech expos",
      count: 291,
      img: "/static/img/technical.png",
      alt: "Engineering students testing a custom robotics rover prototype in the campus lab",
    },
    {
      id: "events",
      sector: "04",
      name: "Other Events",
      desc: "Convocations, freshers' nights & club showcases",
      count: 214,
      img: "/static/img/events.png",
      alt: "Graduating college students tossing mortarboard caps in front of the main campus building",
    },
  ],

  albums: [
    {
      title: "Utsav 2026 — Annual Cultural Fest",
      category: "cultural",
      date: "2026-11-14",
      photos: 128,
      img: "/static/img/cultural.png",
      alt: "Vibrant group dance performance on the Utsav main stage",
    },
    {
      title: "HackNex 24-Hour Coding Marathon",
      category: "technical",
      date: "2026-10-18",
      photos: 84,
      img: "/static/img/hackathon.jpg",
      alt: "Student coders debugging together late at night during HackNex",
    },
    {
      title: "Pro-Nite Amphitheater Concert",
      category: "cultural",
      date: "2026-11-15",
      photos: 142,
      img: "/static/img/concert.jpg",
      alt: "Packed student crowd cheering during the live fest concert night",
    },
    {
      title: "Inter-College Athletics Meet",
      category: "sports",
      date: "2026-10-28",
      photos: 96,
      img: "/static/img/sports.png",
      alt: "Athletes competing in the inter-college track sprint final",
    },
    {
      title: "Robotics & Embedded Buildathon",
      category: "technical",
      date: "2026-09-12",
      photos: 63,
      img: "/static/img/technical.png",
      alt: "Students wiring microcontrollers and sensors on a lab workbench",
    },
    {
      title: "Class of 2026 Convocation",
      category: "events",
      date: "2026-05-20",
      photos: 152,
      img: "/static/img/events.png",
      alt: "Graduating seniors throwing caps into the air on the campus lawn",
    },
    {
      title: "Freshers' Welcome Carnival",
      category: "events",
      date: "2026-08-22",
      photos: 88,
      img: "/static/img/hero.png",
      alt: "New students enjoying live music under festival string lights",
    },
  ],
};

/* ============ Utilities ============ */
const { categories, albums } = CAMPUS_CONNECT_DATA;
const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const labelFor = (id) => categories.find((c) => c.id === id)?.name ?? id;
const formatDate = (iso) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
const padTwo = (n) => String(n).padStart(2, "0");

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (ch) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  }[ch]));
}

/* ============ Shared Navbar & Mobile Menu ============ */
function initNavbar() {
  const menuToggle = document.getElementById("menuToggle");
  const mobileMenu = document.getElementById("mobileMenu");
  if (!menuToggle || !mobileMenu) return;

  function setMenuOpen(open) {
    mobileMenu.hidden = !open;
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
  }

  menuToggle.addEventListener("click", () => {
    setMenuOpen(mobileMenu.hidden);
  });

  mobileMenu.querySelectorAll("a").forEach((link) =>
    link.addEventListener("click", () => setMenuOpen(false))
  );

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !mobileMenu.hidden) {
      setMenuOpen(false);
      menuToggle.focus();
    }
  });
}

/* ============ Light-Table Lightbox ============ */
function createLightboxController() {
  const lightbox = document.getElementById("lightbox");
  const lbImg = document.getElementById("lbImg");
  const lbCaption = document.getElementById("lbCaption");
  const lbTag = document.getElementById("lbTag");
  const lbCounter = document.getElementById("lbCounter");
  const lbClose = document.getElementById("lbClose");
  const lbPrev = document.getElementById("lbPrev");
  const lbNext = document.getElementById("lbNext");

  if (!lightbox || !lbImg || !lbCaption || !lbTag || !lbCounter || !lbClose || !lbPrev || !lbNext) {
    return { openWith: () => {} };
  }

  const lbButtons = [lbClose, lbPrev, lbNext];
  let lbItems = [];
  let lbIndex = 0;
  let lastFocus = null;

  function showLightbox(i) {
    if (!lbItems.length) return;
    lbIndex = (i + lbItems.length) % lbItems.length;
    const item = lbItems[lbIndex];
    lbImg.src = item.img;
    lbImg.alt = item.alt || item.title;
    lbTag.textContent = labelFor(item.category);
    lbCounter.textContent = `${padTwo(lbIndex + 1)} / ${padTwo(lbItems.length)}`;
    lbCaption.textContent = item.date ? `${item.title} · ${formatDate(item.date)}` : item.title;
  }

  function openWith(items, index) {
    if (!items.length) return;
    lbItems = items;
    lastFocus = document.activeElement;
    showLightbox(index);
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    lbButtons[0].focus();
  }

  function closeLightbox() {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    lastFocus?.focus();
  }

  lbClose.addEventListener("click", closeLightbox);
  lbPrev.addEventListener("click", () => showLightbox(lbIndex - 1));
  lbNext.addEventListener("click", () => showLightbox(lbIndex + 1));

  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener("keydown", (e) => {
    if (!lightbox.classList.contains("open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") showLightbox(lbIndex - 1);
    if (e.key === "ArrowRight") showLightbox(lbIndex + 1);
    if (e.key === "Tab") {
      const first = lbButtons[0];
      const last = lbButtons[lbButtons.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  return { openWith };
}

/* ============ Events Tile Grid & Sort Bar ============ */
function initGallery(lightboxCtrl) {
  const galleryGrid = document.getElementById("galleryGrid");
  const chips = document.querySelectorAll(".chip");
  const sortTimeSelect = document.getElementById("sortTime");
  const resultCount = document.getElementById("resultCount");

  if (!galleryGrid || !resultCount) return null;

  const allowedCategories = new Set(["all", "cultural", "sports", "technical", "events"]);
  const urlCategory = new URLSearchParams(window.location.search).get("category");
  let activeFilter = urlCategory && allowedCategories.has(urlCategory) ? urlCategory : "all";
  let sortOrder = sortTimeSelect ? sortTimeSelect.value : "newest";
  let visibleAlbums = albums;

  chips.forEach((chip) => {
    chip.setAttribute("aria-pressed", String(chip.dataset.filter === activeFilter));
  });

  function renderGallery() {
    visibleAlbums = albums
      .filter((a) => activeFilter === "all" || a.category === activeFilter)
      .sort((a, b) =>
        sortOrder === "oldest"
          ? a.date.localeCompare(b.date)
          : b.date.localeCompare(a.date)
      );

    const scopeLabel = activeFilter === "all" ? "all divisions" : labelFor(activeFilter);
    resultCount.textContent = `Showing ${visibleAlbums.length} of ${albums.length} events · ${scopeLabel}`;

    if (!visibleAlbums.length) {
      galleryGrid.innerHTML = `
        <div class="empty">
          <p>No campus events match your current filter.</p>
          <button type="button" class="btn btn-silver" id="emptyResetBtn">Reset filters</button>
        </div>`;
      document.getElementById("emptyResetBtn")?.addEventListener("click", resetFilters);
      return;
    }

    galleryGrid.innerHTML = visibleAlbums
      .map(
        (a, i) => `
        <article class="album">
          <button type="button" class="album-thumb-btn" data-index="${i}" aria-label="Open ${escapeHtml(a.title)} in photo viewer">
            <img src="${a.img}" alt="${escapeHtml(a.alt || a.title)}" loading="lazy">
            <span class="album-open-pill" aria-hidden="true">INSPECT &nearr;</span>
          </button>
          <div class="album-body">
            <div class="album-meta">
              <span class="tag tag-${a.category}">${escapeHtml(labelFor(a.category))}</span>
              <time datetime="${a.date}">${formatDate(a.date)}</time>
            </div>
            <h3>${escapeHtml(a.title)}</h3>
            <div class="album-foot">
              <span>${a.photos} photos</span>
              <span>Archive ID #CC-${padTwo(i + 1)}</span>
            </div>
          </div>
        </article>`
      )
      .join("");
  }

  function setFilter(id) {
    activeFilter = id;
    chips.forEach((chip) => {
      chip.setAttribute("aria-pressed", String(chip.dataset.filter === id));
    });
    renderGallery();
  }

  function resetFilters() {
    if (sortTimeSelect) {
      sortTimeSelect.value = "newest";
      sortOrder = "newest";
    }
    setFilter("all");
  }

  chips.forEach((chip) =>
    chip.addEventListener("click", () => setFilter(chip.dataset.filter))
  );
  sortTimeSelect?.addEventListener("change", () => {
    sortOrder = sortTimeSelect.value;
    renderGallery();
  });

  galleryGrid.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-index]");
    if (!btn) return;
    lightboxCtrl.openWith(visibleAlbums, Number(btn.dataset.index));
  });

  renderGallery();
  return { setFilter };
}

/* ============ Server-Rendered Gallery Lightbox ============ */
function initUploadedGalleryLightbox(lightboxCtrl) {
  const grid = document.getElementById("uploadedGalleryGrid");
  if (!grid) return;

  const buttons = Array.from(grid.querySelectorAll("button[data-lb-src]"));
  if (!buttons.length) return;

  const items = buttons.map((btn) => ({
    img: btn.dataset.lbSrc,
    title: btn.dataset.lbCaption || "Untitled Memory",
    alt: btn.dataset.lbCaption || "Campus Memory",
    category: btn.dataset.lbTag || "Archive",
    date: "",
  }));

  grid.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-index]");
    if (!btn) return;
    lightboxCtrl.openWith(items, Number(btn.dataset.index));
  });
}

/* ============ Server-Rendered User Menu Dropdown ============ */
function initAuth() {
  const authSlot = document.getElementById("authSlot");
  const userMenuBtn = document.getElementById("userMenuBtn");
  const userMenu = document.getElementById("userMenu");
  if (!authSlot || !userMenuBtn || !userMenu) return;

  userMenuBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    const willOpen = userMenu.hidden;
    userMenu.hidden = !willOpen;
    userMenuBtn.setAttribute("aria-expanded", String(willOpen));
  });

  document.addEventListener("click", (e) => {
    if (!userMenu.hidden && !authSlot.contains(e.target)) {
      userMenu.hidden = true;
      userMenuBtn.setAttribute("aria-expanded", "false");
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !userMenu.hidden) {
      userMenu.hidden = true;
      userMenuBtn.setAttribute("aria-expanded", "false");
      userMenuBtn.focus();
    }
  });
}

/* ============ Toast Notification ============ */
function showToast(msg) {
  let toast = document.getElementById("toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "toast";
    toast.className = "toast";
    toast.setAttribute("role", "status");
    toast.setAttribute("aria-live", "polite");
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 3600);
}

/* ============ Single Staggered Entrance Animation ============ */
function initReveal() {
  const revealEls = document.querySelectorAll(".reveal");
  if (!revealEls.length) return;
  if (prefersReducedMotion() || !("IntersectionObserver" in window)) {
    revealEls.forEach((el) => el.classList.add("visible"));
    return;
  }
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.02, rootMargin: "0px 0px 40px 0px" }
  );
  revealEls.forEach((el) => observer.observe(el));
}

/* ============ Initialize Current Page ============ */
initNavbar();
initAuth();
const lightboxCtrl = createLightboxController();
initGallery(lightboxCtrl);
initUploadedGalleryLightbox(lightboxCtrl);
initReveal();

const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}
