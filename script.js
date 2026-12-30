(() => {
  'use strict';

  // --- Predictions (60 mixed 2027 fortunes: funny, sad, wild, roasting & kind) ---
  const PREDICTIONS = [
    'In 2027, your group chat will finally agree on a dinner spot on the first try.',
    'You will still buy iced coffee in January and complain that your hands are cold. Respect.',
    'You will find a forgotten twenty in a winter coat pocket right when you need a treat.',
    'Some nights in 2027 will feel a little quiet, and you will realize you miss a version of yourself you outgrew.',
    'At 2:14 a.m. in August, you will end up in a waffle shop with strangers who feel like main characters.',
    'A random Tuesday in April will turn into one of your favourite memories of the year.',
    'Your screen time report will humble you at least forty-two Sundays in a row.',
    'Your playlists will carry at least three road trips and zero awkward silences.',
    'You will stare at a ceiling fan in May and forgive someone who never actually said sorry.',
    'Someone you love will text you a photo that makes you laugh out loud on a quiet train.',
    'You will say "I am leaving in five minutes" while still in a towel. Again.',
    'You will nail a recipe on your first attempt and pretend it was no big deal.',
    'An impulse haircut in October will either be iconic or a hat era. No in-between.',
    'Your plants will thrive this year, even the dramatic one by the window.',
    'You are going to outgrow a room you used to beg to be invited into, and it will ache a little.',
    'You are going to catch every green light on a morning you really needed a break.',
    'You have 47 open browser tabs right now, and zero of them are getting closed in 2027.',
    'An old inside joke will come back stronger than ever in 2027.',
    'You will accidentally book the wrong day for something and somehow end up in a better story.',
    'You will accidentally become the friend everyone asks for life advice (and you will be great at it).',
    'A song you used to skip will wreck you in the grocery store aisle next fall.',
    'A last-minute "want to hang out?" will lead to the best night of your summer.',
    'Your "quick nap" will last four hours and you will wake up thinking it is 2019.',
    'Your coffee or tea order will be made with extra care at least twelve times this year.',
    'You will adopt a completely unnecessary side quest in July and get weirdly good at it.',
    'You will finally finish that thing you have been putting off, and it will take twenty minutes.',
    'You will text "haha" to something that genuinely hurt your feelings, then go to sleep.',
    'Good news will arrive in a boring-looking email when you least expect it.',
    'Your sleep schedule is held together by vibes and spite, and honestly, it is impressive.',
    'You will discover a new comfort show that feels like a warm blanket.',
    'You will lock eyes with a raccoon or stray cat in 2027 and feel deeply understood.',
    'Your laugh will be the reason someone else has a better week.',
    'One goodbye this year will be quieter than you expected, and you will still be okay.',
    'In 2027, your phone battery will somehow last through every single concert and late night.',
    'You will start another hobby, buy all the gear, and abandon it by March. We still love you.',
    'You will take a blurry photo with friends that ends up framed on a shelf.',
    'Someone is going to hand you the aux cord at a party and you will alter the timeline.',
    'A small risk you take in spring will pay off bigger than you planned.',
    'You will look at old photos in December and wish you could hug who you were back then.',
    'You will get the exact corner seat you wanted at your favourite cafe.',
    'Your "I am just going to browse" will cost you at least eighty bucks every single time.',
    'Someone is going to brag about you to their friends behind your back.',
    'A random detour will put you in front of the best sunset you have ever seen.',
    'You will sleep deeply on a Sunday afternoon without a single ounce of guilt.',
    'You will miss someone you cannot text anymore, and then a friend will call right on cue.',
    'Your parallel parking will be weirdly impressive all year long.',
    'You will reply to a text in your head and then wonder why they are ignoring you.',
    'You will stumble into a book, song, or movie that explains exactly how you feel.',
    'You will win an argument in the shower three days too late, in stunning detail.',
    'A friend will remember a tiny detail you mentioned months ago, and it will make your week.',
    'You will spend less time worrying about what is next and more time enjoying right now.',
    'Your snacks will always be the best ones at the table.',
    'You are going to meet someone new in 2027 who immediately feels like an old friend.',
    'You will try to act mysterious for a week and immediately overshare to a barista.',
    'Every flight, train, or bus you really care about will run right on time.',
    'A secret you thought you were terrible at keeping will turn into the best surprise party.',
    'You will finally delete those 600 blurry screenshots. Probably. Maybe.',
    'There will be a night where you laugh so hard your ribs hurt and forget what was stressing you.',
    'A wild "why not?" in November will become your favourite story to tell at dinner.',
    '2027 has a lot of gentle, bright mornings with your name on them.'
  ];

  // --- Rich firework colours that stand out on a pale cream background ---
  const FIREWORK_COLORS = [
    '#D94B6A', // berry rose
    '#7B4B94', // deep plum-violet
    '#2A8C72', // emerald mint
    '#D9822B', // warm marigold
    '#3B5BDB', // cobalt blue
    '#B83B78'  // magenta
  ];

  const CONFETTI_COLORS = [
    '#F4A6B8',
    '#A8DEC9',
    '#FCE38A',
    '#D94B6A',
    '#7B4B94',
    '#2A8C72'
  ];

  // --- DOM elements ---
  const canvas = document.getElementById('sky-canvas');
  const ctx = canvas.getContext('2d');
  const muteBtn = document.getElementById('mute-btn');
  const muteLabel = muteBtn.querySelector('.mute-label');
  const iconSoundOn = muteBtn.querySelector('.icon-sound-on');
  const iconSoundOff = muteBtn.querySelector('.icon-sound-off');

  const introCopy = document.getElementById('intro-copy');
  const countdownBox = document.getElementById('countdown-box');
  const midnightBanner = document.getElementById('midnight-banner');
  const daysEl = document.getElementById('days');
  const hoursEl = document.getElementById('hours');
  const minutesEl = document.getElementById('minutes');
  const secondsEl = document.getElementById('seconds');

  const cookieBtn = document.getElementById('cookie-btn');
  const cookieHint = document.getElementById('cookie-hint');
  const fortuneSlip = document.getElementById('fortune-slip');
  const fortuneText = document.getElementById('fortune-text');
  const anotherBtn = document.getElementById('another-cookie-btn');

  // --- Web Audio API sound engine ---
  const audio = {
    ctx: null,
    noiseBuffer: null,
    isMuted: false,

    unlock() {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return;
        this.ctx = new AudioCtx();
        this.noiseBuffer = this.createNoiseBuffer(this.ctx);
      }
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
    },

    createNoiseBuffer(audioCtx) {
      const length = audioCtx.sampleRate * 1.2;
      const buffer = audioCtx.createBuffer(1, length, audioCtx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < length; i++) {
        data[i] = Math.random() * 2 - 1;
      }
      return buffer;
    },

    createPanner(pan) {
      if (this.ctx.createStereoPanner) {
        const panner = this.ctx.createStereoPanner();
        panner.pan.value = Math.max(-0.75, Math.min(0.75, pan));
        return panner;
      }
      return null;
    },

    connectOut(node, pan) {
      const panner = this.createPanner(pan);
      if (panner) {
        node.connect(panner);
        panner.connect(this.ctx.destination);
      } else {
        node.connect(this.ctx.destination);
      }
    },

    playWhistle(durationSec, pan = 0) {
      if (this.isMuted || !this.ctx || this.ctx.state !== 'running' || !this.noiseBuffer) return;
      const now = this.ctx.currentTime;

      // Airy rocket whoosh (bandpass noise sweeping gently upward, no synth tone)
      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuffer;

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.Q.setValueAtTime(2.6, now);
      filter.frequency.setValueAtTime(520 + Math.random() * 140, now);
      filter.frequency.exponentialRampToValueAtTime(1400 + Math.random() * 300, now + durationSec);

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.055, now + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.008, now + durationSec);

      src.connect(filter);
      filter.connect(gain);
      this.connectOut(gain, pan);

      src.start(now, Math.random() * 0.2, durationSec + 0.03);
    },

    playBurst(delaySec = 0, pan = 0, scale = 1) {
      if (this.isMuted || !this.ctx || this.ctx.state !== 'running') return;
      const start = this.ctx.currentTime + delaySec;

      // Short, tight air-pressure thump (sub-bass impulse, not a synth drop)
      const thumpOsc = this.ctx.createOscillator();
      const thumpGain = this.ctx.createGain();
      thumpOsc.type = 'sine';
      thumpOsc.frequency.setValueAtTime(82 / Math.sqrt(scale), start);
      thumpOsc.frequency.exponentialRampToValueAtTime(34, start + 0.095);

      thumpGain.gain.setValueAtTime(0.0001, start);
      thumpGain.gain.linearRampToValueAtTime(Math.min(0.26, 0.18 * scale), start + 0.006);
      thumpGain.gain.exponentialRampToValueAtTime(0.001, start + 0.12 * scale);

      thumpOsc.connect(thumpGain);
      this.connectOut(thumpGain, pan);
      thumpOsc.start(start);
      thumpOsc.stop(start + 0.14 * scale + 0.02);

      if (this.noiseBuffer) {
        // Crisp initial burst crack
        const snap = this.ctx.createBufferSource();
        snap.buffer = this.noiseBuffer;

        const snapFilter = this.ctx.createBiquadFilter();
        snapFilter.type = 'bandpass';
        snapFilter.frequency.setValueAtTime(950 + Math.random() * 350, start);
        snapFilter.Q.setValueAtTime(0.9, start);

        const snapGain = this.ctx.createGain();
        snapGain.gain.setValueAtTime(0.0001, start);
        snapGain.gain.linearRampToValueAtTime(Math.min(0.28, 0.21 * scale), start + 0.004);
        snapGain.gain.exponentialRampToValueAtTime(0.001, start + 0.09);

        snap.connect(snapFilter);
        snapFilter.connect(snapGain);
        this.connectOut(snapGain, pan);
        snap.start(start, Math.random() * 0.2, 0.11);

        // Warm decaying sky rumble
        const rumble = this.ctx.createBufferSource();
        rumble.buffer = this.noiseBuffer;

        const rumbleFilter = this.ctx.createBiquadFilter();
        rumbleFilter.type = 'lowpass';
        rumbleFilter.frequency.setValueAtTime(480 + Math.random() * 140, start);
        rumbleFilter.frequency.exponentialRampToValueAtTime(110, start + 0.36 * scale);

        const rumbleGain = this.ctx.createGain();
        rumbleGain.gain.setValueAtTime(0.0001, start);
        rumbleGain.gain.linearRampToValueAtTime(Math.min(0.22, 0.15 * scale), start + 0.015);
        rumbleGain.gain.exponentialRampToValueAtTime(0.001, start + 0.38 * scale);

        rumble.connect(rumbleFilter);
        rumbleFilter.connect(rumbleGain);
        this.connectOut(rumbleGain, pan);
        rumble.start(start, Math.random() * 0.3, 0.42 * scale);
      }
    },

    playCrackles(delayStartSec, spreadSec, pan = 0, count = 7) {
      if (this.isMuted || !this.ctx || this.ctx.state !== 'running' || !this.noiseBuffer) return;
      const baseTime = this.ctx.currentTime + delayStartSec;

      for (let i = 0; i < count; i++) {
        const t = baseTime + Math.random() * spreadSec;
        const src = this.ctx.createBufferSource();
        src.buffer = this.noiseBuffer;

        const filter = this.ctx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.setValueAtTime(1400 + Math.random() * 1600, t);
        filter.Q.setValueAtTime(1.6, t);

        const gain = this.ctx.createGain();
        const peak = 0.035 + Math.random() * 0.04;
        gain.gain.setValueAtTime(0.0001, t);
        gain.gain.linearRampToValueAtTime(peak, t + 0.002);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.02 + Math.random() * 0.02);

        src.connect(filter);
        filter.connect(gain);
        this.connectOut(gain, pan + (Math.random() - 0.5) * 0.35);

        src.start(t, Math.random() * 0.5, 0.045);
      }
    },

    playCookieCrack() {
      if (this.isMuted || !this.ctx || this.ctx.state !== 'running' || !this.noiseBuffer) return;
      const now = this.ctx.currentTime;

      // Dry wafer/biscuit snaps (purely filtered noise transients, no synth tone)
      const snaps = [
        { offset: 0, freq: 1450, q: 1.1, vol: 0.22, dur: 0.022 },
        { offset: 0.018, freq: 2600, q: 1.4, vol: 0.16, dur: 0.018 },
        { offset: 0.042, freq: 1850, q: 1.2, vol: 0.18, dur: 0.024 },
        { offset: 0.068, freq: 3100, q: 1.6, vol: 0.1, dur: 0.016 }
      ];

      snaps.forEach((s) => {
        const t = now + s.offset;
        const src = this.ctx.createBufferSource();
        src.buffer = this.noiseBuffer;

        const filter = this.ctx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.setValueAtTime(s.freq + (Math.random() - 0.5) * 200, t);
        filter.Q.setValueAtTime(s.q, t);

        const gain = this.ctx.createGain();
        gain.gain.setValueAtTime(0.0001, t);
        gain.gain.linearRampToValueAtTime(s.vol, t + 0.002);
        gain.gain.exponentialRampToValueAtTime(0.001, t + s.dur);

        src.connect(filter);
        filter.connect(gain);
        gain.connect(this.ctx.destination);
        src.start(t, Math.random() * 0.4, s.dur + 0.01);
      });

      // Subtle paper slip rustle
      const paperTime = now + 0.075;
      const paper = this.ctx.createBufferSource();
      paper.buffer = this.noiseBuffer;
      const paperFilter = this.ctx.createBiquadFilter();
      paperFilter.type = 'bandpass';
      paperFilter.frequency.setValueAtTime(3400, paperTime);
      paperFilter.Q.setValueAtTime(1.8, paperTime);
      const paperGain = this.ctx.createGain();
      paperGain.gain.setValueAtTime(0.0001, paperTime);
      paperGain.gain.linearRampToValueAtTime(0.04, paperTime + 0.015);
      paperGain.gain.exponentialRampToValueAtTime(0.001, paperTime + 0.075);

      paper.connect(paperFilter);
      paperFilter.connect(paperGain);
      paperGain.connect(this.ctx.destination);
      paper.start(paperTime, Math.random() * 0.3, 0.085);
    },

    playClockTick(isTick) {
      if (this.isMuted || !this.ctx || this.ctx.state !== 'running') return;
      const now = this.ctx.currentTime;

      // Mild, soft cartoonish woodblock tick-tock
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      const startFreq = isTick ? 780 : 600;
      const endFreq = isTick ? 540 : 420;
      osc.frequency.setValueAtTime(startFreq, now);
      osc.frequency.exponentialRampToValueAtTime(endFreq, now + 0.032);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(isTick ? 0.022 : 0.017, now + 0.003);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.036);

      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.042);

      if (this.noiseBuffer) {
        const src = this.ctx.createBufferSource();
        src.buffer = this.noiseBuffer;

        const filter = this.ctx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.setValueAtTime(isTick ? 1850 : 1400, now);
        filter.Q.setValueAtTime(2.8, now);

        const nGain = this.ctx.createGain();
        nGain.gain.setValueAtTime(0.0001, now);
        nGain.gain.linearRampToValueAtTime(0.012, now + 0.002);
        nGain.gain.exponentialRampToValueAtTime(0.0008, now + 0.016);

        src.connect(filter);
        filter.connect(nGain);
        nGain.connect(this.ctx.destination);
        src.start(now, Math.random() * 0.3, 0.022);
      }
    },

    playTone(freqStart, freqEnd, duration, type = 'sine', volume = 0.09, delay = 0) {
      if (!this.ctx || this.ctx.state !== 'running') return;
      const start = this.ctx.currentTime + delay;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freqStart, start);
      if (freqEnd !== freqStart) {
        osc.frequency.exponentialRampToValueAtTime(freqEnd, start + duration);
      }

      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.linearRampToValueAtTime(volume, start + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.001, start + duration);

      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(start);
      osc.stop(start + duration + 0.015);
    },

    playToggleSound(isNowMuted) {
      if (isNowMuted) {
        this.playTone(440, 270, 0.075, 'triangle', 0.08, 0);
      } else {
        this.playTone(523.25, 523.25, 0.09, 'sine', 0.085, 0);
        this.playTone(659.25, 659.25, 0.14, 'sine', 0.09, 0.065);
      }
    },

    playCoffeeClink() {
      if (this.isMuted) return;
      this.playTone(659.25, 659.25, 0.1, 'triangle', 0.08, 0);
      this.playTone(987.77, 987.77, 0.18, 'sine', 0.075, 0.06);
    },

    playSocialPop() {
      if (this.isMuted) return;
      this.playTone(520, 740, 0.075, 'sine', 0.08, 0);
    }
  };

  muteBtn.addEventListener('click', () => {
    audio.unlock();
    audio.isMuted = !audio.isMuted;
    audio.playToggleSound(audio.isMuted);
    muteBtn.setAttribute('aria-pressed', String(audio.isMuted));
    muteBtn.setAttribute('aria-label', audio.isMuted ? 'Unmute sound' : 'Mute sound');
    muteLabel.textContent = audio.isMuted ? 'Muted' : 'Sound on';
    iconSoundOn.hidden = audio.isMuted;
    iconSoundOff.hidden = !audio.isMuted;
  });

  const coffeeBtn = document.querySelector('.coffee-btn');
  if (coffeeBtn) {
    coffeeBtn.addEventListener('click', () => {
      audio.unlock();
      audio.playCoffeeClink();
    });
  }

  document.querySelectorAll('.social-link').forEach((link) => {
    link.addEventListener('click', () => {
      audio.unlock();
      audio.playSocialPop();
    });
  });

  // --- Fortune cookie logic (no immediate repeats) ---
  let deck = [];
  let lastPrediction = null;
  let isCookieCracked = false;

  function refillDeck() {
    deck = PREDICTIONS.slice();
    for (let i = deck.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = deck[i];
      deck[i] = deck[j];
      deck[j] = tmp;
    }
    if (deck[deck.length - 1] === lastPrediction && deck.length > 1) {
      const swapIdx = Math.floor(Math.random() * (deck.length - 1));
      const tmp = deck[deck.length - 1];
      deck[deck.length - 1] = deck[swapIdx];
      deck[swapIdx] = tmp;
    }
  }

  function nextPrediction() {
    if (deck.length === 0) refillDeck();
    const pick = deck.pop();
    lastPrediction = pick;
    return pick;
  }

  function crackCookie() {
    audio.unlock();
    audio.playCookieCrack();

    if (isCookieCracked) {
      cookieBtn.classList.remove('is-cracked');
      void cookieBtn.offsetWidth;
    }

    isCookieCracked = true;
    cookieBtn.classList.add('is-cracked');
    cookieHint.textContent = 'Tap again for a fresh fortune';
    fortuneText.textContent = nextPrediction();
    fortuneSlip.hidden = false;
  }

  cookieBtn.addEventListener('click', crackCookie);
  anotherBtn.addEventListener('click', crackCookie);

  // --- Canvas fireworks & midnight confetti ---
  let width = 0;
  let height = 0;
  let dpr = 1;
  const rockets = [];
  const sparks = [];
  const flashes = [];
  const confetti = [];
  const MAX_ROCKETS = 8;
  const MAX_SPARKS = 340;

  function resizeCanvas() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  function pickBurstSize() {
    const roll = Math.random();
    if (roll < 0.32) return 'small';
    if (roll < 0.72) return 'medium';
    return 'big';
  }

  function launchFirework(targetX, targetY, options = {}) {
    if (rockets.length >= MAX_ROCKETS) return;

    const clampedX = Math.max(24, Math.min(width - 24, targetX));
    const clampedY = Math.max(40, Math.min(height * 0.78, targetY));
    const startX = clampedX + (Math.random() - 0.5) * 70;
    const startY = height + 10;

    const size = options.size || pickBurstSize();
    const silent = Boolean(options.silent);
    const durationSec = (size === 'big' ? 0.48 : 0.38) + Math.random() * 0.16;
    const color = FIREWORK_COLORS[Math.floor(Math.random() * FIREWORK_COLORS.length)];
    const pan = (clampedX / Math.max(1, width)) * 2 - 1;

    rockets.push({
      startX,
      startY,
      x: startX,
      y: startY,
      targetX: clampedX,
      targetY: clampedY,
      curveOffset: (Math.random() - 0.5) * 34,
      elapsed: 0,
      duration: durationSec,
      color,
      size,
      silent,
      pan,
      trail: []
    });

    if (!silent) {
      audio.playWhistle(durationSec, pan);
    }
  }

  function addSpark(x, y, angle, speed, color, radius, decay, drag, gravity, twinkle) {
    sparks.push({
      x,
      y,
      prevX: x,
      prevY: y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 0.35,
      radius,
      alpha: 1,
      decay,
      drag,
      gravity,
      twinkle,
      color
    });
  }

  function burstFirework(x, y, color, pan, size, silent = false) {
    if (!silent) {
      const scale = size === 'big' ? 1.25 : size === 'small' ? 0.75 : 1;
      const crackleCount = size === 'big' ? 10 : size === 'small' ? 4 : 7;
      audio.playBurst(0, pan, scale);
      audio.playCrackles(0.18, size === 'big' ? 0.48 : 0.34, pan, crackleCount);
    }

    flashes.push({
      x,
      y,
      radius: size === 'big' ? 38 : size === 'small' ? 16 : 26,
      alpha: 0.45,
      color
    });

    const available = MAX_SPARKS - sparks.length;
    if (available <= 0) return;

    const secondaryColor = FIREWORK_COLORS[Math.floor(Math.random() * FIREWORK_COLORS.length)];

    if (size === 'small') {
      const count = Math.min(available, 16 + Math.floor(Math.random() * 8));
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.3;
        const speed = 1.4 + Math.random() * 2.1;
        addSpark(x, y, angle, speed, color, 1.8 + Math.random() * 1.4, 0.02 + Math.random() * 0.012, 0.945, 0.075, false);
      }
      return;
    }

    if (size === 'big') {
      const outerCount = Math.min(available, 34 + Math.floor(Math.random() * 12));
      const isWillow = Math.random() < 0.4;
      for (let i = 0; i < outerCount; i++) {
        const angle = (Math.PI * 2 * i) / outerCount + (Math.random() - 0.5) * 0.22;
        const speed = 3.2 + Math.random() * 3.1;
        addSpark(
          x,
          y,
          angle,
          speed,
          i % 5 === 0 ? secondaryColor : color,
          2.2 + Math.random() * 1.8,
          isWillow ? 0.01 + Math.random() * 0.008 : 0.013 + Math.random() * 0.01,
          isWillow ? 0.96 : 0.952,
          isWillow ? 0.095 : 0.08,
          true
        );
      }

      const remaining = MAX_SPARKS - sparks.length;
      const innerCount = Math.min(remaining, 14);
      for (let i = 0; i < innerCount; i++) {
        const angle = (Math.PI * 2 * i) / innerCount + (Math.random() - 0.5) * 0.3;
        const speed = 1.1 + Math.random() * 1.5;
        addSpark(x, y, angle, speed, secondaryColor, 2 + Math.random() * 1.2, 0.018 + Math.random() * 0.01, 0.94, 0.07, true);
      }
      return;
    }

    // Medium burst
    const count = Math.min(available, 26 + Math.floor(Math.random() * 12));
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.25;
      const speed = 2.0 + Math.random() * 2.9;
      addSpark(
        x,
        y,
        angle,
        speed,
        i % 4 === 0 ? secondaryColor : color,
        2 + Math.random() * 1.6,
        0.015 + Math.random() * 0.011,
        0.95,
        0.08,
        Math.random() < 0.5
      );
    }
  }

  function spawnConfettiBatch(count) {
    for (let i = 0; i < count; i++) {
      confetti.push({
        x: Math.random() * width,
        y: -15 - Math.random() * height * 0.6,
        w: 6 + Math.random() * 5,
        h: 9 + Math.random() * 6,
        vy: 1.1 + Math.random() * 1.5,
        vx: (Math.random() - 0.5) * 0.8,
        angle: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.08,
        swayPhase: Math.random() * Math.PI * 2,
        color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)]
      });
    }
  }

  // Launch fireworks on background tap/click, ignoring interactive elements
  document.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    if (e.target.closest('button, a, [data-no-firework]')) return;

    audio.unlock();
    launchFirework(e.clientX, e.clientY);
  });

  // --- Countdown & midnight celebration ---
  const params = new URLSearchParams(window.location.search);
  const isPreview = params.get('preview') === '1';
  const targetTime = isPreview
    ? Date.now() + 10000
    : new Date(2027, 0, 1, 0, 0, 0, 0).getTime();

  let hasCelebratedMidnight = false;
  let nextAutoFireworkAt = 0;
  let lastTickSecond = null;

  function pad2(n) {
    return String(n).padStart(2, '0');
  }

  function triggerMidnight() {
    if (hasCelebratedMidnight) return;
    hasCelebratedMidnight = true;

    countdownBox.hidden = true;
    midnightBanner.hidden = false;
    introCopy.textContent = 'Here is to a warm, bright 2027 together.';

    spawnConfettiBatch(width < 500 ? 45 : 75);
    launchFirework(width * 0.3, height * 0.32);
    launchFirework(width * 0.7, height * 0.28);
    nextAutoFireworkAt = performance.now() + 900;
  }

  function updateCountdown() {
    if (hasCelebratedMidnight) return;

    const diff = targetTime - Date.now();
    if (diff <= 0) {
      triggerMidnight();
      return;
    }

    const totalSec = Math.ceil(diff / 1000);
    if (lastTickSecond !== null && totalSec !== lastTickSecond) {
      audio.playClockTick(totalSec % 2 === 0);
    }
    lastTickSecond = totalSec;

    const days = Math.floor(totalSec / 86400);
    const hours = Math.floor((totalSec % 86400) / 3600);
    const minutes = Math.floor((totalSec % 3600) / 60);
    const seconds = totalSec % 60;

    daysEl.textContent = pad2(days);
    hoursEl.textContent = pad2(hours);
    minutesEl.textContent = pad2(minutes);
    secondsEl.textContent = pad2(seconds);
  }

  updateCountdown();
  setInterval(updateCountdown, 200);

  // --- Animation loop ---
  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  let nextAmbientFireworkAt = performance.now() + 2600;
  let lastFrame = performance.now();

  function tick(now) {
    const dt = Math.min(0.05, (now - lastFrame) / 1000);
    lastFrame = now;

    ctx.clearRect(0, 0, width, height);

    // Occasional small firework before midnight so the sky feels alive
    if (!hasCelebratedMidnight && !reducedMotionQuery.matches && now >= nextAmbientFireworkAt) {
      const rx = width * (0.14 + Math.random() * 0.72);
      const ry = height * (0.12 + Math.random() * 0.28);
      launchFirework(rx, ry, { size: 'small' });
      nextAmbientFireworkAt = now + 3200 + Math.random() * 2200;
    }

    // Automatic fireworks after midnight
    if (hasCelebratedMidnight && now >= nextAutoFireworkAt) {
      const rx = width * (0.15 + Math.random() * 0.7);
      const ry = height * (0.16 + Math.random() * 0.36);
      launchFirework(rx, ry);
      nextAutoFireworkAt = now + 850 + Math.random() * 900;
    }

    // Update & draw confetti
    for (let i = 0; i < confetti.length; i++) {
      const c = confetti[i];
      c.swayPhase += dt * 2.4;
      c.x += c.vx + Math.sin(c.swayPhase) * 0.5;
      c.y += c.vy;
      c.angle += c.spin;

      if (c.y > height + 20) {
        c.y = -15;
        c.x = Math.random() * width;
      }

      ctx.save();
      ctx.translate(c.x, c.y);
      ctx.rotate(c.angle);
      ctx.fillStyle = c.color;
      ctx.fillRect(-c.w * 0.5, -c.h * 0.5, c.w, c.h);
      ctx.restore();
    }

    // Update & draw rockets
    for (let i = rockets.length - 1; i >= 0; i--) {
      const r = rockets[i];
      r.elapsed += dt;
      const t = Math.min(1, r.elapsed / r.duration);
      const ease = 1 - Math.pow(1 - t, 2);

      r.x = r.startX + (r.targetX - r.startX) * ease + Math.sin(t * Math.PI) * r.curveOffset;
      r.y = r.startY + (r.targetY - r.startY) * ease;

      r.trail.push({ x: r.x, y: r.y });
      if (r.trail.length > 7) r.trail.shift();

      ctx.strokeStyle = r.color;
      ctx.lineWidth = r.size === 'big' ? 3 : 2.2;
      ctx.lineCap = 'round';
      ctx.beginPath();
      for (let j = 0; j < r.trail.length; j++) {
        const pt = r.trail[j];
        if (j === 0) ctx.moveTo(pt.x, pt.y);
        else ctx.lineTo(pt.x, pt.y);
      }
      ctx.stroke();

      ctx.fillStyle = r.color;
      ctx.beginPath();
      ctx.arc(r.x, r.y, r.size === 'big' ? 3.4 : 2.6, 0, Math.PI * 2);
      ctx.fill();

      if (t >= 1) {
        burstFirework(r.targetX, r.targetY, r.color, r.pan, r.size, r.silent);
        rockets.splice(i, 1);
      }
    }

    // Draw burst flashes
    for (let i = flashes.length - 1; i >= 0; i--) {
      const f = flashes[i];
      f.alpha -= 0.055;
      if (f.alpha <= 0) {
        flashes.splice(i, 1);
        continue;
      }
      ctx.globalAlpha = f.alpha;
      ctx.fillStyle = f.color;
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.radius * (1.2 - f.alpha), 0, Math.PI * 2);
      ctx.fill();
    }

    // Update & draw sparks with motion trails and twinkle
    ctx.lineCap = 'round';
    for (let i = sparks.length - 1; i >= 0; i--) {
      const s = sparks[i];
      s.prevX = s.x;
      s.prevY = s.y;
      s.vx *= s.drag;
      s.vy = s.vy * s.drag + s.gravity;
      s.x += s.vx;
      s.y += s.vy;
      s.alpha -= s.decay;

      if (s.alpha <= 0) {
        sparks.splice(i, 1);
        continue;
      }

      const flicker = s.twinkle && s.alpha < 0.45 ? (Math.random() < 0.35 ? 0.3 : 1) : 1;
      ctx.globalAlpha = s.alpha * flicker;
      ctx.strokeStyle = s.color;
      ctx.lineWidth = s.radius;
      ctx.beginPath();
      ctx.moveTo(s.prevX, s.prevY);
      ctx.lineTo(s.x, s.y);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;

    requestAnimationFrame(tick);
  }

  requestAnimationFrame(tick);
})();
