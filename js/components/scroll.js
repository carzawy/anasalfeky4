
/* =========================================
   ANAS ALFEKY — SCROLL SYSTEM
   Smart Navigation & Scroll Experience
========================================= */

/* =========================================
   CONFIGURATION
========================================= */

const CONFIG = {
    scrollThreshold: 40,
    hideHeaderAfter: 180,
    revealThreshold: 0.12,
    revealRootMargin: "0px 0px -60px 0px",
    progressHeight: "2px"
};

/* =========================================
   STATE
========================================= */

let ticking = false;
let initialized = false;

let lastScrollY = 0;
let currentScrollY = 0;

let scrollObserver = null;
let resizeObserver = null;

let progressElement = null;
let headerElement = null;

let mediaQuery = null;
let mediaQueryHandler = null;

/* =========================================
   HELPERS
========================================= */

function prefersReducedMotion() {
    return window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;
}

function getScrollProgress() {
    const documentHeight =
        document.documentElement.scrollHeight - window.innerHeight;

    if (documentHeight <= 0) {
        return 0;
    }

    return Math.min(
        100,
        Math.max(0, (window.scrollY / documentHeight) * 100)
    );
}

/* =========================================
   SCROLL PROGRESS INDICATOR
========================================= */

function createProgressIndicator() {
    if (progressElement) return;

    progressElement = document.createElement("div");

    progressElement.className = "scroll-progress";
    progressElement.setAttribute("aria-hidden", "true");

    progressElement.innerHTML = `
        <div class="scroll-progress__bar"></div>
    `;

    document.body.appendChild(progressElement);

    const bar = progressElement.querySelector(
        ".scroll-progress__bar"
    );

    if (bar) {
        bar.style.transform = "scaleX(0)";
        bar.style.transformOrigin = "left center";
    }
}

function updateProgressIndicator() {
    if (!progressElement) return;

    const bar = progressElement.querySelector(
        ".scroll-progress__bar"
    );

    if (!bar) return;

    const progress = getScrollProgress();

    const direction =
        document.documentElement.dir === "rtl"
            ? "right"
            : "left";

    bar.style.transformOrigin = `${direction} center`;

    bar.style.transform = `scaleX(${progress / 100})`;

    progressElement.setAttribute(
        "data-progress",
        Math.round(progress)
    );
}

/* =========================================
   HEADER SCROLL BEHAVIOR
========================================= */

function updateHeader() {
    if (!headerElement) return;

    const menuIsOpen = document.body.classList.contains(
        "menu-is-open"
    );

    if (menuIsOpen) {
        headerElement.classList.remove("is-hidden");
        return;
    }

    if (currentScrollY > CONFIG.scrollThreshold) {
        headerElement.classList.add("is-scrolled");
    } else {
        headerElement.classList.remove("is-scrolled");
    }

    if (prefersReducedMotion()) {
        headerElement.classList.remove("is-hidden");
        return;
    }

    if (currentScrollY <= CONFIG.scrollThreshold) {
        headerElement.classList.remove("is-hidden");
        return;
    }

    const scrollingDown = currentScrollY > lastScrollY;

    if (
        scrollingDown &&
        currentScrollY > CONFIG.hideHeaderAfter
    ) {
        headerElement.classList.add("is-hidden");
    } else if (!scrollingDown) {
        headerElement.classList.remove("is-hidden");
    }
}

/* =========================================
   SCROLL STATE
========================================= */

function updateScrollState() {
    currentScrollY = Math.max(
        0,
        window.scrollY || window.pageYOffset
    );

    updateHeader();
    updateProgressIndicator();

    lastScrollY = currentScrollY;

    ticking = false;
}

function handleScroll() {
    currentScrollY = Math.max(
        0,
        window.scrollY || window.pageYOffset
    );

    if (!ticking) {
        window.requestAnimationFrame(updateScrollState);
        ticking = true;
    }
}

/* =========================================
   INTERSECTION OBSERVER
========================================= */

function revealElement(element) {
    element.classList.add("is-revealed");

    element.removeAttribute("data-reveal-pending");
}

