/* ===================================================================
   Devesh Tiwari — Research Lab Portfolio (index.js)
   =================================================================== */

/* ===================== DATA ===================== */
const PROJECTS = [
    {
        title: "Term-AI", cat: "AI & Research", tag: "Open Source · CLI", color: "var(--c-violet)",
        desc: "Multi-model AI agent CLI — a sleek, asynchronous, terminal-native assistant engineered as an installable tool (Textual + LangChain + OpenRouter).",
        stack: ["Python", "Textual", "LangChain", "OpenRouter"], link: "https://github.com/Devesh-tiw/Term-AI"
    },
    {
        title: "SPARSHA", cat: "AI & Research", tag: "NLP · Healthcare", color: "var(--c-emerald)",
        desc: "Sanskrit Pharmacology Assistant for Rational Symptom-based Herb Analysis — bridging traditional knowledge and ML.",
        stack: ["Python", "NLP", "Transformers"], link: "https://github.com/Devesh-tiw/SPARSHA"
    },
    {
        title: "Indiadarshnam", cat: "Full-Stack", tag: "Web", color: "var(--c-amber)",
        desc: "Platform to discover temples, suggest best-priced hotels, and provide travel guidance & local recommendations.",
        stack: ["JavaScript", "HTML/CSS", "Maps API"], link: "https://github.com/Devesh-tiw/Indiadarshnam"
    },
    {
        title: "StructSense", cat: "Edge & Robotics", tag: "Edge IoT", color: "var(--c-cyan)",
        desc: "Structural health monitoring prototype (ESP32, MPU6050, piezoelectric) with a Streamlit + Web Serial telemetry dashboard.",
        stack: ["ESP32", "MPU6050", "Streamlit", "Web Serial"], link: null
    }
];

