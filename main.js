(() => {
  const RAW_SAMPLE = [
    'const apiKey = "sk-proj-demo9876543210abcdefghij";',
    'const email  = "alex.dev@example.com";',
    'const envDir = "C:\\\\Users\\\\alex\\\\projects\\\\api\\\\.env";'
  ].join('\n');

  const MASKED_SAMPLE = [
    'const apiKey = "[REDACTED_KEY]";',
    'const email  = "[REDACTED_EMAIL]";',
    'const envDir = "C:\\\\Users\\\\[REDACTED_USER]\\\\projects\\\\api\\\\.env";'
  ].join('\n');

  const COPY = {
    en: {
      navFeatures: 'Features',
      navStudio: 'Mint Studio',
      navPricing: 'Pricing',
      navPrivacy: 'Privacy',
      ctaInstallChrome: 'Install on Chrome',
      heroKicker: 'CHROME & EDGE EXTENSION · 100% LOCAL',
      heroTitle: 'Outline, redact, and export AI chats locally',
      heroSub: '100% local in Chrome & Edge — unlimited Markdown copy and export are free forever; get Pro once for $5.99 with zero subscriptions.',
      heroChromeBtn: 'Install on Chrome',
      heroEdgeBtn: 'Install on Edge',
      heroProBtn: 'Pro Lifetime ($5.99)',
      redactTag: 'PRIVACY BEFORE SHARING',
      redactTitle: 'Auto-redact keys, emails, and user paths on your device',
      redactDesc: 'Enable local pattern detection before copying or exporting so API tokens, personal emails, phone numbers, and home directories become clean placeholders instead of leaks.',
      demoPreviewLabel: 'Redaction Preview',
      demoOn: 'Auto-Redact: ON (3 masked)',
      demoOff: 'Auto-Redact: OFF (raw text)',
      studioTag: 'MINT STUDIO & OFFLINE READER',
      studioTitle: 'Four themes, continuous mobile HTML, PDF, and Obsidian',
      studioDesc: 'Free users can open Mint Studio to preview Editorial Light, Obsidian Dark, Academic Paper, Social Card, and RP Story Mode live before buying Pro exports.',
      f1Title: 'Offline Mobile Reader (.html)',
      f1Desc: 'Self-contained single HTML file with zero external links, light/paper/dark switcher, font sizing, and RP / Story Mode with custom character names.',
      f2Title: 'Vector PDF & 2x Retina PNG',
      f2Desc: 'Print-ready crisp typography with selectable code blocks or 2x high-DPI share cards that keep captured chat images intact.',
      f3Title: 'Obsidian & Tagged Local Vault',
      f3Desc: 'Generate YAML frontmatter, tags, and prompt callouts for Obsidian, or bookmark threads locally with custom tags and offline search.',
      pricingTag: 'SIMPLE PRICING',
      pricingTitle: 'Unlimited core tools for free, one-time $5.99 for Pro',
      pricingDesc: 'No monthly fees, no account sign-in, and zero cloud servers. Live now on both Chrome Web Store and Microsoft Edge Add-ons; Pro keys activate immediately on either store build.',
      freeName: 'Free',
      freeItem1: 'Unlimited single-thread Markdown copy & .md export',
      freeItem2: 'Side Panel live outline & one-click Jump to turn',
      freeItem3: 'ChatGPT, Google Gemini, Claude & DeepSeek support',
      freeItem4: 'Full Mint Studio live preview across 4 themes & RP Mode',
      freeCta: 'Install Free on Chrome',
      proName: 'Pro Lifetime',
      proItem1: 'Cherry-pick individual turns & Load All lazy history',
      proItem2: 'Auto-Redact API keys, emails, local paths & phone numbers',
      proItem3: 'Offline Mobile Reader (.html), RP Story Mode & clean .txt',
      proItem4: 'Vector PDF, 2x PNG share cards, Obsidian YAML & Tagged Vault',
      proCta: 'Get Pro Lifetime Key ($5.99)',
      footerChrome: 'Chrome Web Store',
      footerEdge: 'Edge Add-ons',
      footerPrivacy: 'Privacy Policy',
      footerStore: 'Gumroad Pro License'
    },
    'zh-TW': {
      navFeatures: '核心功能',
      navStudio: '排版工作室',
      navPricing: '價格方案',
      navPrivacy: '隱私權政策',
      ctaInstallChrome: 'Chrome 免費安裝',
      heroKicker: 'CHROME & EDGE 擴充功能 · 100% 本機運作',
      heroTitle: '本機整理目錄、自動打碼並匯出 AI 對話',
      heroSub: '全部在 Chrome 與 Edge 本機完成 — 單篇對話複製與下載 Markdown 永久免費；Pro 一次買斷 US$5.99，絕不綁訂閱。',
      heroChromeBtn: 'Chrome 商店安裝',
      heroEdgeBtn: 'Edge 商店安裝',
      heroProBtn: 'Pro 買斷 ($5.99)',
      redactTag: '分享前先自動防護',
      redactTitle: '本機偵測並遮罩 API 金鑰、信箱與電腦路徑',
      redactDesc: '匯出或複製前先過濾敏感字串，把金鑰 Token、電子信箱、電話號碼與使用者本機路徑自動換成安全佔位符，不外洩隱私。',
      demoPreviewLabel: '自動打碼預覽',
      demoOn: '自動打碼：開啟（已遮罩 3 處）',
      demoOff: '自動打碼：關閉（顯示原文）',
      studioTag: 'MINT STUDIO 與離線閱讀器',
      studioTitle: '四種主題、手機單檔離線 HTML、向量 PDF 與 Obsidian',
      studioDesc: '免費版即可直接開啟 Mint Studio 即時試用四種主題與 RP／故事閱讀模式，喜歡再解鎖完整匯出格式。',
      f1Title: '手機離線閱讀檔 (.html)',
      f1Desc: '零外部連線的單一網頁檔，內建紙本／亮色／深色切換與字級調整，支援 RP 故事模式與自訂角色名字，不跨頁截斷。',
      f2Title: '向量 PDF 與 2x 高畫質長圖 PNG',
      f2Desc: '保留完整程式碼框與表格排版，並支援對話圖片擷取與常見數學公式可讀化顯示。',
      f3Title: 'Obsidian YAML 與本地標籤收藏庫',
      f3Desc: '自動輸出 Obsidian 標籤與 Callout 區塊，也可將對話加標籤存進本機瀏覽器收藏庫離線搜尋。',
      pricingTag: '透明買斷價格',
      pricingTitle: '核心整理永久免費，Pro 一次買斷 US$5.99',
      pricingDesc: '無月費、免註冊帳號、零雲端伺服器。Chrome 與 Microsoft Edge 雙商店皆已正式上架，取得永久序號後可於兩邊商店版直接啟用。',
      freeName: '免費版',
      freeItem1: '單篇對話無限次複製與下載乾淨 Markdown',
      freeItem2: '側邊欄即時對話目錄與一鍵跳轉原段落',
      freeItem3: '支援 ChatGPT、Google Gemini、Claude、DeepSeek',
      freeItem4: '免費開啟 Mint Studio 試用四種主題與 RP 模式',
      freeCta: '前往 Chrome 商店免費安裝',
      proName: 'Pro 永久買斷',
      proItem1: '自由勾選精華段落 ＋ 載入全部長對話歷史',
      proItem2: '敏感資訊自動打碼（金鑰／信箱／路徑／電話）',
      proItem3: '手機離線閱讀檔 (.html)、RP 故事模式與純文字 .txt',
      proItem4: '向量 PDF、2x PNG 長圖、Obsidian YAML 與標籤收藏庫',
      proCta: '購買 Pro 永久序號 ($5.99)',
      footerChrome: 'Chrome 擴充商店',
      footerEdge: 'Edge 擴充商店',
      footerPrivacy: '隱私權政策',
      footerStore: 'Gumroad 商品頁'
    }
  };

  let currentLang = navigator.language?.toLowerCase().startsWith('zh') ? 'zh-TW' : 'en';
  let redacted = true;

  const langToggle = document.getElementById('langToggle');
  const demoToggleBtn = document.getElementById('demoToggleBtn');
  const demoCodeBlock = document.querySelector('#demoCodeBlock code');

  function applyLang() {
    const dict = COPY[currentLang] || COPY.en;
    document.documentElement.lang = currentLang;
    document.querySelectorAll('[data-i18n]').forEach((node) => {
      const key = node.getAttribute('data-i18n');
      if (dict[key]) node.textContent = dict[key];
    });
    updateDemo();
  }

  function updateDemo() {
    const dict = COPY[currentLang] || COPY.en;
    if (demoCodeBlock) {
      demoCodeBlock.textContent = redacted ? MASKED_SAMPLE : RAW_SAMPLE;
    }
    if (demoToggleBtn) {
      demoToggleBtn.setAttribute('aria-pressed', String(redacted));
      demoToggleBtn.textContent = redacted ? dict.demoOn : dict.demoOff;
    }
  }

  langToggle?.addEventListener('click', () => {
    currentLang = currentLang === 'en' ? 'zh-TW' : 'en';
    applyLang();
  });

  demoToggleBtn?.addEventListener('click', () => {
    redacted = !redacted;
    updateDemo();
  });

  applyLang();
})();
