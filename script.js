/* ==========================================================================
   Campus Connect — Mock Data & Interactive Scrapbook Logic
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

/* ============ Navbar & Mobile Menu ============ */
const menuToggle = document.getElementById("menuToggle");
const mobileMenu = document.getElementById("mobileMenu");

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

/* ============ Hero Stats & Cork Board Polaroid Stack ============ */
const heroStats = document.getElementById("heroStats");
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

const polaroidStack = document.getElementById("polaroidStack");
const polaroidCounter = document.getElementById("polaroidCounter");
const shuffleBtn = document.getElementById("shufflePolaroids");
const inspectBtn = document.getElementById("inspectFrontPolaroid");
let frontPolaroidIndex = 0;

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

function cyclePolaroid(step = 1) {
  frontPolaroidIndex = (frontPolaroidIndex + step + heroPolaroids.length) % heroPolaroids.length;
  updatePolaroidPositions();
}

polaroidStack.addEventListener("click", (e) => {
  const card = e.target.closest(".polaroid");
  if (!card) return;
  const idx = Number(card.dataset.index);
  if (idx === frontPolaroidIndex) {
    openLightboxWith(
      heroPolaroids.map((p) => ({
        title: p.caption,
        category: p.category,
        date: p.date,
        img: p.img,
        alt: p.alt,
      })),
      idx
    );
  } else {
    frontPolaroidIndex = idx;
    updatePolaroidPositions();
  }
});

shuffleBtn.addEventListener("click", () => cyclePolaroid(1));
inspectBtn.addEventListener("click", () => {
  openLightboxWith(
    heroPolaroids.map((p) => ({
      title: p.caption,
      category: p.category,
      date: p.date,
      img: p.img,
      alt: p.alt,
    })),
    frontPolaroidIndex
  );
});

renderPolaroidStack();

/* ============ Category Grid ============ */
const categoryGrid = document.getElementById("categoryGrid");
categoryGrid.innerHTML = categories
  .map(
    (c, i) => `
    <a href="#gallery" class="category-card reveal" style="--stagger:${i * 85}ms" data-category="${c.id}">
      <span class="category-tab">SECTOR // ${c.sector}</span>
      <span class="category-ticks" aria-hidden="true"></span>
      <img src="${c.img}" alt="${escapeHtml(c.alt)}" loading="lazy">
      <div class="category-body">
        <h3>${escapeHtml(c.name)}</h3>
        <p>${escapeHtml(c.desc)}</p>
        <div class="category-foot">
          <span class="count">${c.count} photos</span>
          <span class="cat-go" aria-hidden="true">Browse &rarr;</span>
        </div>
      </div>
    </a>`
  )
  .join("");

categoryGrid.addEventListener("click", (e) => {
  const card = e.target.closest("[data-category]");
  if (!card) return;
  setFilter(card.dataset.category);
});

/* ============ Search + Toggle-Key Filter + Stitched Gallery ============ */
const galleryGrid = document.getElementById("galleryGrid");
const searchInput = document.getElementById("search");
const searchClear = document.getElementById("searchClear");
const chips = document.querySelectorAll(".chip");
const viewAllLink = document.getElementById("viewAllLink");
const resultCount = document.getElementById("resultCount");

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
    document.getElementById("emptyResetBtn").addEventListener("click", resetFilters);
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

document.querySelectorAll("[data-filter-jump]").forEach((link) => {
  link.addEventListener("click", () => {
    setFilter(link.dataset.filterJump);
  });
});

renderGallery();

/* ============ Light-Table Lightbox ============ */
const lightbox = document.getElementById("lightbox");
const lbImg = document.getElementById("lbImg");
const lbCaption = document.getElementById("lbCaption");
const lbTag = document.getElementById("lbTag");
const lbCounter = document.getElementById("lbCounter");
const lbButtons = [
  document.getElementById("lbClose"),
  document.getElementById("lbPrev"),
  document.getElementById("lbNext"),
];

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

function openLightboxWith(items, index) {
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

galleryGrid.addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-index]");
  if (!btn) return;
  openLightboxWith(visibleAlbums, Number(btn.dataset.index));
});

document.getElementById("lbClose").addEventListener("click", closeLightbox);
document.getElementById("lbPrev").addEventListener("click", () => showLightbox(lbIndex - 1));
document.getElementById("lbNext").addEventListener("click", () => showLightbox(lbIndex + 1));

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

/* ============ Highlights Wooden Shelf Carousel ============ */
const carousel = document.getElementById("carousel");
const carouselDots = document.getElementById("carouselDots");

