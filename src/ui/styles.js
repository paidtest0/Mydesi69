
export function getStyles() {
  return `
    :root {
      --bg: #070910;
      --surface: #0e1320;
      --card: #131a2a;
      --card-hover: #1b2539;
      --text: #f8fafc;
      --muted: #9ba9bd;
      --accent: #ff315d;
      --accent-2: #ff8538;
      --border: rgba(148,163,184,.14);
      --topbar-h: 62px;
      --bottomnav-h: 68px;
      --glow: rgba(255,49,93,.22);
    }

    * { box-sizing: border-box; margin: 0; padding: 0; }

    html {
      scroll-behavior: smooth;
      background: var(--bg);
    }

    body {
      background:
        radial-gradient(ellipse at 50% -20%, rgba(255,49,93,.09), transparent 45%),
        var(--bg);
      color: var(--text);
      font-family: system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;
      min-height: 100vh;
      -webkit-tap-highlight-color: transparent;
      user-select: none;
      -webkit-user-select: none;
    }

    body.shorts-mode { overflow: hidden; }
    input,select,textarea { user-select: text; -webkit-user-select: text; }
    button { font-family: inherit; }
    img { max-width: 100%; }

    /* HEADER */
    .topbar {
      position: sticky;
      top: 0;
      z-index: 40;
      height: var(--topbar-h);
      background: rgba(7,9,16,.88);
      backdrop-filter: blur(22px);
      -webkit-backdrop-filter: blur(22px);
      border-bottom: 1px solid var(--border);
      padding: 0 18px;
    }

    .topbar-inner {
      width: 100%;
      max-width: 1360px;
      height: 100%;
      margin: 0 auto;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
    }

    .brand {
      display: flex;
      align-items: center;
      gap: 11px;
      color: var(--text);
      cursor: pointer;
      flex-shrink: 0;
    }

    .brand-icon {
      width: 39px;
      height: 39px;
      border-radius: 13px;
      background: linear-gradient(135deg,#ff315d,#ff8538);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1.05rem;
      color: #fff;
      box-shadow: 0 5px 22px rgba(255,49,93,.34);
    }

    .brand-name {
      font-size: 1.38rem;
      font-weight: 900;
      letter-spacing: -.8px;
    }

    .brand-name span {
      color: var(--accent);
    }

    .top-right-actions {
      display: flex;
      align-items: center;
      gap: 9px;
    }

    .admin-top-btn {
      display: none;
      align-items: center;
      gap: 6px;
      background: linear-gradient(135deg,#f59e0b,#d97706);
      color: #fff;
      border: 0;
      padding: 9px 13px;
      border-radius: 12px;
      cursor: pointer;
      font-weight: 800;
      font-size: .82rem;
      box-shadow: 0 4px 15px rgba(245,158,11,.2);
    }

    .admin-top-btn.show { display: inline-flex; }

    .menu-btn {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      background: var(--card);
      color: var(--text);
      border: 1px solid var(--border);
      padding: 9px 14px;
      border-radius: 12px;
      cursor: pointer;
      font-weight: 750;
      font-size: .85rem;
      transition: .2s ease;
    }

    .menu-btn:hover {
      border-color: var(--accent);
      background: var(--card-hover);
      box-shadow: 0 0 18px var(--glow);
    }

    .menu-btn.has-cat { border-color: var(--accent); }
    .menu-btn svg { width: 18px; height: 18px; display: block; }

    .menu-dot {
      display: none;
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: var(--accent);
      box-shadow: 0 0 10px var(--accent);
    }

    .menu-btn.has-cat .menu-dot { display: inline-block; }

    /* TOOLBAR */
    .toolbar {
      background: rgba(14,19,32,.92);
      border-bottom: 1px solid var(--border);
      padding: 12px 18px;
    }

    .toolbar.hidden { display: none; }

    .toolbar-inner {
      max-width: 1360px;
      margin: 0 auto;
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
      align-items: center;
      justify-content: space-between;
    }

    .search-box {
      flex: 1 1 240px;
      max-width: 390px;
    }

    .search-box input {
      width: 100%;
      background: #0a0f1a;
      border: 1px solid var(--border);
      color: var(--text);
      padding: 11px 15px;
      border-radius: 13px;
      outline: none;
      font-size: .88rem;
      transition: .2s ease;
    }

    .search-box input:focus {
      border-color: var(--accent);
      box-shadow: 0 0 0 3px var(--glow);
    }

    .sort-tabs {
      display: flex;
      gap: 7px;
      align-items: center;
      overflow-x: auto;
      scrollbar-width: none;
      -ms-overflow-style: none;
    }

    .sort-tabs::-webkit-scrollbar { display: none; }

    .btn {
      background: var(--card);
      color: var(--text);
      border: 1px solid var(--border);
      padding: 8px 14px;
      border-radius: 11px;
      cursor: pointer;
      font-weight: 650;
      font-size: .82rem;
      white-space: nowrap;
      transition: .2s ease;
    }

    .btn:hover {
      border-color: var(--accent);
      color: #fff;
      transform: translateY(-1px);
    }

    .btn.active {
      background: linear-gradient(120deg,var(--accent),var(--accent-2));
      border-color: transparent;
      color: #fff;
      box-shadow: 0 5px 16px rgba(255,49,93,.25);
    }

    .btn.danger {
      background: rgba(239,68,68,.14);
      border-color: rgba(239,68,68,.4);
      color: #fca5a5;
    }

    .btn.danger:hover { background: #ef4444; color: #fff; }

    /* BOTTOM NAVIGATION */
    .main-nav {
      position: fixed;
      left: 0;
      right: 0;
      bottom: 0;
      z-index: 45;
      height: calc(var(--bottomnav-h) + env(safe-area-inset-bottom,0px));
      background: rgba(10,14,24,.92);
      backdrop-filter: blur(22px);
      -webkit-backdrop-filter: blur(22px);
      border-top: 1px solid var(--border);
      padding: 8px 14px calc(8px + env(safe-area-inset-bottom,0px));
      box-shadow: 0 -10px 35px rgba(0,0,0,.4);
      display: flex;
      align-items: center;
    }

    .main-nav-inner {
      width: 100%;
      max-width: 680px;
      margin: 0 auto;
      display: grid;
      grid-template-columns: repeat(4,1fr);
      gap: 9px;
    }

    .nav-tab {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 7px;
      background: transparent;
      color: #9ba9bd;
      border: 1px solid transparent;
      padding: 10px;
      border-radius: 13px;
      font-size: .84rem;
      font-weight: 750;
      cursor: pointer;
      transition: .2s ease;
    }

    .nav-tab:hover {
      background: var(--card);
      color: #fff;
    }

    .nav-tab.active {
      background: linear-gradient(135deg,rgba(255,49,93,.19),rgba(255,133,56,.12));
      border-color: rgba(255,49,93,.28);
      color: #ff6681;
      box-shadow: inset 0 0 16px rgba(255,49,93,.06);
    }

    /* CATEGORY DRAWER */
    .cat-backdrop {
      position: fixed;
      inset: 0;
      z-index: 54;
      background: rgba(2,4,9,.78);
      backdrop-filter: blur(8px);
      opacity: 0;
      pointer-events: none;
      transition: opacity .24s ease;
    }

    .cat-backdrop.open { opacity: 1; pointer-events: auto; }

    .cat-drawer {
      position: fixed;
      top: 0;
      right: 0;
      bottom: 0;
      z-index: 55;
      width: min(88vw,390px);
      background: #0d1220;
      border-left: 1px solid var(--border);
      box-shadow: -20px 0 60px rgba(0,0,0,.7);
      display: flex;
      flex-direction: column;
      transform: translateX(100%);
      transition: transform .28s cubic-bezier(.22,1,.36,1);
    }

    .cat-drawer.open { transform: translateX(0); }

    .cat-drawer-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 17px;
      border-bottom: 1px solid var(--border);
      background: #111827;
    }

    .cat-drawer-title {
      display: flex;
      align-items: center;
      gap: 9px;
      font-size: 1rem;
      font-weight: 850;
    }

    .cat-count {
      font-size: .72rem;
      font-weight: 800;
      color: #fff;
      background: linear-gradient(135deg,var(--accent),var(--accent-2));
      padding: 3px 9px;
      border-radius: 999px;
    }

    .cat-close-btn {
      width: 36px;
      height: 36px;
      border-radius: 11px;
      background: var(--card);
      border: 1px solid var(--border);
      color: var(--text);
      font-size: 1.1rem;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .cat-close-btn:hover { border-color: var(--accent); background: var(--accent); color: #fff; }

    .cat-filter-wrap {
      padding: 12px 14px;
      border-bottom: 1px solid var(--border);
      background: #0e1421;
    }

    .cat-filter-wrap input {
      width: 100%;
      background: var(--card);
      border: 1px solid var(--border);
      color: var(--text);
      padding: 11px 13px;
      border-radius: 11px;
      outline: none;
      font-size: .85rem;
    }

    .cat-filter-wrap input:focus { border-color: var(--accent); }

    .cat-list {
      flex: 1;
      overflow-y: auto;
      padding: 13px 14px 30px;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .cat-item {
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      background: var(--card);
      color: #cbd5e1;
      border: 1px solid var(--border);
      padding: 12px 14px;
      border-radius: 12px;
      font-size: .88rem;
      font-weight: 650;
      cursor: pointer;
      text-align: left;
      transition: .18s ease;
    }

    .cat-item:hover {
      border-color: var(--accent);
      background: var(--card-hover);
      color: #fff;
    }

    .cat-item.active {
      background: linear-gradient(120deg,var(--accent),var(--accent-2));
      border-color: transparent;
      color: #fff;
    }

    .cat-item-left { display: flex; align-items: center; gap: 9px; overflow: hidden; }
    .cat-item-dot { width: 7px; height: 7px; border-radius: 50%; background: var(--muted); flex-shrink: 0; }
    .cat-item.active .cat-item-dot { background: #fff; }
    .cat-item-name { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .cat-empty { text-align: center; color: var(--muted); font-size: .84rem; padding: 24px 10px; }

    /* MAIN FEED */
    main {
      max-width: 1360px;
      margin: 0 auto;
      padding: 20px 18px 32px;
    }

    body.shorts-mode main { padding: 0; max-width: 100%; }
    .feed-section.hidden { display: none; }

    .feed-head {
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 10px;
      margin-bottom: 18px;
    }

    h1.page-title {
      font-size: 1.18rem;
      font-weight: 850;
      letter-spacing: -.35px;
    }

    .status-text { font-size: .82rem; color: var(--muted); }

    .grid {
      display: grid;
      grid-template-columns: repeat(auto-fill,minmax(265px,1fr));
      gap: 18px;
    }

    .card {
      background: linear-gradient(145deg,#151c2c,#101622);
      border: 1px solid var(--border);
      border-radius: 16px;
      overflow: hidden;
      transition: transform .22s ease,border-color .22s ease,box-shadow .22s ease;
      box-shadow: 0 8px 25px rgba(0,0,0,.15);
    }

    .card:hover {
      transform: translateY(-5px);
      border-color: rgba(255,49,93,.5);
      box-shadow: 0 12px 32px rgba(0,0,0,.3),0 0 20px rgba(255,49,93,.07);
    }

    .thumb-wrap {
      position: relative;
      aspect-ratio: 16/9;
      background: #090d16;
      cursor: pointer;
      overflow: hidden;
    }

    .thumb-wrap img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
      -webkit-user-drag: none;
      transition: transform .45s ease;
    }

    .card:hover .thumb-wrap img { transform: scale(1.045); }

    .play-circle {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%,-50%);
      width: 50px;
      height: 50px;
      border-radius: 50%;
      background: rgba(10,14,24,.76);
      border: 2px solid rgba(255,255,255,.85);
      backdrop-filter: blur(8px);
      display: flex;
      align-items: center;
      justify-content: center;
      color: #fff;
      font-size: 1.05rem;
      padding-left: 3px;
      transition: .2s ease;
    }

    .card:hover .play-circle {
      background: var(--accent);
      border-color: var(--accent);
      box-shadow: 0 0 25px var(--glow);
    }

    .duration {
      position: absolute;
      bottom: 9px;
      right: 9px;
      background: rgba(0,0,0,.84);
      color: #fff;
      font-size: .74rem;
      padding: 4px 8px;
      border-radius: 6px;
      font-weight: 750;
      backdrop-filter: blur(5px);
    }

    .card-body { padding: 13px 14px 14px; }

    .card-title {
      font-size: .93rem;
      font-weight: 700;
      line-height: 1.42;
      cursor: pointer;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }

    .card-title:hover { color: #ff6681; }

    .card-meta-row {
      margin-top: 10px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 8px;
    }

    .card-meta { font-size: .76rem; color: var(--muted); }

    .share-mini {
      background: var(--surface);
      color: #cbd5e1;
      border: 1px solid var(--border);
      padding: 5px 10px;
      border-radius: 8px;
      font-size: .72rem;
      font-weight: 650;
      cursor: pointer;
      transition: .2s ease;
    }

    .share-mini:hover { border-color: var(--accent); color: #fff; }

    /* LOADING SKELETON */
    .skeleton {
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: 15px;
      overflow: hidden;
    }

    .skel-thumb {
      aspect-ratio: 16/9;
      background: linear-gradient(90deg,#151925 25%,#252d42 50%,#151925 75%);
      background-size: 200% 100%;
      animation: shimmer 1.3s infinite;
    }

    .skel-line {
      height: 13px;
      margin: 13px;
      border-radius: 6px;
      background: #222b3e;
    }

    .skel-line.short { width: 55%; margin-top: 8px; }

    @keyframes shimmer {
      0% { background-position: 200% 0; }
      100% { background-position: -200% 0; }
    }

    .load-more-wrap { text-align: center; margin-top: 30px; }
    .load-more-btn { padding: 11px 28px; font-size: .92rem; border-radius: 12px; }

    /* SHORTS */
    .shorts-view {
      display: none;
      position: fixed;
      top: var(--topbar-h);
      bottom: calc(var(--bottomnav-h) + env(safe-area-inset-bottom,0px));
      left: 50%;
      transform: translateX(-50%);
      width: 100%;
      max-width: 480px;
      overflow-y: scroll;
      scroll-snap-type: y mandatory;
      scrollbar-width: none;
      -ms-overflow-style: none;
      background: #000;
      border-left: 1px solid var(--border);
      border-right: 1px solid var(--border);
    }

    .shorts-view::-webkit-scrollbar { display: none; }
    .shorts-view.active { display: block; }

    .short-slide {
      position: relative;
      width: 100%;
      height: 100%;
      scroll-snap-align: start;
      scroll-snap-stop: always;
      background: #05070b;
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
    }

    .short-video {
      width: 100%;
      height: 100%;
      object-fit: cover;
      background: #000;
      display: block;
    }

    .short-scrim {
      position: absolute;
      inset: 0;
      background: linear-gradient(to top,rgba(0,0,0,.88),transparent 48%);
      pointer-events: none;
    }

    .short-play-badge {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%,-50%) scale(.9);
      width: 66px;
      height: 66px;
      border-radius: 50%;
      background: rgba(0,0,0,.68);
      border: 2px solid rgba(255,255,255,.85);
      display: flex;
      align-items: center;
      justify-content: center;
      color: #fff;
      font-size: 1.5rem;
      opacity: 0;
      pointer-events: none;
      transition: .2s ease;
    }

    .short-slide.paused .short-play-badge {
      opacity: 1;
      transform: translate(-50%,-50%) scale(1);
    }

    .short-spinner {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%,-50%);
      display: none;
      pointer-events: none;
    }

    .short-slide.loading .short-spinner { display: block; }

    .short-actions {
      position: absolute;
      right: 13px;
      bottom: 88px;
      z-index: 4;
      display: flex;
      flex-direction: column;
      gap: 15px;
      align-items: center;
    }

    .short-act-btn {
      width: 46px;
      height: 46px;
      border-radius: 50%;
      background: rgba(15,19,29,.72);
      backdrop-filter: blur(10px);
      border: 1px solid rgba(255,255,255,.2);
      color: #fff;
      font-size: 1.12rem;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: .2s ease;
    }

    .short-act-btn:hover { background: var(--accent); }

    .short-info {
      position: absolute;
      left: 15px;
      right: 70px;
      bottom: 20px;
      z-index: 4;
      pointer-events: none;
    }

    .short-title {
      font-size: .98rem;
      font-weight: 750;
      line-height: 1.4;
      color: #fff;
      text-shadow: 0 2px 9px rgba(0,0,0,.9);
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }

    .short-sub {
      margin-top: 7px;
      font-size: .77rem;
      color: rgba(255,255,255,.82);
      display: flex;
      gap: 10px;
    }

    /* PROFILE */
    .me-view {
      display: none;
      max-width: 580px;
      margin: 14px auto 32px;
    }

    .me-view.active { display: block; }

    .me-card {
      background: linear-gradient(145deg,#171f31,#101623);
      border: 1px solid var(--border);
      border-radius: 20px;
      padding: 25px 18px;
      text-align: center;
      box-shadow: 0 18px 46px rgba(0,0,0,.35);
      margin-bottom: 17px;
    }

    .me-avatar {
      width: 78px;
      height: 78px;
      margin: 0 auto 13px;
      border-radius: 50%;
      background: linear-gradient(135deg,var(--accent),var(--accent-2));
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1.9rem;
      font-weight: 850;
      color: #fff;
      overflow: hidden;
      border: 3px solid rgba(255,255,255,.18);
      box-shadow: 0 0 25px var(--glow);
    }

    .me-avatar img { width: 100%; height: 100%; object-fit: cover; }
    .me-name { font-size: 1.2rem; font-weight: 850; }
    .me-username { font-size: .86rem; color: var(--muted); margin-top: 4px; }

    .status-badge {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      margin-top: 11px;
      padding: 6px 13px;
      border-radius: 999px;
      font-size: .76rem;
      font-weight: 850;
      letter-spacing: .35px;
    }

    .status-badge.admin { background: linear-gradient(135deg,#f59e0b,#d97706); color: #fff; }
    .status-badge.premium { background: linear-gradient(135deg,#10b981,#059669); color: #fff; }
    .status-badge.free { background: var(--surface); border: 1px solid var(--border); color: #cbd5e1; }

    .me-id-box,.usage-box {
      margin-top: 14px;
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 13px;
      padding: 13px 14px;
    }

    .me-id-box {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
    }

    .me-id-label {
      font-size: .72rem;
      color: var(--muted);
      text-transform: uppercase;
      letter-spacing: .6px;
      text-align: left;
    }

    .me-id-val {
      font-size: 1.04rem;
      font-weight: 850;
      color: #fff;
      margin-top: 3px;
      text-align: left;
    }

    .usage-box { text-align: left; }

    .usage-head {
      display: flex;
      justify-content: space-between;
      font-size: .82rem;
      font-weight: 750;
      margin-bottom: 9px;
    }

    .usage-bar {
      height: 8px;
      border-radius: 999px;
      background: #222b3e;
      overflow: hidden;
    }

    .usage-fill {
      height: 100%;
      background: linear-gradient(90deg,var(--accent),var(--accent-2));
      transition: width .25s ease;
      border-radius: inherit;
    }

    .usage-sub { margin-top: 7px; font-size: .74rem; color: var(--muted); }

    .section-box {
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: 17px;
      padding: 17px;
      margin-bottom: 15px;
    }

    .section-title {
      font-size: 1rem;
      font-weight: 850;
      margin-bottom: 13px;
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .plans-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill,minmax(220px,1fr));
      gap: 11px;
    }

    .plan-card {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 14px;
      padding: 14px;
      display: flex;
      flex-direction: column;
      gap: 6px;
      transition: .2s ease;
    }

    .plan-card:hover { border-color: var(--accent); transform: translateY(-2px); }

    .plan-top { display: flex; justify-content: space-between; align-items: center; gap: 8px; }
    .plan-title { font-size: .92rem; font-weight: 850; color: #fff; }

    .plan-price {
      font-size: .86rem;
      font-weight: 850;
      color: #fff;
      background: linear-gradient(135deg,var(--accent),var(--accent-2));
      padding: 4px 10px;
      border-radius: 999px;
    }

    .plan-dur { font-size: .78rem; color: #fbbf24; font-weight: 750; }
    .plan-desc { font-size: .78rem; color: var(--muted); line-height: 1.45; }

    .qr-wrap {
      background: #fff;
      padding: 11px;
      border-radius: 15px;
      display: inline-block;
      margin: 7px auto 11px;
      max-width: 220px;
    }

    .qr-wrap img { width: 100%; max-width: 200px; height: auto; display: block; border-radius: 8px; }

    .support-card {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 13px;
      padding: 14px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      flex-wrap: wrap;
    }

    .support-info { text-align: left; }
    .support-lbl { font-size: .73rem; color: var(--muted); }
    .support-uname { font-size: .96rem; font-weight: 850; color: #38bdf8; margin-top: 3px; }

    /* MODALS */
    .sheet-modal {
      position: fixed;
      inset: 0;
      z-index: 65;
      background: rgba(3,5,10,.88);
      backdrop-filter: blur(12px);
      -webkit-backdrop-filter: blur(12px);
      display: none;
      align-items: center;
      justify-content: center;
      padding: 14px;
    }

    .sheet-modal.open { display: flex; }

    .sheet-box {
      width: 100%;
      max-width: 640px;
      max-height: 90dvh;
      background: #101725;
      border: 1px solid var(--border);
      border-radius: 20px;
      overflow: hidden;
      display: flex;
      flex-direction: column;
      box-shadow: 0 25px 80px rgba(0,0,0,.75);
    }

    .sheet-head {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 15px 17px;
      border-bottom: 1px solid var(--border);
      background: #0c1220;
    }

    .sheet-head h2 { font-size: 1rem; font-weight: 850; }
    .sheet-body { padding: 17px; overflow-y: auto; flex: 1; }

    .adm-tabs { display: flex; gap: 7px; margin-bottom: 15px; flex-wrap: wrap; }
    .adm-pane { display: none; }
    .adm-pane.active { display: block; }
    .form-group { margin-bottom: 13px; }

    .form-label {
      display: block;
      font-size: .78rem;
      font-weight: 750;
      color: var(--muted);
      margin-bottom: 6px;
    }

    .form-input,.form-select {
      width: 100%;
      background: var(--card);
      border: 1px solid var(--border);
      color: var(--text);
      padding: 11px 13px;
      border-radius: 11px;
      font-size: .88rem;
      outline: none;
      transition: .2s ease;
    }

    .form-input:focus,.form-select:focus {
      border-color: var(--accent);
      box-shadow: 0 0 0 3px var(--glow);
    }

    .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
    .adm-list { display: flex; flex-direction: column; gap: 9px; margin-top: 14px; }

    .adm-row {
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 11px 13px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
    }

    .adm-row-main { overflow: hidden; }
    .adm-row-title { font-size: .88rem; font-weight: 750; color: #fff; }
    .adm-row-sub { font-size: .75rem; color: var(--muted); margin-top: 3px; }
    .badge-exp-ok { color: #34d399; font-weight: 750; }
    .badge-exp-no { color: #f87171; font-weight: 750; }

    /* VIDEO PLAYER */
    .modal {
      position: fixed;
      inset: 0;
      z-index: 60;
      background: rgba(2,4,9,.96);
      backdrop-filter: blur(12px);
      display: none;
      align-items: center;
      justify-content: center;
      padding: 12px;
    }

    .modal.open { display: flex; }

    .player-shell {
      width: 100%;
      max-width: 1080px;
      max-height: 95dvh;
      background: #101725;
      border: 1px solid var(--border);
      border-radius: 19px;
      overflow: hidden;
      display: flex;
      flex-direction: column;
      box-shadow: 0 25px 80px rgba(0,0,0,.8);
    }

    .player-topbar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 12px 15px;
      border-bottom: 1px solid var(--border);
      gap: 10px;
      background: #0c1220;
    }

    .player-topbar h2 {
      font-size: .96rem;
      line-height: 1.35;
      font-weight: 750;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      flex: 1;
    }

    .player-actions { display: flex; gap: 7px; flex-shrink: 0; align-items: center; }

    .stream-frame {
      position: relative;
      width: 100%;
      background: #000;
      aspect-ratio: 16/9;
      max-height: 70dvh;
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
      border-bottom: 1px solid var(--border);
    }

    .player-poster-bg {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: contain;
      z-index: 1;
      transition: opacity .25s ease;
    }

    .player-poster-bg.hidden { opacity: 0; pointer-events: none; }

    .stream-frame video {
      position: relative;
      z-index: 2;
      width: 100%;
      height: 100%;
      max-height: 70dvh;
      object-fit: contain;
      background: transparent;
      display: block;
    }

    .buffering-overlay {
      position: absolute;
      inset: 0;
      z-index: 3;
      display: none;
      align-items: center;
      justify-content: center;
      background: rgba(0,0,0,.35);
      pointer-events: none;
    }

    .buffering-overlay.show { display: flex; }

    .spinner {
      width: 46px;
      height: 46px;
      border: 3px solid rgba(255,255,255,.22);
      border-top-color: var(--accent);
      border-radius: 50%;
      animation: spin .7s linear infinite;
    }

    @keyframes spin { to { transform: rotate(360deg); } }

    /* PLAYER CONTROLS */
    .player-controls-extra {
      display: flex;
      align-items: center;
      justify-content: center;
      flex-wrap: wrap;
      gap: 10px;
      padding: 13px;
      background: #0c1220;
      border-bottom: 1px solid var(--border);
    }

    .player-controls-extra .btn {
      min-height: 40px;
      padding: 8px 14px;
      border-radius: 10px;
      font-size: .84rem;
    }

    .player-controls-extra label {
      color: var(--muted);
      font-size: .82rem;
      font-weight: 700;
    }

    #playbackSpeed {
      min-height: 38px;
      padding: 7px 10px;
      color: var(--text);
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: 9px;
      outline: none;
    }

    #playbackSpeed:focus { border-color: var(--accent); }
    .player-controls-extra .btn:active { transform: scale(.96); }

    .player-info { padding: 13px 16px; overflow-y: auto; max-height: 18dvh; }
    .player-desc { font-size: .85rem; color: var(--muted); line-height: 1.55; }

    /* TOAST */
    .toast {
      position: fixed;
      bottom: calc(var(--bottomnav-h) + 17px + env(safe-area-inset-bottom,0px));
      left: 50%;
      transform: translateX(-50%) translateY(20px);
      background: linear-gradient(135deg,#059669,#10b981);
      color: #fff;
      font-weight: 750;
      font-size: .85rem;
      padding: 10px 19px;
      border-radius: 999px;
      z-index: 100;
      opacity: 0;
      pointer-events: none;
      transition: .22s ease;
      box-shadow: 0 8px 26px rgba(0,0,0,.4);
      max-width: calc(100vw - 30px);
      text-align: center;
    }

    .toast.show {
      opacity: 1;
      transform: translateX(-50%) translateY(0);
    }

    footer {
      border-top: 1px solid var(--border);
      padding: 20px 16px calc(var(--bottomnav-h) + 24px + env(safe-area-inset-bottom,0px));
      text-align: center;
      color: var(--muted);
      font-size: .8rem;
    }

    body.shorts-mode footer { display: none; }

    /* FOCUS & ACCESSIBILITY */
    button:focus-visible,
    input:focus-visible,
    select:focus-visible,
    textarea:focus-visible {
      outline: 2px solid var(--accent);
      outline-offset: 3px;
    }

    /* TABLET */
    @media (min-width: 641px) and (max-width: 950px) {
      .grid { grid-template-columns: repeat(2,minmax(0,1fr)); }
    }

    /* MOBILE */
    @media (max-width: 640px) {
      :root { --topbar-h: 56px; --bottomnav-h: 64px; }

      .topbar { padding: 0 12px; }
      .brand { gap: 8px; }
      .brand-icon { width: 35px; height: 35px; border-radius: 11px; }
      .brand-name { font-size: 1.18rem; }

      .menu-btn,.admin-top-btn {
        padding: 8px 10px;
        font-size: .77rem;
        border-radius: 10px;
      }

      .toolbar { padding: 10px 12px; }
      .search-box { max-width: 100%; flex: 1 1 100%; }
      .sort-tabs { width: 100%; }
      .sort-tabs .btn { padding: 8px 11px; font-size: .78rem; flex-shrink: 0; }

      .main-nav {
        padding: 7px 10px calc(7px + env(safe-area-inset-bottom,0px));
      }

      .main-nav-inner { gap: 6px; }

      .nav-tab {
        flex-direction: column;
        gap: 3px;
        padding: 7px 4px;
        font-size: .72rem;
        border-radius: 11px;
      }

      main { padding: 15px 12px 25px; }
      .grid { grid-template-columns: repeat(2,minmax(0,1fr)); gap: 10px; }
      .card { border-radius: 12px; }
      .card-body { padding: 9px 9px 10px; }
      .card-title { font-size: .81rem; }
      .card-meta { font-size: .69rem; }
      .share-mini { padding: 4px 7px; font-size: .67rem; }
      .play-circle { width: 39px; height: 39px; font-size: .9rem; }
      .duration { font-size: .67rem; bottom: 6px; right: 6px; }

      .shorts-view {
        left: 0;
        transform: none;
        max-width: 100%;
        border: none;
      }

      .modal,.sheet-modal { padding: 0; }

      .player-shell,.sheet-box {
        border-radius: 0;
        max-height: 100dvh;
        height: 100dvh;
        border: none;
      }

      .stream-frame,.stream-frame video { max-height: 58dvh; }
      .player-info { max-height: 32dvh; }

      .player-controls-extra { gap: 8px; padding: 10px 8px; }

      .player-controls-extra .btn {
        min-height: 38px;
        padding: 8px 10px;
        font-size: .76rem;
      }

      .player-controls-extra label { font-size: .76rem; }
      #playbackSpeed { min-height: 36px; font-size: .78rem; }
      .form-row { grid-template-columns: 1fr; }
      .plans-grid { grid-template-columns: 1fr; }
    }

    /* SMALL MOBILE */
    @media (max-width: 360px) {
      .grid { grid-template-columns: 1fr; }
      .brand-name { font-size: 1.08rem; }
      .menu-btn { padding: 7px 8px; }
      .main-nav-inner { gap: 4px; }
      .nav-tab { font-size: .68rem; }
    }

    /* TELEGRAM WEBVIEW SAFE FULLSCREEN */
    .modal.pseudo-fs {
      padding: 0 !important;
      background: #000 !important;
      z-index: 9999999 !important;
    }

    .modal.pseudo-fs .player-shell {
      width: 100vw !important;
      height: 100dvh !important;
      max-width: 100vw !important;
      max-height: 100dvh !important;
      border-radius: 0 !important;
      border: none !important;
      background: #000 !important;
    }

    .modal.pseudo-fs .player-topbar {
      position: absolute !important;
      top: 0;
      left: 0;
      right: 0;
      z-index: 10;
      background: linear-gradient(to bottom,rgba(0,0,0,.78),transparent) !important;
      border-bottom: none !important;
    }

    .modal.pseudo-fs .stream-frame {
      flex: 1 1 auto !important;
      width: 100vw !important;
      height: 100dvh !important;
      max-height: 100dvh !important;
      aspect-ratio: auto !important;
      border-bottom: none !important;
      background: #000 !important;
    }

    .modal.pseudo-fs .stream-frame video {
      width: 100% !important;
      height: 100% !important;
      max-height: 100dvh !important;
      object-fit: contain !important;
    }

    .modal.pseudo-fs .player-controls-extra,
    .modal.pseudo-fs .player-info {
      display: none !important;
    }

    /* REDUCED MOTION */
    @media (prefers-reduced-motion: reduce) {
      *,*::before,*::after {
        scroll-behavior: auto !important;
        animation-duration: .01ms !important;
        animation-iteration-count: 1 !important;
        transition-duration: .01ms !important;
      }
    }
  `;
}
