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
      img: "./img/cultural.png",
      alt: "Students performing choreography under colorful stage lights at the cultural fest",
    },
    {
      id: "sports",
      sector: "02",
      name: "Sports",
      desc: "Annual athletics meet, track finals & relays",
      count: 356,
      img: "./img/sports.png",
      alt: "College track athletes sprinting around the stadium curve during the annual sports meet",
    },
    {
      id: "technical",
      sector: "03",
      name: "Technical",
      desc: "24h hackathons, robotics builds & tech expos",
      count: 291,
      img: "./img/technical.png",
      alt: "Engineering students testing a custom robotics rover prototype in the campus lab",
    },
    {
      id: "events",
      sector: "04",
      name: "Other Events",
      desc: "Convocations, freshers' nights & club showcases",
      count: 214,
      img: "./img/events.png",
      alt: "Graduating college students tossing mortarboard caps in front of the main campus building",
    },
  ],

  heroPolaroids: [
    {
      caption: "Pro-Nite '26",
      tag: "Cultural",
      category: "cultural",
      date: "2026-11-15",
      pin: "coral",
      img: "./img/concert.jpg",
      alt: "Students cheering at the outdoor campus amphitheater night concert illuminated by violet and cyan beams",
    },
    {
      caption: "HackNex 24H",
      tag: "Technical",
      category: "technical",
      date: "2026-10-18",
      pin: "cyan",
      img: "./img/hackathon.jpg",
      alt: "Four students collaborating around glowing laptops during the 24-hour night hackathon",
    },
    {
      caption: "100m Finals",
      tag: "Sports",
      category: "sports",
      date: "2026-10-28",
      pin: "volt",
      img: "./img/sports.png",
      alt: "Varsity sprinters racing down the red stadium track in front of cheering spectators",
    },
    {
      caption: "Fest Night",
      tag: "Campus",
      category: "events",
      date: "2026-08-22",
      pin: "magenta",
      img: "./img/hero.png",
      alt: "Friends clapping and smiling beneath warm campus string lights during fest night",
    },
  ],

  albums: [
    {
      title: "Utsav 2026 — Annual Cultural Fest",
      category: "cultural",
      date: "2026-11-14",
      photos: 128,
      img: "./img/cultural.png",
      alt: "Vibrant group dance performance on the Utsav main stage",
    },
    {
      title: "HackNex 24-Hour Coding Marathon",
      category: "technical",
      date: "2026-10-18",
      photos: 84,
      img: "./img/hackathon.jpg",
      alt: "Student coders debugging together late at night during HackNex",
    },
    {
      title: "Pro-Nite Amphitheater Concert",
      category: "cultural",
      date: "2026-11-15",
      photos: 142,
      img: "./img/concert.jpg",
      alt: "Packed student crowd cheering during the live fest concert night",
    },
    {
      title: "Inter-College Athletics Meet",
      category: "sports",
      date: "2026-10-28",
      photos: 96,
      img: "./img/sports.png",
      alt: "Athletes competing in the inter-college track sprint final",
    },
    {
      title: "Robotics & Embedded Buildathon",
      category: "technical",
      date: "2026-09-12",
      photos: 63,
      img: "./img/technical.png",
      alt: "Students wiring microcontrollers and sensors on a lab workbench",
    },
    {
      title: "Class of 2026 Convocation",
      category: "events",
      date: "2026-05-20",
      photos: 152,
      img: "./img/events.png",
      alt: "Graduating seniors throwing caps into the air on the campus lawn",
    },
    {
      title: "Freshers' Welcome Carnival",
      category: "events",
      date: "2026-08-22",
      photos: 88,
      img: "./img/hero.png",
      alt: "New students enjoying live music under festival string lights",
    },
  ],

  highlights: [
    {
      caption: "Pro-Nite stage lasers",
      category: "cultural",
      date: "2026-11-15",
      img: "./img/concert.jpg",
      alt: "Electric purple and cyan spotlights shining over the amphitheater crowd",
    },
    {
      caption: "HackNex midnight build",
      category: "technical",
      date: "2026-10-18",
      img: "./img/hackathon.jpg",
      alt: "Team huddled around glowing laptops in the glass innovation atrium",
    },
    {
      caption: "Utsav main stage finale",
      category: "cultural",
      date: "2026-11-14",
      img: "./img/cultural.png",
      alt: "Dance troupe celebrating at the climax of Utsav cultural night",
    },
    {
      caption: "Track relay final stretch",
      category: "sports",
      date: "2026-10-28",
      img: "./img/sports.png",
      alt: "Sprinters pushing for the finish line at the athletics meet",
    },
    {
      caption: "Autonomous rover bench test",
      category: "technical",
      date: "2026-09-12",
      img: "./img/technical.png",
      alt: "Students testing LED indicators on their custom robotics chassis",
    },
    {
      caption: "Caps in the evening sky",
      category: "events",
      date: "2026-05-20",
      img: "./img/events.png",
      alt: "Graduating class celebrating their convocation on the lawn",
    },
  ],
};

