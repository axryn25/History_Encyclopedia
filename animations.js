// ═══════════════════════════════════════════
//  animations.js  —  GSAP Page Animations
//  Glimpses of the Past
// ═══════════════════════════════════════════

/* ─────────────────────────────────────────
   PAGE LOAD  —  stagger elements in
   Call with a list of { selector, delay }
───────────────────────────────────────── */
export function pageLoadIn(elements) {
    elements.forEach(({ selector, delay = 0, y = 18 }) => {
        gsap.to(selector, {
            opacity: 1,
            y: 0,
            duration: 0.9,
            delay,
            ease: "power3.out",
            onStart: () => {
                gsap.set(selector, { y });
            }
        });
    });
}

/* ─────────────────────────────────────────
   SCROLL REVEAL
   Any element with class .reveal animates
   in when it enters the viewport
───────────────────────────────────────── */
export function initScrollReveal() {
    if (typeof ScrollTrigger === "undefined") return;
    gsap.registerPlugin(ScrollTrigger);

    gsap.utils.toArray(".reveal").forEach(el => {
        gsap.fromTo(el,
            { opacity: 0, y: 30 },
            {
                opacity: 1,
                y: 0,
                duration: 0.9,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: el,
                    start: "top 88%",
                    toggleActions: "play none none none"
                }
            }
        );
    });

    // Stagger children of .reveal-stagger
    gsap.utils.toArray(".reveal-stagger").forEach(container => {
        const children = container.children;
        gsap.fromTo(children,
            { opacity: 0, y: 24 },
            {
                opacity: 1,
                y: 0,
                duration: 0.75,
                stagger: 0.12,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: container,
                    start: "top 85%",
                    toggleActions: "play none none none"
                }
            }
        );
    });
}

/* ─────────────────────────────────────────
   HOME PAGE  —  3-panel split animations
───────────────────────────────────────── */
export function initPanels() {
    const panels = document.querySelectorAll(".panel");
    if (!panels.length) return;

    // On hover: expand label + button
    panels.forEach(panel => {
        const h2  = panel.querySelector("h2");
        const p   = panel.querySelector("p");
        const btn = panel.querySelector(".explore-btn");

        panel.addEventListener("mouseenter", () => {
            if (h2)  gsap.to(h2,  { letterSpacing: "5px", duration: 0.4, ease: "power2.out" });
            if (p)   gsap.to(p,   { opacity: 0.88,  duration: 0.4, ease: "power2.out" });
            if (btn) gsap.to(btn, { opacity: 1, y: 0, duration: 0.35, ease: "back.out(1.5)" });
        });

        panel.addEventListener("mouseleave", () => {
            if (h2)  gsap.to(h2,  { letterSpacing: "3px", duration: 0.4, ease: "power2.out" });
            if (p)   gsap.to(p,   { opacity: 0,    duration: 0.3, ease: "power2.out" });
            if (btn) gsap.to(btn, { opacity: 0, y: 6,  duration: 0.25, ease: "power2.in" });
        });
    });
}

/* ─────────────────────────────────────────
   INTRO SPLASH  —  GSAP timeline sequence
───────────────────────────────────────── */
export function initIntroSequence() {
    const tl = gsap.timeline({ delay: 0.5 });

    tl.to("#mandala",        { opacity: 0.16, duration: 2.2, ease: "power2.out" })
      .to("#mandala svg",    { rotation: 360, duration: 90, repeat: -1, ease: "none" }, "<")
      .to("#preTitle",       { opacity: 1, duration: 1.1, ease: "power3.out" }, "-=1.6")
      .to("#mainTitle",      { opacity: 1, duration: 1.6, ease: "power2.out" }, "-=0.5")
      .to("#titleRule",      { width: "280px", opacity: 1, duration: 1, ease: "power2.inOut" }, "-=0.4")
      .to("#subTitle",       { opacity: 1, duration: 1, ease: "power2.out" }, "-=0.5")
      .to("#enterBtn",       { opacity: 1, duration: 0.9, ease: "back.out(1.4)" }, "-=0.2")
      .to("#bottomOrnament", { opacity: 1, duration: 0.8, ease: "power2.out" }, "-=0.3");

    // Breathing mandala
    gsap.to("#mandala", {
        opacity: 0.1,
        duration: 3.5,
        yoyo: true,
        repeat: -1,
        ease: "sine.inOut",
        delay: 3
    });
}

