
/* =========================================================
   ANAS ALFEKY
   FUTURISTIC NEON GLASSMORPHISM
   HOME INTERACTION ENGINE
========================================================= */

"use strict";


/* =========================================================
   01. CONFIGURATION
========================================================= */

const CONFIG = {
    themeKey: "anas-alfeky-theme",
    languageKey: "anas-alfeky-language",

    defaultTheme: "dark",
    defaultLanguage: "en",

    cursorSmoothing: 0.12,
    parallaxStrength: 18,

    preloaderDuration: 1100
};


const root = document.documentElement;
const body = document.body;


const elements = {
    header: document.querySelector("#site-header"),

    preloader: document.querySelector("#preloader"),
    preloaderProgress: document.querySelector(".preloader-progress"),

    cursorGlow: document.querySelector("#cursor-glow"),
    cursorDot: document.querySelector("#cursor-dot"),

    languageToggle: document.querySelector("#language-toggle"),
    themeToggle: document.querySelector("#theme-toggle"),

    menuToggle: document.querySelector("#menu-toggle"),
    mobileNavigation: document.querySelector("#mobile-navigation"),

    heroVisual: document.querySelector("#hero-visual"),
    visualScene: document.querySelector("#visual-scene"),

    copyrightYear: document.querySelector("#copyright-year")
};


/* =========================================================
   02. TRANSLATIONS
========================================================= */

const translations = {

    en: {
        title: "Anas Alfeky — Digital Experience",

        navigation: {
            home: "Home",
            about: "About",
            work: "Work",
            contact: "Contact"
        },

        headerContact: "Let's Talk",

        hero: {
            eyebrow: "PERSONAL DIGITAL SPACE",
            preTitle: "HELLO, I'M",

            description:
                "A personal digital space where creativity, technology, and ideas come together.",

            explore: "Explore My Space",
            discover: "Discover More",

            bottomOne: "CREATIVE MINDSET",
            bottomTwo: "DIGITAL EXPLORATION",

            visualTopOne: "FIG. 001",
            visualTopTwo: "INTERACTIVE SPACE",

            coreName: "ANAS ALFEKY",
            coreIdentity: "DIGITAL IDENTITY",

            creativity: "CREATIVITY",
            creativityDescription: "Beyond the ordinary",

            digital: "DIGITAL",

            ideas: "IDEAS IN MOTION",
            ideasDescription: "Always exploring",

            coordinateOne: "EST. IN CURIOSITY",
            coordinateTwo: "SCROLL TO EXPLORE",

            scroll: "SCROLL TO EXPLORE"
        },

        about: {
            kicker: "01 — A LITTLE INTRODUCTION",
            headingOne: "Beyond a name.",
            headingTwo: "Beyond a screen.",

            panelIndex: "01 / ABOUT",

            statement:
                "Every great digital experience starts with a curious mind and an idea worth exploring.",

            philosophy: "PERSONAL PHILOSOPHY",

            mindset: "THE MINDSET",

            mindsetDescription:
                "Curious by nature. Driven by possibilities. Inspired by what comes next.",

            journey: "THE JOURNEY",

            journeyDescription:
                "A continuous journey of learning, creating, and evolving."
        },

        work: {
            kicker: "02 — SELECTED WORK",
            headingOne: "Ideas become",
            headingTwo: "experiences.",

            note: "A SPACE FOR FUTURE PROJECTS",

            status: "COMING INTO FOCUS",

            headingFirst: "Something is",
            headingSecond: "taking shape.",

            description:
                "This space will showcase selected projects, creative experiments, and digital explorations."
        },

        contact: {
            kicker: "03 — LET'S CONNECT",

            headingOne: "Have something",
            headingTwo: "in mind?",

            description:
                "Good ideas deserve good conversations.",

            button: "Back to the beginning"
        },

        footer: {
            backToTop: "BACK TO TOP"
        },

        controls: {
            language: "Change language",
            themeDark: "Switch to light mode",
            themeLight: "Switch to dark mode",
            menuOpen: "Open navigation",
            menuClose: "Close navigation"
        },

        preloader: "INITIALIZING EXPERIENCE"
    },


    ar: {
        title: "أنس الفقي — التجربة الرقمية",

        navigation: {
            home: "الرئيسية",
            about: "عني",
            work: "أعمالي",
            contact: "تواصل"
        },

        headerContact: "تواصل معي",

        hero: {
            eyebrow: "مساحتي الرقمية الشخصية",
            preTitle: "أهلاً، أنا",

            description:
                "مساحة رقمية شخصية تجمع بين الإبداع والتكنولوجيا والأفكار.",

            explore: "اكتشف عالمي",
            discover: "اكتشف المزيد",

            bottomOne: "عقلية إبداعية",
            bottomTwo: "استكشاف رقمي",

            visualTopOne: "الشكل 001",
            visualTopTwo: "مساحة تفاعلية",

            coreName: "أنس الفقي",
            coreIdentity: "هوية رقمية",

            creativity: "الإبداع",
            creativityDescription: "ما وراء المألوف",

            digital: "عالم رقمي",

            ideas: "أفكار تتحرك",
            ideasDescription: "دائماً في رحلة اكتشاف",

            coordinateOne: "الفضول هو البداية",
            coordinateTwo: "انزل للاستكشاف",

            scroll: "انزل للاستكشاف"
        },

        about: {
            kicker: "01 — نبذة بسيطة",

            headingOne: "أكثر من مجرد اسم.",
            headingTwo: "أكثر من مجرد شاشة.",

            panelIndex: "01 / نبذة",

            statement:
                "كل تجربة رقمية مميزة تبدأ بعقل فضولي وفكرة تستحق الاستكشاف.",

            philosophy: "فلسفتي الشخصية",

            mindset: "طريقة التفكير",

            mindsetDescription:
                "فضولي بطبيعتي. أبحث عن الإمكانيات. وأستلهم ما هو قادم.",

            journey: "الرحلة",

            journeyDescription:
                "رحلة مستمرة من التعلم والإبداع والتطور."
        },

        work: {
            kicker: "02 — أعمال مختارة",

            headingOne: "الأفكار تتحول إلى",
            headingTwo: "تجارب.",

            note: "مساحة لمشاريع المستقبل",

            status: "المشهد يتشكل",

            headingFirst: "هناك شيء",
            headingSecond: "قيد التكوين.",

            description:
                "ستضم هذه المساحة مجموعة من المشاريع والتجارب الإبداعية والاستكشافات الرقمية."
        },

        contact: {
            kicker: "03 — لنتواصل",

            headingOne: "هل لديك فكرة",
            headingTwo: "في ذهنك؟",

            description:
                "الأفكار الجيدة تستحق حوارات جيدة.",

            button: "العودة إلى البداية"
        },

        footer: {
            backToTop: "العودة للأعلى"
        },

        controls: {
            language: "تغيير اللغة",
            themeDark: "التبديل إلى الوضع الفاتح",
            themeLight: "التبديل إلى الوضع الداكن",
            menuOpen: "فتح القائمة",
            menuClose: "إغلاق القائمة"
        },

        preloader: "جارٍ تجهيز التجربة"
    }

};