/* ============ Utilities ============ */
const { categories, heroPolaroids, albums, highlights } = CAMPUS_CONNECT_DATA;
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

/* ============ Shared Navbar, Hover Glider, Click Ripple & Mobile Menu ============ */
function initNavbar() {
  const navList = document.querySelector(".nav-links");
  if (navList) {
    const links = Array.from(navList.querySelectorAll("a"));
    const activeLink = navList.querySelector('a[aria-current="page"]') || links[0];

    const glider = document.createElement("span");
    glider.className = "nav-glider";
    glider.setAttribute("aria-hidden", "true");
    navList.prepend(glider);

    function moveGliderTo(target) {
      if (!target) {
        glider.classList.remove("is-visible");
        return;
      }
      const listRect = navList.getBoundingClientRect();
      const targetRect = target.getBoundingClientRect();
      if (targetRect.width === 0) return;
      glider.style.width = `${targetRect.width}px`;
      glider.style.transform = `translate3d(${targetRect.left - listRect.left}px, 0, 0)`;
      glider.classList.add("is-visible");
    }

    if (activeLink) {
      requestAnimationFrame(() => moveGliderTo(activeLink));
    }

    links.forEach((link) => {
      link.addEventListener("mouseenter", () => moveGliderTo(link));
      link.addEventListener("focus", () => moveGliderTo(link));
      link.addEventListener("pointerdown", (e) => {
        const rect = link.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const ripple = document.createElement("span");
        ripple.className = "nav-ripple";
        ripple.style.width = `${size}px`;
        ripple.style.height = `${size}px`;
        ripple.style.left = `${e.clientX ? e.clientX - rect.left : rect.width / 2}px`;
        ripple.style.top = `${e.clientY ? e.clientY - rect.top : rect.height / 2}px`;
        link.appendChild(ripple);
        ripple.addEventListener("animationend", () => ripple.remove(), { once: true });
      });
    });

    navList.addEventListener("mouseleave", () => moveGliderTo(activeLink));
    window.addEventListener("resize", () => moveGliderTo(activeLink));
  }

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

/* ============ Hero Stats & Cork Board Polaroid Stack ============ */
function initHero(lightboxCtrl) {
  const heroStats = document.getElementById("heroStats");
  if (heroStats) {
    const totalPhotos = categories.reduce((sum, cat) => sum + cat.count, 0);
    heroStats.innerHTML = `
      <div class="stat-plate">
        <dt>Archived Photos</dt>
        <dd>${totalPhotos.toLocaleString("en-IN")}+</dd>
      </div>
      <div class="stat-plate">
        <dt>Event Divisions</dt>
        <dd>${padTwo(categories.length)}</dd>
      </div>
      <div class="stat-plate">
        <dt>Live Albums</dt>
        <dd>${padTwo(albums.length)}</dd>
      </div>
    `;
  }

  const polaroidStack = document.getElementById("polaroidStack");
  const polaroidCounter = document.getElementById("polaroidCounter");
  const shuffleBtn = document.getElementById("shufflePolaroids");
  const inspectBtn = document.getElementById("inspectFrontPolaroid");

  if (!polaroidStack || !polaroidCounter || !shuffleBtn || !inspectBtn) return;

  let frontPolaroidIndex = 0;

  function updatePolaroidPositions() {
    const cards = polaroidStack.querySelectorAll(".polaroid");
    const count = cards.length;
    cards.forEach((card, i) => {
      const pos = (i - frontPolaroidIndex + count) % count;
      card.classList.remove("pos-0", "pos-1", "pos-2", "pos-3");
      card.classList.add(`pos-${pos}`);
    });
    polaroidCounter.textContent = `SNAP ${padTwo(frontPolaroidIndex + 1)} / ${padTwo(count)}`;
  }

  function renderPolaroidStack() {
    polaroidStack.innerHTML = heroPolaroids
      .map(
        (p, i) => `
        <figure class="polaroid" data-index="${i}" data-pin="${p.pin}">
          <button type="button" class="polaroid-btn" aria-label="View polaroid: ${escapeHtml(p.caption)} (${escapeHtml(p.tag)})">
            <img src="${p.img}" alt="${escapeHtml(p.alt)}">
          </button>
          <figcaption>
            <span>${escapeHtml(p.caption)}</span>
            <span class="polaroid-tag">${escapeHtml(p.tag)}</span>
          </figcaption>
        </figure>`
      )
      .join("");
    updatePolaroidPositions();
  }

  function cyclePolaroid(step = 1) {
    frontPolaroidIndex = (frontPolaroidIndex + step + heroPolaroids.length) % heroPolaroids.length;
    updatePolaroidPositions();
  }

  const polaroidLightboxItems = heroPolaroids.map((p) => ({
    title: p.caption,
    category: p.category,
    date: p.date,
    img: p.img,
    alt: p.alt,
  }));

  polaroidStack.addEventListener("click", (e) => {
    const card = e.target.closest(".polaroid");
    if (!card) return;
    const idx = Number(card.dataset.index);
    if (idx === frontPolaroidIndex) {
      lightboxCtrl.openWith(polaroidLightboxItems, idx);
    } else {
      frontPolaroidIndex = idx;
      updatePolaroidPositions();
    }
  });

  shuffleBtn.addEventListener("click", () => cyclePolaroid(1));
  inspectBtn.addEventListener("click", () => {
    lightboxCtrl.openWith(polaroidLightboxItems, frontPolaroidIndex);
  });

  renderPolaroidStack();
}

/* ============ Search + Toggle-Key Filter + Recent Events Gallery ============ */
function initGallery(lightboxCtrl) {
  const galleryGrid = document.getElementById("galleryGrid");
  const searchInput = document.getElementById("search");
  const searchClear = document.getElementById("searchClear");
  const chips = document.querySelectorAll(".chip");
  const viewAllLink = document.getElementById("viewAllLink");
  const resultCount = document.getElementById("resultCount");

  if (!galleryGrid || !searchInput || !searchClear || !viewAllLink || !resultCount) return null;

  let activeFilter = "all";
  let visibleAlbums = albums;

  function renderGallery() {
    const q = searchInput.value.trim().toLowerCase();
    searchClear.hidden = q.length === 0;

    visibleAlbums = albums.filter((a) => {
      const matchCat = activeFilter === "all" || a.category === activeFilter;
      const haystack = `${a.title} ${labelFor(a.category)} ${a.date.slice(0, 4)}`.toLowerCase();
      return matchCat && haystack.includes(q);
    });

    const scopeLabel = activeFilter === "all" ? "all divisions" : labelFor(activeFilter);
    resultCount.textContent = `Showing ${visibleAlbums.length} of ${albums.length} albums · ${scopeLabel}`;

    if (!visibleAlbums.length) {
      galleryGrid.innerHTML = `
        <div class="empty">
          <p>No campus albums match your current search or category filter.</p>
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
    searchInput.value = "";
    setFilter("all");
  }

  chips.forEach((chip) =>
    chip.addEventListener("click", () => setFilter(chip.dataset.filter))
  );
  searchInput.addEventListener("input", renderGallery);
  searchClear.addEventListener("click", () => {
    searchInput.value = "";
    renderGallery();
    searchInput.focus();
  });
  viewAllLink.addEventListener("click", resetFilters);

  galleryGrid.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-index]");
    if (!btn) return;
    lightboxCtrl.openWith(visibleAlbums, Number(btn.dataset.index));
  });

  renderGallery();
  return { setFilter };
}

/* ============ Shared Login Button / Top-Right User Logo ============ */
const AUTH_STORAGE_KEY = "campusConnectUser";

function getStoredUser() {
  try {
    const raw = localStorage.getItem(AUTH_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed && parsed.name ? parsed : null;
  } catch {
    return null;
  }
}

function saveStoredUser(user) {
  try {
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user));
  } catch {
    // Ignore storage quota/private mode failures
  }
}

function clearStoredUser() {
  try {
    localStorage.removeItem(AUTH_STORAGE_KEY);
  } catch {
    // Ignore storage failures
  }
}

function initAuth() {
  const authSlot = document.getElementById("authSlot");
  const loginPageForm = document.getElementById("loginPageForm");
  const loginSignedIn = document.getElementById("loginSignedIn");
  const isLoginPage = window.location.pathname.endsWith("/login.html");

  function renderLoginPageState(user) {
    if (!loginPageForm || !loginSignedIn) return;
    const signedName = document.getElementById("loginSignedName");
    const signedRoll = document.getElementById("loginSignedRoll");
    if (user) {
      loginPageForm.hidden = true;
      loginSignedIn.hidden = false;
      if (signedName) signedName.textContent = user.name;
      if (signedRoll) signedRoll.textContent = user.roll || "Campus Member";
    } else {
      loginPageForm.hidden = false;
      loginSignedIn.hidden = true;
    }
  }

  function renderAuthSlot() {
    if (!authSlot) return;
    const user = getStoredUser();
    renderLoginPageState(user);

    if (!user) {
      const currentAttr = isLoginPage ? ' aria-current="page"' : "";
      authSlot.innerHTML = `<a href="./login.html" class="btn btn-silver nav-login" id="loginBtn"${currentAttr}>Login</a>`;
      return;
    }

    const safeName = escapeHtml(user.name);
    const safeRoll = escapeHtml(user.roll || "Campus Member");
    authSlot.innerHTML = `
      <button
        type="button"
        class="user-logo-btn"
        id="userMenuBtn"
        aria-label="Account menu for ${safeName}"
        aria-expanded="false"
        aria-controls="userMenu"
        title="${safeName}"
      >
        <span class="user-avatar" aria-hidden="true">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
          <span class="user-online-dot"></span>
        </span>
      </button>
      <div class="user-menu" id="userMenu" hidden>
        <div class="user-menu-head">
          <span class="user-avatar" aria-hidden="true">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
          </span>
          <div class="user-menu-meta">
            <div class="user-menu-name">${safeName}</div>
            <div class="user-menu-id">${safeRoll}</div>
          </div>
        </div>
        <div class="user-menu-actions">
          <a href="./upload.html" class="user-menu-link">Upload Photos</a>
          <button type="button" class="user-logout-btn" id="logoutBtn">Log out</button>
        </div>
      </div>
    `;

    const userMenuBtn = document.getElementById("userMenuBtn");
    const userMenu = document.getElementById("userMenu");
    const logoutBtn = document.getElementById("logoutBtn");

    userMenuBtn?.addEventListener("click", (e) => {
      e.stopPropagation();
      const willOpen = userMenu.hidden;
      userMenu.hidden = !willOpen;
      userMenuBtn.setAttribute("aria-expanded", String(willOpen));
    });

    logoutBtn?.addEventListener("click", () => {
      clearStoredUser();
      renderAuthSlot();
      showToast("Logged out of Campus Connect.");
      document.getElementById("loginBtn")?.focus();
    });
  }

  if (loginPageForm) {
    const authName = document.getElementById("authName");
    const authRoll = document.getElementById("authRoll");
    const authError = document.getElementById("authError");
    const authDemoBtn = document.getElementById("authDemoBtn");
    const loginPageLogout = document.getElementById("loginPageLogout");

    function completeLogin(name, roll) {
      saveStoredUser({ name, roll });
      renderAuthSlot();
      window.location.href = "./index.html";
    }

    loginPageForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = authName?.value.trim() || "";
      const roll = authRoll?.value.trim() || "";
      if (!name || !roll) {
        if (authError) {
          authError.textContent = "Please enter both your name and roll number or campus email.";
        }
        (!name ? authName : authRoll)?.focus();
        return;
      }
      completeLogin(name, roll);
    });

    authDemoBtn?.addEventListener("click", () => {
      completeLogin("Aarav Sharma", "24CSE042");
    });

    loginPageLogout?.addEventListener("click", () => {
      clearStoredUser();
      renderAuthSlot();
      showToast("Logged out of Campus Connect.");
      authName?.focus();
    });
  }

  document.addEventListener("click", (e) => {
    const userMenu = document.getElementById("userMenu");
    const userMenuBtn = document.getElementById("userMenuBtn");
    if (userMenu && !userMenu.hidden && authSlot && !authSlot.contains(e.target)) {
      userMenu.hidden = true;
      userMenuBtn?.setAttribute("aria-expanded", "false");
    }
  });

  document.addEventListener("keydown", (e) => {
    const userMenu = document.getElementById("userMenu");
    const userMenuBtn = document.getElementById("userMenuBtn");
    if (e.key === "Escape" && userMenu && !userMenu.hidden) {
      userMenu.hidden = true;
      userMenuBtn?.setAttribute("aria-expanded", "false");
      userMenuBtn?.focus();
    }
  });

  window.addEventListener("storage", (e) => {
    if (e.key === AUTH_STORAGE_KEY) renderAuthSlot();
  });

  renderAuthSlot();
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
initHero(lightboxCtrl);
initGallery(lightboxCtrl);
initReveal();

const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}
