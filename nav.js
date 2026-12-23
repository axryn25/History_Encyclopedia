// ═══════════════════════════════════════════
//  nav.js  —  Navigation & Page Transitions
//  Glimpses of the Past
// ═══════════════════════════════════════════

import { onAuth, logOut, currentUser } from "./firebase.js";

/* ─────────────────────────────────────────
   CURTAIN TRANSITION
   Every page has <div class="curtain" id="curtain">
   On load  → curtain slides UP  (reveal)
   On leave → curtain slides DOWN (exit)
───────────────────────────────────────── */
export function initCurtain() {
    const curtain = document.getElementById("curtain");
    if (!curtain) return;

    // Slide curtain away on page load
    gsap.set(curtain, { y: 0 });
    gsap.to(curtain, {
        y: "-100%",
        duration: 0.9,
        ease: "power3.inOut",
        delay: 0.1,
        onComplete: () => { curtain.style.pointerEvents = "none"; }
    });
}

// Navigate with curtain exit animation
export function goTo(url) {
    const curtain = document.getElementById("curtain");
    if (!curtain) { window.location.href = url; return; }
    curtain.style.pointerEvents = "all";
    gsap.to(curtain, {
        y: 0,
        duration: 0.75,
        ease: "power3.inOut",
        onComplete: () => { window.location.href = url; }
    });
}

// Attach goTo to ALL nav links that point to local html pages
export function initNavLinks() {
    document.querySelectorAll("a[href]").forEach(link => {
        const href = link.getAttribute("href");
        if (!href || href.startsWith("http") || href.startsWith("#") || href.startsWith("mailto")) return;
        link.addEventListener("click", e => {
            e.preventDefault();
            goTo(href);
        });
    });
}

/* ─────────────────────────────────────────
   ACTIVE NAV LINK
   Adds .active class to current page link
───────────────────────────────────────── */
export function setActiveNav() {
    const current = window.location.pathname.split("/").pop() || "home.html";
    document.querySelectorAll(".site-nav a").forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href") === current) {
            link.classList.add("active");
        }
    });
}

/* ─────────────────────────────────────────
   STICKY NAVBAR SCROLL EFFECT
   Header shrinks + gets semi-transparent on scroll
───────────────────────────────────────── */
export function initStickyHeader() {
    const header = document.querySelector(".site-header");
    if (!header) return;
    const originalHeight = header.offsetHeight;

    window.addEventListener("scroll", () => {
        const scrolled = window.scrollY > 60;
        header.style.transition = "all 0.4s ease";
        if (scrolled) {
            header.style.height        = "80px";
            header.style.background    = "rgba(20,10,3,0.92)";
            header.style.backdropFilter = "blur(10px)";
            header.style.position      = "sticky";
            header.style.top           = "0";
            header.style.zIndex        = "500";
            header.style.boxShadow     = "0 1px 0 rgba(201,168,76,0.15)";
        } else {
            header.style.height        = "";
            header.style.background    = "";
            header.style.backdropFilter = "";
            header.style.position      = "";
            header.style.boxShadow     = "";
        }
    }, { passive: true });
}

/* ─────────────────────────────────────────
   BACK-TO-TOP BUTTON
   Injects a floating button, appears after scroll
───────────────────────────────────────── */
export function initBackToTop() {
    const btn = document.createElement("button");
    btn.id = "backToTop";
    btn.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="18 15 12 9 6 15"/></svg>`;
    btn.style.cssText = `
        position: fixed; bottom: 32px; right: 32px;
        width: 44px; height: 44px;
        background: rgba(20,10,3,0.85);
        border: 1px solid rgba(201,168,76,0.35);
        color: #C9A84C; cursor: pointer;
        display: flex; align-items: center; justify-content: center;
        opacity: 0; pointer-events: none; z-index: 400;
        transition: opacity 0.3s, box-shadow 0.3s, background 0.3s;
        backdrop-filter: blur(6px);
    `;
    btn.addEventListener("mouseenter", () => {
        btn.style.background  = "rgba(201,168,76,0.15)";
        btn.style.boxShadow   = "0 0 20px rgba(201,168,76,0.2)";
    });
    btn.addEventListener("mouseleave", () => {
        btn.style.background  = "rgba(20,10,3,0.85)";
        btn.style.boxShadow   = "";
    });
    btn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
    document.body.appendChild(btn);

    window.addEventListener("scroll", () => {
        const show = window.scrollY > 300;
        btn.style.opacity       = show ? "1" : "0";
        btn.style.pointerEvents = show ? "all" : "none";
    }, { passive: true });
}

/* ─────────────────────────────────────────
   AUTH NAV STATE
   Shows "Log Out" if user is logged in,
   hides Sign Up / Log In if not needed
───────────────────────────────────────── */
export function initAuthNav() {
    // Detect if this is an auth page (login / signup)
    const page = window.location.pathname.split("/").pop() || "";
    const isAuthPage = page === "login.html" || page === "signup.html";

    onAuth(user => {
        // ── Elements present on ALL pages ──
        const logoutBtn   = document.getElementById("navLogout");
        const logoutDot   = document.getElementById("navLogoutDot");
        const loginLink   = document.getElementById("navLogin");
        const loginDot    = document.getElementById("navLoginDot");
        const signupLink  = document.getElementById("navSignup");
        const signupDot   = document.getElementById("navSignupDot");
        const profileLink = document.getElementById("navProfile");
        const profileDot  = document.getElementById("navProfileDot");

        // ── Elements only on auth pages ──
        const navHome     = document.getElementById("navHome");
        const navHomeDot  = document.getElementById("navHomeDot");
        const navAbout    = document.getElementById("navAbout");
        const navAboutDot = document.getElementById("navAboutDot");

        function show(el) { if (el) el.style.display = "inline-block"; }
        function hide(el) { if (el) el.style.display = "none"; }

        if (user) {
            // Logged in — hide Sign Up / Log In, show Profile + Logout
            hide(loginLink); hide(loginDot);
            hide(signupLink); hide(signupDot);
            show(logoutBtn); show(logoutDot);
            show(profileLink); show(profileDot);

            if (isAuthPage) {
                // On login/signup page after auth → show Home + About too, then redirect
                show(navHome); show(navHomeDot);
                show(navAbout); show(navAboutDot);
                // Redirect to home
                goTo("home.html");
            }
        } else {
            // Not logged in — show Sign Up / Log In, hide Profile + Logout
            show(loginLink); show(loginDot);
            show(signupLink); show(signupDot);
            hide(logoutBtn); hide(logoutDot);
            hide(profileLink); hide(profileDot);

            if (isAuthPage) {
                hide(navHome); hide(navHomeDot);
                hide(navAbout); hide(navAboutDot);
            }
        }
    });

    // Wire logout button if it exists
    const logoutBtn = document.getElementById("navLogout");
    if (logoutBtn) {
        logoutBtn.addEventListener("click", async () => {
            await logOut();
            goTo("index.html");
        });
    }
}

/* ─────────────────────────────────────────
   INIT ALL NAV FEATURES  (call once per page)
───────────────────────────────────────── */
export function initNav() {
    initCurtain();
    initNavLinks();
    setActiveNav();
    initStickyHeader();
    initBackToTop();
    initAuthNav();
}