/* =========================================================
   03. HELPERS
========================================================= */

function getStoredValue(key, fallback) {
    try {
        return localStorage.getItem(key) || fallback;
    } catch {
        return fallback;
    }
}


function saveStoredValue(key, value) {
    try {
        localStorage.setItem(key, value);
    } catch {
        // Storage may be unavailable.
    }
}


function setText(selector, value) {
    const element = document.querySelector(selector);

    if (element && typeof value === "string") {
        element.textContent = value;
    }
}


function setHTML(selector, value) {
    const element = document.querySelector(selector);

    if (element && typeof value === "string") {
        element.innerHTML = value;
    }
}


/* =========================================================
   04. LANGUAGE SYSTEM
========================================================= */

let currentLanguage = getStoredValue(
    CONFIG.languageKey,
    CONFIG.defaultLanguage
);

if (!translations[currentLanguage]) {
    currentLanguage = CONFIG.defaultLanguage;
}


function updateNavigation(language) {

    const labels = translations[language].navigation;

    document.querySelectorAll("[data-nav]").forEach(link => {

        const key = link.dataset.nav;

        if (labels[key]) {
            link.textContent = labels[key];
        }

    });

}


function applyLanguage(language) {

    const content = translations[language];

    if (!content) return;

    currentLanguage = language;

    const isArabic = language === "ar";

    root.lang = language;
    root.dir = isArabic ? "rtl" : "ltr";

    document.title = content.title;


    // Navigation

    updateNavigation(language);


    // Header

    setText(".header-contact .contact-arrow", "↗");

    const headerContact = document.querySelector(
        ".header-contact span:first-child"
    );

    if (headerContact) {
        headerContact.textContent = content.headerContact;
    }


    if (elements.languageToggle) {
        elements.languageToggle.setAttribute(
            "aria-label",
            content.controls.language
        );

        elements.languageToggle.innerHTML = isArabic
            ? "<span>AR</span><span class='control-divider'>/</span><span class='language-secondary'>EN</span>"
            : "<span>EN</span><span class='control-divider'>/</span><span class='language-secondary'>AR</span>";
    }


    // Hero

    setText(".eyebrow-text", content.hero.eyebrow);

    setText(".hero-pre-title", content.hero.preTitle);

    setText(".hero-description p", content.hero.description);

    setText(".button-text", content.hero.explore);

    setText(".secondary-button span:last-child", content.hero.discover);

    const bottomNotes = document.querySelectorAll(
        ".hero-bottom-note span:not(.note-separator)"
    );

    if (bottomNotes[0]) {
        bottomNotes[0].textContent = content.hero.bottomOne;
    }

    if (bottomNotes[1]) {
        bottomNotes[1].textContent = content.hero.bottomTwo;
    }


    // Visual coordinates

    const coordinates = document.querySelectorAll(
        ".visual-coordinate"
    );

    if (coordinates[0]) {
        const spans = coordinates[0].querySelectorAll("span");

        if (spans[0]) spans[0].textContent = content.hero.visualTopOne;
        if (spans[1]) spans[1].textContent = content.hero.visualTopTwo;
    }

    if (coordinates[1]) {
        const spans = coordinates[1].querySelectorAll("span");

        if (spans[0]) spans[0].textContent = content.hero.coordinateOne;
        if (spans[1]) spans[1].textContent = content.hero.coordinateTwo;
    }

    setText(".core-caption span:first-child", content.hero.coreName);
    setText(".core-caption span:last-child", content.hero.coreIdentity);

    setText(".floating-card-content span", content.hero.creativity);
    setText(".floating-card-content small", content.hero.creativityDescription);

    setText(".floating-card-label", content.hero.digital);

    setText(
        ".floating-card--bottom div span",
        content.hero.ideas
    );

    setText(
        ".floating-card--bottom small",
        content.hero.ideasDescription
    );

    setText(".hero-scroll-indicator > span:last-child", content.hero.scroll);


    // About

    setText(".about-section .section-kicker", content.about.kicker);

    const aboutHeading = document.querySelector(
        ".about-section .section-heading h2"
    );

    if (aboutHeading) {
        aboutHeading.innerHTML = "";

        const first = document.createElement("span");
        const second = document.createElement("span");

        first.textContent = content.about.headingOne;
        second.textContent = content.about.headingTwo;

        aboutHeading.append(first, second);
    }

    setText(".about-main .panel-index", content.about.panelIndex);
    setText(".about-statement", content.about.statement);
    setText(".panel-footer span:first-child", content.about.philosophy);

    const aboutNotes = document.querySelectorAll(".about-note");

    if (aboutNotes[0]) {
        setText(".about-note:first-child .panel-index", content.about.mindset);
        setText(".about-note:first-child p", content.about.mindsetDescription);
    }

    if (aboutNotes[1]) {
        setText(".about-note--accent .panel-index", content.about.journey);
        setText(".about-note--accent p", content.about.journeyDescription);
    }


    // Work

    setText(".work-section .section-kicker", content.work.kicker);

    const workHeading = document.querySelector(
        ".work-heading .section-heading h2"
    );

    const workTitle = document.querySelector(
        ".work-heading h2"
    );

    if (workTitle) {
        workTitle.innerHTML = "";

        const first = document.createElement("span");
        const second = document.createElement("span");

        first.textContent = content.work.headingOne;
        second.textContent = content.work.headingTwo;

        workTitle.append(first, second);
    }

    setText(".work-heading-note", content.work.note);
    setText(".empty-state-index", content.work.status);

    const emptyHeading = document.querySelector(
        ".work-empty-state h3"
    );

    if (emptyHeading) {
        emptyHeading.innerHTML = "";

        const first = document.createElement("span");
        const second = document.createElement("span");

        first.textContent = content.work.headingFirst;
        second.textContent = content.work.headingSecond;

        emptyHeading.append(first, second);
    }

    setText(".work-empty-state p", content.work.description);


    // Contact

    setText(".contact-section .section-kicker", content.contact.kicker);

    const contactHeading = document.querySelector(
        ".contact-content h2"
    );

    if (contactHeading) {
        contactHeading.innerHTML = "";

        const first = document.createElement("span");
        const second = document.createElement("span");

        first.textContent = content.contact.headingOne;
        second.textContent = content.contact.headingTwo;

        contactHeading.append(first, second);
    }

    setText(".contact-content p", content.contact.description);

    setText(
        ".contact-button span:first-child",
        content.contact.button
    );


    // Footer

    const backToTop = document.querySelector(".back-to-top");

    if (backToTop) {

        const text = document.createElement("span");
        text.textContent = "↑";

        backToTop.textContent = content.footer.backToTop + " ";
        backToTop.append(text);

    }


    // Mobile navigation accessibility

    if (elements.menuToggle) {
        elements.menuToggle.setAttribute(
            "aria-label",
            elements.menuToggle.getAttribute("aria-expanded") === "true"
                ? content.controls.menuClose
                : content.controls.menuOpen
        );
    }


    saveStoredValue(CONFIG.languageKey, language);

}