carousel.innerHTML = highlights
  .map(
    (h, i) => `
    <figure>
      <button type="button" class="carousel-btn" data-highlight="${i}" aria-label="Open highlight: ${escapeHtml(h.caption)}">
        <img src="${h.img}" alt="${escapeHtml(h.alt)}" loading="lazy">
      </button>
      <figcaption>
        <span>${escapeHtml(h.caption)}</span>
        <span class="carousel-tag">${escapeHtml(labelFor(h.category))}</span>
      </figcaption>
    </figure>`
  )
  .join("");

carouselDots.innerHTML = highlights
  .map(
    (h, i) =>
      `<button type="button" class="carousel-dot" data-slide="${i}" aria-label="Jump to highlight ${i + 1}: ${escapeHtml(h.caption)}" aria-current="${i === 0 ? "true" : "false"}"></button>`
  )
  .join("");

const dotButtons = carouselDots.querySelectorAll(".carousel-dot");

function scrollCarousel(dir) {
  carousel.scrollBy({
    left: dir * carousel.clientWidth * 0.78,
    behavior: prefersReducedMotion() ? "auto" : "smooth",
  });
}

function updateActiveDot() {
  const figures = carousel.querySelectorAll("figure");
  if (!figures.length) return;
  const scrollLeft = carousel.scrollLeft;
  let closestIdx = 0;
  let minDiff = Infinity;
  figures.forEach((fig, idx) => {
    const diff = Math.abs(fig.offsetLeft - scrollLeft);
    if (diff < minDiff) {
      minDiff = diff;
      closestIdx = idx;
    }
  });
  dotButtons.forEach((dot, idx) => {
    dot.setAttribute("aria-current", String(idx === closestIdx));
  });
}

document.getElementById("carPrev").addEventListener("click", () => scrollCarousel(-1));
document.getElementById("carNext").addEventListener("click", () => scrollCarousel(1));

carousel.addEventListener("scroll", updateActiveDot, { passive: true });
carousel.addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft") {
    e.preventDefault();
    scrollCarousel(-1);
  } else if (e.key === "ArrowRight") {
    e.preventDefault();
    scrollCarousel(1);
  }
});

carousel.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-highlight]");
  if (!btn) return;
  openLightboxWith(
    highlights.map((h) => ({
      title: h.caption,
      category: h.category,
      date: h.date,
      img: h.img,
      alt: h.alt,
    })),
    Number(btn.dataset.highlight)
  );
});

carouselDots.addEventListener("click", (e) => {
  const dot = e.target.closest("[data-slide]");
  if (!dot) return;
  const targetFig = carousel.querySelectorAll("figure")[Number(dot.dataset.slide)];
  if (!targetFig) return;
  carousel.scrollTo({
    left: targetFig.offsetLeft,
    behavior: prefersReducedMotion() ? "auto" : "smooth",
  });
});

/* ============ Student Upload Form (Clipboard Drag & Drop + Validation) ============ */
const dropzone = document.getElementById("dropzone");
const fileInput = document.getElementById("fileInput");
const previews = document.getElementById("previews");
const form = document.getElementById("uploadForm");
const fileError = document.getElementById("fileError");
const captionInput = document.getElementById("caption");
const captionCount = document.getElementById("captionCount");

const MAX_FILES = 10;
const MAX_SIZE = 5 * 1024 * 1024;
let files = [];

const dateField = document.getElementById("dateField");
const dateInput = document.getElementById("date");
const dateToggle = document.getElementById("dateToggle");
const datePopover = document.getElementById("datePopover");
const dpTitle = document.getElementById("dpTitle");
const dpDays = document.getElementById("dpDays");
const dpPrev = document.getElementById("dpPrev");
const dpNext = document.getElementById("dpNext");
const dpToday = document.getElementById("dpToday");
const dpClear = document.getElementById("dpClear");

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

const today = new Date();
let dpViewYear = today.getFullYear();
let dpViewMonth = today.getMonth();
let selectedDate = null;

function formatDateInput(dateObj) {
  return `${padTwo(dateObj.getDate())}/${padTwo(dateObj.getMonth() + 1)}/${dateObj.getFullYear()}`;
}

function parseUserDate(raw) {
  const value = raw.trim();
  if (!value) return null;

  let year, month, day;
  let match = /^(\d{2})[\/-](\d{2})[\/-](\d{4})$/.exec(value);
  if (match) {
    day = Number(match[1]);
    month = Number(match[2]);
    year = Number(match[3]);
  } else {
    match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
    if (!match) return null;
    year = Number(match[1]);
    month = Number(match[2]);
    day = Number(match[3]);
  }

  if (month < 1 || month > 12 || year < 1950 || year > 2100) return null;
  const candidate = new Date(year, month - 1, day);
  if (
    candidate.getFullYear() !== year ||
    candidate.getMonth() !== month - 1 ||
    candidate.getDate() !== day
  ) {
    return null;
  }
  return candidate;
}

