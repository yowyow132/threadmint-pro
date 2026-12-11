(() => {
  const OBSIDIAN_SAMPLE = [
    '---',
    'title: Dynamic Programming Lecture 04',
    'source: https://www.youtube.com/watch?v=dp04',
    'tags: [video-notes, algo, exam]',
    '---',
    '',
    '### [02:15](https://www.youtube.com/watch?v=dp04&t=135s)',
    'Base-case boundary at index 0 before looping.',
    '',
    '![[assets/frame-02m15s-01.png]]',
    '> Caption: Notice the boundary condition at index 0.'
  ].join('\n');

  const MARKDOWN_SAMPLE = [
    '# Dynamic Programming Lecture 04',
    'Source: https://www.youtube.com/watch?v=dp04',
    '',
    '- **[01:08](https://www.youtube.com/watch?v=dp04&t=68s)** — State definition & recurrence relation',
    '- **[02:15](https://www.youtube.com/watch?v=dp04&t=135s)** — Base-case boundary at index 0 before looping'
  ].join('\n');

  const COPY = {
    en: {
      navFeatures: 'Features',
      navStudio: 'Study View',
      navPricing: 'Pricing',
      navGuides: 'Guides',
      navPrivacy: 'Privacy',
      ctaInstallChrome: 'Install on Chrome',
      heroKicker: 'CHROME & EDGE EXTENSION · 100% LOCAL',
      heroTitle: 'Snap video timestamps, slides, and Obsidian ZIPs locally',
      heroSub: 'Free unlimited clickable timestamp bookmarks and Markdown export; unlock Slide Auto-Snap, local Obsidian ZIP bundles, Offline HTML, and Vector PDF once for $5.99.',
      heroChromeBtn: 'Chrome Web Store',
      heroProBtn: 'Pro Lifetime ($5.99)',
      heroGuidesBtn: 'Read Guides',
      obsidianTag: 'ZERO BROKEN CLOUD LINKS',
      obsidianTitle: 'Bundle Markdown + binary screenshots straight into your Obsidian Vault',
      obsidianDesc: 'Other video clippers host your screenshots on paid servers that break when you cancel. FrameMint packages clean Markdown, YAML tags, and real PNG files inside a local ZIP you own forever.',
      demoPreviewLabel: 'Export Output',
      demoObsidian: 'Obsidian Local ZIP',
      demoMarkdown: 'Standard Markdown',
      studioTag: 'AUTO-SNAP & STUDY VIEW',
      studioTitle: 'Hands-free slide detection, 3 study themes, Offline HTML & Vector PDF',
      studioDesc: 'Preview any video notebook across Editorial Light, Study Paper, and Obsidian Dark themes in Study View before exporting.',
      f1Title: 'Slide-Change Auto-Snap',
      f1Desc: 'Detects slide transitions hands-free during long lectures and automatically captures timestamps, screenshots, and subtitles.',
      f2Title: 'True Obsidian Local ZIP',
      f2Desc: 'Generates ready-to-drop .zip bundles with YAML frontmatter, clickable video links, and local ![[assets/...]] binary images.',
      f3Title: 'Offline HTML & Vector PDF',
      f3Desc: 'Export single-file offline study guides or print crisp Vector PDFs, plus organize tagged notebooks in your local Vault.',
      pricingTag: 'SIMPLE PRICING',
      pricingTitle: 'Unlimited timestamp bookmarks for free, one-time $5.99 for Pro',
      pricingDesc: 'Zero accounts, zero cloud servers, and zero subscriptions. Built by ThreadMint Studio.',
      freeName: 'Free',
      freeItem1: 'Universal HTML5 video timestamp bookmarks (Alt+Shift+S)',
      freeItem2: 'Auto-pause while typing notes & 1-click Seek jump',
      freeItem3: 'Unlimited clickable Markdown copy & .md download',
      freeItem4: 'Free Study View live preview across 3 themes',
      freeCta: 'Install on Chrome',
      proName: 'Pro Lifetime',
      proItem1: 'High-res frame screenshots attached to every note',
      proItem2: 'Hands-free Slide-Change Auto-Snap detector',
      proItem3: 'Obsidian Local ZIP bundles (![[assets/...]] + YAML)',
      proItem4: 'Offline HTML study guide, Vector PDF & Tagged Vault',
      proCta: 'Get Pro Lifetime Key ($5.99)',
      footerGuides: 'Guides',
      footerPrivacy: 'Privacy Policy',
      footerStore: 'Gumroad Pro License'
    },
    'zh-TW': {
      navFeatures: '核心功能',
      navStudio: 'Study View 預覽',
      navPricing: '價格方案',
      navGuides: '教學指南',
      navPrivacy: '隱私權政策',
      ctaInstallChrome: 'Chrome 商店頁面',
      heroKicker: 'CHROME & EDGE 擴充功能 · 100% 本機運作',
      heroTitle: '本機捕捉影片時間戳、自動截圖投影片與匯出 Obsidian 圖文包',
      heroSub: '可點擊時間戳書籤與純淨 Markdown 匯出永久免費無上限；Pro 終身買斷一次 US$5.99，解鎖投影片換頁自動截圖、本機圖文 ZIP、離線學習頁與向量 PDF。',
      heroChromeBtn: 'Chrome 商店查看',
      heroProBtn: 'Pro 買斷 ($5.99)',
      heroGuidesBtn: '看教學指南',
      obsidianTag: '告別雲端圖床失效斷圖',
      obsidianTitle: '把 Markdown 與實體圖片包成 ZIP，直接放進你的 Obsidian 保險庫',
      obsidianDesc: '市面許多影片筆記工具把截圖存在第三方伺服器，一停訂閱圖片連結就全斷。FrameMint 直接將 YAML 標籤、可點擊時間戳連結與實體 PNG 打包成本機 ZIP，永久歸你所有。',
      demoPreviewLabel: '匯出格式預覽',
      demoObsidian: 'Obsidian 本機圖文 ZIP',
      demoMarkdown: '純淨時間軸 Markdown',
      studioTag: '換頁自動截圖與閱讀工作室',
      studioTitle: '解放雙手自動偵測投影片換頁，支援三種版面、離線 HTML 與向量 PDF',
      studioDesc: '匯出前可在 Study View 即時預覽 Editorial Light、Study Paper 與 Obsidian Dark 三種排版。',
      f1Title: '投影片換頁自動截圖',
      f1Desc: '看長篇線上課程時自動比對畫面變化，一換頁就靜音記下時間戳、畫面截圖與字幕台詞。',
      f2Title: '原生 Obsidian 本機圖文 ZIP',
      f2Desc: '產出開箱即用的 .zip 壓縮檔，含 YAML Frontmatter、跳轉網址與本機 ![[assets/...]] 雙向連結圖片。',
      f3Title: '離線單檔 HTML 與向量 PDF',
      f3Desc: '匯出免連線單檔複習頁或銳利向量 PDF，並可加上標籤存進本機保險庫分類搜尋。',
      pricingTag: '透明買斷價格',
      pricingTitle: '時間戳筆記與 Markdown 永久免費，Pro 終身買斷 US$5.99',
      pricingDesc: '免註冊帳號、無雲端上傳、無每月訂閱費。ThreadMint Studio 出品。',
      freeName: 'Free 免費版',
      freeItem1: '跨平台 HTML5 影片一鍵時間戳記（Alt+Shift+S）',
      freeItem2: '打字自動暫停影片＋點擊時間一鍵 Seek 跳轉',
      freeItem3: '單篇可點擊時間軸 Markdown 複製與下載無限次',
      freeItem4: '免費開啟 Study View 即時預覽 3 種版面',
      freeCta: 'Chrome 商店頁面',
      proName: 'Pro 終身買斷版',
      proItem1: '每則時間筆記自動附上高畫質影片畫面截圖',
      proItem2: '投影片換頁自動偵測與無人值守擷取',
      proItem3: 'Obsidian 本機圖文 ZIP 包（![[assets/...]] + YAML）',
      proItem4: '單檔離線 HTML 學習頁、向量 PDF 與本機標籤收藏庫',
      proCta: '取得 Pro 終身序號 ($5.99)',
      footerGuides: '教學指南',
      footerPrivacy: '隱私權政策',
      footerStore: 'Gumroad Pro 授權'
    }
  };

  let lang = (navigator.language || '').toLowerCase().startsWith('zh') ? 'zh-TW' : 'en';
  let showObsidian = true;

  const langBtn = document.getElementById('langToggle');
  const formatBtn = document.getElementById('formatToggleBtn');
  const codeNode = document.querySelector('#formatCodeBlock code');

  function render() {
    const dict = COPY[lang];
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const k = el.getAttribute('data-i18n');
      if (dict[k]) el.textContent = dict[k];
    });
    if (langBtn) langBtn.textContent = lang === 'en' ? '繁體中文' : 'English';
    if (formatBtn) {
      formatBtn.setAttribute('aria-pressed', String(showObsidian));
      formatBtn.textContent = showObsidian ? dict.demoObsidian : dict.demoMarkdown;
    }
    if (codeNode) {
      codeNode.textContent = showObsidian ? OBSIDIAN_SAMPLE : MARKDOWN_SAMPLE;
    }
  }

  if (langBtn) {
    langBtn.addEventListener('click', () => {
      lang = lang === 'en' ? 'zh-TW' : 'en';
      render();
    });
  }

  if (formatBtn) {
    formatBtn.addEventListener('click', () => {
      showObsidian = !showObsidian;
      render();
    });
  }

  render();
})();