const STATIONS = {
    projects: {
        icon: "🧪", color: "var(--c-rose)", kicker: "WORKBENCH // FEATURED PROJECTS", title: "Lab Workbench — Featured Projects",
        render: () => renderProjects("All")
    },
    publications: {
        icon: "📚", color: "var(--c-emerald)", kicker: "GLASS CABINET // RESEARCH", title: "Publications & Research Tracks",
        render: () => `
          <div class="card-grid">
            <article class="card"><span class="badge">Peer-Reviewed Journal</span>
              <h3>Deep Learning Enhanced Mathematical Model for Malware Propagation under Two-Level Security Protection</h3>
              <p>S. Kumar, R. P. Chauhan, D. Tiwari, C. H. Manvitha — Proceedings of the National Academy of Sciences, India Section A: Physical Sciences, 2026.</p>
              <a class="card-link" href="https://scholar.google.com/citations?user=NTTMR2wAAAAJ&hl=en" target="_blank" rel="noopener">View on Google Scholar →</a></article>
          </div>`
    },
    stack: {
        icon: "🎛️", color: "var(--c-blue)", kicker: "OPEN FLASK SHELF // INSTRUMENTS", title: "Tech Stack & Engineering Instruments",
        render: () => `
          <div class="meter-list">
            <div class="meter-group" style="--cc:var(--c-cyan)"><h4 class="mono"><span>01 // LANGUAGES</span><span>CORE</span></h4>
              <div class="meter"><div class="meter-label"><span>Python</span><span class="mono">96%</span></div><div class="meter-track"><div class="meter-fill" data-pct="96"></div></div></div>
              <div class="meter"><div class="meter-label"><span>C / C++</span><span class="mono">86%</span></div><div class="meter-track"><div class="meter-fill" data-pct="86"></div></div></div>
              <div class="meter"><div class="meter-label"><span>Java, SQL, HTML/CSS/JS, LaTeX</span><span class="mono">84%</span></div><div class="meter-track"><div class="meter-fill" data-pct="84"></div></div></div>
            </div>
            <div class="meter-group" style="--cc:var(--c-violet)"><h4 class="mono"><span>02 // AI, ML &amp; MATH</span><span>RESEARCH</span></h4>
              <div class="chip-row"><span class="chip">PyTorch</span><span class="chip">Scikit-learn</span><span class="chip">NumPy</span><span class="chip">SciPy</span><span class="chip">CVXOPT</span><span class="chip">YOLOv8</span><span class="chip">OpenCV</span><span class="chip">LangChain</span><span class="chip">Optimal Control</span><span class="chip">SVD/QR/LU</span><span class="chip">Fractional Calculus</span></div></div>
            <div class="meter-group" style="--cc:var(--c-amber)"><h4 class="mono"><span>03 // BACKEND &amp; CLOUD</span><span>INFRA</span></h4>
              <div class="chip-row"><span class="chip">FastAPI</span><span class="chip">Django</span><span class="chip">PostgreSQL</span><span class="chip">Firebase</span><span class="chip">AWS S3</span><span class="chip">WebRTC</span><span class="chip">Linux</span></div></div>
            <div class="meter-group" style="--cc:var(--c-emerald)"><h4 class="mono"><span>04 // EDGE &amp; HARDWARE</span><span>ROBOTICS</span></h4>
              <div class="chip-row"><span class="chip">NVIDIA Jetson</span><span class="chip">ESP32</span><span class="chip">MPU6050</span><span class="chip">LiDAR</span><span class="chip">Intel RealSense</span><span class="chip">Piezoelectric</span></div></div>
          </div>`
    },
    awards: {
        icon: "🏆", color: "var(--c-amber)", kicker: "WALL BOARD // CREDENTIALS", title: "Education, Awards & Certifications",
        render: () => `
          <div class="card-grid">
            <article class="card" style="--cc:var(--c-violet)"><span class="badge">Education</span><h3>B.Tech in Artificial Intelligence Engineering</h3><p>Amrita Vishwa Vidyapeetham, Amaravati — AI Researcher, Patent Applicant &amp; aspiring Cloud AI Architect.</p></article>
            <article class="card" style="--cc:var(--c-amber)"><span class="badge">ISRO Certified (2×)</span><h3>Indian Institute of Remote Sensing (IIRS)</h3><p>Dual certifications in remote sensing, geospatial pipelines &amp; Earth observation.</p></article>
            <article class="card" style="--cc:var(--c-emerald)"><span class="badge">State Recognition</span><h3>Council of Science &amp; Technology, UP</h3><p>Project recognition by the State Minister and official CST-UP certification.</p></article>
            <article class="card" style="--cc:var(--c-cyan)"><span class="badge">Leadership</span><h3>Robotics Club &amp; ISRO BAH 2026</h3><p>Former IT Manager &amp; Core Member; ISRO Bharatiya Antariksh Hackathon 2026 participant.</p></article>
          </div>`
    },
    about: {
        icon: "📐", color: "var(--c-violet)", kicker: "WHITEBOARD // RESEARCH PHILOSOPHY", title: "About Devesh Tiwari",
        render: () => `
          <div class="about-grid">
            <div class="about-card">
              <p>I'm <b>Devesh Tiwari</b>, a B.Tech Artificial Intelligence Engineering student at <b>Amrita Vishwa Vidyapeetham, Amaravati</b>. My work sits at the intersection of rigorous applied mathematics (Optimal Control, Fractional Calculus, Linear Algebra) and lean, deployable hardware-software systems.</p>
              <p>Whether formulating non-Markovian cyber-defense models with Pontryagin's Maximum Principle, architecting dual-agent agricultural robotics on <b>NVIDIA Jetson</b>, or building molecular <b>DNA storage databases</b> on FastAPI &amp; AWS S3 — I turn first-principles theory into tangible engineering.</p>
              <div class="stat-row">
                <div class="stat"><b>10+</b><span>Projects</span></div>
                <div class="stat"><b>1</b><span>Journal paper</span></div>
                <div class="stat"><b>2×</b><span>ISRO IIRS</span></div>
              </div>
            </div>
            <div class="about-card">
              <ul class="fact-list">
                <li><span class="tick">✓</span><div><b>Education</b><br><span style="color:var(--ink-muted);font-size:.85rem">B.Tech AI Engineering — Amrita Vishwa Vidyapeetham</span></div></li>
                <li><span class="tick">✓</span><div><b>Research</b><br><span style="color:var(--ink-muted);font-size:.85rem">Machine Learning · AI · Deep Learning · Optimal Control</span></div></li>
                <li><span class="tick">✓</span><div><b>Leadership</b><br><span style="color:var(--ink-muted);font-size:.85rem">IT Manager &amp; Core Member, Robotics Club</span></div></li>
                <li><span class="tick">✓</span><div><b>Recognition</b><br><span style="color:var(--ink-muted);font-size:.85rem">CST-UP State Minister recognition</span></div></li>
              </ul>
            </div>
          </div>`
    },
    contact: {
        icon: "📡", color: "var(--c-cyan)", kicker: "DESK // COMMS TERMINAL", title: "Connect with Devesh Tiwari",
        render: () => `
          <p style="color:var(--ink-muted);margin-bottom:14px;">Open to research collaborations and engineering builds. Reach out through any channel:</p>
          <div class="comms-grid">
            <a class="comms" style="--cc:var(--c-violet)" href="https://github.com/Devesh-tiw" target="_blank" rel="noopener"><span style="font-size:1.3rem">💻</span><div><strong>GitHub</strong><small>github.com/Devesh-tiw</small></div></a>
            <a class="comms" style="--cc:var(--c-emerald)" href="https://scholar.google.com/citations?user=NTTMR2wAAAAJ&hl=en" target="_blank" rel="noopener"><span style="font-size:1.3rem">🎓</span><div><strong>Google Scholar</strong><small>Publications &amp; Citations</small></div></a>
            <a class="comms" style="--cc:var(--c-blue)" href="https://www.linkedin.com/in/devesh-tiwari-ai/" target="_blank" rel="noopener"><span style="font-size:1.3rem">🔗</span><div><strong>LinkedIn</strong><small>linkedin.com/in/devesh-tiwari-ai</small></div></a>
            <a class="comms" style="--cc:var(--c-pink)" href="https://x.com/deveshind_1" target="_blank" rel="noopener"><span style="font-size:1.3rem">🐦</span><div><strong>X (Twitter)</strong><small>x.com/deveshind_1</small></div></a>
            <div class="comms" style="--cc:var(--c-amber)" data-copy="devesht373@gmail.com"><span style="font-size:1.3rem">✉️</span><div><strong>Copy Email</strong><small>devesht373@gmail.com</small></div></div>
          </div>`
    }
};