function isSameDay(a, b) {
  return Boolean(
    a && b &&
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

function renderDateCalendar() {
  dpTitle.textContent = `${MONTHS[dpViewMonth]} ${dpViewYear}`;
  const firstDayOfMonth = new Date(dpViewYear, dpViewMonth, 1).getDay();
  const daysInMonth = new Date(dpViewYear, dpViewMonth + 1, 0).getDate();
  const prevMonthDays = new Date(dpViewYear, dpViewMonth, 0).getDate();

  const cells = [];
  for (let i = firstDayOfMonth - 1; i >= 0; i--) {
    const dayNum = prevMonthDays - i;
    const cellDate = new Date(dpViewYear, dpViewMonth - 1, dayNum);
    cells.push({ dayNum, cellDate, outside: true });
  }
  for (let d = 1; d <= daysInMonth; d++) {
    const cellDate = new Date(dpViewYear, dpViewMonth, d);
    cells.push({ dayNum: d, cellDate, outside: false });
  }
  const trailing = (7 - (cells.length % 7)) % 7;
  for (let t = 1; t <= trailing; t++) {
    const cellDate = new Date(dpViewYear, dpViewMonth + 1, t);
    cells.push({ dayNum: t, cellDate, outside: true });
  }

  dpDays.innerHTML = cells
    .map(({ dayNum, cellDate, outside }) => {
      const classes = ["dp-day"];
      if (outside) classes.push("is-outside");
      if (isSameDay(cellDate, today)) classes.push("is-today");
      if (isSameDay(cellDate, selectedDate)) classes.push("is-selected");
      const iso = `${cellDate.getFullYear()}-${padTwo(cellDate.getMonth() + 1)}-${padTwo(cellDate.getDate())}`;
      return `<button type="button" class="${classes.join(" ")}" data-date="${iso}" aria-label="${formatDate(iso)}">${dayNum}</button>`;
    })
    .join("");
}

function setDatePopoverOpen(open) {
  datePopover.hidden = !open;
  dateInput.setAttribute("aria-expanded", String(open));
  dateToggle.setAttribute("aria-expanded", String(open));
  if (open) {
    const parsed = parseUserDate(dateInput.value);
    if (parsed) {
      selectedDate = parsed;
      dpViewYear = parsed.getFullYear();
      dpViewMonth = parsed.getMonth();
    }
    renderDateCalendar();
  }
}

dateInput.addEventListener("click", () => setDatePopoverOpen(true));
dateToggle.addEventListener("click", () => setDatePopoverOpen(datePopover.hidden));

dpPrev.addEventListener("click", () => {
  dpViewMonth -= 1;
  if (dpViewMonth < 0) {
    dpViewMonth = 11;
    dpViewYear -= 1;
  }
  renderDateCalendar();
});

dpNext.addEventListener("click", () => {
  dpViewMonth += 1;
  if (dpViewMonth > 11) {
    dpViewMonth = 0;
    dpViewYear += 1;
  }
  renderDateCalendar();
});

dpDays.addEventListener("click", (e) => {
  const dayBtn = e.target.closest("[data-date]");
  if (!dayBtn) return;
  const picked = parseUserDate(dayBtn.dataset.date);
  if (!picked) return;
  selectedDate = picked;
  dateInput.value = formatDateInput(picked);
  validateSingleField(requiredFields.find((f) => f.el === dateInput));
  setDatePopoverOpen(false);
  dateInput.focus();
});

dpToday.addEventListener("click", () => {
  selectedDate = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  dpViewYear = selectedDate.getFullYear();
  dpViewMonth = selectedDate.getMonth();
  dateInput.value = formatDateInput(selectedDate);
  validateSingleField(requiredFields.find((f) => f.el === dateInput));
  setDatePopoverOpen(false);
  dateInput.focus();
});

dpClear.addEventListener("click", () => {
  selectedDate = null;
  dateInput.value = "";
  renderDateCalendar();
  dateInput.focus();
});

document.addEventListener("click", (e) => {
  if (!datePopover.hidden && !dateField.contains(e.target)) {
    setDatePopoverOpen(false);
  }
});

dateField.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !datePopover.hidden) {
    e.stopPropagation();
    setDatePopoverOpen(false);
    dateToggle.focus();
  }
});

const requiredFields = [
  { el: document.getElementById("name"), err: document.getElementById("nameError"), msg: "Please enter your name." },
  { el: document.getElementById("roll"), err: document.getElementById("rollError"), msg: "Please enter your roll number." },
  { el: document.getElementById("event"), err: document.getElementById("eventError"), msg: "Please enter the event name." },
  { el: document.getElementById("category"), err: document.getElementById("categoryError"), msg: "Please select an event category." },
  {
    el: dateInput,
    err: document.getElementById("dateError"),
    msg: "Please pick or enter a valid date (DD/MM/YYYY).",
    validate: (val) => Boolean(parseUserDate(val)),
  },
];

