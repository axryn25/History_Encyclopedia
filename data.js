// ═══════════════════════════════════════════
//  data.js  —  Historical Data via Wikipedia API
//  Glimpses of the Past
// ═══════════════════════════════════════════

const WIKI = "https://en.wikipedia.org/api/rest_v1/page/summary/";

/* ─────────────────────────────────────────
   MASTER DATA  —  all topics defined here.
   Add / remove topics freely.
───────────────────────────────────────── */
export const TOPICS = {
    dynasties: [
        { id: "maurya",      slug: "Maurya_Empire",      label: "Maurya Empire",      years: "322 – 185 BCE" },
        { id: "gupta",       slug: "Gupta_Empire",       label: "Gupta Empire",       years: "320 – 550 CE"  },
        { id: "chola",       slug: "Chola_dynasty",      label: "Chola Dynasty",      years: "300 BCE – 1279 CE" },
        { id: "pallava",     slug: "Pallava_dynasty",    label: "Pallava Dynasty",    years: "275 – 897 CE"  },
        { id: "vijayanagara",slug: "Vijayanagara_Empire",label: "Vijayanagara Empire",years: "1336 – 1646 CE"},
        { id: "kushan",      slug: "Kushan_Empire",      label: "Kushan Empire",      years: "30 – 375 CE"   }
    ],
    universities: [
        { id: "nalanda",     slug: "Nalanda",            label: "Nalanda",            years: "427 – 1197 CE" },
        { id: "takshashila", slug: "Taxila",             label: "Takshashila (Taxila)",years: "600 BCE – 500 CE" },
        { id: "vikramashila",slug: "Vikramashila",       label: "Vikramashila",       years: "783 – 1203 CE" },
        { id: "valabhi",     slug: "Vallabhi",           label: "Valabhi University", years: "6th – 12th c." },
        { id: "somapura",    slug: "Somapura_Mahavihara",label: "Somapura Mahavihara",years: "8th – 12th c." }
    ],
    civilisations: [
        { id: "indus",       slug: "Indus_Valley_Civilisation", label: "Indus Valley Civilisation", years: "3300 – 1300 BCE" },
        { id: "vedic",       slug: "Vedic_period",              label: "Vedic Period",               years: "1500 – 500 BCE" },
        { id: "harappa",     slug: "Harappa",                   label: "Harappa",                    years: "3300 – 1600 BCE" },
        { id: "mohenjo",     slug: "Mohenjo-daro",              label: "Mohenjo-daro",               years: "2500 – 1900 BCE" },
        { id: "vedanta",     slug: "Mahajanapadas",             label: "Mahajanapadas",              years: "700 – 300 BCE"  }
    ]
};

/* ─────────────────────────────────────────
   FETCH ONE ARTICLE SUMMARY
───────────────────────────────────────── */
export async function fetchSummary(slug) {
    try {
        const res  = await fetch(WIKI + encodeURIComponent(slug));
        if (!res.ok) throw new Error("Not found");
        const data = await res.json();
        return {
            title:     data.title,
            extract:   data.extract,
            thumbnail: data.thumbnail?.source || null,
            url:       data.content_urls?.desktop?.page || "#"
        };
    } catch {
        return {
            title:     slug.replace(/_/g, " "),
            extract:   "Summary not available. Please check the Wikipedia article directly.",
            thumbnail: null,
            url:       `https://en.wikipedia.org/wiki/${slug}`
        };
    }
}

/* ─────────────────────────────────────────
   FETCH ALL ITEMS IN A CATEGORY
   Returns array of { ...topic, ...summary }
───────────────────────────────────────── */
export async function fetchCategory(category) {
    const topics = TOPICS[category];
    if (!topics) return [];
    const results = await Promise.all(
        topics.map(async topic => {
            const summary = await fetchSummary(topic.slug);
            return { ...topic, ...summary };
        })
    );
    return results;
}

/* ─────────────────────────────────────────
   RENDER CARDS  —  injects HTML into a container
   Usage: renderCards("dynasties", "#cardGrid")
───────────────────────────────────────── */
export async function renderCards(category, containerSelector) {
    const container = document.querySelector(containerSelector);
    if (!container) return;

    // Show skeletons while loading
    container.innerHTML = TOPICS[category]
        .map(() => `<div class="history-card skeleton"></div>`)
        .join("");

    const items = await fetchCategory(category);

    container.innerHTML = items.map(item => `
        <div class="history-card reveal" id="card-${item.id}">
            <div class="card-img-wrap">
                ${item.thumbnail
                    ? `<img src="${item.thumbnail}" alt="${item.label}" loading="lazy">`
                    : `<div class="card-img-placeholder"></div>`}
                <div class="card-years">${item.years}</div>
            </div>
            <div class="card-body">
                <h3 class="card-title">${item.label}</h3>
                <p class="card-excerpt">${truncate(item.extract, 160)}</p>
                <div class="card-actions">
                    <button class="card-btn-read" onclick="openModal('${item.id}')">
                        Read More
                    </button>
                    <a href="${item.url}" target="_blank" rel="noopener" class="card-btn-wiki">
                        Wikipedia ↗
                    </a>
                </div>
            </div>
        </div>
    `).join("");

    // Store data for modal
    window._historyData = window._historyData || {};
    items.forEach(item => { window._historyData[item.id] = item; });

    // Trigger scroll reveal
    if (typeof initScrollReveal === "function") initScrollReveal();
}