function renderProjects(active) {
    const cats = ["All", "AI & Research", "Edge & Robotics", "Full-Stack"];
    const list = active === "All" ? PROJECTS : PROJECTS.filter(p => p.cat === active);
    const pills = cats.map(c => `<button class="filter-pill ${c === active ? 'active' : ''}" data-f="${c}">${c}</button>`).join("");
    const cards = list.map(p => `
        <article class="card" style="--cc:${p.color}">
          <span class="badge">${p.tag}</span>
          <h3>${p.title}</h3><p>${p.desc}</p>
          <div class="chip-row">${p.stack.map(s => `<span class="chip">${s}</span>`).join("")}</div>
          ${p.link ? `<a class="card-link" href="${p.link}" target="_blank" rel="noopener">View on GitHub →</a>` : `<span class="card-link">Hardware Prototype</span>`}
        </article>`).join("");
    return `<div class="filter-row">${pills}</div><div class="card-grid">${cards || '<p style="color:var(--ink-muted)">No projects in this category yet.</p>'}</div>`;
}

/* ===================== CONTROLS ===================== */
const $ = id => document.getElementById(id);
const root = document.documentElement;
const viewport = $("viewport");
const hudMode = $("hudMode");
const bulbTip = $("bulbTip");
const dockBulbLabel = $("dockBulbLabel");

const FAN = [{ l: "OFF", d: "0s" }, { l: "LOW", d: "2.3s" }, { l: "MED", d: "1.05s" }, { l: "HIGH", d: "0.4s" }];
let dark = root.getAttribute("data-theme") === "night", fan = 1;
const fanBlades = $("fanBlades");
const fanBadge = $("dockFanLabel");
const fanTip = $("fanTip");

function applyFan() { const f = FAN[fan]; fanBlades.style.setProperty("--fan-speed", f.d); fanBadge.textContent = f.l; fanTip.textContent = `Speed: ${f.l} — click to cycle`; }
function cycleFan() { fan = (fan + 1) % FAN.length; applyFan(); toast(`🌀 Fan: ${FAN[fan].l}`); }

function applyTheme() {
    root.setAttribute("data-theme", dark ? "night" : "day");
    hudMode.textContent = dark ? "NIGHT LAB" : "DAY LAB";
    dockBulbLabel.textContent = dark ? "NIGHT" : "DAY";
    bulbTip.textContent = dark ? "Click for Day Lab" : "Click for Night Lab";
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", dark ? "#0a0b1c" : "#eef0ff");
}
function toggleLight() {
    dark = !dark; applyTheme();
    $("obj-bulb").classList.add("is-pulling");
    setTimeout(() => $("obj-bulb").classList.remove("is-pulling"), 230);
    toast(dark ? "🌙 Night Lab — neon mode" : "☀️ Day Lab — pastel mode");
}

let toastT;
function toast(m) { const t = $("toast"); t.textContent = m; t.classList.add("show"); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("show"), 2300); }
function copyText(t) {
    if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(t).then(() => toast("✉️ Email copied!"), () => toast("Email: " + t));
        return;
    }
    const ta = document.createElement("textarea"); ta.value = t; ta.style.position = "fixed"; ta.style.opacity = "0"; document.body.appendChild(ta); ta.select();
    try { document.execCommand("copy"); toast("✉️ Email copied!"); } catch { toast("Email: " + t); } document.body.removeChild(ta);
}