function initializeRevealObserver() {
    const elements = document.querySelectorAll(
        "[data-reveal], [data-text-reveal]"
    );

    if (!elements.length) return;

    if (prefersReducedMotion()) {
        elements.forEach(revealElement);
        return;
    }

    if (!("IntersectionObserver" in window)) {
        elements.forEach(revealElement);
        return;
    }

    if (scrollObserver) {
        scrollObserver.disconnect();
    }

    scrollObserver = new IntersectionObserver(
        entries => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;

                revealElement(entry.target);

                scrollObserver.unobserve(entry.target);
            });
        },
        {
            threshold: CONFIG.revealThreshold,
            rootMargin: CONFIG.revealRootMargin
        }
    );

    elements.forEach(element => {
        scrollObserver.observe(element);
    });
}

/* =========================================
   DYNAMIC CONTENT SUPPORT
========================================= */

function initializeDynamicReveal() {
    if (!("MutationObserver" in window)) return;

    if (resizeObserver) {
        resizeObserver.disconnect();
    }

    resizeObserver = new MutationObserver(mutations => {
        const newElements = [];

        mutations.forEach(mutation => {
            mutation.addedNodes.forEach(node => {
                if (node.nodeType !== Node.ELEMENT_NODE) {
                    return;
                }

                if (
                    node.matches?.(
                        "[data-reveal], [data-text-reveal]"
                    )
                ) {
                    newElements.push(node);
                }

                node.querySelectorAll?.(
                    "[data-reveal], [data-text-reveal]"
                ).forEach(element => {
                    newElements.push(element);
                });
            });
        });

        if (!newElements.length) return;

        if (prefersReducedMotion()) {
            newElements.forEach(revealElement);
            return;
        }

        if (!scrollObserver) {
            initializeRevealObserver();
            return;
        }

        newElements.forEach(element => {
            scrollObserver.observe(element);
        });
    });

    resizeObserver.observe(document.body, {
        childList: true,
        subtree: true
    });
}

/* =========================================
   KEYBOARD ACCESSIBILITY
========================================= */

function handlePageKeydown(event) {
    if (
        event.key === "Home" &&
        !event.altKey &&
        !event.ctrlKey &&
        !event.metaKey
    ) {
        const activeElement = document.activeElement;

        const isTyping =
            activeElement?.matches?.(
                "input, textarea, select, [contenteditable='true']"
            );

        if (isTyping) return;

        window.scrollTo({
            top: 0,
            behavior: prefersReducedMotion()
                ? "instant"
                : "smooth"
        });
    }
}

/* =========================================
   REDUCED MOTION CHANGES
========================================= */

function handleMotionPreferenceChange(event) {
    if (!event.matches) {
        initializeRevealObserver();
        return;
    }

    document.querySelectorAll(
        "[data-reveal], [data-text-reveal]"
    ).forEach(revealElement);

    headerElement?.classList.remove("is-hidden");
}

/* =========================================
   INITIALIZATION
========================================= */

export function initializeScroll() {
    if (initialized) {
        destroyScroll();
    }

    headerElement = document.querySelector(
        "#main-header"
    );

    createProgressIndicator();

    currentScrollY = window.scrollY || 0;
    lastScrollY = currentScrollY;

    updateScrollState();

    initializeRevealObserver();
    initializeDynamicReveal();

    window.addEventListener(
        "scroll",
        handleScroll,
        { passive: true }
    );

    window.addEventListener(
        "resize",
        handleScroll,
        { passive: true }
    );

    document.addEventListener(
        "keydown",
        handlePageKeydown
    );

    mediaQuery = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    mediaQueryHandler = handleMotionPreferenceChange;

    mediaQuery.addEventListener?.(
        "change",
        mediaQueryHandler
    );

    initialized = true;
}

/* =========================================
   REFRESH
========================================= */

export function refreshScroll() {
    headerElement = document.querySelector(
        "#main-header"
    );

    initializeRevealObserver();

    updateScrollState();
}

/* =========================================
   CLEANUP
========================================= */

export function destroyScroll() {
    window.removeEventListener(
        "scroll",
        handleScroll
    );

    window.removeEventListener(
        "resize",
        handleScroll
    );

    document.removeEventListener(
        "keydown",
        handlePageKeydown
    );

    if (scrollObserver) {
        scrollObserver.disconnect();
        scrollObserver = null;
    }

    if (resizeObserver) {
        resizeObserver.disconnect();
        resizeObserver = null;
    }

    if (mediaQuery && mediaQueryHandler) {
        mediaQuery.removeEventListener?.(
            "change",
            mediaQueryHandler
        );
    }

    progressElement?.remove();

    progressElement = null;
    headerElement = null;
    mediaQuery = null;
    mediaQueryHandler = null;

    ticking = false;
    initialized = false;

    document.body.classList.remove("menu-is-open");
}