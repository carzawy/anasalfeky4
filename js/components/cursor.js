
/* =========================================
   ANAS ALFEKY — CUSTOM CURSOR
   Minimal Cinematic Pointer
========================================= */

/* =========================================
   CONFIGURATION
========================================= */

const CONFIG = {
    smoothing: 0.16,
    hoverScale: 1.65,
    viewScale: 2.8,
    hideDelay: 120
};

/* =========================================
   STATE
========================================= */

let initialized = false;
let animationFrame = null;

let cursorElement = null;
let dotElement = null;
let ringElement = null;
let labelElement = null;

let pointerX = 0;
let pointerY = 0;

let ringX = 0;
let ringY = 0;

let targetScale = 1;
let currentScale = 1;

let isVisible = false;
let isPointerInside = false;

let hideTimer = null;

let pointerMediaQuery = null;
let motionMediaQuery = null;

let pointerMediaHandler = null;
let motionMediaHandler = null;

/* =========================================
   DEVICE SUPPORT
========================================= */

function supportsCustomCursor() {
    return (
        window.matchMedia("(hover: hover)").matches &&
        window.matchMedia("(pointer: fine)").matches &&
        !window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches
    );
}

/* =========================================
   CREATE CURSOR
========================================= */

function createCursor() {
    if (cursorElement) return;

    cursorElement = document.createElement("div");

    cursorElement.className = "custom-cursor";

    cursorElement.setAttribute("aria-hidden", "true");

    cursorElement.innerHTML = `
        <span class="custom-cursor__dot"></span>

        <span class="custom-cursor__ring"></span>

        <span class="custom-cursor__label"></span>
    `;

    document.body.appendChild(cursorElement);

    dotElement = cursorElement.querySelector(
        ".custom-cursor__dot"
    );

    ringElement = cursorElement.querySelector(
        ".custom-cursor__ring"
    );

    labelElement = cursorElement.querySelector(
        ".custom-cursor__label"
    );

    document.documentElement.classList.add(
        "has-custom-cursor"
    );
}

/* =========================================
   CURSOR POSITION
========================================= */

function updateCursorPosition(event) {
    pointerX = event.clientX;
    pointerY = event.clientY;

    if (!isVisible) {
        ringX = pointerX;
        ringY = pointerY;

        isVisible = true;

        cursorElement?.classList.add("is-visible");
    }

    if (animationFrame === null) {
        animationFrame = requestAnimationFrame(
            animateCursor
        );
    }
}

/* =========================================
   CURSOR ANIMATION
========================================= */

function animateCursor() {
    if (!cursorElement) {
        animationFrame = null;
        return;
    }

    const smoothing = CONFIG.smoothing;

    ringX += (pointerX - ringX) * smoothing;
    ringY += (pointerY - ringY) * smoothing;

    currentScale += (
        targetScale - currentScale
    ) * 0.14;

    cursorElement.style.transform = `
        translate3d(
            ${ringX}px,
            ${ringY}px,
            0
        )
        translate(-50%, -50%)
        scale(${currentScale})
    `;

    animationFrame = null;

    const positionDifference =
        Math.abs(pointerX - ringX) +
        Math.abs(pointerY - ringY);

    const scaleDifference =
        Math.abs(targetScale - currentScale);

    if (
        positionDifference > 0.1 ||
        scaleDifference > 0.001
    ) {
        animationFrame = requestAnimationFrame(
            animateCursor
        );
    }
}

/* =========================================
   CURSOR VISIBILITY
========================================= */

function handlePointerLeave() {
    isPointerInside = false;

    clearTimeout(hideTimer);

    hideTimer = setTimeout(() => {
        if (!isPointerInside) {
            cursorElement?.classList.remove("is-visible");
            isVisible = false;
        }
    }, CONFIG.hideDelay);
}

function handlePointerEnter() {
    isPointerInside = true;

    clearTimeout(hideTimer);

    cursorElement?.classList.add("is-visible");
}

/* =========================================
   INTERACTIVE ELEMENTS
========================================= */

function getCursorTarget(target) {
    if (!(target instanceof Element)) {
        return null;
    }

    return target.closest(
        "a, button, input, textarea, select, " +
        "[role='button'], [data-cursor]"
    );
}

function handlePointerOver(event) {
    const target = getCursorTarget(event.target);

    if (!target) {
        resetCursor();
        return;
    }

    if (target.matches("input, textarea, select")) {
        resetCursor();
        return;
    }

    if (target.dataset.cursor === "view") {
        setCursorState("view", "VIEW");
        return;
    }

    if (target.dataset.cursor === "drag") {
        setCursorState("drag", "DRAG");
        return;
    }

    if (target.dataset.cursor === "hide") {
        setCursorState("hide");
        return;
    }

    setCursorState("hover");
}