/* ===================== MODAL (zoom) ===================== */
const modal = $("modal");
const dBody = $("dBody");
function bindProjFilter() {
    dBody.querySelectorAll("[data-f]").forEach(b => b.addEventListener("click", () => { dBody.innerHTML = renderProjects(b.dataset.f); bindProjFilter(); }));
}
function openStation(key) {
    const s = STATIONS[key]; if (!s) return;
    modal.style.setProperty("--st", s.color);
    $("dIcon").textContent = s.icon;
    $("dKicker").textContent = s.kicker;
    $("dTitle").textContent = s.title;
    dBody.innerHTML = s.render();
    dBody.scrollTop = 0;
    modal.classList.add("open"); viewport.classList.add("zoomed");
    requestAnimationFrame(() => dBody.querySelectorAll(".meter-fill").forEach(f => f.style.width = f.dataset.pct + "%"));
    bindProjFilter();
}
function closeModal() { modal.classList.remove("open"); viewport.classList.remove("zoomed"); }

document.querySelectorAll("[data-station]").forEach(el => {
    const fn = () => openStation(el.dataset.station);
    el.addEventListener("click", fn);
    el.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); fn(); } });
});
document.querySelectorAll(".dock-btn[data-open]").forEach(b => b.addEventListener("click", () => openStation(b.dataset.open)));
$("dClose").addEventListener("click", closeModal);
modal.addEventListener("click", e => { if (e.target === modal) closeModal(); });
document.addEventListener("keydown", e => { if (e.key === "Escape" && modal.classList.contains("open")) closeModal(); });
dBody.addEventListener("click", e => { const c = e.target.closest("[data-copy]"); if (c) copyText(c.dataset.copy); });

/* ===================== BINDINGS ===================== */
$("obj-bulb").addEventListener("click", toggleLight);
$("obj-fan").addEventListener("click", cycleFan);
[["obj-bulb", toggleLight], ["obj-fan", cycleFan]].forEach(([id, fn]) =>
    $(id).addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); fn(); } }));
$("bulbBtn").addEventListener("click", toggleLight);
$("dockBulb").addEventListener("click", toggleLight);
$("dockFan").addEventListener("click", cycleFan);
document.querySelectorAll(".dock-btn[data-target]").forEach(b => {
    const t = $(b.dataset.target); if (!t) return;
    b.addEventListener("mouseenter", () => t.classList.add("is-hi")); b.addEventListener("mouseleave", () => t.classList.remove("is-hi"));
    b.addEventListener("focus", () => t.classList.add("is-hi")); b.addEventListener("blur", () => t.classList.remove("is-hi"));
});

/* ===================== FLOATING PARTICLES ===================== */
(function spawnParticles() {
    const box = $("particles"); if (!box) return;
    const cols = ["#22d3ee", "#a78bfa", "#f472b6", "#fbbf24", "#34d399", "#60a5fa"];
    const n = window.innerWidth < 640 ? 14 : 28;
    for (let i = 0; i < n; i++) {
        const s = document.createElement("span");
        s.style.left = (Math.random() * 100).toFixed(2) + "%";
        s.style.setProperty("--s", (2 + Math.random() * 3).toFixed(1) + "px");
        s.style.setProperty("--pc", cols[i % cols.length]);
        s.style.setProperty("--d", (12 + Math.random() * 14).toFixed(1) + "s");
        s.style.setProperty("--dl", (-Math.random() * 26).toFixed(1) + "s");
        s.style.setProperty("--dx", ((Math.random() - .5) * 120).toFixed(0) + "px");
        box.appendChild(s);
    }
})();

