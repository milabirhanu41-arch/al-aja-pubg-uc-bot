<!DOCTYPE html>
<html lang="am">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
  <title>ALEXO GAME STORE</title>
  <script src="https://telegram.org/js/telegram-web-app.js"></script>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Noto+Sans+Ethiopic:wght@400;500;600;700;800&family=Rajdhani:wght@600;700&display=swap" rel="stylesheet" />
  <style>
    :root {
      --bg-dark: #07090f;
      --bg-card: rgba(17, 22, 36, 0.86);
      --bg-card-hover: rgba(25, 33, 54, 0.96);
      --border: rgba(255, 255, 255, 0.09);
      --accent: #00e5ff;
      --accent-2: #ffb800;
      --accent-3: #ff3b6b;
      --success: #00e676;
      --text: #f3f6fc;
      --muted: #8e9bb5;
      --radius: 18px;
    }

    * {
      box-sizing: border-box;
      -webkit-tap-highlight-color: transparent;
    }

    body {
      margin: 0;
      font-family: "Noto Sans Ethiopic", "Rajdhani", system-ui, sans-serif;
      background: var(--bg-dark);
      color: var(--text);
      min-height: 100vh;
      overflow-x: hidden;
      padding-bottom: 92px;
    }

    /* Animated Gaming Background */
    .bg-orbs {
      position: fixed;
      inset: 0;
      z-index: -1;
      overflow: hidden;
      background: radial-gradient(circle at 50% 0%, #121b33 0%, #07090f 65%);
    }

    .orb {
      position: absolute;
      border-radius: 50%;
      filter: blur(75px);
      opacity: 0.35;
      animation: floatOrb 10s ease-in-out infinite alternate;
    }

    .orb-1 {
      width: 260px;
      height: 260px;
      background: #00e5ff;
      top: -80px;
      left: -60px;
    }

    .orb-2 {
      width: 240px;
      height: 240px;
      background: #ff3b6b;
      bottom: 80px;
      right: -70px;
      animation-delay: -4s;
    }

    .orb-3 {
      width: 200px;
      height: 200px;
      background: #ffb800;
      top: 42%;
      left: 35%;
      opacity: 0.16;
      animation-delay: -7s;
    }

    @keyframes floatOrb {
      0% { transform: translate(0, 0) scale(1); }
      100% { transform: translate(24px, 32px) scale(1.12); }
    }

    .app {
      max-width: 520px;
      margin: 0 auto;
      padding: 16px 14px 28px;
    }

    /* Header */
    .header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      padding: 14px 16px;
      border-radius: 22px;
      background: linear-gradient(135deg, rgba(0, 229, 255, 0.14), rgba(255, 59, 107, 0.12));
      border: 1px solid rgba(255, 255, 255, 0.12);
      backdrop-filter: blur(14px);
      margin-bottom: 16px;
      box-shadow: 0 12px 30px rgba(0, 0, 0, 0.45);
    }

    .brand {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .brand-badge {
      width: 46px;
      height: 46px;
      border-radius: 14px;
      background: linear-gradient(135deg, var(--accent), #0077ff);
      display: grid;
      place-items: center;
      font-family: "Rajdhani", sans-serif;
      font-weight: 700;
      font-size: 20px;
      color: #06101c;
      box-shadow: 0 0 20px rgba(0, 229, 255, 0.45);
    }

    .brand h1 {
      margin: 0;
      font-family: "Rajdhani", "Noto Sans Ethiopic", sans-serif;
      font-size: 20px;
      letter-spacing: 0.6px;
      line-height: 1.1;
    }

    .brand p {
      margin: 2px 0 0;
      font-size: 11.5px;
      color: var(--muted);
    }

    .lang-btn {
      background: rgba(255, 255, 255, 0.08);
      border: 1px solid rgba(255, 255, 255, 0.15);
      color: var(--text);
      padding: 7px 12px;
      border-radius: 12px;
      font-size: 12px;
      font-weight: 700;
      cursor: pointer;
    }

    /* Section Title */
    .section-title {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin: 14px 2px 10px;
    }

    .section-title h2 {
      margin: 0;
      font-size: 15px;
      font-weight: 700;
      display: flex;
      align-items: center;
      gap: 7px;
    }

    .back-btn {
      background: rgba(255, 255, 255, 0.08);
      border: 1px solid var(--border);
      color: var(--accent);
      padding: 6px 12px;
      border-radius: 10px;
      font-size: 12.5px;
      font-weight: 700;
      cursor: pointer;
    }

    /* Game Grid */
    .game-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 12px;
    }

    .game-card {
      position: relative;
      overflow: hidden;
      border-radius: var(--radius);
      background: var(--bg-card);
      border: 1px solid var(--border);
      padding: 12px;
      cursor: pointer;
      transition: transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;
      text-align: left;
    }

    .game-card::before {
      content: "";
      position: absolute;
      inset: 0;
      background: linear-gradient(120deg, transparent 30%, rgba(255, 255, 255, 0.12) 50%, transparent 70%);
      transform: translateX(-120%);
      transition: transform 0.65s ease;
    }

    .game-card:hover::before {
      transform: translateX(120%);
    }

    .game-card:active {
      transform: scale(0.97);
    }

    .game-card:hover {
      border-color: rgba(0, 229, 255, 0.5);
      box-shadow: 0 10px 24px rgba(0, 229, 255, 0.14);
    }

    .game-thumb-wrap {
      width: 100%;
      aspect-ratio: 1 / 1;
      border-radius: 14px;
      overflow: hidden;
      background: #0d1220;
      position: relative;
      margin-bottom: 10px;
    }

    .game-thumb-wrap img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }

    .thumb-fallback {
      position: absolute;
      inset: 0;
      display: none;
      align-items: center;
      justify-content: center;
      font-weight: 800;
      font-size: 18px;
      color: var(--accent);
      background: linear-gradient(135deg, #131b30, #0a0e1a);
    }

    .game-name {
      font-size: 14.5px;
      font-weight: 700;
      margin: 0 0 3px;
    }

    .game-sub {
      font-size: 11.5px;
      color: var(--muted);
    }

    /* Sub-category Tabs (PUBG) */
    .tabs {
      display: flex;
      gap: 8px;
      overflow-x: auto;
      padding-bottom: 4px;
      margin-bottom: 12px;
      scrollbar-width: none;
    }

    .tabs::-webkit-scrollbar {
      display: none;
    }

    .tab-btn {
      flex: 0 0 auto;
      padding: 9px 14px;
      border-radius: 12px;
      border: 1px solid var(--border);
      background: var(--bg-card);
      color: var(--muted);
      font-size: 12.5px;
      font-weight: 700;
      cursor: pointer;
      transition: all 0.2s ease;
    }

    .tab-btn.active {
      background: linear-gradient(135deg, rgba(0, 229, 255, 0.22), rgba(0, 119, 255, 0.22));
      border-color: var(--accent);
      color: #fff;
      box-shadow: 0 0 16px rgba(0, 229, 255, 0.22);
    }

    /* Package List */
    .pkg-list {
      display: grid;
      grid-template-columns: 1fr;
      gap: 9px;
    }

    .pkg-item {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 13px 15px;
      border-radius: 15px;
      background: var(--bg-card);
      border: 1px solid var(--border);
      cursor: pointer;
      transition: all 0.18s ease;
    }

    .pkg-item:hover {
      background: var(--bg-card-hover);
      border-color: rgba(0, 229, 255, 0.45);
    }

    .pkg-item.selected {
      border-color: var(--accent);
      background: rgba(0, 229, 255, 0.12);
      box-shadow: 0 0 0 1px rgba(0, 229, 255, 0.35);
    }

    .pkg-title {
      font-size: 14px;
      font-weight: 700;
    }

    .pkg-tag {
      font-size: 11px;
      color: var(--muted);
      margin-top: 2px;
    }

    .pkg-price {
      font-family: "Rajdhani", sans-serif;
      font-size: 17px;
      font-weight: 700;
      color: var(--accent-2);
      white-space: nowrap;
    }

    /* Checkout Card */
    .panel {
      margin-top: 14px;
      padding: 15px;
      border-radius: var(--radius);
      background: var(--bg-card);
      border: 1px solid var(--border);
    }

    .field-label {
      display: block;
      font-size: 12.5px;
      font-weight: 700;
      color: var(--muted);
      margin-bottom: 6px;
    }

    .id-input {
      width: 100%;
      padding: 12px 14px;
      border-radius: 13px;
      border: 1px solid rgba(255, 255, 255, 0.14);
      background: rgba(7, 10, 18, 0.85);
      color: var(--text);
      font-size: 15px;
      font-weight: 600;
      outline: none;
    }

    .id-input:focus {
      border-color: var(--accent);
    }

    /* Payment Accounts */
    .pay-grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: 10px;
      margin-top: 12px;
    }

    .pay-card {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      padding: 12px;
      border-radius: 15px;
      background: rgba(9, 13, 24, 0.88);
      border: 1px solid var(--border);
      cursor: pointer;
    }

    .pay-card.selected {
      border-color: var(--success);
      box-shadow: 0 0 0 1px rgba(0, 230, 118, 0.3);
    }

    .pay-left {
      display: flex;
      align-items: center;
      gap: 11px;
      min-width: 0;
    }

    .pay-logo {
      width: 44px;
      height: 44px;
      border-radius: 12px;
      object-fit: cover;
      background: #fff;
      padding: 3px;
      flex-shrink: 0;
    }

    .pay-meta {
      min-width: 0;
    }

    .pay-title {
      font-size: 13px;
      font-weight: 800;
    }

    .pay-acc {
      font-family: "Rajdhani", sans-serif;
      font-size: 15px;
      font-weight: 700;
      color: var(--accent);
      letter-spacing: 0.4px;
    }

    .pay-name {
      font-size: 11px;
      color: var(--muted);
    }

    .copy-btn {
      background: rgba(0, 229, 255, 0.14);
      border: 1px solid rgba(0, 229, 255, 0.4);
      color: var(--accent);
      padding: 7px 11px;
      border-radius: 10px;
      font-size: 12px;
      font-weight: 700;
      cursor: pointer;
      flex-shrink: 0;
    }

    .submit-btn {
      width: 100%;
      margin-top: 14px;
      padding: 14px;
      border: none;
      border-radius: 15px;
      background: linear-gradient(135deg, var(--accent), #0077ff);
      color: #050c14;
      font-size: 15px;
      font-weight: 800;
      cursor: pointer;
      box-shadow: 0 10px 24px rgba(0, 180, 255, 0.35);
    }

    .submit-btn:disabled {
      opacity: 0.45;
      cursor: not-allowed;
    }

    /* Receipt Modal */
    .receipt {
      margin-top: 14px;
      padding: 16px;
      border-radius: 18px;
      background: linear-gradient(145deg, rgba(0, 230, 118, 0.14), rgba(15, 22, 38, 0.96));
      border: 1px solid rgba(0, 230, 118, 0.45);
      display: none;
    }

    .receipt.show {
      display: block;
      animation: popIn 0.25s ease;
    }

    @keyframes popIn {
      from { opacity: 0; transform: translateY(8px) scale(0.98); }
      to { opacity: 1; transform: translateY(0) scale(1); }
    }

    /* Toast */
    .toast {
      position: fixed;
      left: 50%;
      bottom: 22px;
      transform: translateX(-50%) translateY(90px);
      background: rgba(12, 18, 32, 0.96);
      color: var(--text);
      border: 1px solid var(--accent);
      padding: 10px 16px;
      border-radius: 12px;
      font-size: 13px;
      font-weight: 700;
      z-index: 999;
      transition: transform 0.25s ease;
      white-space: nowrap;
    }

    .toast.show {
      transform: translateX(-50%) translateY(0);
    }

    .hidden {
      display: none !important;
    }
  </style>
</head>
<body>
  <div class="bg-orbs">
    <div class="orb orb-1"></div>
    <div class="orb orb-2"></div>
    <div class="orb orb-3"></div>
  </div>

  <div class="app">
    <header class="header">
      <div class="brand">
        <div class="brand-badge">AG</div>
        <div>
          <h1>ALEXO GAME STORE</h1>
          <p id="tagline">ፈጣን የጨዋታ ፓኬጅ መሙያ • Instant Top-Up</p>
        </div>
      </div>
      <button class="lang-btn" id="langBtn" type="button">EN / አማ</button>
    </header>

    <!-- VIEW 1: GAMES -->
    <section id="gamesView">
      <div class="section-title">
        <h2 id="gamesTitle">🎮 ጨዋታ ይምረጡ</h2>
      </div>
      <div class="game-grid" id="gameGrid"></div>
    </section>

    <!-- VIEW 2: PACKAGES & CHECKOUT -->
    <section id="packagesView" class="hidden">
      <div class="section-title">
        <h2 id="selectedGameTitle">Packages</h2>
        <button class="back-btn" id="backBtn" type="button">← ተመለስ</button>
      </div>

      <div id="pubgTabs" class="tabs hidden">
        <button class="tab-btn active" data-tab="uc" type="button">💎 UC</button>
        <button class="tab-btn" data-tab="prime" type="button">👑 Prime / Prime Plus</button>
        <button class="tab-btn" data-tab="mythic" type="button">🧧 Mythic Forge</button>
      </div>

      <div class="pkg-list" id="pkgList"></div>

      <div class="panel">
        <label class="field-label" for="playerIdInput" id="playerIdLabel">Player ID / UID ያስገቡ</label>
        <input class="id-input" id="playerIdInput" type="text" inputmode="numeric" placeholder="e.g. 5123456789" />

        <div class="field-label" style="margin-top: 14px;" id="payLabel">የክፍያ አማራጭ ይምረጡ (አካውንት ኮፒ ያድርጉ)</div>
        <div class="pay-grid" id="payGrid"></div>

        <button class="submit-btn" id="submitBtn" type="button" disabled>ትዕዛዝ ያረጋግጡ</button>
      </div>

      <div class="receipt" id="receiptBox"></div>
    </section>
  </div>

  <div class="toast" id="toast"></div>

  <script>
    const tg = window.Telegram && window.Telegram.WebApp ? window.Telegram.WebApp : null;
    if (tg) {
      tg.ready();
      tg.expand();
    }

    const PAYMENTS = [
      {
        id: "cbe",
        title: "CBE (Commercial Bank of Ethiopia)",
        account: "1000670104994",
        holder: "MELAKU MESAY",
        logo: "c34c9dbe2c4399ae7b16e460bde00818.jpg",
        fallback: "CBE"
      },
      {
        id: "telebirr",
        title: "Telebirr",
        account: "0907981883",
        holder: "MASAMO",
        logo: "c20328f3256d20e28b13dc2429e53d23.jpg",
        fallback: "TB"
      }
    ];

    const GAMES = [
      {
        id: "pubg",
        name: "PUBG Mobile",
        sub: "UC • Prime • Mythic Forge",
        img: "d700358872ea04fd5639226cd072d148.jpg",
        fallback: "PUBG",
        idPlaceholder: "e.g. 5123456789",
        categories: {
          uc: [
            { name: "60 UC", price: 200, tag: "Instant" },
            { name: "120 UC", price: 380, tag: "Instant" },
            { name: "180 UC", price: 550, tag: "Instant" },
            { name: "325 UC", price: 930, tag: "Popular" },
            { name: "385 UC", price: 1100, tag: "Instant" },
            { name: "660 UC", price: 1800, tag: "Popular" },
            { name: "720 UC", price: 2000, tag: "Instant" },
            { name: "780 UC", price: 2150, tag: "Instant" },
            { name: "985 UC", price: 2750, tag: "Instant" },
            { name: "1800 UC", price: 4450, tag: "Best Value" },
            { name: "2125 UC", price: 5400, tag: "Best Value" },
            { name: "3850 UC", price: 9000, tag: "VIP" }
          ],
          prime: [
            { name: "Prime (1 Month)", price: 200, tag: "Subscription" },
            { name: "Prime (3 Months)", price: 650, tag: "Subscription" },
            { name: "Prime Plus (1 Month)", price: 1800, tag: "Subscription" },
            { name: "Prime (12 Months)", price: 2250, tag: "Annual" },
            { name: "Prime Plus (6 Months)", price: 10800, tag: "Subscription" },
            { name: "Prime Plus (12 Months)", price: 21500, tag: "Annual" }
          ],
          mythic: [
            { name: "Mythic Emblem Value Pack", price: 770, tag: "Weekly Pack" }
          ]
        }
      },
      {
        id: "freefire",
        name: "Free Fire",
        sub: "Diamonds Instant",
        img: "35bb5af231507e04fa472687d360b560.jpg",
        fallback: "FF",
        idPlaceholder: "e.g. 1234567890",
        packages: [
          { name: "100 + 10 Global Diamonds", price: 250, tag: "Instant" },
          { name: "210 + 21 Global Diamonds", price: 500, tag: "Instant" },
          { name: "530 + 53 Global Diamonds", price: 1000, tag: "Popular" },
          { name: "1080 + 108 Global Diamonds", price: 2000, tag: "Best Value" },
          { name: "2200 + 220 Global Diamonds", price: 3900, tag: "VIP" }
        ]
      },
      {
        id: "codm",
        name: "Call of Duty Mobile",
        sub: "CP Top-Up",
        img: "1be7801dfa5923d71cd1a15ce2684999.jpg",
        fallback: "CODM",
        idPlaceholder: "e.g. 6741234567890123456",
        packages: [
          { name: "420 CP", price: 1000, tag: "Instant" },
          { name: "880 CP", price: 2000, tag: "Popular" },
          { name: "2,400 CP", price: 5000, tag: "Best Value" },
          { name: "5,000 CP", price: 10000, tag: "VIP" },
          { name: "10,800 CP", price: 20000, tag: "Max" }
        ]
      },
      {
        id: "tiktok",
        name: "TikTok Coins",
        sub: "Coming Soon / Update Prices",
        img: "5d63c857404bab94c94a3f5b719628f2.jpg",
        fallback: "TT",
        idPlaceholder: "e.g. @username",
        packages: [
          { name: "70 Coins", price: 0, tag: "Set Price" },
          { name: "350 Coins", price: 0, tag: "Set Price" },
          { name: "700 Coins", price: 0, tag: "Set Price" },
          { name: "1,400 Coins", price: 0, tag: "Set Price" }
        ]
      }
    ];

    let lang = "am";
    let currentGame = null;
    let currentPubgTab = "uc";
    let selectedPkg = null;
    let selectedPay = PAYMENTS[0];

    const gamesView = document.getElementById("gamesView");
    const packagesView = document.getElementById("packagesView");
    const gameGrid = document.getElementById("gameGrid");
    const pubgTabs = document.getElementById("pubgTabs");
    const pkgList = document.getElementById("pkgList");
    const payGrid = document.getElementById("payGrid");
    const playerIdInput = document.getElementById("playerIdInput");
    const submitBtn = document.getElementById("submitBtn");
    const receiptBox = document.getElementById("receiptBox");

    function showToast(msg) {
      const toast = document.getElementById("toast");
      toast.textContent = msg;
      toast.classList.add("show");
      clearTimeout(window.__toastTimer);
      window.__toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
    }

    function copyText(text, label) {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).catch(() => {});
      }
      const temp = document.createElement("textarea");
      temp.value = text;
      document.body.appendChild(temp);
      temp.select();
      try { document.execCommand("copy"); } catch (e) {}
      document.body.removeChild(temp);
      showToast(lang === "am" ? `${label} ኮፒ ተደርጓል (${text})` : `Copied ${label}: ${text}`);
    }

    function renderGames() {
      gameGrid.innerHTML = GAMES.map(g => `
        <button class="game-card" type="button" onclick="openGame('${g.id}')">
          <div class="game-thumb-wrap">
            <img src="${g.img}" alt="${g.name}" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';" />
            <div class="thumb-fallback">${g.fallback}</div>
          </div>
          <div class="game-name">${g.name}</div>
          <div class="game-sub">${g.sub}</div>
        </button>
      `).join("");
    }

    function getPackagesForGame(game) {
      if (game.id === "pubg") {
        return game.categories[currentPubgTab] || [];
      }
      return game.packages || [];
    }

    function renderPackages() {
      if (!currentGame) return;
      const list = getPackagesForGame(currentGame);
      pkgList.innerHTML = list.map((p, idx) => {
        const isSelected = selectedPkg && selectedPkg.name === p.name && selectedPkg.price === p.price;
        const priceLabel = p.price > 0 ? `${p.price.toLocaleString()} ETB` : (lang === "am" ? "ዋጋ ይወሰን" : "Set Price");
        return `
          <div class="pkg-item ${isSelected ? "selected" : ""}" onclick="selectPackage(${idx})">
            <div>
              <div class="pkg-title">${p.name}</div>
              <div class="pkg-tag">${p.tag}</div>
            </div>
            <div class="pkg-price">${priceLabel}</div>
          </div>
        `;
      }).join("");
    }

    function renderPayments() {
      payGrid.innerHTML = PAYMENTS.map(p => {
        const active = selectedPay && selectedPay.id === p.id;
        return `
          <div class="pay-card ${active ? "selected" : ""}" onclick="selectPayment('${p.id}')">
            <div class="pay-left">
              <img class="pay-logo" src="${p.logo}" alt="${p.title}" onerror="this.style.display='none';" />
              <div class="pay-meta">
                <div class="pay-title">${p.title}</div>
                <div class="pay-acc">${p.account}</div>
                <div class="pay-name">${p.holder}</div>
              </div>
            </div>
            <button class="copy-btn" type="button" onclick="event.stopPropagation(); copyText('${p.account}', '${p.title.split(' ')[0]}');">
              ${lang === "am" ? "ኮፒ" : "Copy"}
            </button>
          </div>
        `;
      }).join("");
    }

    function openGame(id) {
      currentGame = GAMES.find(g => g.id === id);
      currentPubgTab = "uc";
      selectedPkg = null;
      receiptBox.classList.remove("show");
      receiptBox.innerHTML = "";
      playerIdInput.value = "";
      playerIdInput.placeholder = currentGame.idPlaceholder;

      document.getElementById("selectedGameTitle").textContent = currentGame.name;
      pubgTabs.classList.toggle("hidden", currentGame.id !== "pubg");
      document.querySelectorAll(".tab-btn").forEach(btn => {
        btn.classList.toggle("active", btn.dataset.tab === currentPubgTab);
      });

      renderPackages();
      renderPayments();
      validateForm();

      gamesView.classList.add("hidden");
      packagesView.classList.remove("hidden");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }

    function selectPackage(idx) {
      const list = getPackagesForGame(currentGame);
      selectedPkg = list[idx];
      renderPackages();
      validateForm();
    }

    function selectPayment(id) {
      selectedPay = PAYMENTS.find(p => p.id === id);
      renderPayments();
      validateForm();
    }

    function validateForm() {
      const hasId = playerIdInput.value.trim().length >= 3;
      submitBtn.disabled = !(currentGame && selectedPkg && hasId && selectedPay);
    }

    pubgTabs.addEventListener("click", (e) => {
      const btn = e.target.closest(".tab-btn");
      if (!btn) return;
      currentPubgTab = btn.dataset.tab;
      selectedPkg = null;
      document.querySelectorAll(".tab-btn").forEach(b => b.classList.toggle("active", b === btn));
      renderPackages();
      validateForm();
    });

    document.getElementById("backBtn").addEventListener("click", () => {
      packagesView.classList.add("hidden");
      gamesView.classList.remove("hidden");
    });

    playerIdInput.addEventListener("input", validateForm);

    submitBtn.addEventListener("click", () => {
      const playerId = playerIdInput.value.trim();
      if (!currentGame || !selectedPkg || !playerId) return;

      const orderCode = "ALX-" + Math.floor(100000 + Math.random() * 900000);
      const priceText = selectedPkg.price > 0 ? `${selectedPkg.price.toLocaleString()} ETB` : "TBD";

      receiptBox.innerHTML = `
        <div style="font-weight:800; color:var(--success); font-size:15px; margin-bottom:6px;">
          ✅ ${lang === "am" ? "ትዕዛዝ ተዘጋጅቷል" : "Order Ready"} — ${orderCode}
        </div>
        <div style="font-size:13px; line-height:1.65;">
          <div><b>Game:</b> ${currentGame.name}</div>
          <div><b>Package:</b> ${selectedPkg.name} (${priceText})</div>
          <div><b>Player ID:</b> ${playerId}</div>
          <div><b>Pay To:</b> ${selectedPay.title} — <b>${selectedPay.account}</b> (${selectedPay.holder})</div>
        </div>
      `;
      receiptBox.classList.add("show");
      showToast(lang === "am" ? "የክፍያ መረጃ ተዘጋጅቷል!" : "Order receipt generated!");

      if (tg && tg.sendData) {
        tg.sendData(JSON.stringify({
          orderCode,
          game: currentGame.name,
          category: currentGame.id === "pubg" ? currentPubgTab : "default",
          package: selectedPkg.name,
          price: selectedPkg.price,
          playerId,
          paymentMethod: selectedPay.id,
          paymentAccount: selectedPay.account
        }));
      }
    });

    document.getElementById("langBtn").addEventListener("click", () => {
      lang = lang === "am" ? "en" : "am";
      document.getElementById("gamesTitle").textContent = lang === "am" ? "🎮 ጨዋታ ይምረጡ" : "🎮 Select a Game";
      document.getElementById("playerIdLabel").textContent = lang === "am" ? "Player ID / UID ያስገቡ" : "Enter Player ID / UID";
      document.getElementById("payLabel").textContent = lang === "am"
        ? "የክፍያ አማራጭ ይምረጡ (አካውንት ኮፒ ያድርጉ)"
        : "Choose Payment Method (Copy Account)";
      submitBtn.textContent = lang === "am" ? "ትዕዛዝ ያረጋግጡ" : "Confirm Order";
      document.getElementById("backBtn").textContent = lang === "am" ? "← ተመለስ" : "← Back";
      renderPackages();
      renderPayments();
    });

    renderGames();
  </script>
</body>
</html>