function toggleLanguage() {

    const nextLanguage = currentLanguage === "en"
        ? "ar"
        : "en";

    applyLanguage(nextLanguage);

}


/* =========================================================
   05. THEME SYSTEM
========================================================= */

let currentTheme = getStoredValue(
    CONFIG.themeKey,
    CONFIG.defaultTheme
);

if (!["dark", "light"].includes(currentTheme)) {
    currentTheme = CONFIG.defaultTheme;
}


function updateThemeButton() {

    if (!elements.themeToggle) return;

    const isDark = currentTheme === "dark";

    const icon = isDark ? "☼" : "◐";

    elements.themeToggle.innerHTML = `
        <span class="theme-icon" aria-hidden="true">${icon}</span>
    `;

    elements.themeToggle.setAttribute(
        "aria-label",
        translations[currentLanguage].controls[
            isDark ? "themeLight" : "themeDark"
        ]
    );

}


function applyTheme(theme) {

    if (!["dark", "light"].includes(theme)) return;

    currentTheme = theme;

    root.dataset.theme = theme;

    const themeColor = theme === "dark"
        ? "#070812"
        : "#F1F3FF";

    const themeMeta = document.querySelector(
        'meta[name="theme-color"]'
    );

    if (themeMeta) {
        themeMeta.setAttribute("content", themeColor);
    }

    updateThemeButton();

    saveStoredValue(CONFIG.themeKey, theme);

}


