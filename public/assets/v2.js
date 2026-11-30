/* ionie.io v2 interactions. Plain JS, no library. Nothing follows the pointer: the pointer only drags or presses.
   Reduced motion: no autoplay, no rolling, instant state changes; every control still works. */
(function () {
  const still = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const mod = (n, m) => ((n % m) + m) % m;

  /* ---------- Reel on an arc (signal, adapted) ---------- */
  document.querySelectorAll("[data-reel]").forEach((reel) => {
    const track = reel.querySelector(".reel-track");
    const frames = Array.from(reel.querySelectorAll(".frame"));
    const N = frames.length;
    const STEP = 14; // degrees between frames
    const s = { pos: 0, target: 0, vel: 0, drag: false, x0: 0, p0: 0, lx: 0, lt: 0, moved: 0, touched: 0, active: -1, visible: true, raf: 0 };
    const offset = (i, p) => { let d = mod(i - p, N); return d > N / 2 ? d - N : d; };
    const place = () => {
      const w = frames[0].offsetWidth;
      const R = w * 4.6;
      frames.forEach((f, i) => {
        const d = offset(i, s.pos);
        const rad = (d * STEP * Math.PI) / 180;
        const a = Math.max(0, 1 - Math.abs(d));
        f.style.transform = `translate3d(${(Math.sin(rad) * R).toFixed(1)}px,0,${((Math.cos(rad) - 1) * R).toFixed(1)}px) rotateY(${(d * STEP).toFixed(2)}deg) scale(${(1 + a * 0.05).toFixed(4)})`;
        f.style.opacity = Math.max(0, Math.min(1, (2.6 - Math.abs(d)) / 0.6)).toFixed(3);
        f.style.filter = `brightness(${(1 - Math.min(0.55, Math.abs(d) * 0.22)).toFixed(3)})`;
        f.style.zIndex = String(100 - Math.round(Math.abs(d) * 10));
        f.setAttribute("aria-hidden", Math.abs(d) > 2.4 ? "true" : "false");
      });
      const act = mod(Math.round(s.pos), N);
      if (act !== s.active) {
        s.active = act;
        frames.forEach((f, i) => f.classList.toggle("is-active", i === act));
        const live = reel.parentElement.querySelector(".reel-live");
        if (live) live.textContent = `${act + 1} / ${N}: ${frames[act].querySelector(".frame-tag").textContent}`;
      }
    };
    const loop = () => {
      s.raf = 0;
      if (!s.drag) {
        const k = 0.12;
        s.pos += (s.target - s.pos) * k;
        if (Math.abs(s.target - s.pos) < 0.001) s.pos = s.target;
      }
      place();
      if (s.drag || s.pos !== s.target) s.raf = requestAnimationFrame(loop);
    };
    const kick = () => { if (!s.raf) s.raf = requestAnimationFrame(loop); };
    const go = (to) => {
      s.target = to; s.touched = performance.now();
      if (still()) { s.pos = to; place(); return; }
      kick();
    };
    reel.addEventListener("pointerdown", (e) => {
      if (e.button !== 0) return;
      s.drag = true; s.moved = 0; s.x0 = s.lx = e.clientX; s.p0 = s.pos; s.lt = performance.now(); s.vel = 0; s.touched = s.lt;
    });
    reel.addEventListener("pointermove", (e) => {
      if (!s.drag) return; // the pointer only moves the reel while it is held
      const now = performance.now();
      const unit = frames[0].offsetWidth * 0.95;
      const dx = e.clientX - s.x0;
      if (Math.abs(dx) > 6 && s.moved === 0) { reel.setPointerCapture(e.pointerId); reel.classList.add("is-drag"); }
      s.moved = Math.max(s.moved, Math.abs(dx));
      if (s.moved <= 6) return;
      const v = -(e.clientX - s.lx) / unit / Math.max(0.008, (now - s.lt) / 1000);
      s.vel = s.vel * 0.6 + v * 0.4; s.lx = e.clientX; s.lt = s.touched = now;
      s.pos = s.p0 - dx / unit;
      if (still()) place(); else kick();
    });
    const up = () => {
      if (!s.drag) return;
      s.drag = false; reel.classList.remove("is-drag");
      if (s.moved > 6) { const coast = Math.max(-2, Math.min(2, s.vel * 0.22)); go(Math.round(s.pos + coast)); }
    };
    reel.addEventListener("pointerup", up); reel.addEventListener("pointercancel", up);
    frames.forEach((f, i) => f.addEventListener("click", () => { if (s.moved > 6) return; go(Math.round(s.pos) + offset(i, Math.round(s.pos))); }));
    reel.addEventListener("keydown", (e) => {
      const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
      if (!d) return; e.preventDefault(); go(Math.round(s.target) + d);
    });
    const wrap = reel.parentElement;
    wrap.querySelectorAll("[data-reel-step]").forEach((b) => b.addEventListener("click", () => go(Math.round(s.target) + Number(b.dataset.reelStep))));
    // autoplay: one frame every 6 s, only while on screen, the tab is visible, and nobody touched it for 8 s
    const io = new IntersectionObserver((es) => { s.visible = es[0].isIntersecting; }, { threshold: 0.2 });
    io.observe(reel);
    setInterval(() => {
      if (still() || document.hidden || !s.visible || s.drag) return;
      if (performance.now() - s.touched < 8000) return;
      s.target = Math.round(s.target) + 1; kick();
    }, 6000);
    window.addEventListener("resize", place);
    track.scrollLeft = 0;
    place();
  });

  /* ---------- Rolling line (yarrow, adapted): the ending rolls; a stepper moves it by hand ---------- */
  document.querySelectorAll("[data-roll]").forEach((root) => {
    const line = root.querySelector("[data-words]");
    const slot = line.querySelector(".roll-slot");
    const words = line.dataset.words.split("|");
    const count = root.querySelector(".roll-count");
    const ticks = Array.from(root.querySelectorAll(".roll-ticks i"));
    let i = 0, auto = !still(), timer = 0;
    slot.firstElementChild.classList.add("is-in");
    const show = (n) => {
      i = mod(n, words.length);
      const old = slot.querySelector(".is-in");
      const next = document.createElement("span");
      next.textContent = words[i];
      slot.appendChild(next);
      if (still()) { if (old) old.remove(); next.classList.add("is-in"); }
      else {
        requestAnimationFrame(() => requestAnimationFrame(() => next.classList.add("is-in")));
        if (old) { old.classList.remove("is-in"); old.classList.add("is-out"); setTimeout(() => old.remove(), 700); }
      }
      if (count) count.textContent = `${i + 1} / ${words.length}`;
      ticks.forEach((t, k) => t.classList.toggle("is-on", k === i));
    };
    if (count) count.textContent = `1 / ${words.length}`;
    ticks.forEach((t, k) => t.classList.toggle("is-on", k === 0));
    const next = root.querySelector("[data-roll-next]");
    if (next) next.addEventListener("click", () => { auto = false; show(i + 1); });
    const io = new IntersectionObserver((es) => {
      clearInterval(timer);
      if (es[0].isIntersecting && auto) timer = setInterval(() => { if (!document.hidden && auto) show(i + 1); }, 3400);
    }, { threshold: 0.4 });
    io.observe(root);
  });

  /* ---------- Acts that re-stack (dozen, adapted: FLIP between layouts, on press only) ---------- */
  document.querySelectorAll("[data-acts]").forEach((root) => {
    const tabs = Array.from(root.querySelectorAll('[role="tab"]'));
    const acts = Array.from(root.querySelectorAll(".act"));
    const pick = (n, focus) => {
      const shown = acts.filter((a) => !a.hidden);
      const cur = shown.length === 1 ? shown[0] : null;
      const next = acts[n];
      if (cur === next) return;
      const before = cur ? Array.from(cur.querySelectorAll(".blk")).map((b) => b.getBoundingClientRect()) : [];
      acts.forEach((a) => (a.hidden = a !== next));
      tabs.forEach((t, k) => { t.setAttribute("aria-selected", k === n ? "true" : "false"); t.tabIndex = k === n ? 0 : -1; });
      if (focus) tabs[n].focus();
      if (still() || !before.length) return;
      Array.from(next.querySelectorAll(".blk")).forEach((b, k) => {
        const from = before[k % before.length];
        const to = b.getBoundingClientRect();
        const dx = from.left - to.left, dy = from.top - to.top, sx = from.width / to.width, sy = from.height / to.height;
        b.classList.add("is-moving");
        const anim = b.animate([
          { transform: `translate(${dx}px, ${dy}px) scale(${sx}, ${sy})`, transformOrigin: "0 0" },
          { transform: "none", transformOrigin: "0 0" }
        ], { duration: 620 + k * 70, easing: "cubic-bezier(.3,1.32,.42,1)" });
        anim.onfinish = () => b.classList.remove("is-moving");
      });
    };
    tabs.forEach((t, k) => {
      t.addEventListener("click", () => pick(k));
      t.addEventListener("keydown", (e) => {
        const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
        if (d) { e.preventDefault(); pick(mod(k + d, tabs.length), true); }
      });
    });
    pick(0);
  });

  /* ---------- Pills whose line changes (auge, adapted) ---------- */
  document.querySelectorAll("[data-pills]").forEach((root) => {
    const btns = Array.from(root.querySelectorAll(".pills button"));
    const lines = Array.from(root.querySelectorAll(".pill-lines > *"));
    const pick = (n) => { btns.forEach((b, k) => b.setAttribute("aria-pressed", k === n ? "true" : "false")); lines.forEach((l, k) => (l.hidden = k !== n)); };
    btns.forEach((b, k) => b.addEventListener("click", () => pick(k)));
    pick(0);
  });

  /* ---------- Segmented control: device toggle ---------- */
  document.querySelectorAll("[data-seg]").forEach((seg) => {
    const btns = Array.from(seg.querySelectorAll('[role="radio"]'));
    const targets = document.querySelectorAll(seg.dataset.seg);
    const pick = (n, focus) => {
      seg.dataset.on = String(n);
      btns.forEach((b, k) => { b.setAttribute("aria-checked", k === n ? "true" : "false"); b.tabIndex = k === n ? 0 : -1; });
      targets.forEach((t) => (t.dataset.view = btns[n].dataset.view));
      if (focus) btns[n].focus();
    };
    btns.forEach((b, k) => {
      b.addEventListener("click", () => pick(k));
      b.addEventListener("keydown", (e) => {
        const d = ["ArrowRight", "ArrowDown"].includes(e.key) ? 1 : ["ArrowLeft", "ArrowUp"].includes(e.key) ? -1 : 0;
        if (d) { e.preventDefault(); pick(mod(k + d, btns.length), true); }
      });
    });
    pick(0);
  });

  /* ---------- Kontakt picker: fills the message when it is empty or still our prefill ---------- */
  document.querySelectorAll("[data-picker]").forEach((fs) => {
    const ta = document.querySelector(fs.dataset.picker);
    if (!ta) return;
    let last = "";
    fs.querySelectorAll("input[type=radio]").forEach((r) => r.addEventListener("change", () => {
      if (ta.value.trim() === "" || ta.value === last) { ta.value = r.dataset.fill; last = r.dataset.fill; }
    }));
  });
})();
