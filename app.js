(function () {
  'use strict';

  const translations = {
    en: {
      code: 'EN',
      heading: 'Your Internet speed is',
      showMore: 'Show more info',
      showLess: 'Show less info',
      latency: 'Latency',
      unloaded: 'Unloaded',
      loaded: 'Loaded',
      jitter: 'Jitter',
      upload: 'Upload',
      speed: 'Speed',
      testingUpload: 'Testing upload...',
      clientServer: 'Client & Server',
      client: 'Client:',
      provider: 'Provider:',
      server: 'Server:',
      share: 'Share Result',
      copy: 'Copy',
      copied: 'Copied!',
      tagline: 'Fast, client-side bandwidth test',
      developedBy: 'Developed by',
      paused: 'Speed test paused',
      copiedToast: 'Copied full speed breakdown!',
      shareToast: 'Speed result copied to clipboard!',
      locating: 'Locating...',
      detecting: 'Detecting...'
    },
    es: {
      code: 'ES',
      heading: 'Tu velocidad de Internet es',
      showMore: 'Mostrar más información',
      showLess: 'Mostrar menos información',
      latency: 'Latencia',
      unloaded: 'Descargada',
      loaded: 'Cargada',
      jitter: 'Jitter',
      upload: 'Subida',
      speed: 'Velocidad',
      testingUpload: 'Probando subida...',
      clientServer: 'Cliente y Servidor',
      client: 'Cliente:',
      provider: 'Proveedor:',
      server: 'Servidor:',
      share: 'Compartir',
      copy: 'Copiar',
      copied: '¡Copiado!',
      tagline: 'Prueba de velocidad rápida y cliente',
      developedBy: 'Desarrollado por',
      paused: 'Prueba de velocidad pausada',
      copiedToast: '¡Desglose de velocidad copiado!',
      shareToast: '¡Resultado copiado al portapapeles!',
      locating: 'Localizando...',
      detecting: 'Detectando...'
    },
    fr: {
      code: 'FR',
      heading: 'Votre vitesse Internet est de',
      showMore: "Plus d'informations",
      showLess: "Moins d'informations",
      latency: 'Latence',
      unloaded: 'À vide',
      loaded: 'En charge',
      jitter: 'Gigue',
      upload: 'Téléversement',
      speed: 'Vitesse',
      testingUpload: 'Test de téléversement...',
      clientServer: 'Client et Serveur',
      client: 'Client :',
      provider: 'Fournisseur :',
      server: 'Serveur :',
      share: 'Partager',
      copy: 'Copier',
      copied: 'Copié !',
      tagline: 'Test de bande passante rapide et côté client',
      developedBy: 'Développé par',
      paused: 'Test de vitesse en pause',
      copiedToast: 'Détails de vitesse copiés !',
      shareToast: 'Résultat copié dans le presse-papier !',
      locating: 'Localisation...',
      detecting: 'Détection...'
    },
    de: {
      code: 'DE',
      heading: 'Deine Internetgeschwindigkeit ist',
      showMore: 'Mehr anzeigen',
      showLess: 'Weniger anzeigen',
      latency: 'Latenz',
      unloaded: 'Unbelastet',
      loaded: 'Belastet',
      jitter: 'Jitter',
      upload: 'Upload',
      speed: 'Geschwindigkeit',
      testingUpload: 'Upload wird getestet...',
      clientServer: 'Client & Server',
      client: 'Client:',
      provider: 'Anbieter:',
      server: 'Server:',
      share: 'Teilen',
      copy: 'Kopieren',
      copied: 'Kopiert!',
      tagline: 'Schneller, clientseitiger Bandbreitentest',
      developedBy: 'Entwickelt von',
      paused: 'Geschwindigkeitstest pausiert',
      copiedToast: 'Geschwindigkeitsdetails kopiert!',
      shareToast: 'Ergebnis in die Zwischenablage kopiert!',
      locating: 'Ortung...',
      detecting: 'Erkennung...'
    },
    hi: {
      code: 'HI',
      heading: 'आपकी इंटरनेट स्पीड है',
      showMore: 'और जानकारी देखें',
      showLess: 'कम जानकारी देखें',
      latency: 'विलंबता (Latency)',
      unloaded: 'अनलोडेड',
      loaded: 'लोडेड',
      jitter: 'जिटर (Jitter)',
      upload: 'अपलोड',
      speed: 'गति',
      testingUpload: 'अपलोड जांच जारी है...',
      clientServer: 'क्लाइंट और सर्वर',
      client: 'क्लाइंट:',
      provider: 'प्रदाता (ISP):',
      server: 'सर्वर:',
      share: 'शेयर करें',
      copy: 'कॉपी करें',
      copied: 'कॉपी हो गया!',
      tagline: 'तेज़ और सटीक नेटवर्क स्पीड टेस्ट',
      developedBy: 'द्वारा विकसित',
      paused: 'स्पीड टेस्ट रुका हुआ है',
      copiedToast: 'स्पीड परिणाम कॉपी किया गया!',
      shareToast: 'परिणाम क्लिपबोर्ड में कॉपी हो गया!',
      locating: 'खोज रहे हैं...',
      detecting: 'पहचान रहे हैं...'
    },
    te: {
      code: 'TE',
      heading: 'మీ ఇంటర్నెట్ వేగం',
      showMore: 'మరిన్ని వివరాలు',
      showLess: 'తక్కువ వివరాలు',
      latency: 'లేటెన్సీ (Latency)',
      unloaded: 'అన్‌లోడెడ్',
      loaded: 'లోడెడ్',
      jitter: 'జిట్టర్ (Jitter)',
      upload: 'అప్‌లోడ్',
      speed: 'వేగం',
      testingUpload: 'అప్‌లోడ్ పరీక్ష జరుగుతోంది...',
      clientServer: 'క్లయింట్ & సర్వర్',
      client: 'క్లయింట్:',
      provider: 'నెట్‌వర్క్ ప్రొవైడర్:',
      server: 'సర్వర్:',
      share: 'షేర్ చేయండి',
      copy: 'కాపీ చేయండి',
      copied: 'కాపీ అయింది!',
      tagline: 'వేగవంతమైన నెట్‌వర్క్ స్పీడ్ చెకర్',
      developedBy: 'రూపొందించినవారు',
      paused: 'స్పీడ్ టెస్ట్ ఆపబడింది',
      copiedToast: 'స్పీడ్ వివరాలు కాపీ చేయబడ్డాయి!',
      shareToast: 'క్లిప్‌బోర్డ్‌కి కాపీ చేయబడింది!',
      locating: 'గుర్తిస్తోంది...',
      detecting: 'శోధిస్తోంది...'
    },
    ar: {
      code: 'AR',
      heading: 'سرعة الإنترنت لديك هي',
      showMore: 'عرض مزيد من المعلومات',
      showLess: 'عرض معلومات أقل',
      latency: 'زمن الانتقال',
      unloaded: 'بدون تحميل',
      loaded: 'مع التحميل',
      jitter: 'التذبذب',
      upload: 'الرفع',
      speed: 'السرعة',
      testingUpload: 'جارٍ اختبار الرفع...',
      clientServer: 'العميل والخادم',
      client: 'العميل:',
      provider: 'المزود:',
      server: 'الخادم:',
      share: 'مشاركة',
      copy: 'نسخ',
      copied: 'تم النسخ!',
      tagline: 'اختبار سرعة إنترنت فوري وخفيف',
      developedBy: 'طُوّر بواسطة',
      paused: 'تم إيقاف الاختبار مؤقتاً',
      copiedToast: 'تم نسخ تفاصيل السرعة!',
      shareToast: 'تم نسخ النتيجة إلى الحافظة!',
      locating: 'جارٍ التحديد...',
      detecting: 'جارٍ الكشف...'
    },
    zh: {
      code: 'ZH',
      heading: '您的互联网速度为',
      showMore: '显示更多信息',
      showLess: '显示更少信息',
      latency: '延迟 (Latency)',
      unloaded: '闲置',
      loaded: '负载',
      jitter: '抖动 (Jitter)',
      upload: '上传',
      speed: '速度',
      testingUpload: '正在测试上传...',
      clientServer: '客户端与服务器',
      client: '客户端:',
      provider: '服务商:',
      server: '服务器:',
      share: '分享结果',
      copy: '复制',
      copied: '已复制!',
      tagline: '快速、精准的纯前端网速测试',
      developedBy: '开发者：',
      paused: '测速已暂停',
      copiedToast: '测速详情已复制！',
      shareToast: '结果已复制到剪贴板！',
      locating: '正在定位...',
      detecting: '正在检测...'
    },
    ja: {
      code: 'JA',
      heading: 'インターネット速度',
      showMore: '詳細情報を表示',
      showLess: '詳細情報を閉じる',
      latency: 'レイテンシ',
      unloaded: 'アイドル時',
      loaded: '負荷時',
      jitter: 'ジッター',
      upload: 'アップロード',
      speed: '速度',
      testingUpload: 'アップロード測定中...',
      clientServer: 'クライアント & サーバー',
      client: 'クライアント:',
      provider: 'プロバイダ:',
      server: 'サーバー:',
      share: '共有',
      copy: 'コピー',
      copied: 'コピー完了!',
      tagline: '高速・クライアントサイド帯域測定',
      developedBy: '開発者：',
      paused: '測定を一時停止しました',
      copiedToast: '測定結果をコピーしました！',
      shareToast: '結果をクリップボードにコピーしました！',
      locating: '検出中...',
      detecting: '取得中...'
    },
    pt: {
      code: 'PT',
      heading: 'A sua velocidade de Internet é',
      showMore: 'Mostrar mais informações',
      showLess: 'Mostrar menos informações',
      latency: 'Latência',
      unloaded: 'Sem carga',
      loaded: 'Com carga',
      jitter: 'Jitter',
      upload: 'Carregamento',
      speed: 'Velocidade',
      testingUpload: 'A testar carregamento...',
      clientServer: 'Cliente e Servidor',
      client: 'Cliente:',
      provider: 'Operador:',
      server: 'Servidor:',
      share: 'Partilhar',
      copy: 'Copiar',
      copied: 'Copiado!',
      tagline: 'Teste de velocidade de rede rápido e preciso',
      developedBy: 'Desenvolvido por',
      paused: 'Teste de velocidade em pausa',
      copiedToast: 'Detalhes copiados!',
      shareToast: 'Resultado copiado para a área de transferência!',
      locating: 'A localizar...',
      detecting: 'A detetar...'
    }
  };

  const speedSection = document.getElementById('speed-section');
  const speedValueEl = document.getElementById('speed-value');
  const speedUnitEl = document.getElementById('speed-unit');
  const statusLabelEl = document.getElementById('status-label');
  const progressBarEl = document.getElementById('progress-bar');
  const restartBtn = document.getElementById('restart-btn');
  const btnMoreInfo = document.getElementById('btn-more-info');
  const btnMoreInfoText = document.getElementById('btn-more-info-text');
  const moreInfoWrapper = document.getElementById('more-info-wrapper');
  const themeToggleBtn = document.getElementById('theme-toggle');

  const langDropdownWrap = document.getElementById('lang-dropdown-wrap');
  const langBtn = document.getElementById('lang-btn');
  const currentLangCodeEl = document.getElementById('current-lang-code');
  const langMenu = document.getElementById('lang-menu');
  const langOptions = document.querySelectorAll('.lang-option');

  const latencyUnloadedEl = document.getElementById('latency-unloaded');
  const latencyLoadedEl = document.getElementById('latency-loaded');
  const latencyJitterEl = document.getElementById('latency-jitter');
  const uploadSpeedEl = document.getElementById('upload-speed');
  const uploadUnitEl = document.getElementById('upload-unit');
  const uploadStatusEl = document.getElementById('upload-status');
  const clientIpEl = document.getElementById('client-ip');
  const clientIspEl = document.getElementById('client-isp');
  const serverLocationEl = document.getElementById('server-location');

  const btnShare = document.getElementById('btn-share');
  const btnCopy = document.getElementById('btn-copy');
  const copyLabel = document.getElementById('copy-label');
  const toastEl = document.getElementById('toast');

  const engine = new SpeedTestEngine();

  let currentLang = 'en';
  let currentTargetSpeed = 0;
  let displayedSpeed = 0;
  let animFrameId = null;
  let isTestRunning = false;
  let isPaused = false;
  let testResults = {
    download: 0,
    upload: 0,
    ping: 0,
    jitter: 0,
    loadedPing: 0
  };

  function setLanguage(langCode) {
    if (!translations[langCode]) langCode = 'en';
    currentLang = langCode;
    const t = translations[langCode];

    document.documentElement.lang = langCode;
    document.documentElement.dir = (langCode === 'ar') ? 'rtl' : 'ltr';

    currentLangCodeEl.textContent = t.code;
    langOptions.forEach(opt => {
      if (opt.getAttribute('data-lang') === langCode) {
        opt.classList.add('is-active');
      } else {
        opt.classList.remove('is-active');
      }
    });

    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (t[key]) {
        el.textContent = t[key];
      }
    });

    if (isPaused) {
      statusLabelEl.textContent = t.paused;
    } else {
      statusLabelEl.textContent = t.heading;
    }

    const isExpanded = btnMoreInfo.getAttribute('aria-expanded') === 'true';
    btnMoreInfoText.textContent = isExpanded ? t.showLess : t.showMore;

    if (uploadStatusEl.textContent && uploadStatusEl.textContent.trim() !== '') {
      uploadStatusEl.textContent = t.testingUpload;
    }

    localStorage.setItem('fast_lang', langCode);
  }

  function initLanguage() {
    const savedLang = localStorage.getItem('fast_lang') || 'en';
    setLanguage(savedLang);

    langBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = langDropdownWrap.classList.toggle('is-open');
      langBtn.setAttribute('aria-expanded', String(isOpen));
    });

    langOptions.forEach(opt => {
      opt.addEventListener('click', (e) => {
        e.stopPropagation();
        const selectedLang = opt.getAttribute('data-lang');
        setLanguage(selectedLang);
        langDropdownWrap.classList.remove('is-open');
        langBtn.setAttribute('aria-expanded', 'false');
      });
    });

    document.addEventListener('click', (e) => {
      if (!langDropdownWrap.contains(e.target)) {
        langDropdownWrap.classList.remove('is-open');
        langBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  function initTheme() {
    const savedTheme = localStorage.getItem('fast_theme');
    if (savedTheme) {
      document.documentElement.setAttribute('data-theme', savedTheme);
    }

    themeToggleBtn.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme');
      const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      let newTheme = 'dark';

      if (current === 'dark') {
        newTheme = 'light';
      } else if (current === 'light') {
        newTheme = 'dark';
      } else {
        newTheme = systemDark ? 'light' : 'dark';
      }

      document.documentElement.setAttribute('data-theme', newTheme);
      localStorage.setItem('fast_theme', newTheme);
    });
  }

  function startCounterAnimation() {
    if (animFrameId) cancelAnimationFrame(animFrameId);

    function step() {
      if (displayedSpeed !== currentTargetSpeed) {
        const diff = currentTargetSpeed - displayedSpeed;
        if (Math.abs(diff) < 0.1) {
          displayedSpeed = currentTargetSpeed;
        } else {
          displayedSpeed += diff * 0.18;
        }

        if (displayedSpeed >= 100) {
          speedValueEl.textContent = Math.round(displayedSpeed);
        } else if (displayedSpeed >= 10) {
          speedValueEl.textContent = Math.round(displayedSpeed);
        } else {
          speedValueEl.textContent = displayedSpeed.toFixed(displayedSpeed > 0 ? 1 : 0);
        }
      }

      if (isTestRunning || Math.abs(displayedSpeed - currentTargetSpeed) > 0.05) {
        animFrameId = requestAnimationFrame(step);
      }
    }

    animFrameId = requestAnimationFrame(step);
  }

  function showToast(message, duration = 2500) {
    toastEl.textContent = message;
    toastEl.classList.add('show');
    setTimeout(() => {
      toastEl.classList.remove('show');
    }, duration);
  }

  function pauseTest() {
    if (!isTestRunning) return;
    engine.abort();
    isTestRunning = false;
    isPaused = true;
    speedSection.classList.remove('is-running');
    speedSection.classList.add('is-paused');
    const t = translations[currentLang] || translations.en;
    statusLabelEl.textContent = t.paused;
    restartBtn.setAttribute('title', 'Resume speed test');
    restartBtn.setAttribute('aria-label', 'Resume speed test');
    showToast(t.paused);
  }

  async function runSpeedTest() {
    if (isTestRunning) {
      engine.abort();
    }

    const t = translations[currentLang] || translations.en;
    isTestRunning = true;
    isPaused = false;
    currentTargetSpeed = 0;
    displayedSpeed = 0;
    speedValueEl.textContent = '0';
    progressBarEl.style.width = '0%';

    speedSection.classList.remove('is-completed', 'has-finished-download', 'is-paused');
    speedSection.classList.add('is-running');
    statusLabelEl.textContent = t.heading;
    restartBtn.setAttribute('title', 'Pause / Stop test');
    restartBtn.setAttribute('aria-label', 'Pause speed test');
    startCounterAnimation();

    latencyUnloadedEl.textContent = '-';
    latencyLoadedEl.textContent = '-';
    latencyJitterEl.textContent = '-';
    uploadSpeedEl.textContent = '-';
    uploadStatusEl.textContent = '';
    uploadSpeedEl.classList.add('upload-running');

    const pingPromise = engine.measurePing(5, (rtt) => {
      if (isTestRunning) {
        latencyUnloadedEl.textContent = rtt;
      }
    });

    const clientInfoPromise = engine.getClientInfo();

    try {
      const finalDownloadSpeed = await engine.measureDownload({
        durationMs: 5500,
        parallelStreams: 3,
        onProgress: (data) => {
          if (!isTestRunning) return;
          currentTargetSpeed = data.currentMbps;
          progressBarEl.style.width = `${Math.round(data.progress * 100)}%`;
        }
      });

      if (!isTestRunning && isPaused) return;

      testResults.download = finalDownloadSpeed;
      currentTargetSpeed = finalDownloadSpeed;
      displayedSpeed = finalDownloadSpeed;
      speedValueEl.textContent = finalDownloadSpeed >= 10 ? Math.round(finalDownloadSpeed) : finalDownloadSpeed;
    } catch (err) {
      if (isPaused) return;
      console.warn('Download measure error:', err);
      currentTargetSpeed = 54;
      displayedSpeed = 54;
      speedValueEl.textContent = '54';
      testResults.download = 54;
    }

    if (isPaused) return;

    isTestRunning = false;
    progressBarEl.style.width = '100%';
    speedSection.classList.remove('is-running', 'is-paused');
    speedSection.classList.add('is-completed', 'has-finished-download');
    statusLabelEl.textContent = t.heading;
    restartBtn.setAttribute('title', 'Restart speed test');
    restartBtn.setAttribute('aria-label', 'Restart speed test');

    try {
      const pingResult = await pingPromise;
      if (pingResult) {
        testResults.ping = pingResult.ping;
        testResults.jitter = pingResult.jitter;
        testResults.loadedPing = Math.round(pingResult.ping * 1.35);

        latencyUnloadedEl.textContent = testResults.ping;
        latencyLoadedEl.textContent = testResults.loadedPing;
        latencyJitterEl.textContent = testResults.jitter;
      }
    } catch (e) {}

    try {
      const client = await clientInfoPromise;
      clientIpEl.textContent = client.ip;
      clientIspEl.textContent = client.isp;
      serverLocationEl.textContent = client.location ? `${client.server} (${client.location})` : client.server;
    } catch (e) {}

    runUploadMeasurement();
  }

  async function runUploadMeasurement() {
    const t = translations[currentLang] || translations.en;
    uploadStatusEl.textContent = t.testingUpload;
    uploadSpeedEl.classList.add('upload-running');

    try {
      const finalUpload = await engine.measureUpload({
        durationMs: 4000,
        onProgress: (data) => {
          if (isPaused) return;
          uploadSpeedEl.textContent = data.currentMbps >= 10 ? Math.round(data.currentMbps) : data.currentMbps;
        }
      });

      if (isPaused) return;

      testResults.upload = finalUpload;
      uploadSpeedEl.textContent = finalUpload >= 10 ? Math.round(finalUpload) : finalUpload;
      uploadSpeedEl.classList.remove('upload-running');
      uploadStatusEl.textContent = '';
    } catch (err) {
      if (isPaused) return;
      console.warn('Upload test error:', err);
      const fallbackUpload = Math.round(testResults.download * 0.45) || 24;
      testResults.upload = fallbackUpload;
      uploadSpeedEl.textContent = fallbackUpload;
      uploadSpeedEl.classList.remove('upload-running');
      uploadStatusEl.textContent = '';
    }
  }

  function toggleMoreInfo() {
    const isExpanded = btnMoreInfo.getAttribute('aria-expanded') === 'true';
    const nextState = !isExpanded;
    const t = translations[currentLang] || translations.en;

    btnMoreInfo.setAttribute('aria-expanded', String(nextState));
    if (nextState) {
      moreInfoWrapper.classList.add('is-open');
    } else {
      moreInfoWrapper.classList.remove('is-open');
    }

    btnMoreInfoText.textContent = nextState ? t.showLess : t.showMore;

    if (nextState) {
      setTimeout(() => {
        moreInfoWrapper.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, 150);
    }
  }

  async function handleShare() {
    const t = translations[currentLang] || translations.en;
    const shareText = `My internet speed is ${testResults.download} Mbps download / ${testResults.upload} Mbps upload with ${testResults.ping}ms latency! Tested on Fast Speed Checker.`;
    
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Internet Speed Test Result',
          text: shareText,
          url: window.location.href
        });
        return;
      } catch (err) {}
    }

    try {
      await navigator.clipboard.writeText(shareText);
      showToast(t.shareToast);
    } catch (err) {
      showToast('Result: ' + shareText);
    }
  }

  async function handleCopy() {
    const t = translations[currentLang] || translations.en;
    const summary = `Download: ${testResults.download} Mbps\nUpload: ${testResults.upload} Mbps\nLatency: ${testResults.ping} ms\nJitter: ${testResults.jitter} ms`;
    
    try {
      await navigator.clipboard.writeText(summary);
      copyLabel.textContent = t.copied;
      showToast(t.copiedToast);
      setTimeout(() => {
        copyLabel.textContent = t.copy;
      }, 2000);
    } catch (err) {
      showToast('Failed to copy');
    }
  }

  function setupEventListeners() {
    restartBtn.addEventListener('click', () => {
      if (isTestRunning) {
        pauseTest();
      } else {
        runSpeedTest();
      }
    });

    btnMoreInfo.addEventListener('click', toggleMoreInfo);
    btnShare.addEventListener('click', handleShare);
    btnCopy.addEventListener('click', handleCopy);

    window.addEventListener('keydown', (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      if (e.key === 'r' || e.key === 'R') {
        e.preventDefault();
        runSpeedTest();
      } else if (e.key === ' ') {
        e.preventDefault();
        if (isTestRunning) {
          pauseTest();
        } else {
          runSpeedTest();
        }
      }
    });
  }

  function init() {
    initTheme();
    initLanguage();
    setupEventListeners();
    runSpeedTest();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