function validateSingleField(field) {
  const val = field.el.value.trim();
  const valid = field.validate ? field.validate(val) : Boolean(val);
  field.el.classList.toggle("is-invalid", !valid);
  field.el.setAttribute("aria-invalid", String(!valid));
  field.err.textContent = valid ? "" : field.msg;
  return valid;
}

requiredFields.forEach((field) => {
  const eventType = field.el.tagName === "SELECT" ? "change" : "input";
  field.el.addEventListener(eventType, () => {
    if (field.el === dateInput) {
      const parsed = parseUserDate(dateInput.value);
      if (parsed) {
        selectedDate = parsed;
        dpViewYear = parsed.getFullYear();
        dpViewMonth = parsed.getMonth();
        if (!datePopover.hidden) renderDateCalendar();
      }
    }
    if (field.el.classList.contains("is-invalid")) {
      validateSingleField(field);
    }
  });
});

captionInput.addEventListener("input", () => {
  captionCount.textContent = `${captionInput.value.length} / 200`;
});

function addFiles(list) {
  fileError.textContent = "";
  for (const f of list) {
    if (!f.type.startsWith("image/")) {
      fileError.textContent = `"${f.name}" is not a supported image file.`;
      continue;
    }
    if (f.size > MAX_SIZE) {
      fileError.textContent = `"${f.name}" exceeds the 5 MB file size limit.`;
      continue;
    }
    if (files.length >= MAX_FILES) {
      fileError.textContent = `Maximum ${MAX_FILES} photos allowed per submission.`;
      break;
    }
    const alreadyAdded = files.some((item) => item.file.name === f.name && item.file.size === f.size);
    if (!alreadyAdded) {
      files.push({ file: f, url: URL.createObjectURL(f) });
    }
  }
  renderPreviews();
}

function renderPreviews() {
  previews.innerHTML = files
    .map(
      (f, i) => `
      <div class="preview">
        <img src="${f.url}" alt="Preview of ${escapeHtml(f.file.name)}">
        <button type="button" data-remove="${i}" aria-label="Remove ${escapeHtml(f.file.name)}">&times;</button>
      </div>`
    )
    .join("");
}

previews.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-remove]");
  if (!btn) return;
  const [removed] = files.splice(Number(btn.dataset.remove), 1);
  URL.revokeObjectURL(removed.url);
  fileError.textContent = "";
  renderPreviews();
});

dropzone.addEventListener("click", () => fileInput.click());
dropzone.addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    fileInput.click();
  }
});

fileInput.addEventListener("change", () => {
  addFiles(fileInput.files);
  fileInput.value = "";
});

["dragenter", "dragover"].forEach((ev) =>
  dropzone.addEventListener(ev, (e) => {
    e.preventDefault();
    dropzone.classList.add("dragover");
  })
);

["dragleave", "drop"].forEach((ev) =>
  dropzone.addEventListener(ev, (e) => {
    e.preventDefault();
    dropzone.classList.remove("dragover");
  })
);

dropzone.addEventListener("drop", (e) => {
  if (e.dataTransfer?.files) {
    addFiles(e.dataTransfer.files);
  }
});

form.addEventListener("submit", (e) => {
  e.preventDefault();
  let firstInvalid = null;

  if (!files.length) {
    fileError.textContent = "Please attach at least one event photo before submitting.";
    firstInvalid = dropzone;
  } else {
    fileError.textContent = "";
  }

  for (const field of requiredFields) {
    const valid = validateSingleField(field);
    if (!valid && !firstInvalid) {
      firstInvalid = field.el;
    }
  }

  if (firstInvalid) {
    firstInvalid.focus();
    return;
  }

  const submittedCount = files.length;
  const eventName = document.getElementById("event").value.trim();
  showToast(`${submittedCount} photo${submittedCount > 1 ? "s" : ""} for "${eventName}" queued for NexDevs review!`);

  files.forEach((f) => URL.revokeObjectURL(f.url));
  files = [];
  selectedDate = null;
  setDatePopoverOpen(false);
  renderPreviews();
  form.reset();
  captionCount.textContent = "0 / 200";
  requiredFields.forEach((field) => {
    field.el.classList.remove("is-invalid");
    field.el.removeAttribute("aria-invalid");
    field.err.textContent = "";
  });
});

/* ============ Toast Notification ============ */
const toast = document.getElementById("toast");
let toastTimer;

function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 3600);
}

/* ============ Single Staggered Entrance Animation ============ */
const revealEls = document.querySelectorAll(".reveal");
if (prefersReducedMotion() || !("IntersectionObserver" in window)) {
  revealEls.forEach((el) => el.classList.add("visible"));
} else {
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

document.getElementById("year").textContent = String(new Date().getFullYear());
