   /* ===================== DATA ===================== */
        const PROJECTS = [
            {
                title: "Term-AI", cat: "AI & Research", tag: "Open Source · CLI", amber: false,
                desc: "Multi-model AI agent CLI — a sleek, asynchronous, terminal-native assistant engineered as an installable tool (Textual + LangChain + OpenRouter).",
                stack: ["Python", "Textual", "LangChain", "OpenRouter"], link: "https://github.com/Devesh-tiw/Term-AI"
            },
            {
                title: "SPARSHA", cat: "AI & Research", tag: "NLP · Healthcare", amber: false,
                desc: "Sanskrit Pharmacology Assistant for Rational Symptom-based Herb Analysis — bridging traditional knowledge and ML.",
                stack: ["Python", "NLP", "Transformers"], link: "https://github.com/Devesh-tiw/SPARSHA"
            },
            {
                title: "Indiadarshnam", cat: "Full-Stack", tag: "Web", amber: false,
                desc: "Platform to discover temples, suggest best-priced hotels, and provide travel guidance & local recommendations.",
                stack: ["JavaScript", "HTML/CSS", "Maps API"], link: "https://github.com/Devesh-tiw/Indiadarshnam"
            },

            {
                title: "StructSense", cat: "Edge & Robotics", tag: "Edge IoT", amber: false,
                desc: "Structural health monitoring prototype (ESP32, MPU6050, piezoelectric) with a Streamlit + Web Serial telemetry dashboard.",
                stack: ["ESP32", "MPU6050", "Streamlit", "Web Serial"], link: null
            },


        ];

        const STATIONS = {
            projects: {
                icon: "🧪", kicker: "WORKBENCH // FEATURED PROJECTS", title: "Lab Workbench — Featured Projects",
                render: () => renderProjects("All")
            },
            publications: {
                icon: "📚", kicker: "GLASS CABINET // RESEARCH & IP", title: "Publications & Research Tracks",
                render: () => `
          <div class="card-grid">
            <article class="card"><span class="badge">Peer-Reviewed Journal</span>
              <h3>Deep Learning Enhanced Mathematical Model for Malware Propagation under Two-Level Security Protection</h3>
              <p>S. Kumar, R. P. Chauhan, D. Tiwari, C. H. Manvitha — Proceedings of the National Academy of Sciences, India Section A: Physical Sciences, 2026.</p>
              <a class="card-link" href="https://scholar.google.com/citations?user=NTTMR2wAAAAJ&hl=en" target="_blank" rel="noopener">View on Google Scholar →</a></article>
        
          </div>` },
            stack: {
                icon: "🎛️", kicker: "OPEN FLASK SHELF // INSTRUMENTS", title: "Tech Stack & Engineering Instruments",
                render: () => `
          <div class="meter-list">
            <div class="meter-group"><h4 class="mono"><span>01 // LANGUAGES</span><span>CORE</span></h4>
              <div class="meter"><div class="meter-label"><span>Python</span><span class="mono">96%</span></div><div class="meter-track"><div class="meter-fill" data-pct="96"></div></div></div>
              <div class="meter"><div class="meter-label"><span>C / C++</span><span class="mono">86%</span></div><div class="meter-track"><div class="meter-fill" data-pct="86"></div></div></div>
              <div class="meter"><div class="meter-label"><span>Java, SQL, HTML/CSS/JS, LaTeX</span><span class="mono">84%</span></div><div class="meter-track"><div class="meter-fill" data-pct="84"></div></div></div>
            </div>
            <div class="meter-group"><h4 class="mono"><span>02 // AI, ML &amp; MATH</span><span>RESEARCH</span></h4>
              <div class="chip-row"><span class="chip">PyTorch</span><span class="chip">Scikit-learn</span><span class="chip">NumPy</span><span class="chip">SciPy</span><span class="chip">CVXOPT</span><span class="chip">YOLOv8</span><span class="chip">OpenCV</span><span class="chip">LangChain</span><span class="chip">Optimal Control</span><span class="chip">SVD/QR/LU</span><span class="chip">Fractional Calculus</span></div></div>
            <div class="meter-group"><h4 class="mono"><span>03 // BACKEND &amp; CLOUD</span><span>INFRA</span></h4>
              <div class="chip-row"><span class="chip">FastAPI</span><span class="chip">Django</span><span class="chip">PostgreSQL</span><span class="chip">Firebase</span><span class="chip">AWS S3</span><span class="chip">WebRTC</span><span class="chip">Linux</span></div></div>
            <div class="meter-group"><h4 class="mono"><span>04 // EDGE &amp; HARDWARE</span><span>ROBOTICS</span></h4>
              <div class="chip-row"><span class="chip">NVIDIA Jetson</span><span class="chip">ESP32</span><span class="chip">MPU6050</span><span class="chip">LiDAR</span><span class="chip">Intel RealSense</span><span class="chip">Piezoelectric</span></div></div>
          </div>` },
            awards: {
                icon: "🏆", kicker: "WALL BOARD // CREDENTIALS", title: "Education, Awards & Certifications",
                render: () => `
          <div class="card-grid">
            <article class="card"><span class="badge">Education</span><h3>B.Tech in Artificial Intelligence Engineering</h3><p>Amrita Vishwa Vidyapeetham, Amaravati — AI Researcher, Patent Applicant &amp; aspiring Cloud AI Architect.</p></article>
            <article class="card"><span class="badge amber">ISRO Certified (2×)</span><h3>Indian Institute of Remote Sensing (IIRS)</h3><p>Dual certifications in remote sensing, geospatial pipelines &amp; Earth observation.</p></article>
            <article class="card"><span class="badge">State Recognition</span><h3>Council of Science &amp; Technology, UP</h3><p>Project recognition by the State Minister and official CST-UP certification.</p></article>
            <article class="card"><span class="badge">Leadership</span><h3>Robotics Club &amp; ISRO BAH 2026</h3><p>Former IT Manager &amp; Core Member; ISRO Bharatiya Antariksh Hackathon 2026 participant.</p></article>
          </div>` },
            about: {
                icon: "📐", kicker: "WHITEBOARD // RESEARCH PHILOSOPHY", title: "About Devesh Tiwari",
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
          </div>` },
            contact: {
                icon: "📡", kicker: "DESK // COMMS TERMINAL", title: "Connect with Devesh Tiwari",
                render: () => `
          <p style="color:var(--ink-muted);margin-bottom:14px;">Open to research collaborations and engineering builds. Reach out through any channel:</p>
          <div class="comms-grid">
            <a class="comms" href="https://github.com/Devesh-tiw" target="_blank" rel="noopener"><span style="font-size:1.3rem">💻</span><div><strong>GitHub</strong><small>github.com/Devesh-tiw</small></div></a>
            <a class="comms" href="https://scholar.google.com/citations?user=NTTMR2wAAAAJ&hl=en" target="_blank" rel="noopener"><span style="font-size:1.3rem">🎓</span><div><strong>Google Scholar</strong><small>Publications &amp; Citations</small></div></a>
            <a class="comms" href="https://www.linkedin.com/in/devesh-tiwari-ai/" target="_blank" rel="noopener"><span style="font-size:1.3rem">🔗</span><div><strong>LinkedIn</strong><small>linkedin.com/in/devesh-tiwari-ai</small></div></a>
            <a class="comms" href="https://x.com/deveshind_1" target="_blank" rel="noopener"><span style="font-size:1.3rem">🐦</span><div><strong>X (Twitter)</strong><small>x.com/deveshind_1</small></div></a>
            <div class="comms" data-copy="devesht373@gmail.com"><span style="font-size:1.3rem">✉️</span><div><strong>Copy Email</strong><small>devesht373@gmail.com</small></div></div>
          </div>` }
        };

        function renderProjects(active) {
            const cats = ["All", "AI & Research", "Edge & Robotics", "Full-Stack"];
            const list = active === "All" ? PROJECTS : PROJECTS.filter(p => p.cat === active);
            const pills = cats.map(c => `<button class="filter-pill ${c === active ? 'active' : ''}" data-f="${c}">${c}</button>`).join("");
            const cards = list.map(p => `
        <article class="card">
          <span class="badge ${p.amber ? 'amber' : ''}">${p.tag}</span>
          <h3>${p.title}</h3><p>${p.desc}</p>
          <div class="chip-row">${p.stack.map(s => `<span class="chip">${s}</span>`).join("")}</div>
          ${p.link ? `<a class="card-link" href="${p.link}" target="_blank" rel="noopener">View on GitHub →</a>` : `<span class="card-link">Patent / Research</span>`}
        </article>`).join("");
            return `<div class="filter-row">${pills}</div><div class="card-grid">${cards}</div>`;
        }

        /* ===================== CONTROLS ===================== */
        const root = document.documentElement;
        const viewport = document.getElementById("viewport");
        const hudMode = document.getElementById("hudMode");
        const bulbTip = document.getElementById("bulbTip");
        const dockBulbLabel = document.getElementById("dockBulbLabel");

        const FAN = [{ l: "OFF", d: "0s" }, { l: "LOW", d: "2.3s" }, { l: "MED", d: "1.05s" }, { l: "HIGH", d: "0.4s" }];
        let dark = false, fan = 1;
        const fanBlades = document.getElementById("fanBlades");
        const fanBadge = document.getElementById("dockFanLabel");
        const fanTip = document.getElementById("fanTip");

        function applyFan() { const f = FAN[fan]; fanBlades.style.setProperty("--fan-speed", f.d); fanBadge.textContent = f.l; fanTip.textContent = `Speed: ${f.l} — click to cycle`; }
        function cycleFan() { fan = (fan + 1) % FAN.length; applyFan(); toast(`🌀 Fan: ${FAN[fan].l}`); }

        function toggleLight() {
            dark = !dark; root.setAttribute("data-theme", dark ? "night" : "day");
            document.getElementById("obj-bulb").classList.add("is-pulling");
            setTimeout(() => document.getElementById("obj-bulb").classList.remove("is-pulling"), 230);
            hudMode.textContent = dark ? "NIGHT LAB" : "DAY LAB";
            dockBulbLabel.textContent = dark ? "NIGHT" : "DAY";
            bulbTip.textContent = dark ? "Click for Day Lab" : "Click for Night Lab";
            toast(dark ? "🌙 Night Lab" : "☀️ Day Lab");
        }

        let toastT;
        function toast(m) { const t = document.getElementById("toast"); t.textContent = m; t.classList.add("show"); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("show"), 2300); }
        function copyText(t) {
            const ta = document.createElement("textarea"); ta.value = t; ta.style.position = "fixed"; ta.style.opacity = "0"; document.body.appendChild(ta); ta.select();
            try { document.execCommand("copy"); toast("✉️ Email copied!"); } catch { toast("Email: " + t); } document.body.removeChild(ta);
        }

        /* ===================== MODAL (zoom) ===================== */
        const modal = document.getElementById("modal");
        const dBody = document.getElementById("dBody");
        function openStation(key) {
            const s = STATIONS[key]; if (!s) return;
            document.getElementById("dIcon").textContent = s.icon;
            document.getElementById("dKicker").textContent = s.kicker;
            document.getElementById("dTitle").textContent = s.title;
            dBody.innerHTML = s.render();
            modal.classList.add("open"); viewport.classList.add("zoomed");
            dBody.querySelectorAll(".meter-fill").forEach(f => f.style.width = f.dataset.pct + "%");
            // project filter binding
            dBody.querySelectorAll("[data-f]").forEach(b => b.addEventListener("click", () => { dBody.innerHTML = renderProjects(b.dataset.f); bindProjFilter(); }));
        }
        function bindProjFilter() { dBody.querySelectorAll("[data-f]").forEach(b => b.addEventListener("click", () => { dBody.innerHTML = renderProjects(b.dataset.f); bindProjFilter(); })); }
        function closeModal() { modal.classList.remove("open"); viewport.classList.remove("zoomed"); }

        document.querySelectorAll("[data-station]").forEach(el => {
            const fn = () => openStation(el.dataset.station);
            el.addEventListener("click", fn);
            el.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); fn(); } });
        });
        document.querySelectorAll(".dock-btn[data-open]").forEach(b => b.addEventListener("click", () => openStation(b.dataset.open)));
        document.getElementById("dClose").addEventListener("click", closeModal);
        modal.addEventListener("click", e => { if (e.target === modal) closeModal(); });
        document.addEventListener("keydown", e => { if (e.key === "Escape" && modal.classList.contains("open")) closeModal(); });
        dBody.addEventListener("click", e => { const c = e.target.closest("[data-copy]"); if (c) copyText(c.dataset.copy); });

        /* ===================== BINDINGS ===================== */
        document.getElementById("obj-bulb").addEventListener("click", toggleLight);
        document.getElementById("obj-fan").addEventListener("click", cycleFan);
        document.getElementById("bulbBtn").addEventListener("click", toggleLight);
        document.getElementById("dockBulb").addEventListener("click", toggleLight);
        document.getElementById("dockFan").addEventListener("click", cycleFan);
        document.querySelectorAll(".dock-btn[data-target]").forEach(b => {
            const t = document.getElementById(b.dataset.target); if (!t) return;
            b.addEventListener("mouseenter", () => t.classList.add("is-hi")); b.addEventListener("mouseleave", () => t.classList.remove("is-hi"));
            b.addEventListener("focus", () => t.classList.add("is-hi")); b.addEventListener("blur", () => t.classList.remove("is-hi"));
        });

        applyFan();
        setTimeout(() => toast("Click any station in the lab to explore →"), 700);