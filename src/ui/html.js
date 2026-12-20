
import { TOP_TABS, CATEGORIES } from "../text.js";
import { getStyles } from "./styles.js";
import { getClientScript } from "./client.js";

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

export function renderHtml(origin, initialData, sharedVideo) {
  const tabsJson = JSON.stringify(TOP_TABS);
  const catsJson = JSON.stringify(
    CATEGORIES.map(({ id, name }) => ({ id, name }))
  );

  const initialJson = initialData
    ? JSON.stringify(initialData).replace(/</g, "\\u003c")
    : "null";

  const sharedJson = sharedVideo
    ? JSON.stringify(sharedVideo).replace(/</g, "\\u003c")
    : "null";

  const pageTitleText = sharedVideo
    ? `${sharedVideo.title} – INDIANVIDEOS`
    : "Indianvideos – Latest Viral Desi Videos, Trending MMS & HD Clips";

  const pageDescText = sharedVideo
    ? sharedVideo.desc || `Watch ${sharedVideo.title} online in HD on Indianvideos.`
    : "Watch latest viral desi videos, trending clips and HD collections on Indianvideos. Fast loading, mobile friendly streaming experience.";

  const pageUrl = sharedVideo
    ? `${origin}${sharedVideo.canonicalPath}`
    : `${origin}/`;

  const ogImageTag =
    sharedVideo && sharedVideo.ogImagePath
      ? `<meta property="og:image" content="${origin}${sharedVideo.ogImagePath}" />
  <meta property="og:image:type" content="image/jpeg" />
  <meta name="twitter:image" content="${origin}${sharedVideo.ogImagePath}" />`
      : "";

  const faviconSvg = encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ff2e55"/><stop offset="100%" stop-color="#ff6b2b"/></linearGradient></defs><rect width="64" height="64" rx="16" fill="url(#g)"/><polygon points="24,18 48,32 24,46" fill="#ffffff"/></svg>`
  );

  const schemaJson = JSON.stringify({
    "@context": "https://schema.org",
    "@type": sharedVideo ? "VideoObject" : "WebSite",
    name: sharedVideo ? sharedVideo.title : "Indianvideos",
    url: pageUrl,
    description: pageDescText,
    ...(sharedVideo?.ogImagePath
      ? { thumbnailUrl: origin + sharedVideo.ogImagePath }
      : {}),
  }).replace(/</g, "\\u003c");

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
  <meta name="referrer" content="same-origin" />
  <meta name="theme-color" content="#080a12" />

  <title>${escapeHtml(pageTitleText)}</title>
  <meta name="description" content="${escapeHtml(pageDescText)}" />
  <meta name="keywords" content="Indianvideos, desi videos, viral videos, HD videos, trending videos" />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="${escapeHtml(pageUrl)}" />
  <link rel="icon" type="image/svg+xml" href="data:image/svg+xml,${faviconSvg}" />

  <meta property="og:type" content="${sharedVideo ? "video.other" : "website"}" />
  <meta property="og:site_name" content="Indianvideos" />
  <meta property="og:title" content="${escapeHtml(pageTitleText)}" />
  <meta property="og:description" content="${escapeHtml(pageDescText)}" />
  <meta property="og:url" content="${escapeHtml(pageUrl)}" />
  ${ogImageTag}

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${escapeHtml(pageTitleText)}" />
  <meta name="twitter:description" content="${escapeHtml(pageDescText)}" />

  <script type="application/ld+json">${schemaJson}</script>
  <script src="https://telegram.org/js/telegram-web-app.js"></script>
  <script src="https://sad.adsgram.ai/js/sad.min.js"></script>

  <style>${getStyles()}</style>

  <!-- Premium UI Upgrade: additive CSS only -->
  <style>
    :root {
      --bg: #080a12;
      --surface: #101421;
      --card: #151b2b;
      --card-hover: #202941;
      --accent: #ff3d68;
      --accent-2: #ff8748;
      --border: rgba(148,163,184,.15);
      --text: #f8fafc;
      --muted: #94a3b8;
      --topbar-h: 68px;
      --bottomnav-h: 72px;
    }

    html {
      scroll-behavior: smooth;
      background: var(--bg);
    }

    body {
      background:
        radial-gradient(ellipse at 50% -15%, rgba(255,61,104,.13), transparent 42%),
        var(--bg);
      letter-spacing: .01em;
    }

    button, input, select {
      font: inherit;
    }

    button {
      -webkit-tap-highlight-color: transparent;
    }

    /* Header */
    .topbar {
      height: var(--topbar-h);
      padding: 0 18px;
      background: rgba(8,10,18,.84);
      backdrop-filter: blur(22px);
      -webkit-backdrop-filter: blur(22px);
      border-bottom: 1px solid rgba(255,255,255,.07);
    }

    .brand {
      gap: 11px;
    }

    .brand-icon {
      width: 40px;
      height: 40px;
      border-radius: 13px;
      background: linear-gradient(145deg,#ff3867,#ff8b45);
      box-shadow: 0 5px 24px rgba(255,61,104,.3);
    }

    .brand-name {
      font-size: 1.42rem;
      letter-spacing: -1px;
      font-weight: 900;
    }

    .brand-name span {
      background: linear-gradient(90deg,#ff4b70,#ff9b55);
      -webkit-background-clip: text;
      background-clip: text;
      color: transparent;
    }

    .menu-btn {
      border-radius: 13px;
      padding: 10px 13px;
      background: rgba(255,255,255,.055);
      border-color: rgba(255,255,255,.1);
    }

    .admin-top-btn {
      border-radius: 13px;
      padding: 10px 13px;
    }

    /* Search and tabs */
    .toolbar {
      position: relative;
      z-index: 20;
      padding: 13px 18px;
      background: rgba(13,17,29,.92);
      border-bottom: 1px solid rgba(255,255,255,.06);
    }

    .toolbar-inner {
      gap: 12px;
    }

    .search-box {
      max-width: 420px;
    }

    .search-box input {
      min-height: 44px;
      padding: 11px 16px;
      border-radius: 14px;
      background: #171e2e;
      border: 1px solid rgba(255,255,255,.09);
      font-size: .9rem;
      transition: border-color .2s, box-shadow .2s;
    }

    .search-box input:focus {
      border-color: rgba(255,61,104,.75);
      box-shadow: 0 0 0 4px rgba(255,61,104,.1);
    }

    .sort-tabs {
      gap: 8px;
      padding: 2px 0;
    }

    .sort-tabs .btn {
      border-radius: 30px;
      padding: 9px 15px;
      background: #171e2e;
      border-color: rgba(255,255,255,.07);
    }

    .sort-tabs .btn.active {
      background: linear-gradient(110deg,#ff3867,#ff8748);
      box-shadow: 0 5px 18px rgba(255,61,104,.2);
    }

    /* Hero */
    .hero-banner {
      position: relative;
      isolation: isolate;
      overflow: hidden;
      margin: 5px 0 25px;
      padding: 27px 25px;
      min-height: 190px;
      display: flex;
      align-items: center;
      border: 1px solid rgba(255,255,255,.11);
      border-radius: 23px;
      background:
        radial-gradient(circle at 85% 20%,rgba(255,110,75,.28),transparent 30%),
        radial-gradient(circle at 70% 100%,rgba(255,45,104,.24),transparent 38%),
        linear-gradient(115deg,#171b2c,#24172b 65%,#171827);
      box-shadow: 0 18px 50px rgba(0,0,0,.22);
    }

    .hero-banner::before {
      content: "";
      position: absolute;
      z-index: -1;
      width: 220px;
      height: 220px;
      right: -55px;
      top: -75px;
      border: 1px solid rgba(255,255,255,.13);
      border-radius: 50%;
      box-shadow:
        0 0 0 22px rgba(255,255,255,.025),
        0 0 0 45px rgba(255,255,255,.02);
    }

    .hero-content {
      position: relative;
      z-index: 1;
      max-width: 600px;
    }

    .hero-eyebrow {
      display: inline-flex;
      align-items: center;
      gap: 7px;
      color: #ff9d87;
      font-size: .72rem;
      font-weight: 900;
      letter-spacing: 2px;
      text-transform: uppercase;
      margin-bottom: 12px;
    }

    .hero-eyebrow::before {
      content: "";
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: #ff536f;
      box-shadow: 0 0 12px #ff536f;
    }

    .hero-title {
      font-size: clamp(1.65rem,5vw,2.45rem);
      line-height: 1.12;
      font-weight: 950;
      letter-spacing: -1.4px;
      max-width: 520px;
    }

    .hero-title span {
      color: #ff7180;
    }

    .hero-subtitle {
      color: #b8bfd0;
      margin-top: 11px;
      font-size: .88rem;
      line-height: 1.6;
      max-width: 430px;
    }

    .hero-tag {
      display: inline-flex;
      margin-top: 17px;
      padding: 8px 13px;
      border-radius: 30px;
      background: rgba(255,255,255,.08);
      border: 1px solid rgba(255,255,255,.12);
      font-size: .75rem;
      font-weight: 750;
      color: #fff;
    }

    /* Main content */
    main {
      padding: 22px 18px 35px;
    }

    .feed-head {
      margin-bottom: 18px;
    }

    h1.page-title {
      font-size: clamp(1.15rem,3vw,1.5rem);
      font-weight: 900;
      letter-spacing: -.5px;
    }

    .status-text {
      font-size: .78rem;
      padding: 6px 10px;
      background: rgba(255,255,255,.045);
      border: 1px solid rgba(255,255,255,.07);
      border-radius: 30px;
    }

    /* Video cards */
    .grid {
      grid-template-columns: repeat(auto-fill,minmax(min(100%,260px),1fr));
      gap: 19px;
    }

    .card {
      border-radius: 17px;
      background: linear-gradient(145deg,#171e2e,#111725);
      border: 1px solid rgba(255,255,255,.075);
      box-shadow: 0 8px 25px rgba(0,0,0,.15);
      transition: transform .25s ease,border-color .25s ease,box-shadow .25s ease;
    }

    .card:hover {
      transform: translateY(-5px);
      border-color: rgba(255,89,121,.48);
      box-shadow: 0 15px 35px rgba(0,0,0,.3);
    }

    .thumb-wrap {
      background: #080a12;
    }

    .thumb-wrap img {
      transition: transform .45s ease;
    }

    .card:hover .thumb-wrap img {
      transform: scale(1.045);
    }

    .play-circle {
      width: 52px;
      height: 52px;
      background: rgba(8,10,18,.68);
      border-color: rgba(255,255,255,.8);
      backdrop-filter: blur(8px);
      transition: all .2s ease;
    }

    .card:hover .play-circle {
      background: linear-gradient(135deg,#ff3867,#ff8748);
      transform: translate(-50%,-50%) scale(1.08);
    }

    .card-body {
      padding: 13px 14px 14px;
    }

    .card-title {
      font-size: .91rem;
      line-height: 1.48;
      font-weight: 750;
    }

    .card-meta-row {
      margin-top: 11px;
    }

    .share-mini {
      border-radius: 9px;
      padding: 6px 10px;
    }

    /* Load more */
    .load-more-wrap {
      margin-top: 30px;
    }

    .load-more-btn {
      min-width: 190px;
      min-height: 45px;
      border-radius: 13px;
      background: linear-gradient(110deg,#ff3867,#ff8748);
      border: 0;
      box-shadow: 0 8px 25px rgba(255,61,104,.19);
    }

    /* Category drawer */
    .cat-drawer {
      background: #0d1220;
      border-left: 1px solid rgba(255,255,255,.1);
    }

    .cat-drawer-head,
    .cat-filter-wrap {
      background: #111827;
    }

    .cat-item {
      border-radius: 13px;
      padding: 13px 14px;
      background: #151c2b;
      border-color: rgba(255,255,255,.065);
    }

    .cat-item.active {
      background: linear-gradient(110deg,#ff3867,#ff8748);
    }

    /* Bottom navigation */
    .main-nav {
      background: rgba(9,12,21,.91);
      border-top: 1px solid rgba(255,255,255,.09);
      backdrop-filter: blur(22px);
      -webkit-backdrop-filter: blur(22px);
      box-shadow: 0 -10px 35px rgba(0,0,0,.32);
    }

    .main-nav-inner {
      max-width: 600px;
      gap: 10px;
    }

    .nav-tab {
      flex-direction: column;
      gap: 3px;
      padding: 7px 5px;
      background: transparent;
      border-color: transparent;
      border-radius: 14px;
      font-size: .7rem;
      color: #8e9ab0;
    }

    .nav-tab span:first-child {
      font-size: 1.18rem;
    }

    .nav-tab.active {
      background: rgba(255,61,104,.12);
      border-color: rgba(255,61,104,.19);
      color: #ff7188;
      box-shadow: none;
    }

    /* Modals */
    .sheet-modal,
    .modal {
      backdrop-filter: blur(12px);
      -webkit-backdrop-filter: blur(12px);
    }

    .sheet-box,
    .player-shell {
      border-radius: 20px;
      border: 1px solid rgba(255,255,255,.11);
      background: #101522;
      box-shadow: 0 25px 80px rgba(0,0,0,.55);
    }

    .sheet-head,
    .player-topbar {
      border-bottom: 1px solid rgba(255,255,255,.08);
    }

    .stream-frame {
      background: #000;
    }

    .toast {
      border: 1px solid rgba(255,255,255,.12);
      border-radius: 13px;
      backdrop-filter: blur(14px);
    }

    /* Desktop */
    @media (min-width: 900px) {
      .hero-banner {
        min-height: 225px;
        padding: 36px 42px;
      }

      .grid {
        gap: 22px;
      }

      main {
        padding-top: 28px;
      }
    }

    /* Mobile */
    @media (max-width: 600px) {
      :root {
        --topbar-h: 61px;
        --bottomnav-h: 66px;
      }

      .topbar {
        padding: 0 12px;
      }

      .brand-icon {
        width: 36px;
        height: 36px;
      }

      .brand-name {
        font-size: 1.2rem;
      }

      .top-right-actions {
        gap: 6px;
      }

      .menu-btn {
        padding: 9px 10px;
        gap: 6px;
        font-size: .77rem;
      }

      .admin-top-btn {
        padding: 8px 9px;
        font-size: .72rem;
      }

      .toolbar {
        padding: 10px 12px;
      }

      .toolbar-inner {
        align-items: stretch;
      }

      .search-box {
        flex: 1 1 100%;
        max-width: none;
      }

      .sort-tabs {
        width: 100%;
      }

      main {
        padding: 14px 12px 25px;
      }

      .hero-banner {
        min-height: 174px;
        margin: 3px 0 21px;
        padding: 22px 18px;
        border-radius: 19px;
      }

      .hero-title {
        font-size: 1.8rem;
      }

      .hero-subtitle {
        font-size: .8rem;
      }

      .grid {
        grid-template-columns: repeat(2,minmax(0,1fr));
        gap: 11px;
      }

      .card {
        border-radius: 13px;
      }

      .card-body {
        padding: 9px 10px 11px;
      }

      .card-title {
        font-size: .79rem;
        line-height: 1.4;
      }

      .card-meta {
        font-size: .67rem;
      }

      .share-mini {
        font-size: .65rem;
        padding: 5px 7px;
      }

      .play-circle {
        width: 39px;
        height: 39px;
        font-size: .9rem;
      }

      .main-nav {
        padding-left: 9px;
        padding-right: 9px;
      }

      .main-nav-inner {
        gap: 6px;
      }

      .nav-tab {
        border-radius: 12px;
      }
    }

    @media (max-width: 350px) {
      .brand-name {
        font-size: 1.05rem;
      }

      .menu-btn {
        font-size: .7rem;
      }

      .grid {
        gap: 8px;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      *, *::before, *::after {
        scroll-behavior: auto !important;
        animation-duration: .01ms !important;
        transition-duration: .01ms !important;
      }
    }
  </style>
</head>

<body oncontextmenu="return false;">

  <header class="topbar">
    <div class="topbar-inner">

      <div class="brand" id="homeBtn" role="button" tabindex="0">
        <div class="brand-icon">▶</div>
        <div class="brand-name">indian<span>videos</span></div>
      </div>

      <div class="top-right-actions">
        <button class="admin-top-btn" id="adminTopBtn">👑 Admin</button>

        <button class="menu-btn" id="menuBtn"
          aria-label="Open Categories Menu"
          aria-expanded="false"
          aria-controls="catDrawer">

          <span class="menu-dot" aria-hidden="true"></span>
          <span id="menuBtnLabel">Categories</span>

          <svg viewBox="0 0 24 24" fill="none"
            stroke="currentColor" stroke-width="2.3"
            stroke-linecap="round">
            <line x1="4" y1="6" x2="20" y2="6"></line>
            <line x1="4" y1="12" x2="20" y2="12"></line>
            <line x1="4" y1="18" x2="20" y2="18"></line>
          </svg>
        </button>
      </div>

    </div>
  </header>

  <section class="toolbar" id="toolbar" aria-label="Search and Sort">
    <div class="toolbar-inner">

      <div class="search-box">
        <input type="search" id="searchInput"
          placeholder="Search videos..."
          aria-label="Search videos" />
      </div>

      <nav class="sort-tabs" id="topTabs"
        aria-label="Sort Options"></nav>

    </div>
  </section>

  <!-- Category Drawer -->
  <div class="cat-backdrop" id="catBackdrop"></div>

  <aside class="cat-drawer" id="catDrawer"
    role="dialog" aria-modal="true"
    aria-label="Categories Menu">

    <div class="cat-drawer-head">
      <div class="cat-drawer-title">
        <span>Categories</span>
        <span class="cat-count" id="catCountBadge">0</span>
      </div>

      <button class="cat-close-btn" id="catCloseBtn"
        aria-label="Close Categories">✕</button>
    </div>

    <div class="cat-filter-wrap">
      <input type="search" id="catFilterInput"
        placeholder="Filter categories..."
        aria-label="Filter categories" />
    </div>

    <div class="cat-list" id="catGrid"></div>
  </aside>

  <main>

    <!-- New Premium Hero -->
    <section class="hero-banner">
      <div class="hero-content">
        <div class="hero-eyebrow">WELCOME TO INDIANVIDEOS</div>

        <h2 class="hero-title">
          Discover What's <span>Trending</span>
        </h2>

        <p class="hero-subtitle">
          Explore the latest videos, discover new collections
          and enjoy a smooth streaming experience.
        </p>

        <div class="hero-tag">✦ Discover • Explore • Watch</div>
      </div>
    </section>

    <!-- Home & Trending Feed -->
    <section class="feed-section" id="feedSection">

      <div class="feed-head">
        <h1 class="page-title" id="pageTitle">Trending Videos</h1>
        <div class="status-text" id="statusText"></div>
      </div>

      <div class="grid" id="videoGrid"></div>

      <div class="load-more-wrap">
        <button class="btn load-more-btn" id="moreBtn">
          Load More Videos
        </button>
      </div>

    </section>

    <!-- Shorts -->
    <section class="shorts-view" id="shortsView"
      aria-label="Shorts Player"></section>

    <!-- Me -->
    <section class="me-view" id="meView"
      aria-label="My Profile"></section>

  </main>

  <footer>
    © ${new Date().getFullYear()} Indianvideos • Fast Mobile & Desktop Online Video Streaming
  </footer>

  <!-- Bottom Navigation -->
  <nav class="main-nav" aria-label="Main Navigation">
    <div class="main-nav-inner">

      <button class="nav-tab active" data-nav="home">
        <span>🏠</span><span>Home</span>
      </button>

      <button class="nav-tab" data-nav="trending">
        <span>🔥</span><span>Trending</span>
      </button>

      <button class="nav-tab" data-nav="shorts">
        <span>🎬</span><span>Shorts</span>
      </button>

      <button class="nav-tab" data-nav="me">
        <span>👤</span><span>Me</span>
      </button>

    </div>
  </nav>

  <!-- Premium Modal -->
  <div class="sheet-modal" id="premiumModal"
    role="dialog" aria-modal="true">

    <div class="sheet-box">

      <div class="sheet-head">
        <h2>💎 Go Ad-Free • Premium Plans</h2>
        <button class="cat-close-btn" id="closePremiumModal">✕</button>
      </div>

      <div class="sheet-body" id="premiumModalBody"></div>

    </div>
  </div>

  <!-- Admin Modal -->
  <div class="sheet-modal" id="adminModal"
    role="dialog" aria-modal="true">

    <div class="sheet-box">

      <div class="sheet-head">
        <h2>👑 Admin Panel</h2>
        <button class="cat-close-btn" id="closeAdminModal">✕</button>
      </div>

      <div class="sheet-body" id="adminModalBody"></div>

    </div>
  </div>

  <!-- Video Player Modal -->
  <div class="modal" id="playerModal"
    role="dialog" aria-modal="true">

    <div class="player-shell">

      <div class="player-topbar">

        <button class="btn active" id="backModal">← Back</button>

        <h2 id="modalTitle">Video</h2>

        <div class="player-actions">
          <button class="btn" id="shareModalBtn"
            title="Copy Share Link">🔗 Share</button>

          <button class="btn" id="fsBtn"
            title="Fullscreen">⛶</button>
        </div>

      </div>

      <div class="stream-frame" id="streamFrame">

        <img id="playerPoster"
          class="player-poster-bg"
          draggable="false" alt="" />

        <video
          id="videoPlayer"
          autoplay
          playsinline
          preload="metadata"
          controls
          controlsList="nodownload"
          oncontextmenu="return false;">
        </video>

        <div class="buffering-overlay" id="bufferingOverlay">
          <div class="spinner"></div>
        </div>

      </div>

      <div class="player-controls-extra">

        <button class="btn" id="skipBackBtn" type="button">
          ↶ 10s
        </button>

        <button class="btn" id="playPauseBtn" type="button">
          ▶ Play
        </button>

        <button class="btn" id="skipForwardBtn" type="button">
          10s ↷
        </button>

        <label for="playbackSpeed">Speed</label>

        <select id="playbackSpeed">
          <option value="0.5">0.5x</option>
          <option value="0.75">0.75x</option>
          <option value="1" selected>1x</option>
          <option value="1.25">1.25x</option>
          <option value="1.5">1.5x</option>
          <option value="2">2x</option>
        </select>

        <button class="btn" id="pipBtn" type="button">
          ▣ PiP
        </button>

      </div>

      <div class="player-info">
        <div class="player-desc" id="modalDesc"></div>
      </div>

    </div>
  </div>

  <div class="toast" id="toast">Link Copied!</div>

  <script>${getClientScript({
    tabsJson,
    catsJson,
    initialJson,
    sharedJson
  })}</script>

</body>
</html>`;
}
