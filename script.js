(() => {
  "use strict";
  const GFN_URL = "https://play.geforcenow.com/";
  const $ = (id) => document.getElementById(id);
  const translations = {
    ar: {
      navGames:"الألعاب",navSettings:"الإعدادات",navAbout:"حول الموقع",ready:"جاهز",
      heroEyebrow:"منصة الألعاب السحابية",heroTitle:"ألعابك المفضلة.<br><em>بدون انتظار.</em>",
      heroDesc:"ادخل إلى مكتبة ألعابك السحابية من واجهة خفيفة وسريعة، مصممة لتعمل بسلاسة على الهاتف والكمبيوتر.",
      launch:"افتح GeForce NOW",explore:"استكشف الواجهة",heroNote:"سيتم فتح خدمة NVIDIA الرسمية في نافذة جديدة",
      responsive:"تجربة سريعة الاستجابة",cloudPlay:"العب عبر السحابة",
      stat1Title:"خفيف وسريع",stat1Desc:"بدون مكتبات ثقيلة",stat2Title:"متعدد الأجهزة",stat2Desc:"هاتف، جهاز لوحي، كمبيوتر",
      stat3Title:"إعدادات محفوظة",stat3Desc:"تبقى على جهازك",libraryEyebrow:"ابدأ اللعب",libraryTitle:"مركز الألعاب",
      searchPlaceholder:"ابحث عن لعبة...",allGenres:"كل التصنيفات",action:"أكشن",adventure:"مغامرات",sports:"رياضة",racing:"سباقات",
      genreAction:"أكشن",genreAdventure:"مغامرات",genreSports:"رياضة",genreRacing:"سباقات",noGames:"لا توجد نتائج مطابقة.",
      libraryDisclaimer:"هذه بطاقات استكشافية فقط؛ توفر كل لعبة يعتمد على بلدك واشتراكك ومكتبة GeForce NOW الرسمية.",
      controlEyebrow:"تحكم بتجربتك",settingsTitle:"إعدادات سريعة",saved:"محفوظ محليًا",
      qualityTitle:"جودة العرض المفضلة",qualityDesc:"اختيارك يُحفظ كتفضيل فقط",fpsTitle:"معدل الإطارات المفضل",
      fpsDesc:"يعتمد الفعلي على الخطة والجهاز",serverTitle:"منطقة الخادم",serverDesc:"اتركها تلقائيًا إن لم تكن متأكدًا",
      auto:"تلقائي",dataTitle:"توفير البيانات",dataDesc:"تذكير لا يغيّر بث NVIDIA",saveSettings:"حفظ التفضيلات",
      tipTitle:"نصيحة لأفضل تجربة",tipDesc:"استخدم شبكة Wi-Fi مستقرة أو اتصالًا سلكيًا، وأغلق التطبيقات التي تستهلك الإنترنت في الخلفية.",
      tipNote:"ملاحظة: هذه الواجهة لا تستطيع قياس البنق أو تغيير إعدادات البث داخل حساب NVIDIA.",
      readyEyebrow:"جاهز للانطلاق؟",ctaTitle:"عالم الألعاب على بُعد نقرة.",
      ctaDesc:"سجّل الدخول واستمتع بالألعاب المدعومة عبر منصة NVIDIA الرسمية.",goNow:"انتقل إلى GeForce NOW",
      footerText:"واجهة مستقلة غير رسمية. جميع العلامات التجارية مملوكة لأصحابها.",
      savedToast:"تم حفظ تفضيلاتك على هذا الجهاز.",launchToast:"يتم فتح GeForce NOW الرسمي…"
    },
    en: {
      navGames:"Games",navSettings:"Settings",navAbout:"About",ready:"Ready",
      heroEyebrow:"CLOUD GAMING PLATFORM",heroTitle:"Your games.<br><em>Without waiting.</em>",
      heroDesc:"Access your cloud gaming library through a lightweight, fast interface designed for phones, tablets and computers.",
      launch:"Open GeForce NOW",explore:"Explore interface",heroNote:"The official NVIDIA service opens in a new tab",
      responsive:"Responsive experience",cloudPlay:"Play through the cloud",
      stat1Title:"Lightweight & fast",stat1Desc:"No heavy libraries",stat2Title:"Multi-device",stat2Desc:"Phone, tablet and desktop",
      stat3Title:"Saved preferences",stat3Desc:"Stored on your device",libraryEyebrow:"READY TO PLAY",libraryTitle:"Game hub",
      searchPlaceholder:"Search games...",allGenres:"All genres",action:"Action",adventure:"Adventure",sports:"Sports",racing:"Racing",
      genreAction:"Action",genreAdventure:"Adventure",genreSports:"Sports",genreRacing:"Racing",noGames:"No matching games found.",
      libraryDisclaimer:"These are discovery cards only. Game availability depends on your region, membership and the official GeForce NOW library.",
      controlEyebrow:"MAKE IT YOURS",settingsTitle:"Quick settings",saved:"Saved locally",
      qualityTitle:"Preferred stream quality",qualityDesc:"Saved as a preference only",fpsTitle:"Preferred frame rate",
      fpsDesc:"Actual options depend on your plan and device",serverTitle:"Server region",serverDesc:"Leave on Auto if unsure",
      auto:"Auto",dataTitle:"Data saver",dataDesc:"A reminder; it does not change NVIDIA streaming",saveSettings:"Save preferences",
      tipTitle:"For the best experience",tipDesc:"Use a stable Wi-Fi network or wired connection, and close background apps that use bandwidth.",
      tipNote:"Note: this interface cannot measure ping or change streaming settings in your NVIDIA account.",
      readyEyebrow:"READY TO LAUNCH?",ctaTitle:"Your gaming world is one click away.",
      ctaDesc:"Sign in and enjoy supported games through the official NVIDIA platform.",goNow:"Go to GeForce NOW",
      footerText:"Independent, unofficial interface. All trademarks belong to their respective owners.",
      savedToast:"Your preferences have been saved on this device.",launchToast:"Opening official GeForce NOW…"
    }
  };

  let currentLang = localStorage.getItem("gcloud-language") || "ar";
  let toastTimer;
  function showToast(message) {
    const toast = $("toast");
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
  }
  function applyLanguage(lang) {
    currentLang = lang;
    const dict = translations[lang];
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.body.dir = lang === "ar" ? "rtl" : "ltr";
    document.querySelectorAll("[data-i18n]").forEach(el => {
      const key = el.dataset.i18n;
      if (dict[key]) el.textContent = dict[key];
    });
    document.querySelectorAll("[data-i18n-html]").forEach(el => {
      const key = el.dataset.i18nHtml;
      if (dict[key]) el.innerHTML = dict[key];
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
      const key = el.dataset.i18nPlaceholder;
      if (dict[key]) el.placeholder = dict[key];
    });
    $("languageBtn").textContent = lang === "ar" ? "EN" : "عربي";
    localStorage.setItem("gcloud-language", lang);
  }
  function launchGFN() {
    window.open(GFN_URL, "_blank", "noopener,noreferrer");
    showToast(translations[currentLang].launchToast);
  }
  function saveSettings() {
    const prefs = {
      quality: $("quality").value,
      fps: $("fps").value,
      server: $("server").value,
      dataSaver: $("dataSaver").checked
    };
    try {
      localStorage.setItem("gcloud-preferences", JSON.stringify(prefs));
      showToast(translations[currentLang].savedToast);
    } catch (_) {
      showToast("Could not save preferences in this browser.");
    }
  }
  function loadSettings() {
    try {
      const prefs = JSON.parse(localStorage.getItem("gcloud-preferences") || "null");
      if (!prefs) return;
      if (["480p","720p","1080p"].includes(prefs.quality)) $("quality").value = prefs.quality;
      if (["30","60"].includes(prefs.fps)) $("fps").value = prefs.fps;
      if (["auto","eu","na"].includes(prefs.server)) $("server").value = prefs.server;
      $("dataSaver").checked = Boolean(prefs.dataSaver);
    } catch (_) { /* Ignore invalid or unavailable local storage. */ }
  }
  function filterGames() {
    const query = $("gameSearch").value.trim().toLowerCase();
    const genre = $("genreFilter").value;
    let visible = 0;
    document.querySelectorAll(".game-card").forEach(card => {
      const matchesName = card.dataset.name.toLowerCase().includes(query);
      const matchesGenre = genre === "all" || card.dataset.genre === genre;
      const show = matchesName && matchesGenre;
      card.classList.toggle("hidden", !show);
      if (show) visible++;
    });
    $("emptyState").classList.toggle("hidden", visible !== 0);
  }

  $("languageBtn").addEventListener("click", () => applyLanguage(currentLang === "ar" ? "en" : "ar"));
  $("launchBtn").addEventListener("click", launchGFN);
  $("ctaLaunch").addEventListener("click", launchGFN);
  $("saveSettings").addEventListener("click", saveSettings);
  document.querySelectorAll("[data-launch]").forEach(button => button.addEventListener("click", launchGFN));
  $("gameSearch").addEventListener("input", filterGames);
  $("genreFilter").addEventListener("change", filterGames);

  loadSettings();
  applyLanguage(currentLang);
})();