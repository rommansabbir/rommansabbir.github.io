/* ============================================================
   ROMMAN SABBIR — dual portfolio
   Mode switch, typed terminal, discography, filters
   ============================================================ */
(() => {
  "use strict";

  const root = document.documentElement;
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- mode switch ---------- */
  const modeButtons = document.querySelectorAll("[data-mode-btn]");
  const cta = document.querySelector(".chrome__cta");

  const CTAS = {
    engineer: { text: "HIRE\u00A0ME", href: "#contact" },
    music: { text: "LISTEN", href: "#m-top" },
  };

  function setMode(mode, { persist = true, scroll = true } = {}) {
    if (mode !== "engineer" && mode !== "music") return;
    root.setAttribute("data-mode", mode);

    modeButtons.forEach((btn) => {
      btn.setAttribute("aria-selected", String(btn.dataset.modeBtn === mode));
    });

    if (cta) {
      cta.textContent = CTAS[mode].text;
      cta.setAttribute("href", CTAS[mode].href);
    }

    document.title =
      mode === "music"
        ? "Romman Sabbir — Music"
        : "Romman Sabbir — Engineer / Producer";

    let meta = document.querySelector('meta[name="theme-color"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "theme-color";
      document.head.appendChild(meta);
    }
    meta.content = mode === "music" ? "#0b0618" : "#f2efe6";

    if (persist) {
      try { localStorage.setItem("rs-mode", mode); } catch { /* private mode */ }
    }
    if (scroll) window.scrollTo({ top: 0, behavior: "instant" });
  }

  modeButtons.forEach((btn) => {
    btn.addEventListener("click", () => setMode(btn.dataset.modeBtn));
  });

  let saved = "engineer";
  try { saved = localStorage.getItem("rs-mode") || "engineer"; } catch { /* private mode */ }
  setMode(saved, { persist: false, scroll: false });

  /* ---------- typed terminal ---------- */
  const terminalBody = document.getElementById("terminal-body");
  const LINES = [
    { cmd: "whoami", out: "md. romman sabbir — senior mobile & product engineer" },
    { cmd: "cat stack.txt", out: "kotlin · android · kmp · spring boot · nuxt.js" },
    { cmd: "./deploy --prod", out: "4M+ users · 20M+ infra reach · CI/CD ✓" },
    { cmd: "git log --oneline -1", out: "a1b2c3d  shipped it. again." },
  ];

  function typeTerminal() {
    if (!terminalBody) return;
    if (prefersReducedMotion) {
      terminalBody.innerHTML = LINES.map(
        (l) => `<span class="t-cmd">$ ${l.cmd}</span>\n<span class="t-val">${l.out}</span>\n`
      ).join("") + `<span class="t-cmd">$ </span><span class="t-cursor"></span>`;
      return;
    }

    let li = 0, ci = 0, out = "";
    const tick = () => {
      if (li >= LINES.length) {
        out += `<span class="t-cmd">$ </span><span class="t-cursor"></span>`;
        terminalBody.innerHTML = out;
        return;
      }
      const line = LINES[li];
      if (ci <= line.cmd.length) {
        terminalBody.innerHTML =
          out +
          `<span class="t-cmd">$ ${line.cmd.slice(0, ci)}<span class="t-cursor"></span></span>`;
        ci++;
        setTimeout(tick, 34 + Math.random() * 46);
      } else {
        out += `<span class="t-cmd">$ ${line.cmd}</span>\n<span class="t-val">${line.out}</span>\n`;
        li++; ci = 0;
        setTimeout(tick, 420);
      }
    };
    tick();
  }
  typeTerminal();

  /* ---------- music: platform links ---------- */
  const platforms = [
    { name: "Spotify", url: "https://ylnk.cc/spotify-rommansabbir" },
    { name: "Apple Music", url: "https://ylnk.cc/applemusic-rommansabbir" },
    { name: "YouTube", url: "https://ylnk.cc/yt-rommansabbir" },
    { name: "Deezer", url: "https://ylnk.cc/deezer-rommansabbir" },
    { name: "JioSaavn", url: "https://ylnk.cc/nPWd" },
    { name: "Amazon Music", url: "https://ylnk.cc/HAOE" },
    { name: "SoundCloud", url: "https://ylnk.cc/sc-rommansabbir" },
  ];
  const platformWrap = document.getElementById("platform-links");
  if (platformWrap) {
    platforms.forEach((p) => {
      const a = document.createElement("a");
      a.href = p.url;
      a.target = "_blank";
      a.rel = "noopener";
      a.textContent = p.name.toUpperCase();
      platformWrap.appendChild(a);
    });
  }

  /* ---------- music: discography ---------- */
  const CHANNEL = "https://www.youtube.com/@RommanSabbirMusic";
  const ARTIST_SPOTIFY = "https://ylnk.cc/spotify-rommansabbir";

  // genre keys: synth | techno | lofi | dnb | edm | remix | original
  const TRACKS = [
    { title: "Moina Go", note: "Melodic Techno Remix · with Habib Wahid", genre: "techno", year: 2025, url: "https://www.youtube.com/watch?v=dnl14wyJwDc" },
    { title: "Ekla Duniya", note: "Melodic Techno Mix · Habib Wahid, Sanjoy, Muza", genre: "techno", year: 2025, url: "https://www.youtube.com/watch?v=srEPwxIXNfY" },
    { title: "O Bondhu Lal Golapi", note: "Melodic Techno Remix · Rizvi", genre: "techno", year: null, url: CHANNEL },
    { title: "Priyotoma X Tujhe Bhula Diya", note: "Love Mashup", genre: "remix", year: null, url: CHANNEL },
    { title: "Chiro Odhora", note: "Synthwave Remix", genre: "synth", year: 2025, url: CHANNEL },
    { title: "Synthcity", note: "Synthwave", genre: "synth", year: 2023, url: CHANNEL },
    { title: "Moody Neon Lights", note: "Synthwave Edition", genre: "synth", year: null, url: "https://open.spotify.com/album/3cWpQ6khgmthpKDV1tDZbl" },
    { title: "NullPointerException", note: "Synthwave Edition", genre: "synth", year: null, url: ARTIST_SPOTIFY },
    { title: "Warrior", note: "Electro House", genre: "edm", year: 2023, url: CHANNEL },
    { title: "Vabna Nodi", note: "Drum & Bass Mix", genre: "dnb", year: null, url: ARTIST_SPOTIFY },
    { title: "Jao Pakhi Bolo Tare", note: "Lo-Fi Mix", genre: "lofi", year: 2024, url: CHANNEL },
    { title: "Moner Ekla Ghore", note: "Lo-Fi Remix", genre: "lofi", year: 2024, url: CHANNEL },
    { title: "Jhora Pata", note: "Bangla Lo-Fi & Reverb · Habib Wahid ft. Nancy", genre: "lofi", year: null, url: CHANNEL },
    { title: "LOKI (The Glorious Purpose)", note: "Tribute · with SynthR", genre: "remix", year: null, url: CHANNEL },
    { title: "Bullet Gone Wrong", note: "SYNTHR · Student Strike 2024", genre: "original", year: 2024, url: CHANNEL },
    { title: "Karbar", note: "Korporat Edition", genre: "original", year: null, url: ARTIST_SPOTIFY },
    { title: "Porle Mone Tumake", note: "Single", genre: "original", year: 2025, url: ARTIST_SPOTIFY },
    { title: "Tumi Ami Eksathe", note: "Single", genre: "original", year: 2025, url: "https://open.spotify.com/track/6YTmnS2wZhoGpPzJXgmB2u" },
    { title: "Tumake Bhalobashi", note: "Single", genre: "original", year: 2024, url: ARTIST_SPOTIFY },
    { title: "Shunnota", note: "Single", genre: "original", year: 2024, url: ARTIST_SPOTIFY },
    { title: "Hariye Jawa Tumi", note: "Single", genre: "original", year: 2024, url: ARTIST_SPOTIFY },
    { title: "Sunflower", note: "Remix · Post Malone, Swae Lee", genre: "remix", year: null, url: CHANNEL },
  ];

  const GENRE_LABELS = {
    synth: "SYNTHWAVE",
    techno: "MELODIC TECHNO",
    lofi: "LO-FI",
    dnb: "D&B",
    edm: "EDM",
    remix: "REMIX",
    original: "ORIGINAL",
  };

  const FILTERS = [
    { key: "all", label: "ALL" },
    { key: "synth", label: "SYNTHWAVE" },
    { key: "techno", label: "MELODIC TECHNO" },
    { key: "lofi", label: "LO-FI" },
    { key: "edm", label: "EDM / D&B" },
    { key: "remix", label: "REMIXES" },
    { key: "original", label: "ORIGINALS" },
  ];

  const filtersWrap = document.getElementById("filters");
  const tracksWrap = document.getElementById("tracks");
  let activeFilter = "all";

  const matchesFilter = (t) =>
    activeFilter === "all" ||
    t.genre === activeFilter ||
    (activeFilter === "edm" && t.genre === "dnb");

  function initialsFor(title) {
    return title
      .replace(/[^\p{L}\p{N} ]/gu, " ")
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 3)
      .map((word) => word[0])
      .join("")
      .toUpperCase();
  }

  function renderTracks() {
    if (!tracksWrap) return;
    tracksWrap.innerHTML = "";

    TRACKS.forEach((t, i) => {
      const li = document.createElement("li");
      li.className = `release${matchesFilter(t) ? "" : " is-hidden"}`;
      const genreLabel = GENRE_LABELS[t.genre] || "MUSIC";
      li.innerHTML = `
        <a class="release__art art--${t.genre}" href="${t.url}" target="_blank" rel="noopener" aria-label="Listen to ${t.title}">
          <span class="release__mono">RS · ${String(i + 1).padStart(3, "0")}</span>
          <span class="release__initials">${initialsFor(t.title)}</span>
          <span class="release__play" aria-hidden="true">▶</span>
        </a>
        <div class="release__meta">
          <h3 class="release__title">${t.title}</h3>
          <p class="release__note">${t.note}</p>
          <p class="release__sub"><span class="t-genre">${genreLabel}</span><span class="release__year">${t.year ?? "—"}</span></p>
        </div>
      `;
      tracksWrap.appendChild(li);
    });
  }

  if (filtersWrap) {
    FILTERS.forEach((f) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = f.label;
      btn.dataset.key = f.key;
      if (f.key === activeFilter) btn.classList.add("is-active");
      btn.addEventListener("click", () => {
        activeFilter = f.key;
        filtersWrap.querySelectorAll("button").forEach((b) => {
          b.classList.toggle("is-active", b.dataset.key === f.key);
        });
        renderTracks();
      });
      filtersWrap.appendChild(btn);
    });
  }
  renderTracks();

  /* now-spinning ticker */
  const spinning = document.getElementById("now-spinning");
  if (spinning && !prefersReducedMotion) {
    const picks = TRACKS.slice(0, 5).map((t) => t.title);
    let spinIndex = 0;
    setInterval(() => {
      spinIndex = (spinIndex + 1) % picks.length;
      spinning.style.opacity = "0";
      setTimeout(() => {
        spinning.textContent = picks[spinIndex];
        spinning.style.opacity = "1";
      }, 240);
    }, 3800);
  }

  /* release counter */
  const releaseCount = document.getElementById("stat-releases");
  if (releaseCount) releaseCount.textContent = String(TRACKS.length);

  /* ---------- footer year ---------- */
  document.querySelectorAll(".year").forEach((el) => {
    el.textContent = String(new Date().getFullYear());
  });
})();
