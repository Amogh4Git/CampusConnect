/* ==========================================================================
   Campus Connect — 3D Gallery Hallway Controller
   Plain ES2020 · Zero Dependencies · Works on file:// and HTTP
   ========================================================================== */
(() => {
  "use strict";

  const PHOTOS = window.PHOTOS || [];
  const $ = (sel, root = document) => root.querySelector(sel);

  const START = 700;
  const SPACING = 500;
  const EYE = -40;
  const RENDER_RADIUS = 2500;
  const DEFAULT_LOOK_DIST = 420;
  const FOCUS_LOOK_DIST = 520;

  const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  let reduceMotion = motionQuery.matches;

  const state = {
    view: reduceMotion ? "list" : "gallery",
    activeIndex: 0,
    cam: {
      z: 0,
      targetZ: 0,
      x: 0,
      targetX: 0,
      yaw: 0,
      targetYaw: 0,
      lookX: 0,
      targetLookX: 0,
      lookY: 0,
      targetLookY: 0,
    },
  };

  const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
  const padTwo = (n) => String(n).padStart(2, "0");
  const photoLabel = (p) => `Open photo: ${p.title}, ${p.location}, ${p.year}`;

  function getHallMetrics() {
    const styles = getComputedStyle(document.documentElement);
    const hallW = parseFloat(styles.getPropertyValue("--hall-w")) || 1200;
    const hallD = parseFloat(styles.getPropertyValue("--hall-d")) || 7000;
    const lastPhotoZ = START + Math.max(0, PHOTOS.length - 1) * SPACING;
    const maxZ = Math.min(hallD - 950, lastPhotoZ + 600);
    return { hallW, hallD, maxZ };
  }

  let metrics = getHallMetrics();

  /* ============ C6 · Progress Rail & Counter ============ */
  const Rail = (() => {
    let railEl;
    let markerEl;
    let counterEl;
    let lastShown = -1;

    function init() {
      railEl = $(".rail");
      markerEl = $("#rail-marker");
      counterEl = $("#counter");
      update(0, 0);
    }

    function update(z, activeIdx) {
      if (railEl && markerEl) {
        const progress = metrics.maxZ > 0 ? clamp(z / metrics.maxZ, 0, 1) : 0;
        markerEl.style.setProperty("--p", progress.toFixed(4));
        railEl.setAttribute("aria-valuenow", String(Math.round(progress * 100)));
      }
      if (counterEl && activeIdx !== lastShown && PHOTOS.length) {
        lastShown = activeIdx;
        counterEl.textContent = `${padTwo(activeIdx + 1)} / ${padTwo(PHOTOS.length)}`;
      }
    }

    return { init, update };
  })();

  /* ============ C8 · First-Visit Hint Chip ============ */
  const Hint = (() => {
    let hintEl;

    function init() {
      hintEl = $("#hint");
    }

    function dismiss() {
      hintEl?.classList.add("is-hidden");
    }

    return { init, dismiss };
  })();

  /* ============ C4 + C5 · Hallway Scene & Frames ============ */
  const Scene = (() => {
    let hallwayEl;
    let lightsEl;
    let endwallEl;
    const frames = [];

    function renderLights() {
      if (!lightsEl) return;
      lightsEl.textContent = "";
      for (let z = 300; z < metrics.hallD - 300; z += 600) {
        const light = document.createElement("span");
        light.className = "light";
        light.style.transform =
          `translate(-50%, -50%) translate3d(0, calc(var(--hall-h) / -2 + 3px), ${-z}px) rotateX(-90deg)`;
        lightsEl.append(light);
      }
    }

    function buildPlaque(photo) {
      const plaque = document.createElement("span");
      plaque.className = "plaque";

      const title = document.createElement("span");
      title.className = "plaque__title";
      title.textContent = photo.title;

      const meta = document.createElement("span");
      meta.className = "plaque__meta";
      meta.textContent = `${photo.location} · ${photo.year}`;

      plaque.append(title, meta);
      return plaque;
    }

    function positionFrame(frameObj) {
      const wallX = frameObj.side * (metrics.hallW / 2 - 2);
      // rotateY(+90deg) turns a frame on the left wall (-X) to face inward (+X); -90deg for the right wall
      const rotY = frameObj.side < 0 ? 90 : -90;
      frameObj.el.style.transform =
        `translate(-50%, -50%) translate3d(${wallX}px, ${EYE}px, ${frameObj.z}px) rotateY(${rotY}deg)`;
    }

    function renderFrames() {
      if (!hallwayEl || !endwallEl) return;

      PHOTOS.forEach((p, i) => {
        const side = i % 2 === 0 ? -1 : 1;
        const z = -(START + i * SPACING);

        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "frame";
        btn.dataset.index = String(i);
        btn.dataset.photoId = p.id;
        btn.dataset.side = side < 0 ? "left" : "right";
        btn.setAttribute("aria-label", photoLabel(p));

        const mat = document.createElement("span");
        mat.className = "frame__mat";

        const img = document.createElement("img");
        img.src = p.src;
        img.alt = p.alt || `${p.title}, ${p.location}`;
        img.width = p.width;
        img.height = p.height;
        img.style.aspectRatio = `${p.width} / ${p.height}`;
        img.decoding = "async";
        img.loading = i < 2 ? "eager" : "lazy";
        if (i === 0) img.fetchPriority = "high";

        mat.append(img);
        btn.append(mat, buildPlaque(p));

        btn.addEventListener("click", () => Camera.face(i));
        btn.addEventListener("focus", () => {
          if (state.view === "gallery" && !document.querySelector("dialog[open]")) {
            Camera.goTo(i);
          }
        });

        const frameObj = { el: btn, z, side };
        positionFrame(frameObj);
        hallwayEl.insertBefore(btn, endwallEl);
        frames.push(frameObj);
      });
    }

    function updateProximity(camZ) {
      let best = -1;
      let bestDist = Infinity;

      for (let i = 0; i < frames.length; i += 1) {
        const f = frames[i];
        const rel = f.z + camZ;
        f.el.classList.toggle("is-far", Math.abs(rel) > RENDER_RADIUS);
        const dist = Math.abs(rel + DEFAULT_LOOK_DIST);
        if (dist < bestDist) {
          bestDist = dist;
          best = i;
        }
      }

      if (best !== -1 && best !== state.activeIndex) {
        frames[state.activeIndex]?.el.classList.remove("is-near");
        frames[best]?.el.classList.add("is-near");
        state.activeIndex = best;
      } else if (best === 0 && !frames[0]?.el.classList.contains("is-near")) {
        frames[0]?.el.classList.add("is-near");
      }

      Rail.update(camZ, Math.max(0, best));
    }

    function onResize() {
      metrics = getHallMetrics();
      frames.forEach(positionFrame);
      Camera.clampTargets();
    }

    function init() {
      hallwayEl = $("#hallway");
      lightsEl = $("#lights");
      endwallEl = $(".endwall");
      renderLights();
      renderFrames();
      updateProximity(0);
    }

    return {
      init,
      updateProximity,
      onResize,
      getFrame: (i) => frames[i],
    };
  })();

  /* ============ C14 · Camera Controller ============ */
  const Camera = (() => {
    let viewportEl;
    let cameraEl;
    let hallwayEl;
    let rafId = null;
    let focusTimer = null;
    let resizeTimer = null;
    let touchY = null;

    const getLerp = () => (reduceMotion ? 1 : 0.08);

    function applyTransforms() {
      const c = state.cam;
      if (hallwayEl) {
        hallwayEl.style.transform = `translate3d(${c.x.toFixed(2)}px, 0, ${c.z.toFixed(2)}px)`;
      }
      if (cameraEl) {
        cameraEl.style.transform =
          `rotateX(${c.lookY.toFixed(3)}deg) rotateY(${(c.yaw + c.lookX).toFixed(3)}deg)`;
      }
      Scene.updateProximity(c.z);
    }

    function isSettled() {
      const c = state.cam;
      return (
        Math.abs(c.targetZ - c.z) < 0.08 &&
        Math.abs(c.targetX - c.x) < 0.08 &&
        Math.abs(c.targetYaw - c.yaw) < 0.05 &&
        Math.abs(c.targetLookX - c.lookX) < 0.04 &&
        Math.abs(c.targetLookY - c.lookY) < 0.04
      );
    }

    function tick() {
      rafId = null;
      if (document.hidden || state.view !== "gallery") return;

      const c = state.cam;
      const k = getLerp();

      // Exponential smoothing: walk a fixed fraction of the remaining distance each frame
      c.z += (c.targetZ - c.z) * k;
      c.x += (c.targetX - c.x) * k;
      c.yaw += (c.targetYaw - c.yaw) * k;
      c.lookX += (c.targetLookX - c.lookX) * k;
      c.lookY += (c.targetLookY - c.lookY) * k;

      if (isSettled()) {
        c.z = c.targetZ;
        c.x = c.targetX;
        c.yaw = c.targetYaw;
        c.lookX = c.targetLookX;
        c.lookY = c.targetLookY;
        applyTransforms();
        return;
      }

      applyTransforms();
      rafId = requestAnimationFrame(tick);
    }

    function scheduleTick() {
      if (rafId !== null || document.hidden || state.view !== "gallery") return;
      rafId = requestAnimationFrame(tick);
    }

    function stopTick() {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    }

    function clampTargets() {
      state.cam.targetZ = clamp(state.cam.targetZ, 0, metrics.maxZ);
      scheduleTick();
    }

    function zForPhoto(i, lookDist = DEFAULT_LOOK_DIST) {
      return clamp(START + i * SPACING - lookDist, 0, metrics.maxZ);
    }

    function moveBy(dz) {
      clearTimeout(focusTimer);
      state.cam.targetZ = clamp(state.cam.targetZ + dz, 0, metrics.maxZ);
      state.cam.targetX = 0;
      state.cam.targetYaw = 0;
      Hint.dismiss();
      scheduleTick();
    }

    function goTo(i) {
      clearTimeout(focusTimer);
      state.cam.targetZ = zForPhoto(i, DEFAULT_LOOK_DIST);
      state.cam.targetX = 0;
      state.cam.targetYaw = 0;
      Hint.dismiss();
      scheduleTick();
    }

    function face(i) {
      const frameObj = Scene.getFrame(i);
      if (!frameObj) return;
      clearTimeout(focusTimer);

      // In CSS rotateY(θ), x' = x·cos(θ) + z·sin(θ). With z < 0 in front of the viewer,
      // turning left (-X) requires negative θ and turning right (+X) requires positive θ.
      state.cam.targetZ = zForPhoto(i, FOCUS_LOOK_DIST);
      state.cam.targetX = frameObj.side * -190;
      state.cam.targetYaw = frameObj.side * 38;
      Hint.dismiss();
      scheduleTick();

      focusTimer = setTimeout(
        () => Lightbox.open(i, frameObj.el),
        reduceMotion ? 0 : 620
      );
    }

    function resetFocus(i) {
      clearTimeout(focusTimer);
      state.cam.targetX = 0;
      state.cam.targetYaw = 0;
      if (typeof i === "number") {
        state.cam.targetZ = zForPhoto(i, DEFAULT_LOOK_DIST);
      }
      scheduleTick();
    }

    function onWheel(e) {
      if (state.view !== "gallery" || document.querySelector("dialog[open]")) return;
      e.preventDefault();
      const scale = e.deltaMode === 1 ? 16 : 1;
      moveBy(e.deltaY * scale * 1.15);
    }

    function onTouchStart(e) {
      touchY = e.touches[0].clientY;
    }

    function onTouchMove(e) {
      if (touchY === null || state.view !== "gallery" || document.querySelector("dialog[open]")) {
        return;
      }
      const y = e.touches[0].clientY;
      moveBy((touchY - y) * 2.8);
      touchY = y;
    }

    function onTouchEnd() {
      touchY = null;
    }

    function onPointerMove(e) {
      if (reduceMotion || state.view !== "gallery" || document.querySelector("dialog[open]")) return;
      state.cam.targetLookX = (e.clientX / window.innerWidth - 0.5) * 8;
      state.cam.targetLookY = (e.clientY / window.innerHeight - 0.5) * -4;
      scheduleTick();
    }

    function onKeyDown(e) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        CommandK.open();
        return;
      }

      if (state.view !== "gallery" || document.querySelector("dialog[open]")) return;
      if (e.target.matches("input, textarea, select")) return;

      const mobileMenu = $("#mobileMenu");
      if (mobileMenu && !mobileMenu.hidden) return;

      const key = e.key.toLowerCase();
      if (key === "arrowup" || key === "w") {
        e.preventDefault();
        moveBy(240);
      } else if (key === "arrowdown" || key === "s") {
        e.preventDefault();
        moveBy(-240);
      } else if (key === "arrowright") {
        e.preventDefault();
        goTo(clamp(state.activeIndex + 1, 0, PHOTOS.length - 1));
      } else if (key === "arrowleft") {
        e.preventDefault();
        goTo(clamp(state.activeIndex - 1, 0, PHOTOS.length - 1));
      }
    }

    function onResize() {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => Scene.onResize(), 150);
    }

    function onVisibilityChange() {
      if (document.hidden) {
        stopTick();
      } else {
        scheduleTick();
      }
    }

    function init() {
      viewportEl = $("#viewport");
      cameraEl = $("#camera");
      hallwayEl = $("#hallway");

      viewportEl?.addEventListener("wheel", onWheel, { passive: false });
      viewportEl?.addEventListener("touchstart", onTouchStart, { passive: true });
      viewportEl?.addEventListener("touchmove", onTouchMove, { passive: true });
      viewportEl?.addEventListener("touchend", onTouchEnd, { passive: true });

      window.addEventListener("pointermove", onPointerMove, { passive: true });
      window.addEventListener("keydown", onKeyDown);
      window.addEventListener("resize", onResize, { passive: true });
      document.addEventListener("visibilitychange", onVisibilityChange);

      applyTransforms();
    }

    return { init, goTo, face, resetFocus, clampTargets, scheduleTick, stopTick };
  })();

  /* ============ C7 · View Toggle (Gallery | List) ============ */
  const ViewToggle = (() => {
    let listEl;
    let buttons;

    function set(view) {
      state.view = view;
      document.body.dataset.view = view;
      if (listEl) listEl.hidden = view !== "list";

      buttons.forEach((btn) => {
        btn.setAttribute("aria-checked", String(btn.dataset.view === view));
      });

      if (view === "gallery") {
        Camera.scheduleTick();
      } else {
        Camera.stopTick();
      }
    }

    function init() {
      listEl = $("#listview");
      buttons = document.querySelectorAll(".viewtoggle [data-view]");
      buttons.forEach((btn) =>
        btn.addEventListener("click", () => set(btn.dataset.view))
      );
      $('[data-action="to-list"]')?.addEventListener("click", () => {
        set("list");
        $(".listview__title")?.focus?.();
      });
      set(state.view);
    }

    return { init, set };
  })();

  /* ============ C10 · Hallway Lightbox Dialog ============ */
  const Lightbox = (() => {
    let dialogEl;
    let imgEl;
    let titleEl;
    let metaEl;
    let index = 0;
    let returnEl = null;

    function fill(i) {
      const p = PHOTOS[i];
      if (!p) return;
      index = i;
      imgEl.src = p.src;
      imgEl.alt = p.alt || `${p.title}, ${p.location}`;
      titleEl.textContent = p.title;
      metaEl.textContent = `${p.location} · ${p.year}`;
    }

    function open(i, triggerEl) {
      if (!dialogEl) return;
      returnEl = triggerEl || document.activeElement;
      fill(i);
      if (!dialogEl.open) dialogEl.showModal();
      $('[data-lb="close"]', dialogEl)?.focus();
    }

    function step(delta) {
      if (!PHOTOS.length) return;
      fill((index + delta + PHOTOS.length) % PHOTOS.length);
    }

    function init() {
      dialogEl = $("#hallwayLightbox");
      imgEl = $("#lb-img");
      titleEl = $("#lb-title");
      metaEl = $("#lb-meta");
      if (!dialogEl) return;

      dialogEl.addEventListener("click", (e) => {
        if (e.target === dialogEl) {
          dialogEl.close();
          return;
        }
        const action = e.target.closest("[data-lb]")?.dataset.lb;
        if (action === "close") dialogEl.close();
        if (action === "prev") step(-1);
        if (action === "next") step(1);
      });

      dialogEl.addEventListener("keydown", (e) => {
        if (e.key === "ArrowLeft") {
          e.preventDefault();
          step(-1);
        } else if (e.key === "ArrowRight") {
          e.preventDefault();
          step(1);
        }
      });

      dialogEl.addEventListener("close", () => {
        if (state.view === "gallery") Camera.resetFocus(index);
        returnEl?.focus({ preventScroll: true });
      });
    }

    return { init, open };
  })();

  /* ============ C9 · Command Panel (⌘K) ============ */
  const CommandK = (() => {
    let dialogEl;
    let inputEl;
    let listEl;
    let emptyEl;
    let triggerEl;
    let results = [];
    let selected = 0;
    let wasPicked = false;

    function render() {
      const q = inputEl.value.trim().toLowerCase();
      results = PHOTOS.map((p, i) => ({ p, i })).filter(
        ({ p }) => !q || `${p.title} ${p.location} ${p.year}`.toLowerCase().includes(q)
      );
      selected = clamp(selected, 0, Math.max(0, results.length - 1));

      listEl.textContent = "";
      results.forEach(({ p, i }, n) => {
        const li = document.createElement("li");
        li.className = "cmdk__item";
        li.setAttribute("role", "option");
        li.id = `cmdk-opt-${i}`;
        li.dataset.index = String(i);
        li.setAttribute("aria-selected", String(n === selected));

        const title = document.createElement("span");
        title.textContent = p.title;
        const meta = document.createElement("span");
        meta.textContent = `${p.location} · ${p.year}`;

        li.append(title, meta);
        listEl.append(li);
      });

      emptyEl.hidden = results.length > 0;
      inputEl.setAttribute("aria-expanded", String(results.length > 0));
      inputEl.setAttribute(
        "aria-activedescendant",
        results[selected] ? `cmdk-opt-${results[selected].i}` : ""
      );
    }

    function pick(i) {
      wasPicked = true;
      dialogEl.close();
      ViewToggle.set("gallery");
      Camera.goTo(i);
      const targetFrame = Scene.getFrame(i)?.el;
      setTimeout(
        () => targetFrame?.focus({ preventScroll: true }),
        reduceMotion ? 0 : 480
      );
    }

    function open() {
      if (!dialogEl) return;
      wasPicked = false;
      inputEl.value = "";
      selected = 0;
      render();
      if (!dialogEl.open) dialogEl.showModal();
      inputEl.focus();
    }

    function init() {
      dialogEl = $("#cmdk");
      inputEl = $("#cmdk-input");
      listEl = $("#cmdk-list");
      emptyEl = $(".cmdk__empty");
      triggerEl = $("#open-search");
      if (!dialogEl || !inputEl || !listEl) return;

      triggerEl?.addEventListener("click", open);

      inputEl.addEventListener("input", () => {
        selected = 0;
        render();
      });

      inputEl.addEventListener("keydown", (e) => {
        if (e.isComposing || e.keyCode === 229) return;
        if (e.key === "ArrowDown") {
          e.preventDefault();
          selected = clamp(selected + 1, 0, Math.max(0, results.length - 1));
          render();
        } else if (e.key === "ArrowUp") {
          e.preventDefault();
          selected = clamp(selected - 1, 0, Math.max(0, results.length - 1));
          render();
        } else if (e.key === "Enter" && results[selected]) {
          e.preventDefault();
          pick(results[selected].i);
        }
      });

      listEl.addEventListener("click", (e) => {
        const item = e.target.closest(".cmdk__item");
        if (item) pick(Number(item.dataset.index));
      });

      dialogEl.addEventListener("click", (e) => {
        if (e.target === dialogEl) dialogEl.close();
      });

      dialogEl.addEventListener("close", () => {
        if (!wasPicked) triggerEl?.focus({ preventScroll: true });
      });
    }

    return { init, open };
  })();

  /* ============ C11 · Accessible List View Grid ============ */
  const ListView = (() => {
    function init() {
      const grid = $("#list-grid");
      if (!grid) return;

      grid.textContent = "";
      PHOTOS.forEach((p, i) => {
        const li = document.createElement("li");
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "card";
        btn.dataset.index = String(i);
        btn.setAttribute("aria-label", photoLabel(p));

        const imgWrap = document.createElement("span");
        imgWrap.className = "card__img-wrap";

        const img = document.createElement("img");
        img.src = p.src;
        img.alt = p.alt || `${p.title}, ${p.location}`;
        img.width = p.width;
        img.height = p.height;
        img.loading = i < 2 ? "eager" : "lazy";
        img.decoding = "async";
        imgWrap.append(img);

        const plaque = document.createElement("span");
        plaque.className = "plaque";

        const title = document.createElement("span");
        title.className = "plaque__title";
        title.textContent = p.title;

        const meta = document.createElement("span");
        meta.className = "plaque__meta";
        meta.textContent = `${p.location} · ${p.year}`;

        plaque.append(title, meta);
        btn.append(imgWrap, plaque);
        li.append(btn);
        grid.append(li);
      });

      grid.addEventListener("click", (e) => {
        const card = e.target.closest(".card");
        if (card) Lightbox.open(Number(card.dataset.index), card);
      });
    }

    return { init };
  })();

  /* ============ Boot & Live Reduced-Motion Listener ============ */
  document.addEventListener("DOMContentLoaded", () => {
    Scene.init();
    Rail.init();
    Hint.init();
    Camera.init();
    ListView.init();
    Lightbox.init();
    CommandK.init();
    ViewToggle.init();

    motionQuery.addEventListener("change", (e) => {
      reduceMotion = e.matches;
      if (reduceMotion) {
        state.cam.targetLookX = 0;
        state.cam.targetLookY = 0;
        ViewToggle.set("list");
      }
    });
  });
})();
