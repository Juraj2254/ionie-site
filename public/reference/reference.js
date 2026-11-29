/* /reference/ only: the phone capture drifts against its desktop capture while the section scrolls. Transform only; rest pose under reduced motion. */
(() => {
  const mq = matchMedia("(prefers-reduced-motion: reduce)");
  if (mq.matches) return;
  const stages = Array.from(document.querySelectorAll(".ref-stage"));
  let ticking = false;
  const update = () => {
    ticking = false;
    const vh = innerHeight;
    stages.forEach((st) => {
      const r = st.getBoundingClientRect();
      if (r.bottom < 0 || r.top > vh) return;
      const p = (r.top + r.height / 2 - vh / 2) / vh; // -1..1 around centre
      const phone = st.querySelector(".ref-phone");
      const desk = st.querySelector(".ref-desk");
      if (phone) phone.style.transform = `translate3d(0, ${(p * 48).toFixed(1)}px, 0)`;
      if (desk) desk.style.transform = `translate3d(0, ${(p * -12).toFixed(1)}px, 0) scale(1.02)`;
    });
  };
  const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("resize", onScroll);
  update();
})();
