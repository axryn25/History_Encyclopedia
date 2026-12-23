// ═══════════════════════════════════════════
//  pages.js  —  Per-page initialisation
//  Import this from every HTML page
//
//  Each page calls the right init functions
//  based on what's present in the DOM.
// ═══════════════════════════════════════════

import { initNav, goTo }              from "./nav.js";
import { pageLoadIn, initScrollReveal, initPanels,
         initIntroSequence, initAboutAnimations,
         initAuthAnimations, addShimmer,
         initParallaxHero, initCursorGlow }  from "./animations.js";
import { renderCards, initModal, initSearch } from "./data.js";
import { loginWithEmail, loginWithGoogle,
         signUpWithEmail, logOut,
         onAuth, friendlyError }             from "./firebase.js";

// ── Detect which page we're on ──
const page = window.location.pathname.split("/").pop() || "index.html";

// ── Run on DOM ready ──
document.addEventListener("DOMContentLoaded", () => {

    // ══ COMMON ══
    initNav();
    initCursorGlow();
    initParallaxHero();
    initScrollReveal();

    // ══ INDEX.HTML  (intro splash) ══
    if (page === "index.html" || page === "") {
        initIntroSequence();

        // Wire Enter button
        const enterBtn = document.getElementById("enterBtn");
        if (enterBtn) enterBtn.addEventListener("click", () => goTo("home.html"));
    }

    // ══ HOME.HTML ══
    if (page === "home.html") {
        initPanels();
        addShimmer(document.querySelector(".site-title"));

        pageLoadIn([
            { selector: ".header-content", delay: 0.4 },
            { selector: ".intro",          delay: 0.7 },
            { selector: ".panel",          delay: 0.9 },
            { selector: ".quote-section",  delay: 1.3 },
            { selector: ".site-footer",    delay: 1.5 }
        ]);

        // Panel buttons wire-up
        document.querySelectorAll(".panel").forEach(panel => {
            const target = panel.dataset.target;
            if (target) {
                panel.addEventListener("click", () => goTo(target));
                panel.style.cursor = "pointer";
            }
        });
    }

    // ══ LOGIN.HTML ══
    if (page === "login.html") {
        initAuthAnimations();
        pageLoadIn([
            { selector: ".header-content", delay: 0.4 },
            { selector: "#authCard",        delay: 0.7 },
            { selector: ".site-footer",     delay: 1.0 }
        ]);

        // Email login
        const loginBtn = document.getElementById("loginBtn");
        if (loginBtn) {
            loginBtn.addEventListener("click", async () => {
                const email    = document.getElementById("email").value.trim();
                const password = document.getElementById("password").value;
                const errEl    = document.getElementById("errMsg");
                errEl.textContent = "";
                setLoading(loginBtn, true);
                try {
                    await loginWithEmail(email, password);
                    goTo("home.html");
                } catch (e) {
                    errEl.textContent = friendlyError(e.code);
                } finally {
                    setLoading(loginBtn, false, "Sign In");
                }
            });
        }

        // Enter key submits
        document.getElementById("password")?.addEventListener("keydown", e => {
            if (e.key === "Enter") document.getElementById("loginBtn")?.click();
        });

        // Google login
        const googleBtn = document.getElementById("googleBtn");
        if (googleBtn) {
            googleBtn.addEventListener("click", async () => {
                const errEl = document.getElementById("errMsg");
                setLoading(googleBtn, true);
                try {
                    await loginWithGoogle();
                    goTo("home.html");
                } catch (e) {
                    errEl.textContent = friendlyError(e.code);
                } finally {
                    setLoading(googleBtn, false, googleBtn.dataset.label || "Continue with Google");
                }
            });
        }
    }

    // ══ SIGNUP.HTML ══
    if (page === "signup.html") {
        initAuthAnimations();
        pageLoadIn([
            { selector: ".header-content", delay: 0.4 },
            { selector: "#authCard",        delay: 0.7 },
            { selector: ".site-footer",     delay: 1.0 }
        ]);

        // Password strength indicator
        document.getElementById("password")?.addEventListener("input", e => {
            updatePasswordStrength(e.target.value);
        });

        const signupBtn = document.getElementById("signupBtn");
        if (signupBtn) {
            signupBtn.addEventListener("click", async () => {
                const name     = document.getElementById("name").value.trim();
                const email    = document.getElementById("email").value.trim();
                const password = document.getElementById("password").value;
                const confirm  = document.getElementById("confirmPassword").value;
                const errEl    = document.getElementById("errMsg");
                errEl.textContent = "";

                // Client-side validation
                if (!name)             { errEl.textContent = "Please enter your name.";           return; }
                if (!email)            { errEl.textContent = "Please enter your email.";          return; }
                if (password.length < 6){ errEl.textContent = "Password must be at least 6 characters."; return; }
                if (password !== confirm){ errEl.textContent = "Passwords do not match.";         return; }

                setLoading(signupBtn, true);
                try {
                    await signUpWithEmail(name, email, password);
                    goTo("home.html");
                } catch (e) {
                    errEl.textContent = friendlyError(e.code);
                } finally {
                    setLoading(signupBtn, false, "Create Account");
                }
            });
        }

        document.getElementById("confirmPassword")?.addEventListener("keydown", e => {
            if (e.key === "Enter") document.getElementById("signupBtn")?.click();
        });

        // Google signup
        const googleBtn = document.getElementById("googleBtn");
        if (googleBtn) {
            googleBtn.addEventListener("click", async () => {
                const errEl = document.getElementById("errMsg");
                setLoading(googleBtn, true);
                try {
                    await loginWithGoogle();
                    goTo("home.html");
                } catch (e) {
                    errEl.textContent = friendlyError(e.code);
                } finally {
                    setLoading(googleBtn, false, googleBtn.dataset.label || "Continue with Google");
                }
            });
        }
    }

    // ══ ABOUT.HTML ══
    if (page === "about.html") {
        pageLoadIn([
            { selector: ".header-content", delay: 0.4 },
            { selector: "#aboutTitle",     delay: 0.6 },
            { selector: "#ornament1",      delay: 0.75 },
            { selector: "#para1",          delay: 0.9  },
            { selector: "#para2",          delay: 1.05 },
            { selector: "#imageStrip",     delay: 1.15 },
            { selector: "#teamHeading",    delay: 1.25 },
            { selector: "#teamGrid",       delay: 1.4  },
            { selector: ".site-footer",    delay: 1.55 }
        ]);
        initAboutAnimations();
    }

    // ══ DYNASTIES.HTML (trail-merged page — no data-category) ══
    if (page === "dynasties.html") {
        pageLoadIn([
            { selector: ".header-content", delay: 0.4 },
            { selector: "#pageHero",       delay: 0.65 },
            { selector: "#hub",            delay: 0.85 },
            { selector: "#bottomNav",      delay: 1.1  },
            { selector: "#siteFooter",     delay: 1.3  }
        ]);
        // Curtain reveal
        if (typeof gsap !== "undefined") {
            gsap.set("#curtain", { y: 0 });
            gsap.to("#curtain", { y: "-100%", duration: 0.9, ease: "power3.inOut", delay: 0.1,
                onComplete: () => { const c = document.getElementById("curtain"); if(c) c.style.pointerEvents = "none"; }
            });
        }
    }

    // ══ CONTENT PAGES (universities / civilisation) ══
    // Reads data-category from <main data-category="...">
    const mainEl   = document.querySelector("main[data-category]");
    if (mainEl) {
        // Auth guard — redirect to login if not signed in
        onAuth(user => { if (!user) goTo("login.html"); });
        const category = mainEl.dataset.category;
        pageLoadIn([
            { selector: ".header-content", delay: 0.4 },
            { selector: ".page-intro",     delay: 0.65 },
            { selector: ".search-bar",     delay: 0.8  }
        ]);
        initModal();
        renderCards(category, "#cardGrid");
        initSearch("#searchInput");
    }

});

/* ─────────────────────────────────────────
   HELPERS
───────────────────────────────────────── */

// Loading state for buttons
function setLoading(btn, loading, label) {
    if (loading) {
        btn.dataset.label = btn.textContent;
        btn.textContent   = "Please wait…";
        btn.disabled      = true;
        btn.style.opacity = "0.7";
    } else {
        btn.textContent   = label || btn.dataset.label || "Submit";
        btn.disabled      = false;
        btn.style.opacity = "";
    }
}

// Password strength bar
function updatePasswordStrength(password) {
    const bar = document.getElementById("strengthBar");
    if (!bar) return;
    const score = [
        password.length >= 8,
        /[A-Z]/.test(password),
        /[0-9]/.test(password),
        /[^A-Za-z0-9]/.test(password)
    ].filter(Boolean).length;

    const widths = ["0%", "25%", "50%", "75%", "100%"];
    const colors = ["transparent", "#e07070", "#C9A84C", "#C9A84C", "#6aaa6a"];
    bar.style.width      = widths[score];
    bar.style.background = colors[score];
}