function toggleTheme() {

    applyTheme(
        currentTheme === "dark"
            ? "light"
            : "dark"
    );

}


/* =========================================================
   06. HEADER SCROLL EFFECT
========================================================= */

function updateHeader() {

    if (!elements.header) return;

    elements.header.classList.toggle(
        "is-scrolled",
        window.scrollY > 30
    );

}


let scrollTicking = false;

window.addEventListener("scroll", () => {

    if (scrollTicking) return;

    scrollTicking = true;

    window.requestAnimationFrame(() => {

        updateHeader();

        scrollTicking = false;

    });

}, { passive: true });


/* =========================================================
   07. MOBILE NAVIGATION
========================================================= */

function setMenuState(isOpen) {

    if (!elements.menuToggle || !elements.mobileNavigation) {
        return;
    }

    elements.menuToggle.setAttribute(
        "aria-expanded",
        String(isOpen)
    );

    elements.mobileNavigation.setAttribute(
        "aria-hidden",
        String(!isOpen)
    );

    elements.menuToggle.setAttribute(
        "aria-label",
        translations[currentLanguage].controls[
            isOpen ? "menuClose" : "menuOpen"
        ]
    );

    body.classList.toggle("menu-is-open", isOpen);

}


function toggleMenu() {

    const isOpen = elements.menuToggle?.getAttribute(
        "aria-expanded"
    ) === "true";

    setMenuState(!isOpen);

}


