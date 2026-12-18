(() => {
  "use strict";

  // 1. Theme toggle (respects saved preference, else system preference)
  const root = document.documentElement;
  const themeBtn = document.getElementById("theme-toggle");
  const STORAGE_KEY = "gm-theme";

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    if (themeBtn) {
      const next = theme === "dark" ? "light" : "dark";
      themeBtn.setAttribute("aria-label", `Switch to ${next} mode`);
      themeBtn.setAttribute("title", `Switch to ${next} mode`);
    }
  }

  const savedTheme = localStorage.getItem(STORAGE_KEY);
  const initialTheme =
    savedTheme ||
    (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  applyTheme(initialTheme);

  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      localStorage.setItem(STORAGE_KEY, next);
      applyTheme(next);
    });
  }

  // 2. Graceful portrait fallback (shows monogram if assets/portrait.jpg is absent)
  const avatarImg = document.getElementById("portrait-img");
  const avatarFrame = document.getElementById("avatar-frame");
  if (avatarImg && avatarFrame) {
    const showFallback = () => avatarFrame.classList.add("is-fallback");
    avatarImg.addEventListener("error", showFallback);
    if (avatarImg.complete && avatarImg.naturalWidth === 0) {
      showFallback();
    }
  }

  // 3. Expandable drawers (Abstract & BibTeX toggles per paper)
  document.querySelectorAll("[data-drawer-target]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = btn.getAttribute("data-drawer-target");
      const drawer = document.getElementById(targetId);
      if (!drawer) return;

      const isOpening = drawer.hidden;
      const group = btn.closest(".paper-item");

      // Close sibling drawers inside the same paper card for tidy reading
      if (isOpening && group) {
        group.querySelectorAll("[data-drawer-target]").forEach((otherBtn) => {
          if (otherBtn === btn) return;
          const otherId = otherBtn.getAttribute("data-drawer-target");
          const otherDrawer = document.getElementById(otherId);
          if (otherDrawer && !otherDrawer.hidden) {
            otherDrawer.hidden = true;
            otherBtn.setAttribute("aria-expanded", "false");
          }
        });
      }

      drawer.hidden = !isOpening;
      btn.setAttribute("aria-expanded", String(isOpening));
    });
  });

  // 4. Copy-to-clipboard buttons (Email & BibTeX)
  document.querySelectorAll("[data-copy-text], [data-copy-target]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      let text = btn.getAttribute("data-copy-text");
      if (!text) {
        const targetId = btn.getAttribute("data-copy-target");
        const el = document.getElementById(targetId);
        text = el ? el.textContent.trim() : "";
      }
      if (!text) return;

      const originalLabel = btn.textContent;
      try {
        await navigator.clipboard.writeText(text);
        btn.textContent = "Copied";
        setTimeout(() => {
          btn.textContent = originalLabel;
        }, 1600);
      } catch {
        // Fallback for non-HTTPS local preview
        const area = document.createElement("textarea");
        area.value = text;
        area.style.position = "fixed";
        area.style.opacity = "0";
        document.body.appendChild(area);
        area.select();
        document.execCommand("copy");
        document.body.removeChild(area);
        btn.textContent = "Copied";
        setTimeout(() => {
          btn.textContent = originalLabel;
        }, 1600);
      }
    });
  });

  // 5. Subtle active navigation state on scroll
  const navLinks = Array.from(document.querySelectorAll(".site-nav a[href^='#']"));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = "#" + entry.target.id;
          navLinks.forEach((link) => {
            link.classList.toggle("is-active", link.getAttribute("href") === id);
          });
        });
      },
      { rootMargin: "-25% 0px -65% 0px" }
    );
    sections.forEach((sec) => observer.observe(sec));
  }
})();
