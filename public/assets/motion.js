/* Shared motion: nav, reveal, scroll type, FAQ, view transitions, reduced motion. */
(function () {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* Phone menu: full-screen panel, works for .site-header and .krn-root */
  const bindNav = (root) => {
    const btn = root.querySelector(".nav-toggle, .krn-menu");
    const panel = root.querySelector(".nav-panel") || document.getElementById("nav-panel");
    if (!btn || !panel) return;
    const close = () => {
      root.classList.remove("is-open");
      document.body.classList.remove("is-nav-open");
      btn.setAttribute("aria-expanded", "false");
      panel.hidden = true;
    };
    const open = () => {
      root.classList.add("is-open");
      document.body.classList.add("is-nav-open");
      btn.setAttribute("aria-expanded", "true");
      panel.hidden = false;
    };
    btn.addEventListener("click", () => (root.classList.contains("is-open") ? close() : open()));
    panel.querySelectorAll("a").forEach((a) => a.addEventListener("click", close));
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") close(); });
  };
  document.querySelectorAll(".site-header, .krn-root").forEach(bindNav);
  if (!document.querySelector(".site-header, .krn-root") && document.querySelector(".nav-toggle")) {
    bindNav(document.body);
  }

  /* Staggered tile / block reveal */
  const reveal = () => {
    const nodes = Array.from(document.querySelectorAll("[data-reveal]"));
    if (!nodes.length) return;
    if (reduce.matches || !("IntersectionObserver" in window)) {
      nodes.forEach((n) => n.classList.add("is-in"));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        const i = Number(e.target.getAttribute("data-reveal")) || 0;
        e.target.style.transitionDelay = Math.min(i, 8) * 70 + "ms";
        e.target.classList.add("is-in");
        io.unobserve(e.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    nodes.forEach((n) => io.observe(n));
  };
  /* Looping videos rest when the visitor asks for less motion */
  /* Next.js port fix round: a loop plays only while it is on screen and the tab is
     visible; under reduced motion it never starts and the poster stays. */
  document.querySelectorAll("video[loop]").forEach((v) => {
    v.muted = true;
    if (reduce.matches) {
      v.pause();
      v.removeAttribute("autoplay");
      return;
    }
    let onScreen = !("IntersectionObserver" in window);
    const sync = () => {
      if (onScreen && !document.hidden && !reduce.matches) v.play().catch(() => {});
      else v.pause();
    };
    if (!onScreen) {
      new IntersectionObserver((entries) => {
        onScreen = entries.some((e) => e.isIntersecting);
        sync();
      }, { rootMargin: "200px 0px" }).observe(v);
    }
    document.addEventListener("visibilitychange", sync);
    if (reduce.addEventListener) reduce.addEventListener("change", sync);
    sync();
  });

  reveal();

  /* Scroll-linked type: elements.scroll-type > p move on the x axis with scroll */
  const scrollType = () => {
    const blocks = Array.from(document.querySelectorAll(".scroll-type"));
    if (!blocks.length) return;
    const tick = () => {
      if (reduce.matches) return;
      blocks.forEach((b) => {
        const p = b.querySelector("p");
        if (!p) return;
        const r = b.getBoundingClientRect();
        const view = window.innerHeight || 800;
        const t = (view - r.top) / (view + r.height);
        const x = (Math.min(1, Math.max(0, t)) - 0.5) * -24;
        p.style.transform = "translateX(" + x + "vw)";
      });
    };
    tick();
    window.addEventListener("scroll", tick, { passive: true });
    window.addEventListener("resize", tick);
  };
  scrollType();

  /* FAQ open / close */
  document.querySelectorAll(".faq-item").forEach((item) => {
    const q = item.querySelector(".faq-q");
    if (!q) return;
    if (!q.hasAttribute("aria-expanded")) q.setAttribute("aria-expanded", item.classList.contains("is-open") ? "true" : "false");
    q.addEventListener("click", () => {
      const on = !item.classList.contains("is-open");
      item.classList.toggle("is-open", on);
      q.setAttribute("aria-expanded", on ? "true" : "false");
    });
  });

  /* Package comparison: mark the hovered / focused card */
  document.querySelectorAll(".compare").forEach((row) => {
    row.querySelectorAll("article").forEach((card) => {
      const on = () => { row.querySelectorAll("article").forEach((c) => c.classList.toggle("is-on", c === card)); };
      const off = () => { row.querySelectorAll("article").forEach((c) => c.classList.remove("is-on")); };
      card.addEventListener("mouseenter", on);
      card.addEventListener("focusin", on);
      card.addEventListener("mouseleave", off);
      card.addEventListener("focusout", off);
    });
  });

  /* View Transitions between same-origin pages, with a plain fallback */
  const go = (href) => { window.location.href = href; };
  document.addEventListener("click", (e) => {
    const a = e.target.closest && e.target.closest("a[href]");
    if (!a) return;
    const url = new URL(a.href, window.location.href);
    if (url.origin !== window.location.origin) return;
    if (a.target === "_blank" || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (url.pathname === window.location.pathname && url.hash) return;
    if (url.pathname === window.location.pathname && !url.hash) return;
    if (reduce.matches || !document.startViewTransition) return;
    e.preventDefault();
    document.startViewTransition(() => go(a.href));
  });
})();