function bindMobileNavigation() {

    if (elements.menuToggle) {
        elements.menuToggle.addEventListener(
            "click",
            toggleMenu
        );
    }

    if (elements.mobileNavigation) {

        elements.mobileNavigation
            .querySelectorAll("a")
            .forEach(link => {

                link.addEventListener("click", () => {
                    setMenuState(false);
                });

            });

    }

    document.addEventListener("click", event => {

        if (
            !elements.mobileNavigation ||
            !elements.menuToggle
        ) {
            return;
        }

        const isOpen =
            elements.menuToggle.getAttribute("aria-expanded") === "true";

        const clickedInside =
            elements.mobileNavigation.contains(event.target) ||
            elements.menuToggle.contains(event.target);

        if (isOpen && !clickedInside) {
            setMenuState(false);
        }

    });

    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {
            setMenuState(false);
        }

    });

}


/* =========================================================
   08. CUSTOM CURSOR
========================================================= */

function initCustomCursor() {

    const hasFinePointer = window.matchMedia(
        "(hover: hover) and (pointer: fine)"
    ).matches;

    if (
        !hasFinePointer ||
        !elements.cursorGlow ||
        !elements.cursorDot
    ) {
        return;
    }

    let mouseX = -100;
    let mouseY = -100;

    let glowX = -100;
    let glowY = -100;

    elements.cursorGlow.style.opacity = "1";
    elements.cursorDot.style.opacity = "1";


    window.addEventListener("mousemove", event => {

        mouseX = event.clientX;
        mouseY = event.clientY;

        elements.cursorDot.style.left = `${mouseX}px`;
        elements.cursorDot.style.top = `${mouseY}px`;

    }, { passive: true });


    function animateCursor() {

        glowX += (mouseX - glowX) * CONFIG.cursorSmoothing;
        glowY += (mouseY - glowY) * CONFIG.cursorSmoothing;

        elements.cursorGlow.style.left = `${glowX}px`;
        elements.cursorGlow.style.top = `${glowY}px`;

        window.requestAnimationFrame(animateCursor);

    }

    animateCursor();


    document.querySelectorAll("a, button").forEach(element => {

        element.addEventListener("mouseenter", () => {

            elements.cursorGlow.style.transform =
                "translate(-50%, -50%) scale(1.35)";

        });

        element.addEventListener("mouseleave", () => {

            elements.cursorGlow.style.transform =
                "translate(-50%, -50%) scale(1)";

        });

    });

}


/* =========================================================
   09. 3D MOUSE PARALLAX
========================================================= */

function initHeroParallax() {

    const hasFinePointer = window.matchMedia(
        "(hover: hover) and (pointer: fine)"
    ).matches;

    if (
        !hasFinePointer ||
        !elements.heroVisual ||
        !elements.visualScene
    ) {
        return;
    }

    let targetX = 0;
    let targetY = 0;

    let currentX = 0;
    let currentY = 0;


    elements.heroVisual.addEventListener("mousemove", event => {

        const rect = elements.heroVisual.getBoundingClientRect();

        const x = (
            (event.clientX - rect.left) / rect.width
        ) - 0.5;

        const y = (
            (event.clientY - rect.top) / rect.height
        ) - 0.5;

        targetX = x * CONFIG.parallaxStrength;
        targetY = y * CONFIG.parallaxStrength;

    });


    elements.heroVisual.addEventListener("mouseleave", () => {

        targetX = 0;
        targetY = 0;

    });


    function animateScene() {

        currentX += (targetX - currentX) * 0.07;
        currentY += (targetY - currentY) * 0.07;

        elements.visualScene.style.transform = `
            rotateY(${currentX}deg)
            rotateX(${-currentY}deg)
        `;

        window.requestAnimationFrame(animateScene);

    }

    animateScene();

}


/* =========================================================
   10. SCROLL REVEAL
========================================================= */

function initScrollReveal() {

    const revealElements = document.querySelectorAll(
        ".reveal-element"
    );

    if (!("IntersectionObserver" in window)) {

        revealElements.forEach(element => {
            element.classList.add("is-visible");
        });

        return;

    }


    const observer = new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                if (!entry.isIntersecting) return;

                entry.target.classList.add("is-visible");

                observer.unobserve(entry.target);

            });

        },
        {
            threshold: 0.12,
            rootMargin: "0px 0px -45px 0px"
        }
    );


    revealElements.forEach(element => {
        observer.observe(element);
    });

}