function handlePointerOut(event) {
    const nextTarget = getCursorTarget(event.relatedTarget);

    if (!nextTarget) {
        resetCursor();
    }
}

/* =========================================
   CURSOR STATES
========================================= */

function setCursorState(state, label = "") {
    if (!cursorElement) return;

    cursorElement.dataset.state = state;

    switch (state) {
        case "view":
            targetScale = CONFIG.viewScale;
            break;

        case "drag":
            targetScale = CONFIG.viewScale;
            break;

        case "hover":
            targetScale = CONFIG.hoverScale;
            break;

        case "hide":
            targetScale = 0;
            break;

        default:
            targetScale = 1;
    }

    if (labelElement) {
        labelElement.textContent = label;
    }
}

function resetCursor() {
    setCursorState("default", "");
}

/* =========================================
   CLICK FEEDBACK
========================================= */

function handlePointerDown() {
    cursorElement?.classList.add("is-clicking");
}

function handlePointerUp() {
    cursorElement?.classList.remove("is-clicking");
}

/* =========================================
   CLEANUP HELPERS
========================================= */

function removeCursor() {
    if (animationFrame !== null) {
        cancelAnimationFrame(animationFrame);
        animationFrame = null;
    }

    clearTimeout(hideTimer);

    cursorElement?.remove();

    cursorElement = null;
    dotElement = null;
    ringElement = null;
    labelElement = null;

    document.documentElement.classList.remove(
        "has-custom-cursor"
    );

    isVisible = false;
    isPointerInside = false;

    targetScale = 1;
    currentScale = 1;
}

/* =========================================
   EVENT HANDLERS
========================================= */

function attachCursorEvents() {
    document.addEventListener(
        "pointermove",
        updateCursorPosition,
        { passive: true }
    );

    document.addEventListener(
        "pointerover",
        handlePointerOver
    );

    document.addEventListener(
        "pointerout",
        handlePointerOut
    );

    document.addEventListener(
        "pointerdown",
        handlePointerDown
    );

    document.addEventListener(
        "pointerup",
        handlePointerUp
    );

    document.documentElement.addEventListener(
        "pointerenter",
        handlePointerEnter
    );

    document.documentElement.addEventListener(
        "pointerleave",
        handlePointerLeave
    );
}

function detachCursorEvents() {
    document.removeEventListener(
        "pointermove",
        updateCursorPosition
    );

    document.removeEventListener(
        "pointerover",
        handlePointerOver
    );

    document.removeEventListener(
        "pointerout",
        handlePointerOut
    );

    document.removeEventListener(
        "pointerdown",
        handlePointerDown
    );

    document.removeEventListener(
        "pointerup",
        handlePointerUp
    );

    document.documentElement.removeEventListener(
        "pointerenter",
        handlePointerEnter
    );

    document.documentElement.removeEventListener(
        "pointerleave",
        handlePointerLeave
    );
}

/* =========================================
   RESPONSIVE SUPPORT
========================================= */

function handleDeviceChange() {
    if (supportsCustomCursor()) {
        if (!cursorElement) {
            createCursor();
            attachCursorEvents();
        }
    } else {
        detachCursorEvents();
        removeCursor();
    }
}

/* =========================================
   INITIALIZATION
========================================= */

export function initializeCursor() {
    if (initialized) {
        destroyCursor();
    }

    pointerMediaQuery = window.matchMedia(
        "(hover: hover) and (pointer: fine)"
    );

    motionMediaQuery = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    pointerMediaHandler = handleDeviceChange;
    motionMediaHandler = handleDeviceChange;

    pointerMediaQuery.addEventListener?.(
        "change",
        pointerMediaHandler
    );

    motionMediaQuery.addEventListener?.(
        "change",
        motionMediaHandler
    );

    if (supportsCustomCursor()) {
        createCursor();
        attachCursorEvents();
    }

    initialized = true;
}

/* =========================================
   REFRESH
========================================= */

export function refreshCursor() {
    if (!initialized) return;

    handleDeviceChange();
}

/* =========================================
   DESTRUCTION
========================================= */

export function destroyCursor() {
    detachCursorEvents();
    removeCursor();

    pointerMediaQuery?.removeEventListener?.(
        "change",
        pointerMediaHandler
    );

    motionMediaQuery?.removeEventListener?.(
        "change",
        motionMediaHandler
    );

    pointerMediaQuery = null;
    motionMediaQuery = null;

    pointerMediaHandler = null;
    motionMediaHandler = null;

    initialized = false;
}