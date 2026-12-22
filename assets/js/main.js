/* ==========================================================================
   Nada Reda — portfolio interactions
   1. Helpers   2. Theme   3. Language   4. Counts
   5. Mast      6. Reveals 7. Copy email
   ========================================================================== */
(function () {
  "use strict";

  var $ = function (s, scope) { return (scope || document).querySelector(s); };
  var $$ = function (s, scope) { return Array.prototype.slice.call((scope || document).querySelectorAll(s)); };
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };

  var AR = {
  "skip": "روح على المحتوى",
  "nav.work": "المشاريع",
  "nav.about": "عني",
  "nav.toolkit": "المهارات",
  "nav.contact": "تواصل",
  "nav.say": "كلّمني",
  "hero.role": "مطوّرة فرونت إند ومصمّمة UI/UX",
  "hero.first": "ندا",
  "hero.last": "رضا",
  "hero.line": "بصمّم الواجهة وبعدين أبرمجها بنفسي: بحث ومسارات وشاشات من ناحية، وHTML وCSS وJavaScript وReact بتنزّل التصميم في المتصفح من الناحية التانية.",
  "hero.cta1": "شوف شغلي",
  "hero.cta2": "كلّمني",
  "hero.fact1k": "مقيمة في",
  "hero.fact1v": "مصر",
  "hero.fact2k": "بدرس",
  "hero.fact2v": "علوم حاسب وذكاء اصطناعي",
  "work.title": "المشاريع",
  "work.cue": "أربع فولدرات، أنواع شغل مختلفة.",
  "sub.mean": "تطبيق كامل من الواجهة لقاعدة البيانات",
  "sub.ux": "بحث ومسارات وشاشات",
  "sub.front": "مواقع شغالة على النت",
  "sub.ai": "شغل كورسات، هاردوير و⁦C++⁩",
  "folder.mean": "MEAN Stack",
  "folder.ux": "UI/UX",
  "folder.front": "Frontend",
  "folder.ai": "AI",
  "page.back": "كل المشاريع",
  "page.mean.lead": "تطبيق كامل من الواجهة لقاعدة البيانات، مبني على MEAN Stack.",
  "page.ux.lead": "ست دراسات حالة، من البحث وهندسة المعلومات لحد المسارات والشاشات، وكلها منشورة على Behance.",
  "page.front.lead": "ست مشاريع فرونت إند شغالة على النت، تقدر تفتحها وتجرّبها بنفسك.",
  "page.ai.lead": "شغل كورسات: محاكاة هاردوير على Wokwi، ومشغل موسيقى بـ⁦C++⁩.",
  "page.other": "فولدرات تانية",
  "p.notes.cat": "MEAN Stack · تطبيق كامل",
  "p.notes.title": "تطبيق Notes",
  "p.notes.line": "تطبيق ملاحظات مبني من الأول للآخر على MEAN Stack: REST API بـNode وExpress مع JWT وأدوار، وواجهة Angular متنسّقة بـBootstrap. كان مشروع تخرّج تدريب NTI.",
  "p.bloomii.cat": "UI/UX · تطبيق موبايل",
  "p.bloomii.title": "Bloomii",
  "p.bloomii.line": "تطبيق هدايا بيبيع الهدية نفسها، مش لستة منتجات بتفضل تعمل فيها سكرول لحد ما ترضى بأي حاجة.",
  "p.bakery.cat": "UI/UX · موقع",
  "p.bakery.title": "Bakery Delights",
  "p.bakery.line": "متجر مخبوزات: صفحة رئيسية ومتجر وصفحات منتجات وصفحة عننا، بلون واحد وسلّم خطوط واحد.",
  "p.elearn.cat": "UI/UX · منصة تعليمية",
  "p.elearn.title": "E-Learning",
  "p.elearn.line": "منصة تعليمية مبنية على مسار واحد، من أول ما تفتحها لحد ما تبدأ كورس.",
  "p.weather.cat": "UI/UX · واجهة",
  "p.weather.title": "Weather",
  "p.weather.line": "النهاردة والأسبوع والأرقام اللي الناس بتتابعها فعلًا، في شاشة واحدة.",
  "p.homefix.cat": "UI/UX · تطبيق موبايل",
  "p.homefix.title": "HomeFix",
  "p.homefix.line": "تطبيق خدمات منزلية قايم على سؤال واحد: مين تسمح له يدخل بيتك؟",
  "p.safebite.cat": "UI/UX · تطبيق موبايل",
  "p.safebite.title": "SafeBite",
  "p.safebite.line": "تطبيق طلبات بيسأل عن صحتك قبل ما يقترح وجبة.",
  "p.bloomweb.cat": "فرونت إند · React",
  "p.bloomweb.title": "موقع Bloomii",
  "p.bloomweb.line": "بنيت دراسة الحالة بتاعة علبة الهدايا كتطبيق ويب React مع Bootstrap: علب جاهزة، وبناء علبتك، وعربة، ودفع.",
  "p.weatherly.cat": "فرونت إند · React",
  "p.weatherly.title": "Weatherly",
  "p.weatherly.line": "داشبورد طقس بـReact: تبحث بالمدينة، وتشوف أرقام النهاردة، وتوقعات خمس أيام.",
  "p.bakeryweb.cat": "فرونت إند · موقع",
  "p.bakeryweb.title": "Bakery Delights",
  "p.bakeryweb.line": "المتجر اللي ورا دراسة الحالة: صفحة واحدة فيها منيو، ومودال منتج، وعربة.",
  "p.juice.cat": "فرونت إند · لاندنج بيدج",
  "p.juice.title": "FreshSip",
  "p.juice.line": "لاندنج بيدج لبار عصير فريش، بـHTML وCSS وJavaScript.",
  "p.login.cat": "فرونت إند · واجهة",
  "p.login.title": "Login Form",
  "p.login.line": "شاشة تسجيل دخول فيها زرار تحويل للتسجيل، شغل فرونت إند.",
  "p.nursery.cat": "فرونت إند · داشبورد",
  "p.nursery.title": "Smart Nursery",
  "p.nursery.line": "ديمو داشبورد لحضانة: متابعة حضور، وتحليلات، وتواصل مع أولياء الأمور.",
  "p.smartac.cat": "AI · كورس إنترنت الأشياء",
  "p.smartac.title": "Smart AC",
  "p.smartac.line": "تكييف ذكي عملت محاكاة له على Wokwi: حساسات بتغذي كونترولر بيظبط الأوضة، وداشبورد تتابعه منها.",
  "p.player.cat": "AI · كورس هياكل البيانات",
  "p.player.title": "Music Player",
  "p.player.line": "مشغل موسيقى على الكونسول مكتوب بـ⁦C++⁩ لكورس هياكل البيانات، وقُدت الفريق فيه.",
  "p.note": "من غير نسخة لايف",
  "link.behance": "دراسة الحالة",
  "link.live": "افتح الموقع",
  "link.github": "GitHub",
  "link.linkedin": "بوست لينكدإن",
  "about.title": "عني",
  "about.lead": "أنا ندا، طالبة علوم حاسب وذكاء اصطناعي في جامعة الزقازيق الأهلية، وبشتغل بين UI/UX وتطوير الواجهات.",
  "about.p2": "أكتر حاجة بتشدني في التصميم هي التفاصيل الهادية: ترتيب العناصر، الكلمة اللي على الزرار، اللحظة اللي الصفحة فيها تبقى مفهومة أو لأ. بفضل أقلب الشاشة كتير قبل ما أرتاح لها، وبعدين أفضل أبنيها بنفسي بدل ما أوصفها، لأن النسخة اللي في المتصفح هي الوحيدة اللي بتتحسب.",
  "about.p3": "ده الشغل اللي عايزاه: فرونت إند وUI/UX في إيد واحدة، عشان مفيش حاجة تضيع بين الرسمة والكود. بحب الواجهات البسيطة اللي المحتوى فيها هو اللي بيتكلم، وبحب أعرف شغلي شغال إزاي من جوه.",
  "toolkit.title": "المهارات",
  "tool.design": "التصميم",
  "tool.front": "فرونت إند",
  "tool.stack": "ستاك وأدوات",
  "t.research": "بحث المستخدم",
  "t.personas": "بيرسونا وخرائط التعاطف",
  "t.flows": "مسارات المستخدم",
  "t.ia": "هندسة المعلومات",
  "t.wire": "وايرفريمز",
  "t.proto": "بروتوتايب",
  "t.ui": "تصميم الواجهات",
  "t.resp": "تصميم متجاوب",
  "t.data": "أساسيات تحليل البيانات",
  "contact.title1": "عندك حاجة",
  "contact.title2": "في دماغك؟",
  "contact.line": "لو عندك حاجة عايز تعملها، أو حابب نتكلم في شغل أو تصميم، اختار أسهل طريقة توصلك.",
  "c.email": "إيميل",
  "c.copy": "انسخ الإيميل",
  "c.copied": "اتنسخ",
  "c.whatsapp": "واتساب",
  "c.telegram": "تيليجرام",
  "c.github": "GitHub",
  "c.linkedin": "LinkedIn",
  "footer.rights": "٢٠٢٦ — ندا رضا",
  "footer.top": "لأعلى",
  "hero.stackk": "الستاك",
  "p.player.stack": "⁦C++⁩ · كونسول · داتا ستراكتشرز",
  "nav.menu": "القائمة",
  "hero.index": "المحتوى",
  "state.line": "النسخة اللي في المتصفح هي الوحيدة اللي بتتحسب.",
  "state.k": "طريقة شغلي"
};
  var COUNTS = {"mean": 1, "ux": 6, "front": 6, "ai": 2};
  var AR_DIGITS = "\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669";

  /* 2. Theme -------------------------------------------------------------- */
  var themeBtn = $("#themeToggle");
  var themeMeta = $('meta[name="theme-color"]');

  function setTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    if (themeBtn) themeBtn.setAttribute("aria-pressed", String(theme === "dark"));
    if (themeMeta) themeMeta.setAttribute("content", theme === "dark" ? "#0a111d" : "#f4f4f1");
    store.set("nada-theme", theme);
  }

  var params = (function () {
    var q = location.search.replace(/^\?/, "").split("&"), map = {};
    for (var i = 0; i < q.length; i++) {
      var part = q[i].split("=");
      if (part[0]) { map[decodeURIComponent(part[0])] = decodeURIComponent(part[1] || ""); }
    }
    return { get: function (k) { return map[k] == null ? null : map[k]; } };
  })();
  var urlTheme = params.get("theme");
  setTheme(urlTheme === "dark" || urlTheme === "light" ? urlTheme : store.get("nada-theme") || "light");

  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      setTheme(document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark");
    });
  }

  /* 3. Language ----------------------------------------------------------- */
  var langBtn = $("#langToggle");
  var langLabel = $("#langLabel");
  var nodes = $$("[data-i18n]");
  var english = {};
  nodes.forEach(function (n) { english[n.getAttribute("data-i18n")] = n.innerHTML; });

  function countLabel(key, n, lang) {
    var word;
    if (lang === "ar") {
      if (n === 1) return key === "ux" ? "\u062f\u0631\u0627\u0633\u0629 \u062d\u0627\u0644\u0629 \u0648\u0627\u062d\u062f\u0629" : "\u0645\u0634\u0631\u0648\u0639 \u0648\u0627\u062d\u062f";
      if (n === 2) return key === "ux" ? "\u062f\u0631\u0627\u0633\u062a\u064a\u0646 \u062d\u0627\u0644\u0629" : "\u0645\u0634\u0631\u0648\u0639\u064a\u0646";
      var d = String(n).split("").map(function (c) { return AR_DIGITS[Number(c)]; }).join("");
      return d + " " + (key === "ux" ? "\u062f\u0631\u0627\u0633\u0627\u062a \u062d\u0627\u0644\u0629" : "\u0645\u0634\u0627\u0631\u064a\u0639");
    }
    if (key === "ux") word = n === 1 ? "case study" : "case studies";
    else if (key === "front") word = n === 1 ? "build" : "builds";
    else word = n === 1 ? "project" : "projects";
    return n + " " + word;
  }

  function renderCounts(lang) {
    $$("[data-count]").forEach(function (node) {
      var key = node.getAttribute("data-count");
      var grid = document.querySelector('[data-folder="' + key + '"]');
      var n = grid ? grid.querySelectorAll(".pcard").length : COUNTS[key];
      node.textContent = countLabel(key, n || 0, lang);
    });
  }

  function setLang(lang) {
    var isAr = lang === "ar";
    var html = document.documentElement;
    html.setAttribute("lang", isAr ? "ar" : "en");
    html.setAttribute("dir", isAr ? "rtl" : "ltr");

    nodes.forEach(function (node) {
      var key = node.getAttribute("data-i18n");
      var value = isAr ? AR[key] : english[key];
      if (value != null) node.innerHTML = value;
    });

    renderCounts(isAr ? "ar" : "en");

    var tEn = html.getAttribute("data-title-en");
    var tAr = html.getAttribute("data-title-ar");
    if (tEn && tAr) document.title = isAr ? tAr : tEn;

    if (langLabel) langLabel.textContent = isAr ? "EN" : "AR";
    if (langBtn) langBtn.setAttribute("aria-label", isAr ? "Switch to English" : "\u0627\u0644\u062a\u0628\u062f\u064a\u0644 \u0625\u0644\u0649 \u0627\u0644\u0639\u0631\u0628\u064a\u0629");
    store.set("nada-lang", lang);
  }

  var initialLang = params.get("lang") || store.get("nada-lang") || "en";
  setLang(initialLang === "ar" ? "ar" : "en");
  if (langBtn) {
    langBtn.addEventListener("click", function () {
      setLang(document.documentElement.getAttribute("lang") === "ar" ? "en" : "ar");
    });
  }

  /* 3b. Mobile nav -------------------------------------------------------- */
  var navBtn = $("#navToggle");
  var navPanel = $("#mobileNav");
  if (navBtn && navPanel) {
    var closeNav = function () {
      navPanel.className = "mobile-nav";
      navBtn.setAttribute("aria-expanded", "false");
    };
    navBtn.addEventListener("click", function () {
      var open = navPanel.className.indexOf("is-open") > -1;
      if (open) { closeNav(); }
      else { navPanel.className = "mobile-nav is-open"; navBtn.setAttribute("aria-expanded", "true"); }
    });
    var mlinks = navPanel.getElementsByTagName("a");
    for (var mi = 0; mi < mlinks.length; mi++) {
      mlinks[mi].addEventListener("click", closeNav);
    }
  }

  /* 4. Mast --------------------------------------------------------------- */
  var mast = $("#mast");
  if (mast) {
    var onScroll = function () {
      var scrolled = (window.pageYOffset || document.documentElement.scrollTop || 0) > 8;
      if (scrolled) { mast.className = "site-head is-scrolled"; }
      else { mast.className = "site-head"; }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* 5. Reveals ------------------------------------------------------------ */
  var reveals = $$(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.06 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("is-in"); });
  }

  /* 5b. Smooth in-page navigation ----------------------------------------- */
  var reduceMotion = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  var headerOffset = function () {
    var head = document.getElementById("mast");
    return head ? head.offsetHeight + 8 : 0;
  };
  var scrollToY = function (target) {
    var start = window.pageYOffset || document.documentElement.scrollTop || 0;
    var dist = target - start;
    if (reduceMotion || !window.requestAnimationFrame || Math.abs(dist) < 2) {
      window.scrollTo(0, target);
      return;
    }
    var t0 = null;
    var dur = 620;
    var ease = function (t) { return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t; };
    var step = function (ts) {
      if (t0 === null) t0 = ts;
      var pr = (ts - t0) / dur;
      if (pr > 1) pr = 1;
      window.scrollTo(0, Math.round(start + dist * ease(pr)));
      if (pr < 1) window.requestAnimationFrame(step);
    };
    window.requestAnimationFrame(step);
  };
  var anchors = document.getElementsByTagName("a");
  var jumpTo = function (ev) {
    var href = this.getAttribute("href") || "";
    if (href.charAt(0) !== "#" || href.length < 2) return;
    var el = document.getElementById(href.slice(1));
    if (!el) return;
    if (this.id === "copyMail") return;
    ev.preventDefault();
    var top = el.getBoundingClientRect().top + (window.pageYOffset || document.documentElement.scrollTop || 0);
    var y = top - headerOffset();
    if (y < 0) y = 0;
    scrollToY(y);
    if (window.history && window.history.replaceState) window.history.replaceState(null, "", "#" + href.slice(1));
  };
  for (var ai = 0; ai < anchors.length; ai++) {
    var href = anchors[ai].getAttribute("href") || "";
    if (href.charAt(0) === "#" && href.length > 1) anchors[ai].addEventListener("click", jumpTo);
  }

  /* 5c. Land on a hash link with the header offset ----------------------- */
  var landOnHash = function () {
    var h = location.hash || "";
    if (h.length < 2) return;
    var el = document.getElementById(h.slice(1));
    if (!el) return;
    var top = el.getBoundingClientRect().top + (window.pageYOffset || document.documentElement.scrollTop || 0);
    var y = top - headerOffset();
    if (y < 0) y = 0;
    window.scrollTo(0, y);
  };
  if (location.hash && location.hash.length > 1) {
    landOnHash();
    setTimeout(landOnHash, 60);
  }

  /* 6. Copy email --------------------------------------------------------- */
  var copyBtn = $("#copyMail");
  if (copyBtn) {
    var original = copyBtn.querySelector("span").innerHTML;
    copyBtn.addEventListener("click", function (ev) {
      ev.preventDefault();
      var value = copyBtn.getAttribute("data-copy");
      var done = function () {
        var isAr = document.documentElement.getAttribute("lang") === "ar";
        copyBtn.querySelector("span").innerHTML = isAr ? AR["c.copied"] : "Copied";
        setTimeout(function () { copyBtn.querySelector("span").innerHTML = original; }, 1800);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(value).then(done, done);
      } else {
        var ta = document.createElement("textarea");
        ta.value = value; document.body.appendChild(ta); ta.select();
        try { document.execCommand("copy"); } catch (e) {}
        document.body.removeChild(ta); done();
      }
    });
  }
})();