/* =========================================================
   11. ACTIVE NAVIGATION
========================================================= */

function initActiveNavigation() {

    const sections = document.querySelectorAll(
        "main section[id]"
    );

    const navLinks = document.querySelectorAll("[data-nav]");

    if (!("IntersectionObserver" in window)) return;


    const observer = new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                if (!entry.isIntersecting) return;

                const activeId = entry.target.id;

                navLinks.forEach(link => {

                    link.classList.toggle(
                        "active",
                        link.dataset.nav === activeId
                    );

                });

            });

        },
        {
            threshold: 0,
            rootMargin: "-35% 0px -55% 0px"
        }
    );


    sections.forEach(section => {
        observer.observe(section);
    });

}


/* =========================================================
   12. MAGNETIC BUTTONS
========================================================= */

function initMagneticButtons() {

    const hasFinePointer = window.matchMedia(
        "(hover: hover) and (pointer: fine)"
    ).matches;

    if (!hasFinePointer) return;


    document.querySelectorAll(".magnetic-button").forEach(button => {

        button.addEventListener("mousemove", event => {

            const rect = button.getBoundingClientRect();

            const x = event.clientX - rect.left - rect.width / 2;
            const y = event.clientY - rect.top - rect.height / 2;

            button.style.transform = `
                translate(${x * 0.12}px, ${y * 0.18}px)
            `;

        });


        button.addEventListener("mouseleave", () => {

            button.style.transform = "";

        });

    });

}


/* =========================================================
   13. PRELOADER
========================================================= */

function initPreloader() {

    return new Promise(resolve => {

        if (!elements.preloader) {
            resolve();
            return;
        }

        let progress = 0;

        const progressInterval = window.setInterval(() => {

            progress = Math.min(progress + 7, 100);

            if (elements.preloaderProgress) {
                elements.preloaderProgress.textContent =
                    String(progress).padStart(2, "0");
            }

            if (progress >= 100) {
                window.clearInterval(progressInterval);
            }

        }, 35);


        const finishLoading = () => {

            window.clearInterval(progressInterval);

            if (elements.preloaderProgress) {
                elements.preloaderProgress.textContent = "100";
            }

            elements.preloader.classList.add("is-loaded");

            elements.preloader.style.opacity = "0";
            elements.preloader.style.visibility = "hidden";

            window.setTimeout(() => {

                elements.preloader.remove();

                resolve();

            }, 850);

        };


        const minimumDelay = new Promise(done => {
            window.setTimeout(done, CONFIG.preloaderDuration);
        });


        const pageReady = document.readyState === "complete"
            ? Promise.resolve()
            : new Promise(done => {
                window.addEventListener("load", done, { once: true });
            });


        Promise.all([minimumDelay, pageReady]).then(finishLoading);

    });

}


/* =========================================================
   14. BACK TO TOP
========================================================= */

function initBackToTop() {

    const backToTop = document.querySelector(".back-to-top");

    if (!backToTop) return;

    backToTop.addEventListener("click", event => {

        event.preventDefault();

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}


/* =========================================================
   15. COPYRIGHT
========================================================= */

function initCopyright() {

    if (!elements.copyrightYear) return;

    elements.copyrightYear.textContent =
        new Date().getFullYear();

}


/* =========================================================
   16. THEME & LANGUAGE EVENTS
========================================================= */

function bindControls() {

    if (elements.languageToggle) {
        elements.languageToggle.addEventListener(
            "click",
            toggleLanguage
        );
    }

    if (elements.themeToggle) {
        elements.themeToggle.addEventListener(
            "click",
            toggleTheme
        );
    }

}


/* =========================================================
   17. INITIALIZATION
========================================================= */

async function initializeExperience() {

    applyTheme(currentTheme);

    applyLanguage(currentLanguage);

    setMenuState(false);

    updateHeader();

    initCopyright();

    bindControls();

    bindMobileNavigation();

    initScrollReveal();

    initActiveNavigation();

    initBackToTop();

    initMagneticButtons();

    initCustomCursor();

    initHeroParallax();

    await initPreloader();

    document.body.classList.add("experience-ready");

}


if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        initializeExperience,
        { once: true }
    );

} else {

    initializeExperience();

}