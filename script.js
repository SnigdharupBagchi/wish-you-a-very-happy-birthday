(function () {
  "use strict";

  const CFG = window.BIRTHDAY_CONFIG || {};
  const pages = Array.isArray(CFG.pages) && CFG.pages.length > 0
    ? CFG.pages
    : [
        { photo: "", caption: "Memory 01", writing: "", date: "" },
        { photo: "", caption: "Memory 02", writing: "", date: "" },
      ];

  // DOM References
  const floatingLayer = document.getElementById("floating-layer");
  const bottomSunflowers = document.getElementById("bottom-sunflowers");
  const audioToggleBtn = document.getElementById("audio-toggle");
  const audioLabel = document.getElementById("audio-label");

  const musicGate = document.getElementById("music-gate");
  const gateCard = musicGate.querySelector(".gate-card");
  const gateKicker = document.getElementById("gate-kicker");
  const gateQuestion = document.getElementById("gate-question");
  const gateSubtext = document.getElementById("gate-subtext");
  const gateButtons = document.getElementById("gate-buttons");

  const cardStage = document.getElementById("card-stage");
  const bookEl = document.getElementById("book");
  const prevPageBtn = document.getElementById("prev-page-btn");
  const nextPageBtn = document.getElementById("next-page-btn");
  const pageIndicator = document.getElementById("page-indicator");

  const letterModal = document.getElementById("letter-modal");
  const letterModalTitle = document.getElementById("letter-modal-title");
  const letterModalBody = document.getElementById("letter-modal-body");
  const letterModalClose = document.getElementById("letter-modal-close");

  const finaleStage = document.getElementById("finale-stage");
  const burstSparkles = document.getElementById("burst-sparkles");
  const finaleHeading = document.getElementById("finale-heading");
  const finaleMessage = document.getElementById("finale-message");
  const finaleSignature = document.getElementById("finale-signature");
  const finaleContinueBtn = document.getElementById("finale-continue-btn");

  const blackStage = document.getElementById("black-stage");
  const blackTitle = document.getElementById("black-title");
  const blackPrompt = document.getElementById("black-prompt");
  const repeatBtn = document.getElementById("repeat-btn");
  const repeatBtnText = document.getElementById("repeat-btn-text");

  // =========================================================================
  // 1. Animated Background: Sunflowers, Roses & Floating Hearts
  // =========================================================================
  function createSunflowerSvg(size) {
    let petals = "";
    for (let i = 0; i < 14; i++) {
      petals += `<ellipse cx="30" cy="10" rx="4.2" ry="11.5" fill="#ffc933" transform="rotate(${(i * 360) / 14} 30 30)" />`;
    }
    return `
      <svg width="${size}" height="${size}" viewBox="0 0 60 60" aria-hidden="true">
        ${petals}
        <circle cx="30" cy="30" r="10.8" fill="#4f290d" stroke="#e08900" stroke-width="1.6" />
        <circle cx="27" cy="27" r="1.4" fill="#9c612b" />
        <circle cx="33" cy="28" r="1.3" fill="#9c612b" />
        <circle cx="30" cy="33" r="1.4" fill="#9c612b" />
      </svg>`;
  }

  function createStemmedSunflowerSvg(width, height, curveDir, uid) {
    let petalsBack = "";
    let petalsFront = "";
    for (let i = 0; i < 16; i++) {
      const deg = (i * 360) / 16;
      petalsBack += `<ellipse cx="100" cy="40" rx="9" ry="30" fill="#e89a0c" transform="rotate(${deg + 11.25} 100 78)" />`;
      petalsFront += `<ellipse cx="100" cy="38" rx="9.5" ry="31" fill="#ffd23f" transform="rotate(${deg} 100 78)" />`;
    }
    const cxCtrl = curveDir > 0 ? 118 : 82;
    const leaf1 =
      curveDir > 0
        ? "M104,195 C144,175 162,198 136,220 C118,230 105,214 104,195 Z"
        : "M96,195 C56,175 38,198 64,220 C82,230 95,214 96,195 Z";
    const leaf2 =
      curveDir > 0
        ? "M98,246 C58,228 42,250 68,270 C85,280 96,264 98,246 Z"
        : "M102,246 C142,228 158,250 132,270 C115,280 104,264 102,246 Z";

    return `
      <svg width="${width}" height="${height}" viewBox="0 0 200 320" aria-hidden="true">
        <defs>
          <linearGradient id="stemG-${uid}" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#69a84f" />
            <stop offset="100%" stop-color="#2c5d26" />
          </linearGradient>
          <radialGradient id="headCenter-${uid}" cx="42%" cy="38%" r="60%">
            <stop offset="0%" stop-color="#764416" />
            <stop offset="62%" stop-color="#452208" />
            <stop offset="100%" stop-color="#241002" />
          </radialGradient>
        </defs>
        <!-- Curved Stem Rising from Bottom -->
        <path
          d="M100,320 Q${cxCtrl},210 100,88"
          fill="none"
          stroke="url(#stemG-${uid})"
          stroke-width="9.5"
          stroke-linecap="round"
        />
        <!-- Leaves -->
        <path d="${leaf1}" fill="#4d8f3c" stroke="#2d5f24" stroke-width="1.5" />
        <path d="${leaf2}" fill="#5aa146" stroke="#2d5f24" stroke-width="1.5" />
        <!-- Large Sunflower Head -->
        <g>
          ${petalsBack}
          ${petalsFront}
          <circle cx="100" cy="78" r="27" fill="url(#headCenter-${uid})" stroke="#d17b04" stroke-width="2.5" />
          <g fill="#9e6224" opacity="0.78">
            <circle cx="91" cy="70" r="2.1" /><circle cx="108" cy="69" r="2.1" /><circle cx="100" cy="63" r="1.9" />
            <circle cx="86" cy="80" r="2" /><circle cx="114" cy="81" r="2" /><circle cx="100" cy="78" r="2.4" />
            <circle cx="93" cy="90" r="2.1" /><circle cx="107" cy="90" r="2.1" /><circle cx="100" cy="95" r="1.8" />
          </g>
        </g>
      </svg>`;
  }

  function createRoseSvg(size, variant) {
    const outer = variant ? "#d91f50" : "#eb5b82";
    const mid = variant ? "#f24c78" : "#f78aa7";
    const inner = variant ? "#ff9bb4" : "#ffd0dd";
    const core = variant ? "#8f0f33" : "#b82952";
    return `
      <svg width="${size}" height="${size}" viewBox="0 0 70 70" aria-hidden="true">
        <path d="M21,42 C11,51 14,59 24,54 C29,51 31,44 21,42 Z" fill="#3a7d3b" />
        <path d="M49,42 C59,51 56,59 46,54 C41,51 39,44 49,42 Z" fill="#4a934b" />
        <circle cx="35" cy="32" r="20" fill="${outer}" />
        <circle cx="27" cy="31" r="14" fill="${mid}" />
        <circle cx="43" cy="31" r="14" fill="${mid}" />
        <circle cx="35" cy="24" r="13" fill="${mid}" />
        <path d="M24,28 C27,15 43,15 46,28 C46,40 24,41 24,28 Z" fill="${inner}" />
        <path d="M29,28 C33,21 40,24 37,31 C34,35 29,32 29,28 Z" fill="${core}" />
      </svg>`;
  }

  function createHeartSvg(size, tint) {
    const color = tint ? "#ff5c8a" : "#ff94b2";
    return `
      <svg width="${size}" height="${size}" viewBox="0 0 40 40" aria-hidden="true">
        <path
          d="M20 34s-12-7.6-14.6-15.2C3.3 12.6 7.4 7 13.2 7c3.1 0 5.5 1.8 6.8 4 1.3-2.2 3.7-4 6.8-4 5.8 0 9.9 5.6 7.8 11.8C32 26.4 20 34 20 34z"
          fill="${color}"
        />
      </svg>`;
  }

  function spawnBottomSunflowers() {
    if (!bottomSunflowers) return;
    bottomSunflowers.innerHTML = "";
    const stems = [
      { left: "-2%", width: 185, height: 295, dir: 1, delay: "0.05s", sway: "4.6s", deg: "3.5deg", opacity: 0.9 },
      { left: "10%", width: 150, height: 235, dir: -1, delay: "0.22s", sway: "5.2s", deg: "4.2deg", opacity: 0.82 },
      { left: "23%", width: 132, height: 195, dir: 1, delay: "0.38s", sway: "4.8s", deg: "3.2deg", opacity: 0.72 },
      { left: "46%", width: 125, height: 180, dir: -1, delay: "0.45s", sway: "5.5s", deg: "2.8deg", opacity: 0.65 },
      { left: "69%", width: 138, height: 205, dir: 1, delay: "0.32s", sway: "4.9s", deg: "3.6deg", opacity: 0.74 },
      { left: "80%", width: 160, height: 255, dir: -1, delay: "0.18s", sway: "5.1s", deg: "4deg", opacity: 0.85 },
      { left: "90%", width: 190, height: 305, dir: -1, delay: "0.08s", sway: "4.4s", deg: "3.4deg", opacity: 0.92 },
    ];

    stems.forEach((cfg, idx) => {
      const wrap = document.createElement("div");
      wrap.className = "stemmed-sunflower";
      wrap.style.left = cfg.left;
      wrap.style.animationDelay = cfg.delay;
      wrap.style.setProperty("--stem-opacity", String(cfg.opacity));

      const sway = document.createElement("div");
      sway.className = "stemmed-sunflower-sway";
      sway.style.animationDuration = cfg.sway;
      sway.style.setProperty("--sway-deg", cfg.deg);
      sway.innerHTML = createStemmedSunflowerSvg(cfg.width, cfg.height, cfg.dir, idx);

      wrap.appendChild(sway);
      bottomSunflowers.appendChild(wrap);
    });
  }

  function spawnFloatingGarden() {
    floatingLayer.innerHTML = "";
    const totalItems = 24;
    for (let i = 0; i < totalItems; i++) {
      const wrapper = document.createElement("div");
      wrapper.className = "float-item";

      const inner = document.createElement("span");
      inner.className = "float-item-inner";

      // Larger roses & sunflowers + floating hearts
      const kind = i % 5; // 0,2 -> Rose (bigger), 1 -> Sunflower, 3,4 -> Heart
      if (kind === 0 || kind === 2) {
        const roseSize = 64 + (i % 4) * 9;
        inner.innerHTML = createRoseSvg(roseSize, i % 2 === 0);
      } else if (kind === 1) {
        const sunSize = 54 + (i % 3) * 8;
        inner.innerHTML = createSunflowerSvg(sunSize);
      } else {
        const heartSize = 26 + (i % 4) * 5;
        inner.innerHTML = createHeartSvg(heartSize, i % 2 === 0);
      }

      const leftPct = (i * 4.15 + (i % 3) * 2.1) % 95;
      const duration = 14 + (i % 7) * 2.3;
      const delay = -((i * 2.1) % duration);
      const swayDur = 3.2 + (i % 4) * 0.9;
      const opacity = kind >= 3 ? 0.58 + (i % 3) * 0.1 : 0.68 + (i % 3) * 0.08;
      const spinEnd = (i % 2 === 0 ? 1 : -1) * (16 + (i % 4) * 9);

      wrapper.style.left = `${leftPct}%`;
      wrapper.style.animationDuration = `${duration}s`;
      wrapper.style.animationDelay = `${delay}s`;
      wrapper.style.setProperty("--item-opacity", String(opacity));
      wrapper.style.setProperty("--spin-end", `${spinEnd}deg`);
      inner.style.animationDuration = `${swayDur}s`;

      wrapper.appendChild(inner);
      floatingLayer.appendChild(wrapper);
    }
  }

  // =========================================================================
  // 2. Audio Controller ("Falak Tak" MP3 from Lyrics Start + Synth Chorus)
  // =========================================================================
  const BirthdayAudio = (function () {
    let htmlAudio = null;
    let audioCtx = null;
    let synthTimer = null;
    let isPlaying = false;
    let usingSynth = false;
    let noteIndex = 0;
    const songTitle = (CFG.musicTitle && String(CFG.musicTitle).trim()) || "Falak Tak";
    const startOffset =
      typeof CFG.musicStartTime === "number" && CFG.musicStartTime >= 0
        ? CFG.musicStartTime
        : 52;

    // "Falak Tak Chal Saath Mere" vocal chorus melody starting right from the lyrics
    // [noteFreqHz, beats, optionalChordFreqs]
    const melody = [
      // "Falak tak chal saath mere"
      [440.0, 0.75, [220.0, 261.63, 329.63]],
      [440.0, 0.75],
      [392.0, 0.5],
      [440.0, 1.0],
      [440.0, 0.75],
      [587.33, 1.0, [293.66, 349.23, 440.0]],
      [440.0, 0.5],
      [392.0, 0.5],
      [440.0, 0.75],
      [523.25, 1.75],

      // "Falak tak chal saath chal"
      [440.0, 0.75, [196.0, 246.94, 293.66]],
      [440.0, 0.75],
      [392.0, 0.5],
      [440.0, 1.0],
      [440.0, 0.75],
      [587.33, 1.0],
      [440.0, 0.75],
      [392.0, 1.75],

      // "Yeh baadal ki chaadar..."
      [523.25, 0.75, [174.61, 220.0, 261.63]],
      [587.33, 0.75],
      [698.46, 0.75],
      [783.99, 0.75],
      [659.25, 1.0],
      [523.25, 1.75, [130.81, 196.0, 261.63]],
    ];

    function playChordPad(chordFreqs, durSec) {
      if (!audioCtx || audioCtx.state !== "running" || !chordFreqs) return;
      const now = audioCtx.currentTime;
      chordFreqs.forEach((f) => {
        const osc = audioCtx.createOscillator();
        const g = audioCtx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(f, now);
        g.gain.setValueAtTime(0.0001, now);
        g.gain.exponentialRampToValueAtTime(0.032, now + 0.15);
        g.gain.exponentialRampToValueAtTime(0.0001, now + durSec);
        osc.connect(g);
        g.connect(audioCtx.destination);
        osc.start(now);
        osc.stop(now + durSec + 0.05);
      });
    }

    function playBellNote(freq, durSec) {
      if (!audioCtx || audioCtx.state !== "running") return;
      const now = audioCtx.currentTime;

      const osc1 = audioCtx.createOscillator();
      const osc2 = audioCtx.createOscillator();
      const gain = audioCtx.createGain();

      osc1.type = "sine";
      osc1.frequency.setValueAtTime(freq, now);
      osc2.type = "triangle";
      osc2.frequency.setValueAtTime(freq * 2, now);

      const osc2Gain = audioCtx.createGain();
      osc2Gain.gain.setValueAtTime(0.11, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.13, now + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + Math.max(durSec * 1.25, 0.5));

      osc1.connect(gain);
      osc2.connect(osc2Gain);
      osc2Gain.connect(gain);
      gain.connect(audioCtx.destination);

      osc1.start(now);
      osc2.start(now);
      osc1.stop(now + Math.max(durSec * 1.3, 0.55));
      osc2.stop(now + Math.max(durSec * 1.3, 0.55));
    }

    function scheduleNextNote() {
      if (!isPlaying || !usingSynth) return;
      const entry = melody[noteIndex % melody.length];
      const freq = entry[0];
      const beats = entry[1];
      const chord = entry[2];
      const beatMs = 430;
      const durMs = beats * beatMs;

      if (chord) {
        playChordPad(chord, 2.4);
      }
      playBellNote(freq, durMs / 1000);
      noteIndex = (noteIndex + 1) % melody.length;
      const extraPause = noteIndex === 0 ? 900 : 0;
      synthTimer = window.setTimeout(scheduleNextNote, durMs + extraPause);
    }

    function startSynth() {
      const AudioContextCtor = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextCtor) return;
      if (!audioCtx) {
        audioCtx = new AudioContextCtor();
      }
      if (audioCtx.state === "suspended") {
        audioCtx.resume();
      }
      usingSynth = true;
      isPlaying = true;
      window.clearTimeout(synthTimer);
      scheduleNextNote();
      updateUi();
    }

    const preloadedSrc = CFG.musicSrc && String(CFG.musicSrc).trim();
    if (preloadedSrc) {
      htmlAudio = new Audio(preloadedSrc);
      htmlAudio.preload = "auto";
      htmlAudio.volume = 0.78;
      htmlAudio.addEventListener("ended", () => {
        if (!htmlAudio || !isPlaying) return;
        htmlAudio.currentTime =
          startOffset > 0 && htmlAudio.duration > startOffset ? startOffset : 0;
        htmlAudio.play().catch(() => {});
      });
      htmlAudio.addEventListener("error", () => {
        htmlAudio = null;
      });
    }

    function start() {
      window.clearTimeout(synthTimer);
      usingSynth = false;
      const src = CFG.musicSrc && String(CFG.musicSrc).trim();
      if (src) {
        if (!htmlAudio) {
          htmlAudio = new Audio(src);
          htmlAudio.preload = "auto";
          htmlAudio.addEventListener("ended", () => {
            if (!htmlAudio || !isPlaying) return;
            htmlAudio.currentTime =
              startOffset > 0 && htmlAudio.duration > startOffset ? startOffset : 0;
            htmlAudio.play().catch(() => {});
          });
          htmlAudio.addEventListener("error", () => {
            if (htmlAudio) {
              htmlAudio = null;
              startSynth();
            }
          });
        }

        isPlaying = true;
        updateUi();

        const applyStartOffset = () => {
          if (!htmlAudio) return;
          if (startOffset > 0 && isFinite(htmlAudio.duration) && htmlAudio.duration > startOffset) {
            htmlAudio.currentTime = startOffset;
          }
        };

        if (htmlAudio.readyState >= 1) {
          applyStartOffset();
          htmlAudio.volume = 0.78;
        } else {
          htmlAudio.volume = 0;
          htmlAudio.addEventListener(
            "loadedmetadata",
            () => {
              applyStartOffset();
              window.setTimeout(() => {
                if (htmlAudio) htmlAudio.volume = 0.78;
              }, 120);
            },
            { once: true }
          );
          window.setTimeout(() => {
            if (htmlAudio) htmlAudio.volume = 0.78;
          }, 800);
        }

        const playPromise = htmlAudio.play();
        if (playPromise && typeof playPromise.catch === "function") {
          playPromise.catch(() => {
            htmlAudio = null;
            startSynth();
          });
        }
      } else {
        startSynth();
      }
    }

    function toggle() {
      pausedByVideo = false;
      if (!isPlaying) {
        if (htmlAudio) {
          htmlAudio.play().catch(() => startSynth());
          isPlaying = true;
        } else {
          startSynth();
        }
      } else {
        isPlaying = false;
        if (htmlAudio) {
          htmlAudio.pause();
        }
        window.clearTimeout(synthTimer);
      }
      updateUi();
    }

    function stop() {
      pausedByVideo = false;
      isPlaying = false;
      window.clearTimeout(synthTimer);
      if (htmlAudio) {
        htmlAudio.pause();
        if (startOffset > 0 && isFinite(htmlAudio.duration) && htmlAudio.duration > startOffset) {
          htmlAudio.currentTime = startOffset;
        } else {
          htmlAudio.currentTime = 0;
        }
      }
      updateUi();
    }

    function updateUi() {
      if (isPlaying) {
        audioToggleBtn.classList.remove("is-paused");
        audioLabel.textContent = `${songTitle} Playing`;
      } else {
        audioToggleBtn.classList.add("is-paused");
        audioLabel.textContent = `${songTitle} Paused`;
      }
    }

    let pausedByVideo = false;

    function pauseForVideo() {
      if (!isPlaying) return;
      pausedByVideo = true;
      isPlaying = false;
      if (htmlAudio) {
        htmlAudio.pause();
      }
      window.clearTimeout(synthTimer);
      updateUi();
    }

    function resumeAfterVideo() {
      if (!pausedByVideo) return;
      pausedByVideo = false;
      if (htmlAudio) {
        htmlAudio.play().catch(() => startSynth());
        isPlaying = true;
      } else {
        startSynth();
      }
      updateUi();
    }

    return { start, toggle, stop, pauseForVideo, resumeAfterVideo };
  })();

  audioToggleBtn.addEventListener("click", () => {
    BirthdayAudio.toggle();
  });

  // =========================================================================
  // 3. Stage 1: Music Prompt Gate ("Do you want music?" -> "please sune ne")
  // =========================================================================
  function renderInitialGate() {
    gateKicker.textContent = "Before we begin...";
    gateQuestion.textContent = "Do you want music?";
    gateSubtext.textContent = "Mana mat karna.. sunle";
    gateButtons.innerHTML = `
      <button id="btn-yes" class="btn btn-primary" type="button">Yes</button>
      <button id="btn-no" class="btn btn-secondary" type="button">No</button>
    `;

    document.getElementById("btn-yes").addEventListener("click", enterCardWithMusic);
    document.getElementById("btn-no").addEventListener("click", showPleaseSuneNe);
  }

  function showPleaseSuneNe() {
    gateCard.classList.remove("nudge");
    void gateCard.offsetWidth; // trigger reflow for nudge animation
    gateCard.classList.add("nudge");

    gateKicker.textContent = "Pretty please?";
    gateQuestion.textContent = "please sune ne";
    gateSubtext.textContent = "please shune ne maa :)";
    gateButtons.innerHTML = `
      <button id="btn-yes-2" class="btn btn-primary" type="button">Yes</button>
      <button id="btn-shune-ne" class="btn btn-sweet" type="button">please shune ne</button>
    `;

    document.getElementById("btn-yes-2").addEventListener("click", enterCardWithMusic);
    document.getElementById("btn-shune-ne").addEventListener("click", enterCardWithMusic);
  }

  function enterCardWithMusic() {
    BirthdayAudio.start();
    audioToggleBtn.classList.remove("hidden");
    switchStage(musicGate, cardStage);
  }

  // =========================================================================
  // 4. Interactive 3D Flipbook Birthday Card
  // =========================================================================
  let currentStep = 0; // 0 = closed front cover, 1..pages.length = spreads, pages.length + 1 = closed back cover
  const totalLeaves = pages.length + 1;
  let leafElements = [];
  let isTransitioningToFinale = false;
  let finaleTimer = null;

  function createCoverSvg() {
    return `
      <svg class="cover-floral-icon" viewBox="0 0 100 100" aria-hidden="true">
        <g transform="translate(36, 42)">
          <ellipse cx="0" cy="-19" rx="4.5" ry="11" fill="#ffd166" transform="rotate(0)" />
          <ellipse cx="0" cy="-19" rx="4.5" ry="11" fill="#ffd166" transform="rotate(36)" />
          <ellipse cx="0" cy="-19" rx="4.5" ry="11" fill="#ffd166" transform="rotate(72)" />
          <ellipse cx="0" cy="-19" rx="4.5" ry="11" fill="#ffd166" transform="rotate(108)" />
          <ellipse cx="0" cy="-19" rx="4.5" ry="11" fill="#ffd166" transform="rotate(144)" />
          <ellipse cx="0" cy="-19" rx="4.5" ry="11" fill="#ffd166" transform="rotate(180)" />
          <ellipse cx="0" cy="-19" rx="4.5" ry="11" fill="#ffd166" transform="rotate(216)" />
          <ellipse cx="0" cy="-19" rx="4.5" ry="11" fill="#ffd166" transform="rotate(252)" />
          <ellipse cx="0" cy="-19" rx="4.5" ry="11" fill="#ffd166" transform="rotate(288)" />
          <ellipse cx="0" cy="-19" rx="4.5" ry="11" fill="#ffd166" transform="rotate(324)" />
          <circle cx="0" cy="0" r="10.5" fill="#4f290d" stroke="#f4a21c" stroke-width="1.5" />
        </g>
        <g transform="translate(65, 58)">
          <circle cx="0" cy="0" r="15" fill="#d91e4e" />
          <circle cx="-5" cy="-2" r="9" fill="#f24c78" />
          <circle cx="5" cy="-2" r="9" fill="#f24c78" />
          <path d="M-7,-3 C-5,-11 6,-11 7,-3 C7,5 -6,6 -7,-3 Z" fill="#ff94b0" />
        </g>
      </svg>`;
  }

  function createFrontCoverFace() {
    const coverCfg = CFG.cover || {};
    const div = document.createElement("div");
    div.className = "leaf-face leaf-front cover-front";
    div.innerHTML = `
      <div class="cover-frame">
        <span class="cover-badge">${escapeHtml(coverCfg.badge || "For Someone Special")}</span>
        ${createCoverSvg()}
        <h2 class="cover-title">${escapeHtml(coverCfg.title || "Happy Birthday")}</h2>
        <p class="cover-subtitle">${escapeHtml(coverCfg.subtitle || "Tap or click to open")}</p>
      </div>
    `;
    return div;
  }

  function createBackCoverFace() {
    const backCfg = CFG.backCover || {};
    const div = document.createElement("div");
    div.className = "leaf-face leaf-back cover-back";
    div.innerHTML = `
      <div class="cover-frame">
        <p class="back-cover-note">${escapeHtml(backCfg.note || "Made with love, sunflowers & roses")}</p>
      </div>
    `;
    return div;
  }

  function createPhotoFace(pageData, index) {
    if (pageData.blankLeft) {
      const div = document.createElement("div");
      div.className = "leaf-face leaf-back blank-left-page";
      if (pageData.leftOrnament) {
        const card = document.createElement("div");
        card.className = "blank-left-ornate";
        card.innerHTML = `
          <svg class="blank-left-ornate-svg" viewBox="0 0 120 96" aria-hidden="true">
            <g transform="translate(42, 46)">
              <ellipse cx="0" cy="-21" rx="5" ry="12" fill="#f7b731" transform="rotate(0)" />
              <ellipse cx="0" cy="-21" rx="5" ry="12" fill="#f7b731" transform="rotate(36)" />
              <ellipse cx="0" cy="-21" rx="5" ry="12" fill="#f7b731" transform="rotate(72)" />
              <ellipse cx="0" cy="-21" rx="5" ry="12" fill="#f7b731" transform="rotate(108)" />
              <ellipse cx="0" cy="-21" rx="5" ry="12" fill="#f7b731" transform="rotate(144)" />
              <ellipse cx="0" cy="-21" rx="5" ry="12" fill="#f7b731" transform="rotate(180)" />
              <ellipse cx="0" cy="-21" rx="5" ry="12" fill="#f7b731" transform="rotate(216)" />
              <ellipse cx="0" cy="-21" rx="5" ry="12" fill="#f7b731" transform="rotate(252)" />
              <ellipse cx="0" cy="-21" rx="5" ry="12" fill="#f7b731" transform="rotate(288)" />
              <ellipse cx="0" cy="-21" rx="5" ry="12" fill="#f7b731" transform="rotate(324)" />
              <circle cx="0" cy="0" r="11" fill="#522a0e" stroke="#e08900" stroke-width="1.5" />
            </g>
            <g transform="translate(78, 56)">
              <circle cx="0" cy="0" r="16" fill="#d91f50" />
              <circle cx="-5" cy="-2" r="10" fill="#f24c78" />
              <circle cx="5" cy="-2" r="10" fill="#f24c78" />
              <path d="M-8,-3 C-5,-12 6,-12 8,-3 C8,6 -7,7 -8,-3 Z" fill="#ff9bb4" />
            </g>
            <path d="M60 22s-6-4-7.2-7.8c-1-3.1 1.1-5.8 4-5.8 1.5 0 2.7.9 3.2 2 .5-1.1 1.7-2 3.2-2 2.9 0 5 2.7 4 5.8C66 18 60 22 60 22z" fill="#e63963" />
          </svg>
          <p class="blank-left-ornate-title">${escapeHtml(pageData.leftNote || "Happy Birthday")}</p>
          <span class="blank-left-ornate-divider" aria-hidden="true"></span>
          <span class="blank-left-ornate-sub">With all my warmth &amp; smiles</span>
        `;
        div.appendChild(card);
      } else if (pageData.leftNote) {
        const p = document.createElement("p");
        p.className = "blank-left-note";
        p.textContent = pageData.leftNote;
        div.appendChild(p);
      }
      const pageNum = document.createElement("span");
      pageNum.className = "page-number";
      pageNum.textContent = `${index * 2 + 1}`;
      div.appendChild(pageNum);
      return div;
    }

    if (pageData.fullSpread) {
      const div = document.createElement("div");
      div.className = "leaf-face leaf-back blank-left-page";
      return div;
    }

    const div = document.createElement("div");
    div.className = "leaf-face leaf-back photo-page";

    const frame = document.createElement("div");
    frame.className = "polaroid-frame";

    const slot = document.createElement("div");
    slot.className = "photo-slot";

    const placeholder = document.createElement("div");
    placeholder.className = "photo-placeholder";
    placeholder.innerHTML = `
      <svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <rect x="6" y="10" width="52" height="44" rx="6" stroke="#b97b74" stroke-width="2.2" fill="rgba(255,255,255,0.55)" />
        <circle cx="23" cy="25" r="5" fill="#f7b267" />
        <path d="M10 47 L26 32 L37 42 L45 35 L54 47 Z" fill="#e58ca1" opacity="0.75" />
      </svg>
      <span>Photo ${index + 1}</span>
      <small>Add ${escapeHtml(pageData.photo || `assets/photos/photo${index + 1}.jpg`)}</small>
    `;
    slot.appendChild(placeholder);

    if (pageData.video) {
      const video = document.createElement("video");
      video.src = pageData.video;
      video.controls = true;
      video.playsInline = true;
      video.preload = "metadata";
      video.dataset.pageIndex = String(index);

      // Keep video controls clickable without flipping the card page
      ["click", "pointerdown", "touchstart"].forEach((evtName) => {
        video.addEventListener(evtName, (e) => e.stopPropagation());
      });

      video.addEventListener("loadedmetadata", () => {
        placeholder.style.display = "none";
      });
      video.addEventListener("loadeddata", () => {
        placeholder.style.display = "none";
      });
      video.addEventListener("play", () => {
        BirthdayAudio.pauseForVideo();
      });
      video.addEventListener("pause", () => {
        BirthdayAudio.resumeAfterVideo();
      });
      video.addEventListener("ended", () => {
        BirthdayAudio.resumeAfterVideo();
      });
      video.addEventListener("error", () => {
        video.remove();
      });

      slot.appendChild(video);
    } else if (pageData.photo) {
      const img = document.createElement("img");
      img.alt = pageData.caption || `Birthday memory ${index + 1}`;
      img.src = pageData.photo;
      img.addEventListener("load", () => {
        placeholder.style.display = "none";
      });
      img.addEventListener("error", () => {
        img.remove();
      });
      slot.appendChild(img);
    }

    const caption = document.createElement("div");
    caption.className = "photo-caption";
    caption.textContent = pageData.caption || `Memory 0${index + 1}`;

    const pageNum = document.createElement("span");
    pageNum.className = "page-number";
    pageNum.textContent = `${index * 2 + 1}`;

    frame.appendChild(slot);
    frame.appendChild(caption);
    div.appendChild(frame);
    div.appendChild(pageNum);
    return div;
  }

  function createWritingFace(pageData, index) {
    const div = document.createElement("div");
    div.className = "leaf-face leaf-front writing-page";

    if (pageData.fullSpread) {
      return div;
    }

    const text = pageData.writing || "";
    const isLong = text.length > 220;

    const sheet = document.createElement("div");
    sheet.className = isLong ? "writing-sheet writing-sheet--long" : "writing-sheet";

    const header = document.createElement("div");
    header.className = "writing-header";
    const dateSpan = document.createElement("span");
    dateSpan.textContent = pageData.date || "";
    const expandBtn = document.createElement("button");
    expandBtn.type = "button";
    expandBtn.className = "expand-read-btn";
    expandBtn.innerHTML = "Full View &#x2922;";
    expandBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      openLetterModal(pageData.leftNote || pageData.caption || "For Pechi ❤️", text);
    });
    header.appendChild(dateSpan);
    header.appendChild(expandBtn);

    const body = document.createElement("div");
    body.className = isLong ? "writing-body writing-body--long" : "writing-body";
    body.textContent = text;
    body.addEventListener("click", (e) => {
      if (body.scrollHeight > body.clientHeight + 2) {
        e.stopPropagation();
      }
    });

    // Explicit touch-drag scroll handler so mobile browsers scroll smoothly inside CSS 3D layers
    let scrollTouchY = null;
    let scrollTouchX = null;
    let scrollStartTop = 0;
    let isDraggingScroll = false;

    body.addEventListener(
      "touchstart",
      (e) => {
        if (body.scrollHeight <= body.clientHeight + 2) return;
        const t = e.touches[0];
        scrollTouchY = t.clientY;
        scrollTouchX = t.clientX;
        scrollStartTop = body.scrollTop;
        isDraggingScroll = false;
      },
      { passive: true }
    );

    body.addEventListener(
      "touchmove",
      (e) => {
        if (scrollTouchY === null) return;
        if (body.scrollHeight <= body.clientHeight + 2) return;
        const t = e.touches[0];
        const dy = scrollTouchY - t.clientY;
        const dx = Math.abs(t.clientX - scrollTouchX);
        if (isDraggingScroll || (Math.abs(dy) > 4 && Math.abs(dy) >= dx)) {
          isDraggingScroll = true;
          e.preventDefault();
          e.stopPropagation();
          body.scrollTop = scrollStartTop + dy;
        }
      },
      { passive: false }
    );

    body.addEventListener(
      "touchend",
      () => {
        scrollTouchY = null;
        scrollTouchX = null;
        isDraggingScroll = false;
      },
      { passive: true }
    );

    const scrollCue = document.createElement("button");
    scrollCue.type = "button";
    scrollCue.className = "scroll-cue";
    scrollCue.innerHTML = "Scroll &darr;";

    const updateCueState = () => {
      const atBottom = body.scrollTop + body.clientHeight >= body.scrollHeight - 8;
      scrollCue.innerHTML = atBottom ? "Top &uarr;" : "Scroll &darr;";
    };

    scrollCue.addEventListener("click", (e) => {
      e.stopPropagation();
      const atBottom = body.scrollTop + body.clientHeight >= body.scrollHeight - 8;
      if (atBottom) {
        body.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        body.scrollBy({ top: 150, behavior: "smooth" });
      }
    });

    body.addEventListener("scroll", updateCueState);

    const pageNum = document.createElement("span");
    pageNum.className = "page-number";
    pageNum.textContent = `${index * 2 + 2}`;

    sheet.appendChild(header);
    sheet.appendChild(body);
    div.appendChild(sheet);
    div.appendChild(scrollCue);
    div.appendChild(pageNum);
    return div;
  }

  function openLetterModal(title, text) {
    letterModalTitle.textContent = title || "For Pechi ❤️";
    letterModalBody.textContent = text || "";
    letterModalBody.scrollTop = 0;
    letterModal.classList.add("active");
  }

  function closeLetterModal() {
    letterModal.classList.remove("active");
  }

  letterModalClose.addEventListener("click", closeLetterModal);
  letterModal.addEventListener("click", (e) => {
    if (e.target === letterModal) {
      closeLetterModal();
    }
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && letterModal.classList.contains("active")) {
      closeLetterModal();
    }
  });

  function createFullSpreadOverlay(pageData, index) {
    const overlay = document.createElement("div");
    overlay.className = "full-spread-overlay";
    overlay.dataset.pageIndex = String(index);

    const frame = document.createElement("div");
    frame.className = "full-spread-frame";

    if (pageData.video) {
      const video = document.createElement("video");
      video.src = pageData.video;
      video.controls = true;
      video.playsInline = true;
      video.preload = "metadata";
      video.dataset.pageIndex = String(index);

      ["click", "pointerdown", "touchstart"].forEach((evtName) => {
        video.addEventListener(evtName, (e) => e.stopPropagation());
      });

      video.addEventListener("play", () => BirthdayAudio.pauseForVideo());
      video.addEventListener("pause", () => BirthdayAudio.resumeAfterVideo());
      video.addEventListener("ended", () => BirthdayAudio.resumeAfterVideo());

      frame.appendChild(video);
    }

    const caption = document.createElement("div");
    caption.className = "full-spread-caption";
    caption.textContent = pageData.caption || `Memory 0${index + 1}`;
    frame.appendChild(caption);

    // Allow clicking left/right margins of the spread (outside the video) to turn pages
    overlay.addEventListener("click", (e) => {
      if (isTransitioningToFinale) return;
      const rect = overlay.getBoundingClientRect();
      if (e.clientX - rect.left < rect.width * 0.25) {
        goToStep(currentStep - 1);
      } else {
        goToStep(currentStep + 1);
      }
    });

    overlay.appendChild(frame);
    return overlay;
  }

  function buildBook() {
    bookEl.innerHTML = "";
    leafElements = [];
    currentStep = 0;
    isTransitioningToFinale = false;
    window.clearTimeout(finaleTimer);
    bookEl.classList.remove("is-closed-back", "is-closing-away");
    bookEl.classList.add("is-closed-front");

    for (let i = 0; i < totalLeaves; i++) {
      const leaf = document.createElement("div");
      leaf.className = "leaf";
      leaf.dataset.index = String(i);

      // Front face of Leaf i
      if (i === 0) {
        leaf.appendChild(createFrontCoverFace());
      } else {
        leaf.appendChild(createWritingFace(pages[i - 1], i - 1));
      }

      // Back face of Leaf i
      if (i < pages.length) {
        leaf.appendChild(createPhotoFace(pages[i], i));
      } else {
        leaf.appendChild(createBackCoverFace());
      }

      leaf.addEventListener("click", () => {
        if (isTransitioningToFinale) return;
        if (i >= currentStep) {
          goToStep(currentStep + 1);
        } else {
          goToStep(currentStep - 1);
        }
      });

      bookEl.appendChild(leaf);
      leafElements.push(leaf);
    }

    pages.forEach((pageData, idx) => {
      if (pageData.fullSpread) {
        bookEl.appendChild(createFullSpreadOverlay(pageData, idx));
      }
    });

    syncBookState(-1);
    window.requestAnimationFrame(updateScrollableFlags);
  }

  function updateScrollableFlags() {
    const pagesEls = bookEl.querySelectorAll(".writing-page");
    pagesEls.forEach((pageEl) => {
      const body = pageEl.querySelector(".writing-body");
      if (!body) return;
      const canScroll = body.scrollHeight > body.clientHeight + 2;
      pageEl.classList.toggle("is-scrollable", canScroll);
    });
  }

  window.addEventListener("resize", updateScrollableFlags);
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(updateScrollableFlags);
  }

  function syncBookState(movingLeafIndex) {
    bookEl.classList.toggle("is-closed-front", currentStep === 0);
    bookEl.classList.toggle("is-closed-back", currentStep === totalLeaves);

    leafElements.forEach((leaf, idx) => {
      const isFlipped = idx < currentStep;
      const isVisibleFace = idx === currentStep || idx === currentStep - 1;
      leaf.classList.toggle("flipped", isFlipped);
      leaf.style.pointerEvents = isVisibleFace ? "auto" : "none";

      if (idx === movingLeafIndex) {
        leaf.style.zIndex = String(totalLeaves + 10);
        window.setTimeout(() => {
          // Restore natural stack z-index after flip settles
          leaf.style.zIndex = isFlipped ? String(idx + 1) : String(totalLeaves - idx);
        }, 480);
      } else {
        leaf.style.zIndex = isFlipped ? String(idx + 1) : String(totalLeaves - idx);
      }
    });

    // Update controls & indicator
    prevPageBtn.disabled = currentStep === 0 || isTransitioningToFinale;
    nextPageBtn.disabled = currentStep === totalLeaves || isTransitioningToFinale;

    if (currentStep === 0) {
      pageIndicator.textContent = "Cover";
      nextPageBtn.innerHTML = "Open &rarr;";
    } else if (currentStep === totalLeaves) {
      pageIndicator.textContent = "Closed";
      nextPageBtn.innerHTML = "Next &rarr;";
    } else {
      pageIndicator.textContent = `Page ${currentStep} of ${pages.length}`;
      nextPageBtn.innerHTML =
        currentStep === pages.length ? "Close Card &rarr;" : "Next &rarr;";
    }
  }

  function syncPageVideos() {
    const overlays = bookEl.querySelectorAll(".full-spread-overlay");
    overlays.forEach((ov) => {
      const pageIdx = Number(ov.dataset.pageIndex);
      ov.classList.toggle("active", currentStep === pageIdx + 1);
    });

    const videos = bookEl.querySelectorAll("video");
    videos.forEach((v) => {
      const pageIdx = Number(v.dataset.pageIndex);
      if (currentStep === pageIdx + 1) {
        v.play().catch(() => {});
      } else {
        if (!v.paused) {
          v.pause();
        }
        if (v.currentTime > 0) {
          v.currentTime = 0;
        }
      }
    });
  }

  function goToStep(targetStep) {
    if (isTransitioningToFinale) return;
    closeLetterModal();
    const clamped = Math.max(0, Math.min(totalLeaves, targetStep));
    if (clamped === currentStep) return;

    const movingLeafIndex = clamped > currentStep ? currentStep : clamped;
    currentStep = clamped;
    syncBookState(movingLeafIndex);
    syncPageVideos();
    window.requestAnimationFrame(updateScrollableFlags);

    // When the user closes the card at the end, reveal the Bouquet + Dairy Milk Bubbly pop-up!
    if (currentStep === totalLeaves) {
      BirthdayAudio.resumeAfterVideo();
      isTransitioningToFinale = true;
      prevPageBtn.disabled = true;
      nextPageBtn.disabled = true;

      finaleTimer = window.setTimeout(() => {
        bookEl.classList.add("is-closing-away");
        window.setTimeout(() => {
          triggerFinaleBurst();
          switchStage(cardStage, finaleStage);
        }, 560);
      }, 950);
    }
  }

  prevPageBtn.addEventListener("click", () => goToStep(currentStep - 1));
  nextPageBtn.addEventListener("click", () => goToStep(currentStep + 1));

  // Keyboard support for turning pages
  document.addEventListener("keydown", (e) => {
    if (!cardStage.classList.contains("stage-active")) return;
    if (e.key === "ArrowRight") {
      goToStep(currentStep + 1);
    } else if (e.key === "ArrowLeft") {
      goToStep(currentStep - 1);
    }
  });

  // Touch / Pointer swipe support on the book
  let touchStartX = null;
  let touchStartY = null;
  let touchStartedInScrollable = false;

  bookEl.addEventListener("touchstart", (e) => {
    const t = e.changedTouches[0];
    touchStartX = t.clientX;
    touchStartY = t.clientY;
    const body = e.target && e.target.closest ? e.target.closest(".writing-body") : null;
    touchStartedInScrollable = Boolean(body && body.scrollHeight > body.clientHeight + 2);
  }, { passive: true });

  bookEl.addEventListener("touchend", (e) => {
    if (touchStartX === null || touchStartY === null) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - touchStartX;
    const dy = t.clientY - touchStartY;
    const inScrollable = touchStartedInScrollable;
    touchStartX = null;
    touchStartY = null;
    touchStartedInScrollable = false;

    const minX = inScrollable ? 75 : 45;
    if (Math.abs(dx) > minX && Math.abs(dx) > Math.abs(dy) * 1.6) {
      if (dx < 0) goToStep(currentStep + 1);
      else goToStep(currentStep - 1);
    }
  }, { passive: true });

  // =========================================================================
  // 5. Stage 3 & Stage 4: Finale Bouquet + Black Repeat Page
  // =========================================================================
  function populateFinaleAndReplayText() {
    const finaleCfg = CFG.finale || {};
    const replayCfg = CFG.replay || {};

    finaleHeading.textContent = finaleCfg.heading || "A Little Something For You";
    finaleMessage.textContent =
      finaleCfg.message ||
      "Sunflowers for your brightest smiles, roses for all the warmth you bring, and a Dairy Milk Bubbly just to make your day a little sweeter. Happy Birthday!";
    finaleSignature.textContent = finaleCfg.signature || "Always wishing you the best";
    finaleContinueBtn.textContent = finaleCfg.continueButtonText || "Continue";

    blackTitle.textContent = replayCfg.title || "The End";
    blackPrompt.textContent = replayCfg.prompt || "Would you like to repeat it?";
    repeatBtnText.textContent = replayCfg.buttonText || "Repeat";
  }

  function triggerFinaleBurst() {
    burstSparkles.innerHTML = "";
    const colors = ["#ffd166", "#ff5c8a", "#ffe7a3", "#9b5de5", "#ffffff"];
    for (let i = 0; i < 28; i++) {
      const dot = document.createElement("span");
      dot.className = "sparkle-dot";
      const angle = (Math.PI * 2 * i) / 28;
      const dist = 110 + (i % 4) * 48;
      dot.style.background = colors[i % colors.length];
      dot.style.setProperty("--tx", `${Math.cos(angle) * dist}px`);
      dot.style.setProperty("--ty", `${Math.sin(angle) * dist}px`);
      dot.style.animationDelay = `${(i % 5) * 0.05}s`;
      burstSparkles.appendChild(dot);
    }
  }

  finaleContinueBtn.addEventListener("click", () => {
    blackStage.classList.add("active");
    audioToggleBtn.classList.add("hidden");
  });

  repeatBtn.addEventListener("click", () => {
    BirthdayAudio.stop();
    blackStage.classList.remove("active");
    finaleStage.classList.remove("stage-active");
    cardStage.classList.remove("stage-active");
    buildBook();
    renderInitialGate();
    musicGate.classList.add("stage-active");
  });

  // =========================================================================
  // Helpers & Initialization
  // =========================================================================
  function switchStage(fromEl, toEl) {
    fromEl.classList.remove("stage-active");
    toEl.classList.add("stage-active");
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  spawnBottomSunflowers();
  spawnFloatingGarden();
  populateFinaleAndReplayText();
  buildBook();
  renderInitialGate();
})();
