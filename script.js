(() => {
  const stage = document.querySelector(".stage");
  const slides = [...document.querySelectorAll(".slide")];
  const counter = document.querySelector("[data-counter]");
  const bar = document.querySelector("[data-bar]");
  const live = document.querySelector("[data-live]");
  const notesEl = document.querySelector("[data-notes-body]");
  const help = document.getElementById("help");
  const notes = document.getElementById("notes");
  const total = slides.length;
  let i = 0;

  function fit() {
    const s = Math.min(window.innerWidth / 1280, window.innerHeight / 720);
    stage.style.transform = "scale(" + s + ")";
    stage.style.transformOrigin = "center center";
  }

  function parseHash() {
    const raw = (location.hash || "").replace("#", "");
    const n = parseInt(raw, 10);
    if (!Number.isNaN(n) && n >= 1 && n <= total) return n - 1;
    const byId = slides.findIndex((s) => s.id === raw);
    return byId >= 0 ? byId : 0;
  }

  function go(n, { hash = true } = {}) {
    i = Math.max(0, Math.min(total - 1, n));
    slides.forEach((slide, k) => {
      const on = k === i;
      if (on) {
        slide.classList.remove("is-on");
        void slide.offsetWidth;
        slide.classList.add("is-on");
        slide.querySelectorAll("animateTransform").forEach((el) => {
          if (el.beginElement) el.beginElement();
        });
      } else {
        slide.classList.remove("is-on");
      }
    });
    counter.textContent = i + 1 + " / " + total;
    bar.style.width = ((i + 1) / total) * 100 + "%";
    const title = slides[i].dataset.title || "Slide " + (i + 1);
    live.textContent = title;
    notesEl.textContent = slides[i].dataset.notes || "No notes on this slide.";
    if (hash) {
      history.replaceState(null, "", "#" + (i + 1));
    }
  }

  function next() {
    go(i + 1);
  }
  function prev() {
    go(i - 1);
  }

  function toggle(el) {
    const open = el.classList.toggle("is-open");
    el.setAttribute("aria-hidden", open ? "false" : "true");
    if (open) {
      const close = el.querySelector("[data-close]");
      if (close) close.focus();
    }
  }

  function closeOverlays() {
    [help, notes].forEach((el) => {
      el.classList.remove("is-open");
      el.setAttribute("aria-hidden", "true");
    });
  }

  document.querySelector("[data-next]").addEventListener("click", next);
  document.querySelector("[data-prev]").addEventListener("click", prev);

  document.addEventListener("click", (e) => {
    if (e.target.closest(".nav, .overlay, a, button")) return;
    if (help.classList.contains("is-open") || notes.classList.contains("is-open")) return;
    next();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeOverlays();
      return;
    }
    const typing = /^(INPUT|TEXTAREA)$/.test(document.activeElement.tagName);
    if (typing) return;

    if (e.key === "?" || (e.shiftKey && e.key === "/")) {
      e.preventDefault();
      notes.classList.remove("is-open");
      toggle(help);
      return;
    }
    if (e.key === "s" || e.key === "S") {
      e.preventDefault();
      help.classList.remove("is-open");
      toggle(notes);
      return;
    }
    if (e.key === "f" || e.key === "F") {
      e.preventDefault();
      if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen?.();
      } else {
        document.exitFullscreen?.();
      }
      return;
    }
    if (help.classList.contains("is-open") || notes.classList.contains("is-open")) return;

    if (["ArrowRight", " ", "PageDown"].includes(e.key)) {
      e.preventDefault();
      next();
    } else if (["ArrowLeft", "PageUp", "Backspace"].includes(e.key)) {
      e.preventDefault();
      prev();
    } else if (e.key === "Home") {
      e.preventDefault();
      go(0);
    } else if (e.key === "End") {
      e.preventDefault();
      go(total - 1);
    }
  });

  help.addEventListener("click", (e) => {
    if (e.target === help) closeOverlays();
  });
  notes.addEventListener("click", (e) => {
    if (e.target === notes) closeOverlays();
  });
  document.querySelectorAll("[data-close]").forEach((btn) => {
    btn.addEventListener("click", closeOverlays);
  });

  window.addEventListener("resize", fit);
  window.addEventListener("hashchange", () => go(parseHash(), { hash: false }));

  let touchX = null;
  document.addEventListener(
    "touchstart",
    (e) => {
      touchX = e.changedTouches[0].screenX;
    },
    { passive: true }
  );
  document.addEventListener(
    "touchend",
    (e) => {
      if (touchX == null) return;
      const dx = e.changedTouches[0].screenX - touchX;
      if (dx < -50) next();
      if (dx > 50) prev();
      touchX = null;
    },
    { passive: true }
  );

  fit();
  go(parseHash(), { hash: false });
})();
