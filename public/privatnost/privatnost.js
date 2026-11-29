/* /privatnost/ only. Shared reveals come from /assets/motion.js. */
(function () {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* Sadržaj, after Construct `flow-index`: the pill pours into the entry of the section in view */
  const nav = document.querySelector(".p-index");
  const pill = nav && nav.querySelector(".p-pill");
  if (nav && pill) {
    const links = Array.from(nav.querySelectorAll("a"));
    const targets = links.map((a) => document.querySelector(a.getAttribute("href")));
    let cur = -1, lastTop = 0;
    const place = (i) => {
      if (i === cur || i < 0) return;
      const a = links[i];
      const top = a.offsetTop, h = a.offsetHeight;
      const down = top > lastTop;
      if (!reduce.matches && cur >= 0) {
        /* leading edge first, tail a beat later */
        pill.style.transition = down
          ? "top 380ms cubic-bezier(.3,.9,.3,1) 110ms, height 260ms cubic-bezier(.3,.9,.3,1)"
          : "top 260ms cubic-bezier(.3,.9,.3,1), height 380ms cubic-bezier(.3,.9,.3,1) 110ms";
      } else pill.style.transition = "none";
      pill.style.top = top + "px";
      pill.style.height = h + "px";
      links.forEach((l, k) => l.classList.toggle("is-here", k === i));
      lastTop = top; cur = i;
      nav.classList.add("has-pill");
    };
    const pick = () => {
      const line = (window.innerHeight || 800) * 0.3;
      let best = 0;
      targets.forEach((t, i) => { if (t && t.getBoundingClientRect().top <= line) best = i; });
      place(best);
    };
    pick();
    window.addEventListener("scroll", pick, { passive: true });
    window.addEventListener("resize", () => { const c = cur; cur = -1; place(c); });
    links.forEach((a, i) => a.addEventListener("click", (e) => {
      const t = targets[i];
      if (!t) return;
      e.preventDefault();
      t.scrollIntoView({ behavior: reduce.matches ? "auto" : "smooth", block: "start" });
      history.replaceState(null, "", a.getAttribute("href"));
    }));
  }

})();
