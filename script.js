/* ZYVEX — site scripts */

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const body = document.body;

/* Safe storage helpers (private mode / blocked storage won't break the site) */
const store = {
  get(key, area = localStorage) {
    try {
      return area.getItem(key);
    } catch {
      return null;
    }
  },
  set(key, value, area = localStorage) {
    try {
      area.setItem(key, value);
    } catch {
      /* ignore */
    }
  },
};

/* ---------- Theme (saved theme is applied early by boot.js) ---------- */
$(".theme-toggle")?.addEventListener("click", () => {
  const root = document.documentElement;
  root.dataset.theme = root.dataset.theme === "light" ? "dark" : "light";
  store.set("zyvex-theme", root.dataset.theme);
});

/* ---------- Mobile menu (hamburger <-> X) ---------- */
const menuToggle = $(".menu-toggle");

function setMenu(open) {
  body.classList.toggle("menu-open", open);
  menuToggle?.setAttribute("aria-expanded", String(open));
  menuToggle?.setAttribute("aria-label", open ? "Tutup menu" : "Buka menu");
}

menuToggle?.addEventListener("click", () =>
  setMenu(!body.classList.contains("menu-open")),
);
$$(".nav a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
document.addEventListener(
  "keydown",
  (e) => e.key === "Escape" && setMenu(false),
);
document.addEventListener("click", (e) => {
  if (
    body.classList.contains("menu-open") &&
    !e.target.closest(".site-header")
  ) {
    setMenu(false);
  }
});
window.matchMedia("(min-width: 801px)").addEventListener("change", (e) => {
  if (e.matches) setMenu(false);
});

/* ---------- Footer year ---------- */
if ($("#year")) $("#year").textContent = new Date().getFullYear();

/* ---------- Language (ID / EN) ---------- */
const translations = {
  en: {
    navHome: "Home",
    navAbout: "About",
    navProjects: "Projects",
    navContact: "Contact",
    eyebrow: "INDEPENDENT DEVELOPER · DIGITAL EXPLORER",
    heroTitle: "Ideas into<br><em>digital reality.</em>",
    heroLead:
      "I’m ZYVEX — building digital products, developer tools, and technology experiments, fueled by curiosity.",
    exploreWork: "Explore work",
    moreAbout: "More about me <span>↗</span>",
    featuredTitle: "Things in<br><em>progress.</em>",
    allProjects: "All projects ↗",
    cliDesc: "An AI-powered command-line assistant for developer workflows.",
    designDesc: "Exploring workflows that connect design and implementation.",
    storeDesc: "A concept for digital services and technology solutions.",
    manifesto:
      "Technology is not just about making things work. It is about finding better ways to <em>bring ideas to life.</em>",
    ctaTitle: "Let’s make<br><em>something real.</em>",
    getInTouch: "Get in touch",
    footer: "Made with curiosity.",
    aboutTitle: "Curious by nature.<br><em>Builder by choice.</em>",
    aboutLead:
      "ZYVEX is a personal identity for exploring technology, building digital products, and turning ideas into things people can use.",
    aboutBody:
      "I’m interested in the intersection of software, design, and user experience. Every project is a space to learn, experiment, and improve the quality of the work — one iteration at a time.",
    projectsTitle:
      'Selected work<span class="accent">.</span><br><em>Ongoing curiosity.</em>',
    projectsLead:
      "A collection of products, experiments, and ideas in progress. Project status will evolve as the work moves forward.",
    cliLong:
      "An AI-powered command-line assistant designed to support developer workflows through a focused terminal experience.",
    designLong:
      "A CLI experiment exploring a workflow from design references to code implementation. Currently in the planning stage.",
    storeLong:
      "A digital and technology services concept spanning website development, software, and other digital solutions.",
    contactTitle: "Have a good<br><em>idea in mind?</em>",
    contactLead:
      "Open to conversations about projects, collaborations, or simply exchanging ideas.",
    contactSub: "Let’s start<br>something interesting.",
  },
};

const savedLang = store.get("zyvex-lang");
let lang = savedLang === "en" || savedLang === "id" ? savedLang : "id";

function setLang(next) {
  lang = next;
  store.set("zyvex-lang", lang);
  document.documentElement.lang = lang;

  $$("[data-i18n]").forEach((el) => {
    // Remember the original (Indonesian) text so we can switch back without reloading
    if (el.dataset.idText === undefined) el.dataset.idText = el.innerHTML;
    const translated = translations.en[el.dataset.i18n];
    el.innerHTML = lang === "en" && translated ? translated : el.dataset.idText;
  });

  $$(".lang-toggle").forEach(
    (b) => (b.textContent = lang === "id" ? "EN" : "ID"),
  );
}

$$(".lang-toggle").forEach((b) =>
  b.addEventListener("click", () => setLang(lang === "id" ? "en" : "id")),
);
if (lang === "en") setLang("en");

/* ---------- Splash screen ---------- */
const SPLASH_DURATION = 2500; // ms (keep in sync with --splash-dur in styles.css)
const splash = $("#splash");

function finishSplash() {
  if (!splash || splash.dataset.done) return;
  splash.dataset.done = "1";
  splash.classList.add("is-done");
  body.style.overflow = "";
  setTimeout(() => {
    splash.remove();
    document.documentElement.classList.remove("has-splash");
  }, 1000);
  setTimeout(startGreeting, 500);
}

/* ---------- iOS-style greeting notification (real-time) ---------- */
const GREETING = {
  showOncePerSession: true, // set to false to show it on every page load (handy while testing)
  duration: 6500, // ms before it dismisses itself
};

const greetingText = {
  id: {
    locale: "id-ID",
    morning: "Selamat pagi",
    noon: "Selamat siang",
    afternoon: "Selamat sore",
    night: "Selamat malam",
    today: "Hari ini",
    // index = Date#getDay() (0 = Minggu)
    days: [
      "Minggu yang tenang — selamat menjelajah.",
      "Awali minggu ini dengan semangat baru.",
      "Selasa produktif, semoga lancar.",
      "Rabu, separuh minggu terlewati. Tetap semangat!",
      "Kamis, tinggal sedikit lagi menuju akhir pekan.",
      "Jumat berkah. Semoga harimu menyenangkan.",
      "Sabtu santai — waktunya cari inspirasi.",
    ],
  },
  en: {
    locale: "en-US",
    morning: "Good morning",
    noon: "Good afternoon",
    afternoon: "Good afternoon",
    night: "Good evening",
    today: "Today is",
    days: [
      "A calm Sunday — enjoy exploring.",
      "Start the week with fresh energy.",
      "Productive Tuesday, hope it goes well.",
      "Wednesday — halfway there. Keep going!",
      "Thursday, the weekend is almost here.",
      "Happy Friday. Have a great day!",
      "Easy Saturday — a good time for inspiration.",
    ],
  },
};

function dayPart(hour) {
  if (hour >= 5 && hour < 11) return "morning";
  if (hour >= 11 && hour < 15) return "noon";
  if (hour >= 15 && hour < 18) return "afternoon";
  return "night";
}

function startGreeting() {
  if (GREETING.showOncePerSession) {
    if (store.get("zyvex-greeted", sessionStorage)) return;
    store.set("zyvex-greeted", "1", sessionStorage);
  }
  setTimeout(showGreeting, 300);
}

function showGreeting() {
  const t = greetingText[lang] || greetingText.id;
  const now = new Date(); // real device date & time

  const dateLabel = new Intl.DateTimeFormat(t.locale, {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(now);
  const clock = () =>
    new Intl.DateTimeFormat(t.locale, {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }).format(new Date());

  const el = document.createElement("div");
  el.className = "ios-notification";
  el.setAttribute("role", "status");
  el.setAttribute("aria-live", "polite");
  el.innerHTML = `
    <img class="ios-notification-icon" src="assets/zyvex-mark.png" alt="" />
    <div class="ios-notification-body">
      <div class="ios-notification-head">
        <span class="ios-notification-title"></span>
        <span class="ios-notification-time"></span>
      </div>
      <p class="ios-notification-text"></p>
    </div>`;
  $(".ios-notification-title", el).textContent =
    `${t[dayPart(now.getHours())]} 👋`;
  $(".ios-notification-text", el).textContent =
    `${t.today} ${dateLabel}. ${t.days[now.getDay()]}`;
  const timeEl = $(".ios-notification-time", el);
  timeEl.textContent = clock();
  const tick = setInterval(() => (timeEl.textContent = clock()), 1000);
  body.appendChild(el);

  let timer;
  let closed = false;

  const dismiss = () => {
    if (closed) return;
    closed = true;
    clearTimeout(timer);
    clearInterval(tick);
    el.style.transform = "";
    el.classList.remove("is-visible", "is-dragging");
    el.classList.add("is-leaving");
    setTimeout(() => el.remove(), 600);
  };
  const arm = () => {
    clearTimeout(timer);
    timer = setTimeout(dismiss, GREETING.duration);
  };

  // Swipe up to dismiss, tap to dismiss (like a real banner)
  let startY = 0;
  let dragging = false;
  let moved = false;

  el.addEventListener("pointerdown", (e) => {
    dragging = true;
    moved = false;
    startY = e.clientY;
    clearTimeout(timer);
    el.classList.add("is-dragging");
    el.setPointerCapture(e.pointerId);
  });
  el.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    const dy = Math.min(0, e.clientY - startY); // only upwards
    if (Math.abs(dy) > 4) moved = true;
    el.style.transform = `translate(-50%, ${dy}px) scale(1)`;
  });
  const release = (e) => {
    if (!dragging) return;
    dragging = false;
    const dy = e.clientY - startY;
    el.classList.remove("is-dragging");
    if (!moved || dy < -36) dismiss();
    else {
      el.style.transform = "";
      arm();
    }
  };
  el.addEventListener("pointerup", release);
  el.addEventListener("pointercancel", release);

  // Next frame -> trigger slide-in transition
  requestAnimationFrame(() =>
    requestAnimationFrame(() => el.classList.add("is-visible")),
  );
  arm();
}

/* ---------- Boot ---------- */
if (splash && document.documentElement.classList.contains("has-splash")) {
  store.set("zyvex-splash", "1", sessionStorage);
  body.style.overflow = "hidden";
  setTimeout(finishSplash, SPLASH_DURATION);
  // allow skipping after the logo has appeared
  setTimeout(() => {
    splash.addEventListener("click", finishSplash);
    document.addEventListener("keydown", (e) => {
      if (["Escape", "Enter", " "].includes(e.key)) finishSplash();
    });
  }, 900);
} else {
  splash?.remove();
  startGreeting();
}
