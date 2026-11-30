/* Shared enquiry form. POST /api/kontakt. Messages are fixed.
   Sets data-state=idle|sending|success|error on the form. */
(function () {
  const MSG = document.documentElement.lang === "en" ? {
    empty: "This field is required.",
    email: "Enter an email address with @ and a domain.",
    consent: "Confirm that you have read the Privacy notice.",
    send: "Your enquiry was not sent. Please try again.",
    sending: "Sending...",
    success: "Thank you. Your enquiry has been sent. We will reply by email."
  } : {
    empty: "Ovo polje je obvezno.",
    email: "Unesite e-mail s @ i domenom.",
    consent: "Potvrdite da ste pročitali Obavijest o privatnosti.",
    send: "Upit nije poslan. Pokušajte ponovno.",
    sending: "Šaljemo…",
    success: "Hvala. Upit je poslan. Odgovorit ćemo e-mailom."
  };
  const forms = document.querySelectorAll("form.upit");
  forms.forEach((form) => {
    const started = Date.now();
    const status = form.querySelector(".form-status");
    const button = form.querySelector('button[type="submit"]');
    const setState = (s) => {
      form.setAttribute("data-state", s);
      form.classList.toggle("is-sending", s === "sending");
    };
    setState(form.getAttribute("data-state") || "idle");
    const showErr = (name, text) => {
      const el = form.querySelector('.err[data-for="' + name + '"]');
      if (!el) return;
      if (text) { el.hidden = false; el.textContent = text; }
      else { el.hidden = true; el.textContent = ""; }
    };
    const emailOk = (v) => {
      const s = (v || "").trim();
      const at = s.indexOf("@");
      if (at < 1) return false;
      const domain = s.slice(at + 1);
      return domain.includes(".") && domain.split(".").every((p) => p.length > 0) && !s.includes(" ");
    };
    const validate = () => {
      let ok = true;
      const ime = form.ime.value.trim();
      const email = form.email.value.trim();
      const poruka = form.poruka.value.trim();
      const consent = form.consent.checked;
      showErr("ime", ime ? "" : MSG.empty);
      if (!ime) ok = false;
      if (!email) { showErr("email", MSG.empty); ok = false; }
      else if (!emailOk(email)) { showErr("email", MSG.email); ok = false; }
      else showErr("email", "");
      showErr("poruka", poruka ? "" : MSG.empty);
      if (!poruka) ok = false;
      showErr("consent", consent ? "" : MSG.consent);
      if (!consent) ok = false;
      return ok;
    };
    form.addEventListener("input", () => {
      const cur = form.getAttribute("data-state");
      if (cur === "success" || cur === "error") setState("idle");
    });
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (status) { status.hidden = true; status.textContent = ""; }
      if (!validate()) { setState("idle"); return; }
      setState("sending");
      if (button) button.disabled = true;
      if (status) { status.hidden = false; status.textContent = MSG.sending; }
      const body = new FormData(form);
      body.set("elapsedMs", String(Date.now() - started));
      fetch(form.getAttribute("action") || "/api/kontakt", { method: "POST", body, headers: { Accept: "application/json" } })
        .then((r) => {
          if (!r.ok) throw new Error("send");
          const msg = document.createElement("p");
          msg.className = "form-success t-lead";
          msg.tabIndex = -1;
          msg.setAttribute("role", "status");
          msg.setAttribute("aria-live", "polite");
          msg.textContent = MSG.success;
          form.replaceWith(msg);
          msg.focus();
        })
        .catch(() => {
          if (status) status.textContent = MSG.send;
          setState("error");
        })
        .finally(() => {
          if (button) button.disabled = false;
        });
    });
  });
})();
