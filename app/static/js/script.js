/* ==========================================================================
   Campus Connect — Modular Multi-Page Interactive Logic
   Pure Vanilla JS · Zero Dependencies · Team NexDevs
   ========================================================================== */

const padTwo = (n) => String(n).padStart(2, "0");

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
    setMenuOpen(mobileMenu.hidden);p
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
    lbTag.textContent = item.category;
    lbCounter.textContent = `${padTwo(lbIndex + 1)} / ${padTwo(lbItems.length)}`;
    lbCaption.textContent = item.title;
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

/* ============ Initialize Current Page ============ */
initNavbar();
initAuth();
const lightboxCtrl = createLightboxController();
initUploadedGalleryLightbox(lightboxCtrl);

const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}
