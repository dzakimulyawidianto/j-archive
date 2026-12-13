document.addEventListener("DOMContentLoaded", () => {
  // 1. Set tahun otomatis pada footer
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // 2. Hitung otomatis jumlah proyek aktif di Infobox
  const projectEntries = document.querySelectorAll(".project-entry");
  const projectCountEl = document.getElementById("project-count");
  if (projectCountEl && projectEntries.length > 0) {
    projectCountEl.textContent = projectEntries.length;
  }

  // 3. Fungsi Generate Daftar Isi (Table of Contents) Otomatis
  const tocList = document.getElementById("toc-list");
  function buildTOC() {
    if (!tocList) return;
    tocList.innerHTML = "";
    const headings = document.querySelectorAll(".article-body h2");
    headings.forEach((h2, index) => {
      if (!h2.id) h2.id = "section-" + (index + 1);
      const li = document.createElement("li");
      const a = document.createElement("a");
      a.href = "#" + h2.id;
      a.textContent = h2.textContent.replace(/^\d+\.\s*/, "");
      li.appendChild(a);
      tocList.appendChild(li);
    });
  }
  buildTOC();

  // 4. Kamus Terjemahan 4 Bahasa (ID, EN, JA, HI)
  const translations = {
    id: {
      siteSubtitle: "Repositori Indeks Karya Perangkat Keras & Perangkat Lunak",
      navProjects: "Daftar Proyek",
      navIndex: "Tabel Indeks",
      navContact: "Kontak",
      langLabel: "Bahasa:",
      articleMeta: "Katalog terpusat proyek rekayasa elektronika, sistem tertanam, dan aplikasi web",
      emblemCaption: "Indeks Repositori Proyek Mandiri",
      infoManagerLabel: "Pengelola",
      infoFocusLabel: "Fokus Bidang",
      infoFocusVal: "Elektronika, IoT, Web Tools",
      infoTotalLabel: "Total Proyek",
      infoActiveDomains: "Domain Aktif",
      infoStatusLabel: "Status Arsip",
      infoStatusVal: "Aktif & Diperbarui",
      infoContactLabel: "Kontak",
      infoSeeLinks: "Lihat Tautan",
      introP1: "<strong>J Archive</strong> adalah halaman indeks utama yang menghimpun berbagai karya perangkat keras (<em>hardware</em>), sistem mikrokontroler, serta aplikasi berbasis web yang dikembangkan secara mandiri. Setiap proyek dihosting pada domain terpisah untuk menjaga fokus dokumentasi maupun fungsionalitas masing-masing sistem.",
      introP2: "Pilih tautan domain pada daftar di bawah ini untuk membuka aplikasi secara langsung atau membaca dokumentasi teknis lengkap beserta skematiknya.",
      tocTitle: "Daftar Isi",
      tocHide: "[sembunyikan]",
      tocShow: "[tampilkan]",
      sec1Title: "1. Daftar Proyek Terpublikasi",
      sec1Intro: "Berikut adalah rincian proyek yang telah dipublikasikan beserta tanggal pembuatan, bahasa pemrograman yang digunakan, dan tautan domain aktifnya:",
      badgeWeb: "Web App",
      badgeIot: "Hardware / IoT",
      badgeWebSec: "Web Security",
      labelDomain: "Domain:",
      labelDate: "Tanggal Dibuat",
      labelTech: "Bahasa / Teknologi",
      dateP1: "15 November 2026",
      dateP2: "21 November 2026",
      dateP3: "3 Desember 2026",
      dateP4: "4 Desember 2026",
      shortDateP1: "15 Nov 2026",
      shortDateP2: "21 Nov 2026",
      shortDateP3: "3 Des 2026",
      shortDateP4: "4 Des 2026",
      p1Desc: "Aplikasi utilitas berbasis web untuk membantu perhitungan teknis elektronika secara cepat dan akurat, mencakup kalkulator komponen dasar hingga kebutuhan perancangan rangkaian.",
      p1Modal: "Tampilan Antarmuka ElectroTools v1 (electrotools-v1.vercel.app)",
      p2Desc: "Dokumentasi teknis sistem kendali stopkontak pintar berbasis ESP32 DevKit V1 untuk kontrol beban AC/DC nirkabel. Dilengkapi desain PCB <em>single-layer</em> Autodesk EAGLE, daftar komponen (BOM), serta dukungan 4 bahasa.",
      p2Modal: "Tampilan Dokumentasi ESP32 Smart Power Strip (esp32powerstrip.vercel.app)",
      p3Desc: "Aplikasi pemindai dan penganalisis keamanan HTTP Response Headers secara <em>real-time</em> untuk mengevaluasi konfigurasi perlindungan web (CSP, HSTS, X-Frame-Options, dan lainnya) beserta sistem penilaian otomatis (A+ hingga F) dan inspeksi header mentah.",
      p3Modal: "Tampilan Antarmuka HeaderGuard (headguardoffc.vercel.app)",
      p4Desc: "Aplikasi penganalisis tautan phishing dan pelacak rantai <em>redirect</em> HTTP (301/302) secara terisolasi. Dilengkapi deteksi <em>typosquatting</em> (jarak Levenshtein), IDN Homograph, skor risiko heuristik (A+ hingga F), serta proteksi Anti-SSRF.",
      p4Modal: "Tampilan Antarmuka LinkGuard (linkguardoffc.vercel.app)",
      sec2Title: "2. Tabel Indeks Domain",
      sec2Intro: "Ringkasan seluruh tautan proyek untuk akses cepat:",
      thNo: "No.",
      thName: "Nama Proyek",
      thCat: "Kategori",
      thDate: "Tanggal",
      thLang: "Bahasa Utama",
      thDomain: "Tautan Domain",
      catWebApp: "Aplikasi Web",
      catHwDoc: "Dokumentasi Hardware",
      catWebSec: "Keamanan Web",
      sec3Title: "3. Pengelola dan Kontak",
      authorBio: "<strong>Dzaki Mulya Widianto</strong> — Pengembang proyek perangkat keras dan aplikasi web pada repositori <strong>J Archive</strong>.",
      contactEmail: "Email:",
      contactPhone: "Telepon / WhatsApp:",
      footerText: "J Archive — Dikelola oleh Dzaki Mulya Widianto. Terakhir diperbarui pada"
    },
    en: {
      siteSubtitle: "Index Repository of Hardware & Software Engineering Works",
      navProjects: "Project List",
      navIndex: "Index Table",
      navContact: "Contact",
      langLabel: "Language:",
      articleMeta: "Centralized catalog of electronics engineering, embedded systems, and web application projects",
      emblemCaption: "Independent Project Repository Index",
      infoManagerLabel: "Maintainer",
      infoFocusLabel: "Focus Areas",
      infoFocusVal: "Electronics, IoT, Web Tools",
      infoTotalLabel: "Total Projects",
      infoActiveDomains: "Active Domains",
      infoStatusLabel: "Archive Status",
      infoStatusVal: "Active & Maintained",
      infoContactLabel: "Contact",
      infoSeeLinks: "View Links",
      introP1: "<strong>J Archive</strong> is the primary index directory compiling independently developed hardware systems, microcontroller projects, and web-based applications. Each project is hosted on a dedicated domain to keep documentation and system functionality well-focused.",
      introP2: "Select a domain link from the directory below to launch the application directly or read its complete technical documentation and schematics.",
      tocTitle: "Contents",
      tocHide: "[hide]",
      tocShow: "[show]",
      sec1Title: "1. Published Projects",
      sec1Intro: "Below are the details of published projects along with their creation dates, programming languages used, and active domain links:",
      badgeWeb: "Web App",
      badgeIot: "Hardware / IoT",
      badgeWebSec: "Web Security",
      labelDomain: "Domain:",
      labelDate: "Date Created",
      labelTech: "Languages / Tech",
      dateP1: "November 15, 2026",
      dateP2: "November 21, 2026",
      dateP3: "December 3, 2026",
      dateP4: "December 4, 2026",
      shortDateP1: "Nov 15, 2026",
      shortDateP2: "Nov 21, 2026",
      shortDateP3: "Dec 3, 2026",
      shortDateP4: "Dec 4, 2026",
      p1Desc: "A web-based utility application designed to assist fast and accurate electronics engineering calculations, ranging from basic component calculators to circuit design tools.",
      p1Modal: "ElectroTools v1 Interface Preview (electrotools-v1.vercel.app)",
      p2Desc: "Technical documentation for an ESP32 DevKit V1 smart power strip control system for wireless AC/DC load switching. Includes single-layer Autodesk EAGLE PCB design, Bill of Materials (BOM), and 4-language support.",
      p2Modal: "ESP32 Smart Power Strip Documentation Preview (esp32powerstrip.vercel.app)",
      p3Desc: "A real-time HTTP Response Headers security scanner and analyzer to evaluate web protection configurations (CSP, HSTS, X-Frame-Options, and more), complete with automated grading (A+ to F) and raw header inspection.",
      p3Modal: "HeaderGuard Interface Preview (headguardoffc.vercel.app)",
      p4Desc: "An isolated phishing URL analyzer and HTTP redirect chain (301/302) tracer featuring Levenshtein distance typosquatting detection, IDN Homograph checks, heuristic risk grading (A+ to F), and Anti-SSRF protection.",
      p4Modal: "LinkGuard Interface Preview (linkguardoffc.vercel.app)",
      sec2Title: "2. Domain Index Table",
      sec2Intro: "Quick-access summary of all project links:",
      thNo: "No.",
      thName: "Project Name",
      thCat: "Category",
      thDate: "Date",
      thLang: "Primary Languages",
      thDomain: "Domain Link",
      catWebApp: "Web Application",
      catHwDoc: "Hardware Documentation",
      catWebSec: "Web Security",
      sec3Title: "3. Maintainer and Contact",
      authorBio: "<strong>Dzaki Mulya Widianto</strong> — Developer of hardware systems and web applications in the <strong>J Archive</strong> repository.",
      contactEmail: "Email:",
      contactPhone: "Phone / WhatsApp:",
      footerText: "J Archive — Maintained by Dzaki Mulya Widianto. Last updated in"
    },
    ja: {
      siteSubtitle: "ハードウェア・ソフトウェア制作物インデックスリポジトリ",
      navProjects: "プロジェクト一覧",
      navIndex: "索引テーブル",
      navContact: "連絡先",
      langLabel: "言語:",
      articleMeta: "電子工学、組み込みシステム、およびWebアプリケーションプロジェクトの統合カタログ",
      emblemCaption: "個人開発プロジェクトリポジトリ索引",
      infoManagerLabel: "管理者",
      infoFocusLabel: "専門分野",
      infoFocusVal: "電子回路, IoT, Webツール",
      infoTotalLabel: "総プロジェクト数",
      infoActiveDomains: "稼働ドメイン",
      infoStatusLabel: "アーカイブ状態",
      infoStatusVal: "稼働中・更新済み",
      infoContactLabel: "連絡先",
      infoSeeLinks: "リンクを見る",
      introP1: "<strong>J Archive</strong> は、個人で開発したハードウェア作品、マイクロコントローラシステム、およびWebベースアプリケーションを集約したメインインデックスページです。各プロジェクトはドキュメントと機能の専門性を保つため、独立したドメインでホストされています。",
      introP2: "以下のリストからドメインリンクを選択すると、アプリケーションを直接開くか、回路図を含む詳細な技術ドキュメントを閲覧できます。",
      tocTitle: "目次",
      tocHide: "[非表示]",
      tocShow: "[表示]",
      sec1Title: "1. 公開プロジェクト一覧",
      sec1Intro: "公開済みのプロジェクト詳細、作成日、使用言語・技術、および有効なドメインリンクは以下の通りです：",
      badgeWeb: "Webアプリ",
      badgeIot: "ハードウェア / IoT",
      badgeWebSec: "Webセキュリティ",
      labelDomain: "ドメイン:",
      labelDate: "作成日",
      labelTech: "言語 / 技術",
      dateP1: "2026年11月15日",
      dateP2: "2026年11月21日",
      dateP3: "2026年12月3日",
      dateP4: "2026年12月4日",
      shortDateP1: "2026年11月15日",
      shortDateP2: "2026年11月21日",
      shortDateP3: "2026年12月3日",
      shortDateP4: "2026年12月4日",
      p1Desc: "基本的な部品計算から回路設計のニーズまで、電子工学の技術計算を迅速かつ正確に行うためのWebベースユーティリティアプリケーションです。",
      p1Modal: "ElectroTools v1 インターフェース画面 (electrotools-v1.vercel.app)",
      p2Desc: "ワイヤレスAC/DC負荷制御のためのESP32 DevKit V1ベーススマート電源タップ制御システムの技術ドキュメント。Autodesk EAGLE単層PCB設計、部品表（BOM）、および4言語サポートを備えています。",
      p2Modal: "ESP32 Smart Power Strip ドキュメント画面 (esp32powerstrip.vercel.app)",
      p3Desc: "Web保護設定（CSP、HSTS、X-Frame-Optionsなど）をリアルタイムで評価するHTTPレスポンスヘッダーセキュリティスキャナー。A+からFまでの自動評価システムと生ヘッダー検査機能を備えています。",
      p3Modal: "HeaderGuard インターフェース画面 (headguardoffc.vercel.app)",
      p4Desc: "フィッシングURL分析およびHTTPリダイレクトチェーン（301/302）を安全に追跡するWebツール。レーベンシュタイン距離によるタイポスクワッティング検出、IDNホモグラフ検査、ヒューリスティックリスク評価（A+〜F）、Anti-SSRF保護を備えています。",
      p4Modal: "LinkGuard インターフェース画面 (linkguardoffc.vercel.app)",
      sec2Title: "2. ドメイン索引テーブル",
      sec2Intro: "すべてのプロジェクトリンクへのクイックアクセス概要：",
      thNo: "番号",
      thName: "プロジェクト名",
      thCat: "カテゴリ",
      thDate: "日付",
      thLang: "主な言語",
      thDomain: "ドメインリンク",
      catWebApp: "Webアプリケーション",
      catHwDoc: "ハードウェア技術文書",
      catWebSec: "Webセキュリティ",
      sec3Title: "3. 管理者および連絡先",
      authorBio: "<strong>Dzaki Mulya Widianto</strong> — <strong>J Archive</strong> リポジトリにおけるハードウェアおよびWebアプリケーションの開発者。",
      contactEmail: "メール:",
      contactPhone: "電話 / WhatsApp:",
      footerText: "J Archive — Dzaki Mulya Widianto により管理。最終更新年："
    },
    hi: {
      siteSubtitle: "हार्डवेयर और सॉफ्टवेयर इंजीनियरिंग कार्यों का इंडेक्स रिपॉजिटरी",
      navProjects: "प्रोजेक्ट सूची",
      navIndex: "इंडेक्स तालिका",
      navContact: "संपर्क",
      langLabel: "भाषा:",
      articleMeta: "इलेक्ट्रॉनिक्स इंजीनियरिंग, एम्बेडेड सिस्टम और वेब एप्लिकेशन प्रोजेक्ट्स का केंद्रीकृत कैटलॉग",
      emblemCaption: "स्वतंत्र प्रोजेक्ट रिपॉजिटरी इंडेक्स",
      infoManagerLabel: "प्रबंधक",
      infoFocusLabel: "मुख्य क्षेत्र",
      infoFocusVal: "इलेक्ट्रॉनिक्स, IoT, वेब टूल्स",
      infoTotalLabel: "कुल प्रोजेक्ट",
      infoActiveDomains: "सक्रिय डोमेन",
      infoStatusLabel: "आर्काइव स्थिति",
      infoStatusVal: "सक्रिय और अद्यतन",
      infoContactLabel: "संपर्क",
      infoSeeLinks: "लिंक देखें",
      introP1: "<strong>J Archive</strong> एक मुख्य इंडेक्स निर्देशिका है जो स्वतंत्र रूप से विकसित हार्डवेयर सिस्टम, माइक्रोकंट्रोलर प्रोजेक्ट्स और वेब-आधारित एप्लिकेशन को संकलित करती है। दस्तावेज़ीकरण और कार्यक्षमता को स्पष्ट रखने के लिए प्रत्येक प्रोजेक्ट को एक अलग डोमेन पर होस्ट किया गया है।",
      introP2: "एप्लिकेशन को सीधे खोलने या योजनाबद्ध आरेखों (schematics) सहित पूर्ण तकनीकी दस्तावेज़ पढ़ने के लिए नीचे दी गई सूची से डोमेन लिंक चुनें।",
      tocTitle: "विषय-सूची",
      tocHide: "[छिपाएँ]",
      tocShow: "[दिखाएँ]",
      sec1Title: "1. प्रकाशित प्रोजेक्ट्स की सूची",
      sec1Intro: "प्रकाशित प्रोजेक्ट्स का विवरण, निर्माण तिथि, उपयोग की गई प्रोग्रामिंग भाषाएँ और सक्रिय डोमेन लिंक नीचे दिए गए हैं:",
      badgeWeb: "वेब ऐप",
      badgeIot: "हार्डवेयर / IoT",
      badgeWebSec: "वेब सुरक्षा",
      labelDomain: "डोमेन:",
      labelDate: "निर्माण तिथि",
      labelTech: "भाषा / तकनीक",
      dateP1: "15 नवंबर 2026",
      dateP2: "21 नवंबर 2026",
      dateP3: "3 दिसंबर 2026",
      dateP4: "4 दिसंबर 2026",
      shortDateP1: "15 नवं 2026",
      shortDateP2: "21 नवं 2026",
      shortDateP3: "3 दिसं 2026",
      shortDateP4: "4 दिसं 2026",
      p1Desc: "इलेक्ट्रॉनिक्स तकनीकी गणनाओं को तेज़ी से और सटीक रूप से करने में सहायता के लिए एक वेब-आधारित यूटिलिटी एप्लिकेशन, जिसमें बुनियादी घटक कैलकुलेटर से लेकर सर्किट डिज़ाइन उपकरण शामिल हैं।",
      p1Modal: "ElectroTools v1 इंटरफ़ेस दृश्य (electrotools-v1.vercel.app)",
      p2Desc: "वायरलेस AC/DC लोड नियंत्रण के लिए ESP32 DevKit V1 आधारित स्मार्ट पावर स्ट्रिप नियंत्रण प्रणाली का तकनीकी दस्तावेज़। इसमें सिंगल-लेयर Autodesk EAGLE PCB डिज़ाइन, घटक सूची (BOM) और 4 भाषाओं का समर्थन शामिल है।",
      p2Modal: "ESP32 Smart Power Strip दस्तावेज़ दृश्य (esp32powerstrip.vercel.app)",
      p3Desc: "वेब सुरक्षा कॉन्फ़िगरेशन (CSP, HSTS, X-Frame-Options आदि) का मूल्यांकन करने के लिए एक रीयल-टाइम HTTP रिस्पॉन्स हेडर सुरक्षा स्कैनर और विश्लेषक, जिसमें स्वचालित ग्रेडिंग (A+ से F) और रॉ हेडर निरीक्षण शामिल है।",
      p3Modal: "HeaderGuard इंटरफ़ेस दृश्य (headguardoffc.vercel.app)",
      p4Desc: "फ़िशिंग URL विश्लेषक और HTTP रीडायरेक्ट चेन (301/302) ट्रेसर, जिसमें लेवेनश्टाइन दूरी आधारित टाइपोस्क्वाटिंग पहचान, IDN होमोग्राफ़ जांच, ह्यूरिस्टिक जोखिम ग्रेडिंग (A+ से F) और Anti-SSRF सुरक्षा शामिल है।",
      p4Modal: "LinkGuard इंटरफ़ेस दृश्य (linkguardoffc.vercel.app)",
      sec2Title: "2. डोमेन इंडेक्स तालिका",
      sec2Intro: "त्वरित पहुँच के लिए सभी प्रोजेक्ट लिंक का सारांश:",
      thNo: "क्र.",
      thName: "प्रोजेक्ट का नाम",
      thCat: "श्रेणी",
      thDate: "तिथि",
      thLang: "मुख्य भाषाएँ",
      thDomain: "डोमेन लिंक",
      catWebApp: "वेब एप्लिकेशन",
      catHwDoc: "हार्डवेयर दस्तावेज़",
      catWebSec: "वेब सुरक्षा",
      sec3Title: "3. प्रबंधक और संपर्क",
      authorBio: "<strong>Dzaki Mulya Widianto</strong> — <strong>J Archive</strong> रिपॉजिटरी में हार्डवेयर सिस्टम और वेब एप्लिकेशन के डेवलपर।",
      contactEmail: "ईमेल:",
      contactPhone: "फ़ोन / WhatsApp:",
      footerText: "J Archive — Dzaki Mulya Widianto द्वारा प्रबंधित। अंतिम अद्यतन वर्ष"
    }
  };

  let currentLang = "id";
  const tocToggle = document.getElementById("toc-toggle");
  const langButtons = document.querySelectorAll(".lang-btn");

  function setLanguage(lang) {
    if (!translations[lang]) return;
    currentLang = lang;
    const dict = translations[lang];

    document.documentElement.lang = lang;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) el.textContent = dict[key];
    });

    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const key = el.getAttribute("data-i18n-html");
      if (dict[key]) el.innerHTML = dict[key];
    });

    document.querySelectorAll("[data-caption-key]").forEach((el) => {
      const key = el.getAttribute("data-caption-key");
      if (dict[key]) el.setAttribute("data-caption", dict[key]);
    });

    if (tocToggle && tocList) {
      const isHidden = tocList.style.display === "none";
      tocToggle.textContent = isHidden ? dict.tocShow : dict.tocHide;
    }

    buildTOC();

    langButtons.forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-lang") === lang);
    });

    try {
      localStorage.setItem("jarchive_lang", lang);
    } catch (e) {}
  }

  langButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      setLanguage(btn.getAttribute("data-lang"));
    });
  });

  if (tocToggle && tocList) {
    tocToggle.addEventListener("click", () => {
      const dict = translations[currentLang] || translations.id;
      const isHidden = tocList.style.display === "none";
      tocList.style.display = isHidden ? "block" : "none";
      tocToggle.textContent = isHidden ? dict.tocHide : dict.tocShow;
    });
  }

  // Muat bahasa tersimpan
  try {
    const savedLang = localStorage.getItem("jarchive_lang");
    if (savedLang && translations[savedLang]) {
      setLanguage(savedLang);
    }
  } catch (e) {}

  // 5. Lightbox Preview Gambar Proyek
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxClose = document.querySelector(".lightbox-close");

  document.querySelectorAll(".project-thumb").forEach((thumb) => {
    thumb.addEventListener("click", () => {
      const img = thumb.querySelector("img");
      if (!img) return;
      lightboxImg.src = img.currentSrc || img.src;
      lightboxCaption.textContent = thumb.getAttribute("data-caption") || img.alt;
      lightbox.classList.add("active");
    });
  });

  if (lightboxClose) {
    lightboxClose.addEventListener("click", () => {
      lightbox.classList.remove("active");
    });
  }

  if (lightbox) {
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) {
        lightbox.classList.remove("active");
      }
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && lightbox && lightbox.classList.contains("active")) {
      lightbox.classList.remove("active");
    }
  });
});