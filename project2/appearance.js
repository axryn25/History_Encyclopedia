/* ═══════════════════════════════════════════════
   ANCIENT UNIVERSITIES — Appearance Controller
   ═══════════════════════════════════════════════ */

(function () {
    const body = document.body;

    /* ── TEXT SIZE ── */
    document.querySelectorAll('input[name="textSize"]').forEach(input => {
        input.addEventListener("change", () => {
            body.classList.remove("text-small", "text-standard", "text-large");
            body.classList.add("text-" + input.value);
            localStorage.setItem("textSize", input.value);
        });
    });

    /* ── WIDTH ── */
    document.querySelectorAll('input[name="width"]').forEach(input => {
        input.addEventListener("change", () => {
            body.classList.remove("wide");
            if (input.value === "wide") body.classList.add("wide");
            localStorage.setItem("width", input.value);
        });
    });

    /* ── THEME ── */
    document.querySelectorAll('input[name="theme"]').forEach(input => {
        input.addEventListener("change", () => {
            body.classList.remove("light", "dark");
            body.classList.add(input.value);
            localStorage.setItem("theme", input.value);
        });
    });

    /* ── LOAD SAVED SETTINGS ── */
    window.addEventListener("DOMContentLoaded", () => {
        const textSize = localStorage.getItem("textSize") || "standard";
        const width    = localStorage.getItem("width")    || "standard";
        const theme    = localStorage.getItem("theme")    || "light";

        body.classList.add("text-" + textSize);
        body.classList.add(theme);
        if (width === "wide") body.classList.add("wide");

        const tsEl = document.querySelector(`input[name="textSize"][value="${textSize}"]`);
        const wEl  = document.querySelector(`input[name="width"][value="${width}"]`);
        const thEl = document.querySelector(`input[name="theme"][value="${theme}"]`);

        if (tsEl) tsEl.checked = true;
        if (wEl)  wEl.checked  = true;
        if (thEl) thEl.checked = true;
    });

    /* ── SCROLL REVEAL ── */
    window.addEventListener("DOMContentLoaded", () => {
        const targets = document.querySelectorAll("h2, p, ul, .intro");
        targets.forEach(el => el.classList.add("reveal"));

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("revealed");
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.08 });

        targets.forEach(el => observer.observe(el));
    });

})();