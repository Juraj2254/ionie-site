/* /kontakt/ only. Mirrors the shared form.js state (data-state on the form:
   idle / sending / success / error) onto the submit button, after Construct
   `async-button`. form.js keeps validation and the POST to /api/kontakt. */
(function () {
  const form = document.getElementById("upit");
  if (!form) return;
  const btn = form.querySelector(".k-send");
  const label = btn && btn.querySelector(".k-label");
  if (!btn || !label) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  const PHASE = { idle: "idle", sending: "loading", success: "success", error: "error" };
  const LABEL = document.documentElement.lang === "en"
    ? { idle: "Get in touch", success: "Sent", error: "Try again" }
    : { idle: "Javite se", success: "Poslano", error: "Pokušajte ponovno" };
  let phase = "idle";
  let resetTimer = 0;

  const setPhase = (next) => {
    if (next === phase) return;
    const from = btn.getBoundingClientRect().width;
    btn.style.width = "";
    btn.dataset.phase = next;
    if (LABEL[next]) label.textContent = LABEL[next];
    const to = next === "loading" ? btn.offsetHeight : btn.getBoundingClientRect().width;
    if (!reduce.matches) { btn.style.width = from + "px"; void btn.offsetWidth; }
    btn.style.width = to + "px";
    if (next === "error" && !reduce.matches) {
      btn.classList.remove("is-shake"); void btn.offsetWidth; btn.classList.add("is-shake");
    }
    phase = next;
  };
  btn.addEventListener("animationend", (e) => { if (e.animationName === "k-shake") btn.classList.remove("is-shake"); });

  const sync = () => {
    window.clearTimeout(resetTimer);
    const next = PHASE[form.getAttribute("data-state")] || "idle";
    setPhase(next);
    if (next === "success") resetTimer = window.setTimeout(() => setPhase("idle"), 4000);
  };
  new MutationObserver(sync).observe(form, { attributes: true, attributeFilter: ["data-state"] });
  window.addEventListener("resize", () => { if (phase !== "loading") btn.style.width = ""; });
  sync();
})();

