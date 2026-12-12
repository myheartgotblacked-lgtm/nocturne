
/* =====================================================
   NOCTURNE — DEITY CORE 3.0
   VISUAL ENGINE + KEYBOARD + GAMEPAD
   RED CHRISTMAS EDITION
   ===================================================== */

(() => {
  "use strict";

  if (window.NOCTURNE_DEITY) return;

  const orbit = document.querySelector("[data-deity-core]");

  if (!orbit) {
    console.warn("[NOCTURNE] Deity Core element not found.");
    return;
  }

  if (orbit.dataset.deityReady === "true") return;
  orbit.dataset.deityReady = "true";

  const visual = orbit.closest(".hero-visual");

  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  );

  /* =====================================================
     CONFIGURATION
     ===================================================== */

  const CONFIG = {
    particles: 8,
    navigationDelay: 240,
    analogThreshold: 0.65,
    statusTimeout: 3000,
    keyboardEnabled: true,
    gamepadEnabled: true,
    visualEffects: true
  };

  /* =====================================================
     STYLES
     ===================================================== */

  const style = document.createElement("style");

  style.dataset.deityStyle = "true";

  style.textContent = `
    .hero-visual {
      perspective: 900px;
    }

    .hero-visual .orbit {
      isolation: isolate;
      transform-style: preserve-3d;
    }

    .deity-aura {
      position:absolute;
      inset:-38px;
      z-index:-1;
      border-radius:50%;
      pointer-events:none;
      border:1px solid rgba(255,75,95,.38);
      background:
        radial-gradient(
          circle at var(--deity-x,50%) var(--deity-y,50%),
          rgba(255,65,85,.15),
          transparent 48%
        );
      box-shadow:
        0 0 34px rgba(255,45,70,.15),
        inset 0 0 40px rgba(180,10,40,.10);
      animation:deityBreathe 6s ease-in-out infinite;
    }

    .deity-ring {
      position:absolute;
      inset:-20px;
      border:1px solid rgba(255,75,95,.25);
      border-radius:50%;
      pointer-events:none;
      transform:rotateX(65deg) rotateZ(var(--ring-angle));
    }

    .deity-ring.ring-two {
      inset:-6px;
      border-color:rgba(255,95,110,.22);
      transform:rotateY(65deg) rotateZ(-24deg);
    }

    .deity-ring.ring-three {
      inset:18px;
      border-style:dashed;
      border-color:rgba(255,80,100,.18);
      transform:rotateX(72deg) rotateZ(20deg);
    }

    .deity-sigil {
      position:absolute;
      left:50%;
      top:50%;
      z-index:2;
      transform:translate(-50%,-50%);
      color:#fff0f2;
      font-size:27px;
      line-height:1;
      text-shadow:
        0 0 12px #ff6478,
        0 0 30px rgba(255,80,100,.78);
      pointer-events:none;
      animation:deitySigil 4s ease-in-out infinite;
    }

    .deity-particle {
      position:absolute;
      width:4px;
      height:4px;
      border-radius:50%;
      pointer-events:none;
      background:var(--particle-color,#ff6478);
      box-shadow:0 0 9px currentColor;
      animation:
        deityDrift
        var(--particle-duration,5s)
        ease-in-out
        var(--particle-delay,0s)
        infinite;
    }

    .deity-paused .deity-aura,
    .deity-paused .deity-ring,
    .deity-paused .deity-sigil,
    .deity-paused .deity-particle,
    .no-motion .deity-aura,
    .no-motion .deity-ring,
    .no-motion .deity-sigil,
    .no-motion .deity-particle {
      animation-play-state:paused !important;
    }

    .nocturne-focused {
      outline:2px solid #ff6478 !important;
      outline-offset:5px !important;
      box-shadow:0 0 16px rgba(255,65,85,.28);
      scroll-margin:100px;
    }

    #nocturne-input-status {
      position:fixed;
      top:50%;
      left:20px;
      bottom:auto;
      transform:translateY(-50%);
      z-index:999999;
      padding:9px 13px;
      border:1px solid rgba(255,100,120,.35);
      border-radius:8px;
      background:rgba(10,5,8,.90);
      color:#ff6478;
      font:11px monospace;
      letter-spacing:1px;
      pointer-events:none;
      backdrop-filter:blur(12px);
      transition:opacity .3s ease;
    }

    @keyframes deityBreathe {
      0%,100% {
        opacity:.55;
        transform:scale(.98);
      }
      50% {
        opacity:1;
        transform:scale(1.025);
      }
    }

    @keyframes deitySigil {
      0%,100% { opacity:.75; }
      50% { opacity:1; }
    }

    @keyframes deityDrift {
      0%,100% {
        opacity:.28;
        transform:translate3d(0,0,0) scale(.8);
      }
      50% {
        opacity:.95;
        transform:translate3d(0,-10px,0) scale(1.15);
      }
    }

    @media(prefers-reduced-motion:reduce) {
      .deity-aura,
      .deity-ring,
      .deity-sigil,
      .deity-particle {
        animation:none !important;
      }

      .deity-particle {
        opacity:.55;
      }
    }

    @media(max-width:600px) {
      #nocturne-input-status {
        left:8px;
        padding:7px 9px;
        font-size:9px;
      }

      .deity-aura {
        inset:-20px;
      }

      .deity-particle {
        width:3px;
        height:3px;
      }
    }
  `;

  document.head.appendChild(style);

  /* =====================================================
     VISUAL ENGINE
     ===================================================== */

  if (CONFIG.visualEffects) {
    const aura = document.createElement("span");

    aura.className = "deity-aura";
    aura.setAttribute("aria-hidden", "true");

    orbit.prepend(aura);

    ["ring-one", "ring-two", "ring-three"].forEach(
      (name, index) => {
        const ring = document.createElement("span");

        ring.className = `deity-ring ${name}`;

        ring.style.setProperty(
          "--ring-angle",
          `${index * 37}deg`
        );

        ring.setAttribute("aria-hidden", "true");

        orbit.appendChild(ring);
      }
    );

    const sigil = document.createElement("span");

    sigil.className = "deity-sigil";
    sigil.textContent = "✦";
    sigil.setAttribute("aria-hidden", "true");

    orbit.appendChild(sigil);

    const particleCount = reduceMotion.matches
      ? 4
      : CONFIG.particles;

    for (let i = 0; i < particleCount; i++) {
      const angle = (i / particleCount) * Math.PI * 2;
      const radius = 142 + (i % 3) * 13;

      const particle = document.createElement("span");

      particle.className = "deity-particle";

      particle.style.left =
        `calc(50% + ${Math.cos(angle) * radius}px)`;

      particle.style.top =
        `calc(50% + ${Math.sin(angle) * radius}px)`;

      particle.style.setProperty(
        "--particle-color",
        i % 2 ? "#ff334f" : "#ff6478"
      );

      particle.style.setProperty(
        "--particle-duration",
        `${4.5 + (i % 4) * .6}s`
      );

      particle.style.setProperty(
        "--particle-delay",
        `${i * -.55}s`
      );

      particle.setAttribute("aria-hidden", "true");

      orbit.appendChild(particle);
    }

    if (
      visual &&
      !reduceMotion.matches &&
      window.matchMedia("(pointer:fine)").matches
    ) {
      let pointerFrame = 0;

      visual.addEventListener("pointermove", event => {
        if (pointerFrame) return;

        pointerFrame = requestAnimationFrame(() => {
          pointerFrame = 0;

          const bounds = visual.getBoundingClientRect();

          if (!bounds.width || !bounds.height) return;

          const x = Math.max(
            0,
            Math.min(
              100,
              ((event.clientX - bounds.left) / bounds.width) * 100
            )
          );

          const y = Math.max(
            0,
            Math.min(
              100,
              ((event.clientY - bounds.top) / bounds.height) * 100
            )
          );

          aura.style.setProperty("--deity-x", `${x}%`);
          aura.style.setProperty("--deity-y", `${y}%`);
        });
      }, { passive:true });

      visual.addEventListener("pointerleave", () => {
        aura.style.setProperty("--deity-x", "50%");
        aura.style.setProperty("--deity-y", "50%");
      });
    }

    const syncMotion = () => {
      orbit.classList.toggle(
        "deity-paused",
        document.hidden || reduceMotion.matches
      );
    };

    document.addEventListener("visibilitychange", syncMotion);

    reduceMotion.addEventListener?.("change", syncMotion);

    syncMotion();
  }

  /* =====================================================
     INPUT STATUS
     ===================================================== */

  const status = document.createElement("div");

  status.id = "nocturne-input-status";
  status.setAttribute("role", "status");
  status.setAttribute("aria-live", "polite");
  status.textContent = "NOCTURNE | KEYBOARD";

  document.body.appendChild(status);

  let statusTimer = null;

  function setStatus(message) {
    status.textContent = `NOCTURNE | ${message}`;

    status.style.opacity = "1";

    clearTimeout(statusTimer);

    statusTimer = setTimeout(() => {
      status.style.opacity = ".55";
    }, CONFIG.statusTimeout);
  }

  /* =====================================================
     NAVIGATION ENGINE
     ===================================================== */

  const SELECTOR = [
    "a[href]",
    "button:not(:disabled)",
    "input:not(:disabled)",
    "select:not(:disabled)",
    "textarea:not(:disabled)",
    "[tabindex]:not([tabindex='-1'])",
    "[role='button']"
  ].join(",");

  let activeIndex = -1;

  function getControls() {
    return [...document.querySelectorAll(SELECTOR)].filter(el => {
      const elementStyle = getComputedStyle(el);

      return (
        el.getClientRects().length > 0 &&
        elementStyle.display !== "none" &&
        elementStyle.visibility !== "hidden" &&
        !el.closest("[inert]") &&
        !el.closest("[aria-hidden='true']") &&
        el.id !== "nocturne-input-status"
      );
    });
  }

  function focusControl(index) {
    const controls = getControls();

    if (!controls.length) return;

    activeIndex =
      (index + controls.length) % controls.length;

    const target = controls[activeIndex];

    document.querySelectorAll(".nocturne-focused")
      .forEach(el => el.classList.remove("nocturne-focused"));

    target.classList.add("nocturne-focused");

    target.focus({ preventScroll:false });

    setStatus("NAVIGATION");
  }

  function move(direction) {
    const controls = getControls();

    if (!controls.length) return;

    const current = document.activeElement;

    let index = controls.indexOf(current);

    if (index < 0) index = activeIndex;

    if (direction === "next") index++;
    if (direction === "previous") index--;

    focusControl(index);
  }

  function activate() {
    const target = document.activeElement;

    if (
      !target ||
      target === document.body ||
      target.disabled ||
      target.getAttribute("aria-disabled") === "true"
    ) return;

    if (
      target.matches("input, textarea, select") ||
      target.isContentEditable
    ) return;

    if (typeof target.click === "function") {
      target.click();
    }
  }

  function back() {
    const dialog = document.querySelector("dialog[open]");

    if (dialog && typeof dialog.close === "function") {
      dialog.close();
      return;
    }

    const closeButton = document.querySelector(
      "[data-nocturne-back]"
    );

    if (closeButton) {
      closeButton.click();
      return;
    }

    const target = document.activeElement;

    if (target instanceof HTMLElement) target.blur();
  }

  function isTyping() {
    const el = document.activeElement;

    return !!el && (
      el.matches("input, textarea, select") ||
      el.isContentEditable
    );
  }

  /* =====================================================
     KEYBOARD ENGINE
     ===================================================== */

  if (CONFIG.keyboardEnabled) {
    document.addEventListener("keydown", event => {
      if (
        event.altKey ||
        event.ctrlKey ||
        event.metaKey ||
        event.repeat
      ) return;

      if (isTyping() && event.key !== "Escape") return;

      const navigation = {
        ArrowDown: "next",
        ArrowRight: "next",
        ArrowUp: "previous",
        ArrowLeft: "previous"
      };

      if (navigation[event.key]) {
        event.preventDefault();

        move(navigation[event.key]);

        setStatus("KEYBOARD");

        return;
      }

      if (event.key === "Tab") {
        const controls = getControls();

        const index = controls.indexOf(document.activeElement);

        activeIndex = index >= 0
          ? index + (event.shiftKey ? -1 : 1)
          : 0;

        document.querySelectorAll(".nocturne-focused")
          .forEach(el => el.classList.remove("nocturne-focused"));

        setStatus("KEYBOARD");

        return;
      }

      if (event.key === "Enter" || event.key === " ") {
        const target = document.activeElement;

        if (
          target &&
          target !== document.body &&
          !target.matches("input, textarea, select")
        ) {
          event.preventDefault();
          activate();
        }
      }

      if (event.key === "Escape") {
        event.preventDefault();
        back();
      }
    });
  }

  /* =====================================================
     GAMEPAD ENGINE
     ===================================================== */

  let gamepadIndex = null;
  let gamepadFrame = 0;
  let previousButtons = [];
  let lastMove = 0;
  let previousDirection = "";

  function buttonPressed(buttons, index) {
    return !!buttons[index]?.pressed;
  }

  function justPressed(buttons, index) {
    return (
      buttonPressed(buttons, index) &&
      !previousButtons[index]
    );
  }

  function processGamepad() {
    gamepadFrame = 0;

    if (!CONFIG.gamepadEnabled) return;

    const pads = navigator.getGamepads?.();

    if (!pads) return;

    const pad = gamepadIndex !== null
      ? pads[gamepadIndex]
      : [...pads].find(Boolean);

    if (!pad) return;

    const buttons = pad.buttons;
    const axes = pad.axes;

    const now = performance.now();

    let direction = "";

    // D-PAD
    if (
      buttonPressed(buttons, 12) ||
      buttonPressed(buttons, 14)
    ) {
      direction = "previous";
    }

    if (
      buttonPressed(buttons, 13) ||
      buttonPressed(buttons, 15)
    ) {
      direction = "next";
    }

    // ANALOG STICK
    const horizontal = axes[0] || 0;
    const vertical = axes[1] || 0;

    if (Math.abs(vertical) > CONFIG.analogThreshold) {
      direction = vertical > 0 ? "next" : "previous";
    }

    if (Math.abs(horizontal) > CONFIG.analogThreshold) {
      direction = horizontal > 0 ? "next" : "previous";
    }

    // NAVIGATION COOLDOWN
    if (
      direction &&
      now - lastMove > CONFIG.navigationDelay &&
      (
        direction !== previousDirection ||
        now - lastMove > 400
      )
    ) {
      move(direction);
      lastMove = now;
    }

    if (!direction) previousDirection = "";

    if (direction) previousDirection = direction;

    // CROSS / A = SELECT
    if (justPressed(buttons, 0)) {
      activate();
    }

    // CIRCLE / B = BACK
    if (justPressed(buttons, 1)) {
      back();
    }

    // TRIANGLE / Y = HOME FOCUS
    if (justPressed(buttons, 3)) {
      const controls = getControls();

      if (controls.length) focusControl(0);
    }

    // START / MENU
    if (justPressed(buttons, 9)) {
      const menu = document.querySelector(
        "[data-nocturne-menu]"
      );

      if (menu) menu.click();
    }

    previousButtons = buttons.map(b => !!b.pressed);

    setStatus(
      `GAMEPAD | ${pad.id.slice(0, 32)}`
    );

    gamepadFrame = requestAnimationFrame(processGamepad);
  }

  function startGamepad(index) {
    gamepadIndex = index;

    previousButtons = [];
    previousDirection = "";
    lastMove = 0;

    if (gamepadFrame) {
      cancelAnimationFrame(gamepadFrame);
      gamepadFrame = 0;
    }

    setStatus("GAMEPAD CONNECTED");

    processGamepad();
  }

  function stopGamepad(index) {
    if (gamepadIndex !== index) return;

    gamepadIndex = null;

    if (gamepadFrame) {
      cancelAnimationFrame(gamepadFrame);
      gamepadFrame = 0;
    }

    previousButtons = [];

    setStatus("KEYBOARD");
  }

  window.addEventListener("gamepadconnected", event => {
    startGamepad(event.gamepad.index);
  });

  window.addEventListener("gamepaddisconnected", event => {
    stopGamepad(event.gamepad.index);
  });

  // Detect previously connected controllers
  function detectGamepads() {
    if (!navigator.getGamepads) return;

    const pads = navigator.getGamepads();

    for (const pad of pads) {
      if (pad && gamepadIndex === null) {
        startGamepad(pad.index);
        break;
      }
    }
  }

  detectGamepads();

  /* =====================================================
     PUBLIC API
     ===================================================== */

  window.NOCTURNE_DEITY = {
    version: "3.1",

    move,
    focusControl,
    activate,
    back,

    getControls,

    getGamepad() {
      return gamepadIndex === null
        ? null
        : navigator.getGamepads?.()[gamepadIndex] || null;
    },

    settings: CONFIG,

    setEffects(enabled) {
      CONFIG.visualEffects = !!enabled;

      orbit.classList.toggle(
        "deity-paused",
        !enabled
      );
    },

    setKeyboard(enabled) {
      CONFIG.keyboardEnabled = !!enabled;
    },

    setGamepad(enabled) {
      CONFIG.gamepadEnabled = !!enabled;

      if (!enabled && gamepadFrame) {
        cancelAnimationFrame(gamepadFrame);
        gamepadFrame = 0;
      }

      if (enabled && gamepadIndex !== null) {
        processGamepad();
      }
    }
  };

  setStatus("SYSTEM READY");

  console.log(
    "%c NOCTURNE DEITY CORE 3.1 RED ONLINE ",
    "background:#12070b;color:#ff6478;padding:8px;font-weight:bold;"
  );

})();