/* ===================== PERMANENT MODEL TRAINING (desk monitor) ===================== */
const Training = (() => {
    const EPOCHS = 100, X0 = 160, W = 92, Y0 = 92, H = 46;
    const el = {
        loss: $("lossLine"), val: $("valLine"), acc: $("accLine"), area: $("lossArea"),
        lossHead: $("lossHead"), accHead: $("accHead"),
        epoch: $("trEpoch"), lossTxt: $("trLoss"), accTxt: $("trAcc"),
        prog: $("trProg"), gpu: $("trGpu"), gpuTxt: $("trGpuTxt"), lr: $("trLr"),
        log: $("trLog"), status: $("trStatus"), dot: $("trDot"), run: $("trRun"),
        saved: $("trSaved"), savedTxt: $("trSavedTxt"), hudAcc: $("hudAcc")
    };
    if (!el.loss) return null;

    let run = 0, ep, k, pL, pV, pA, best, hold = 0;
    const MSG = ["forward pass", "backprop ∇", "optimizer.step()", "AdamW update", "eval on val set", "batch 64/64", "grad clip 1.0"];
    const xOf = e => (X0 + (e / EPOCHS) * W).toFixed(1);
    const yLoss = v => Math.max(44, Y0 - (v / 2.4) * H).toFixed(1);
    const yAcc = v => (Y0 - v * H).toFixed(1);

    function reset() {
        run++; ep = 0; best = 0; hold = 0;
        k = 16 + Math.random() * 10;                 // each run converges a bit differently
        pL = [`${X0},${yLoss(2.3)}`]; pV = [`${X0},${yLoss(2.38)}`]; pA = [`${X0},${yAcc(0.1)}`];
        el.run.textContent = `· run ${String(run).padStart(2, "0")}`;
        el.status.textContent = "RUNNING"; el.status.setAttribute("fill", "#34d399"); el.dot.setAttribute("fill", "#34d399");
        el.saved.classList.remove("show");
        el.log.textContent = "» initializing model weights…";
        draw(2.3, 0.1);
    }

    function draw(loss, acc) {
        el.loss.setAttribute("points", pL.join(" "));
        el.val.setAttribute("points", pV.join(" "));
        el.acc.setAttribute("points", pA.join(" "));
        const last = pL[pL.length - 1].split(",");
        el.area.setAttribute("d", `M${X0},${Y0} L${pL.join(" L")} L${last[0]},${Y0} Z`);
        el.lossHead.setAttribute("cx", last[0]); el.lossHead.setAttribute("cy", last[1]);
        const la = pA[pA.length - 1].split(",");
        el.accHead.setAttribute("cx", la[0]); el.accHead.setAttribute("cy", la[1]);
        el.epoch.textContent = `${String(ep).padStart(3, "0")}/${EPOCHS}`;
        el.lossTxt.textContent = loss.toFixed(3);
        el.accTxt.textContent = (acc * 100).toFixed(1) + "%";
        el.prog.setAttribute("width", ((ep / EPOCHS) * 150).toFixed(1));
        el.hudAcc.textContent = `acc ${(acc * 100).toFixed(1)}%`;
    }

    function step() {
        if (document.hidden) return;
        // Holding on the "MODEL SAVED" screen, then start a fresh run
        if (hold > 0) { if (--hold === 0) reset(); return; }

        ep++;
        const noise = (a) => (Math.random() - .5) * a;
        const loss = Math.max(0.03, 2.3 * Math.exp(-ep / k) + 0.05 + noise(0.09) * Math.exp(-ep / 70));
        const val = Math.max(0.05, loss + 0.06 + 0.05 * Math.max(0, (ep - 55) / 45) + noise(0.07));
        const acc = Math.min(0.993, Math.max(0.1, 1 - 0.9 * Math.exp(-ep / (k * 0.8)) + noise(0.014)));
        best = Math.max(best, acc);
        pL.push(`${xOf(ep)},${yLoss(loss)}`); pV.push(`${xOf(ep)},${yLoss(val)}`); pA.push(`${xOf(ep)},${yAcc(acc)}`);

        const lr = 3e-4 * 0.5 * (1 + Math.cos(Math.PI * ep / EPOCHS));   // cosine schedule
        el.lr.textContent = `lr ${lr.toExponential(1)}`;
        const g = 86 + Math.floor(Math.random() * 13);
        el.gpu.setAttribute("width", (62 * g / 100).toFixed(1)); el.gpuTxt.textContent = g + "%";
        el.log.textContent = `» ep ${ep}: ${MSG[ep % MSG.length]} · val ${val.toFixed(3)}`;
        draw(loss, acc);

        if (ep >= EPOCHS) {
            el.status.textContent = "DONE"; el.status.setAttribute("fill", "#22d3ee"); el.dot.setAttribute("fill", "#22d3ee");
            el.savedTxt.textContent = `best_acc ${(best * 100).toFixed(1)}% · ckpt_run${String(run).padStart(2, "0")}.pt`;
            el.saved.classList.add("show");
            hold = 7;   // ~3.4s on the saved screen
        }
    }

    reset();
    setInterval(step, 480);
    return { reset };
})();

/* ===================== INIT ===================== */
applyTheme();
applyFan();
setTimeout(() => toast("Click any station in the lab to explore →"), 700);