/* ─────────────────────────────────────────
   ABOUT PAGE  —  team card stagger
───────────────────────────────────────── */
export function initAboutAnimations() {
    const cards = document.querySelectorAll(".team-card");
    if (!cards.length) return;

    cards.forEach((card, i) => {
        gsap.fromTo(card,
            { opacity: 0, y: 20 },
            {
                opacity: 1,
                y: 0,
                duration: 0.7,
                delay: 1.4 + i * 0.1,
                ease: "power2.out"
            }
        );

        // Hover shimmer on team cards
        card.addEventListener("mouseenter", () => {
            gsap.to(card, { scale: 1.02, duration: 0.3, ease: "power2.out" });
        });
        card.addEventListener("mouseleave", () => {
            gsap.to(card, { scale: 1, duration: 0.3, ease: "power2.out" });
        });
    });
}

/* ─────────────────────────────────────────
   AUTH CARD  —  input field focus glow
───────────────────────────────────────── */
export function initAuthAnimations() {
    document.querySelectorAll(".field-group input").forEach(input => {
        input.addEventListener("focus", () => {
            gsap.to(input, { boxShadow: "0 0 18px rgba(201,168,76,0.12)", duration: 0.3 });
        });
        input.addEventListener("blur", () => {
            gsap.to(input, { boxShadow: "none", duration: 0.3 });
        });
    });

    // Button press ripple
    document.querySelectorAll(".btn-primary").forEach(btn => {
        btn.addEventListener("click", () => {
            gsap.fromTo(btn, { scale: 0.97 }, { scale: 1, duration: 0.2, ease: "back.out(2)" });
        });
    });
}

/* ─────────────────────────────────────────
   GOLDEN SHIMMER  —  add to any element
   Usage: addShimmer(document.querySelector(".site-title"))
───────────────────────────────────────── */
export function addShimmer(el) {
    if (!el) return;
    const shimmer = document.createElement("div");
    shimmer.style.cssText = `
        position: absolute; inset: 0; pointer-events: none;
        background: linear-gradient(105deg, transparent 40%, rgba(232,201,122,0.18) 50%, transparent 60%);
        transform: translateX(-100%);
    `;
    el.style.position = "relative";
    el.style.overflow = "hidden";
    el.appendChild(shimmer);

    gsap.to(shimmer, {
        x: "200%",
        duration: 2.4,
        ease: "power1.inOut",
        repeat: -1,
        repeatDelay: 4
    });
}

/* ─────────────────────────────────────────
   PARALLAX HERO BG  —  subtle scroll drift
───────────────────────────────────────── */
export function initParallaxHero() {
    const bg = document.querySelector(".header-bg");
    if (!bg) return;

    window.addEventListener("scroll", () => {
        const y = window.scrollY * 0.25;
        bg.style.transform = `translateY(${y}px)`;
    }, { passive: true });
}

/* ─────────────────────────────────────────
   CURSOR GLOW  —  subtle golden trail
───────────────────────────────────────── */
export function initCursorGlow() {
    const dot = document.createElement("div");
    dot.style.cssText = `
        position: fixed; width: 8px; height: 8px; border-radius: 50%;
        background: rgba(201,168,76,0.55); pointer-events: none;
        z-index: 9000; transform: translate(-50%,-50%);
        transition: opacity 0.3s;
    `;
    const ring = document.createElement("div");
    ring.style.cssText = `
        position: fixed; width: 28px; height: 28px; border-radius: 50%;
        border: 1px solid rgba(201,168,76,0.25); pointer-events: none;
        z-index: 8999; transform: translate(-50%,-50%);
    `;
    document.body.appendChild(ring);
    document.body.appendChild(dot);

    let mx = 0, my = 0;
    document.addEventListener("mousemove", e => {
        mx = e.clientX; my = e.clientY;
        gsap.to(dot,  { x: mx, y: my, duration: 0.15, ease: "power2.out" });
        gsap.to(ring, { x: mx, y: my, duration: 0.4,  ease: "power2.out" });
    });

    // Scale ring on clickable elements
    document.querySelectorAll("a, button, .panel, .explore-btn").forEach(el => {
        el.addEventListener("mouseenter", () => gsap.to(ring, { scale: 1.6, duration: 0.3 }));
        el.addEventListener("mouseleave", () => gsap.to(ring, { scale: 1,   duration: 0.3 }));
    });
}