/* ─────────────────────────────────────────
   MODAL — full article popup
───────────────────────────────────────── */
export function initModal() {
    // Inject modal HTML once
    if (document.getElementById("historyModal")) return;
    const modal = document.createElement("div");
    modal.id = "historyModal";
    modal.innerHTML = `
        <div class="modal-backdrop" onclick="closeModal()"></div>
        <div class="modal-box">
            <button class="modal-close" onclick="closeModal()">✕</button>
            <div class="modal-img-wrap">
                <img id="modalImg" src="" alt="" style="display:none">
                <div id="modalImgPlaceholder" class="modal-img-placeholder"></div>
            </div>
            <div class="modal-body">
                <p class="modal-years" id="modalYears"></p>
                <h2 class="modal-title" id="modalTitle"></h2>
                <div class="modal-rule"></div>
                <p class="modal-text" id="modalText"></p>
                <a id="modalWikiLink" href="#" target="_blank" rel="noopener" class="modal-wiki-btn">
                    Read full article on Wikipedia ↗
                </a>
            </div>
        </div>
    `;
    document.body.appendChild(modal);

    // Add styles
    const style = document.createElement("style");
    style.textContent = `
        #historyModal {
            position: fixed; inset: 0; z-index: 8000;
            display: none; align-items: center; justify-content: center;
            padding: 20px;
        }
        #historyModal.open { display: flex; }
        .modal-backdrop {
            position: absolute; inset: 0;
            background: rgba(10,5,0,0.82);
            backdrop-filter: blur(6px);
        }
        .modal-box {
            position: relative; z-index: 1;
            background: linear-gradient(145deg, #3B2008, #1A0E05);
            border: 1px solid rgba(201,168,76,0.25);
            max-width: 680px; width: 100%;
            max-height: 88vh; overflow-y: auto;
            padding: 0 0 36px;
        }
        .modal-close {
            position: absolute; top: 14px; right: 16px;
            background: none; border: none; color: rgba(201,168,76,0.5);
            font-size: 1.1rem; cursor: pointer; z-index: 2;
            transition: color 0.2s;
        }
        .modal-close:hover { color: #C9A84C; }
        .modal-img-wrap { width: 100%; height: 220px; overflow: hidden; position: relative; }
        .modal-img-wrap img { width: 100%; height: 100%; object-fit: cover; filter: sepia(20%); }
        .modal-img-placeholder {
            width: 100%; height: 100%;
            background: linear-gradient(135deg, #3B2008, #2C1A0E);
        }
        .modal-body { padding: 28px 36px 0; }
        .modal-years {
            font-family: 'Cinzel', serif; font-size: 0.6rem;
            letter-spacing: 4px; color: #C9A84C; opacity: 0.7;
            text-transform: uppercase; margin-bottom: 8px;
        }
        .modal-title {
            font-family: 'Cinzel Decorative', serif;
            font-size: clamp(1rem, 2.5vw, 1.4rem);
            color: #F5ECD7; letter-spacing: 3px; margin-bottom: 14px;
        }
        .modal-rule {
            width: 80px; height: 1px;
            background: linear-gradient(90deg, #8B6914, transparent);
            margin-bottom: 18px;
        }
        .modal-text {
            font-family: 'IM Fell English', serif;
            font-size: 0.95rem; line-height: 1.9;
            color: #DEC99A; opacity: 0.88;
            margin-bottom: 24px;
        }
        .modal-wiki-btn {
            display: inline-block; padding: 9px 22px;
            border: 1px solid rgba(201,168,76,0.35); color: #C9A84C;
            font-family: 'Cinzel', serif; font-size: 0.65rem;
            letter-spacing: 3px; text-decoration: none; text-transform: uppercase;
            transition: all 0.3s;
        }
        .modal-wiki-btn:hover { background: rgba(201,168,76,0.1); }
    `;
    document.head.appendChild(style);
}

window.openModal = function(id) {
    const data   = window._historyData?.[id];
    if (!data) return;
    const modal  = document.getElementById("historyModal");
    const img    = document.getElementById("modalImg");
    const ph     = document.getElementById("modalImgPlaceholder");

    document.getElementById("modalYears").textContent  = data.years;
    document.getElementById("modalTitle").textContent  = data.label;
    document.getElementById("modalText").textContent   = data.extract;
    document.getElementById("modalWikiLink").href      = data.url;

    if (data.thumbnail) {
        img.src = data.thumbnail; img.style.display = "block"; ph.style.display = "none";
    } else {
        img.style.display = "none"; ph.style.display = "block";
    }

    modal.classList.add("open");
    gsap.fromTo(".modal-box",
        { opacity: 0, y: 30, scale: 0.97 },
        { opacity: 1, y: 0,  scale: 1, duration: 0.45, ease: "power3.out" }
    );
    document.body.style.overflow = "hidden";
};

window.closeModal = function() {
    const modal = document.getElementById("historyModal");
    gsap.to(".modal-box", {
        opacity: 0, y: 20, duration: 0.3, ease: "power2.in",
        onComplete: () => { modal.classList.remove("open"); document.body.style.overflow = ""; }
    });
};

// Close on Escape key
document.addEventListener("keydown", e => {
    if (e.key === "Escape") window.closeModal?.();
});

/* ─────────────────────────────────────────
   SEARCH FILTER  —  filters visible cards
   Usage: attach to a search input
───────────────────────────────────────── */
export function initSearch(inputSelector, cardSelector = ".history-card") {
    const input = document.querySelector(inputSelector);
    if (!input) return;

    input.addEventListener("input", () => {
        const query = input.value.toLowerCase().trim();
        document.querySelectorAll(cardSelector).forEach(card => {
            const text = card.textContent.toLowerCase();
            const show = !query || text.includes(query);
            gsap.to(card, { opacity: show ? 1 : 0.2, scale: show ? 1 : 0.97, duration: 0.3 });
            card.style.pointerEvents = show ? "" : "none";
        });
    });
}

// ── Helpers ──
function truncate(str, n) {
    if (!str) return "";
    return str.length > n ? str.slice(0, n).trimEnd() + "…" : str;
}
