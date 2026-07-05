const Guitar = (() => {
  const midiToFreq = (midi) => 440 * Math.pow(2, (midi - 69) / 12);

  const CHORDS = {
    Em:  { name: 'Em', notes: [40, 47, 52, 55, 59, 64] },
    G:   { name: 'G',  notes: [43, 47, 50, 55, 59, 67] },
    C:   { name: 'C',  notes: [48, 52, 55, 60, 64, 64] },
    Am:  { name: 'Am', notes: [45, 52, 57, 60, 64] },
    D:   { name: 'D',  notes: [50, 57, 62, 66] },
    E:   { name: 'E',  notes: [40, 47, 52, 56, 59, 64] },
    A:   { name: 'A',  notes: [45, 52, 57, 61, 64] },
    Dm:  { name: 'Dm', notes: [50, 57, 62, 65] },
    F:   { name: 'F',  notes: [41, 48, 53, 57, 60, 65] },
    A7:  { name: 'A7', notes: [45, 52, 57, 61, 64, 67] },
    G7:  { name: 'G7', notes: [43, 47, 50, 55, 59, 65] },
    none: { name: 'Muted strum', muted: true, notes: [] },
  };

  const DOWN_STAGGER = 0.013;
  const UP_STAGGER = 0.01;

  const MUTED_SAMPLE_URLS = {
    down: 'assets/8594__speedy__strum-mute-down.wav',
    up: 'assets/8595__speedy__strum-mute-up.wav',
  };

  let fxCache = null;
  let mutedSamples = { down: null, up: null, loadPromise: null };

  function scheduleTime(ctx, time) {
    return Math.max(time, ctx.currentTime + 0.001);
  }

  function getTone(guitarType) {
    if (guitarType === 'electric') {
      return {
        decay: 1.05,
        damping: 0.992,
        brightness: 5000,
        stringGain: 0.22,
        pickGain: 0.078,
        muteGain: 0.95,
        reverbMix: 0.12,
        bodyBoost: 1,
      };
    }
    return {
      decay: 2.2,
      damping: 0.9965,
      brightness: 3600,
      stringGain: 0.25,
      pickGain: 0.085,
      muteGain: 0.92,
      reverbMix: 0.2,
      bodyBoost: 3,
    };
  }

  function buildReverbIR(ctx, seconds = 1.6) {
    const len = Math.ceil(ctx.sampleRate * seconds);
    const buf = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const data = buf.getChannelData(ch);
      for (let i = 0; i < len; i++) {
        const t = i / len;
        data[i] = (Math.random() * 2 - 1) * Math.pow(1 - t, 2.8) * (1 - t * 0.15);
      }
    }
    return buf;
  }

  function makeSaturationCurve(amount = 0.25) {
    const curve = new Float32Array(256);
    for (let i = 0; i < 256; i++) {
      const x = (i / 128) - 1;
      curve[i] = Math.tanh(x * (2 + amount * 8)) / Math.tanh(2 + amount * 8);
    }
    return curve;
  }

  function getFxChain(ctx, destination, guitarType) {
    const tone = getTone(guitarType);
    const cacheKey = `${ctx.sampleRate}-${guitarType}`;

    if (fxCache?.key === cacheKey && fxCache.destination === destination) {
      return fxCache.input;
    }

    const input = ctx.createGain();
    input.gain.value = 1.35;

    const hp = ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.value = 78;
    hp.Q.value = 0.65;

    const body = ctx.createBiquadFilter();
    body.type = 'peaking';
    body.frequency.value = 105;
    body.Q.value = 0.9;
    body.gain.value = tone.bodyBoost;

    const presence = ctx.createBiquadFilter();
    presence.type = 'peaking';
    presence.frequency.value = guitarType === 'electric' ? 2800 : 2200;
    presence.Q.value = 0.8;
    presence.gain.value = guitarType === 'electric' ? 2.5 : 1.5;

    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = tone.brightness;
    lp.Q.value = 0.4;

    const dry = ctx.createGain();
    dry.gain.value = 1 - tone.reverbMix;

    const wet = ctx.createGain();
    wet.gain.value = tone.reverbMix;

    const convolver = ctx.createConvolver();
    convolver.buffer = buildReverbIR(ctx);

    input.connect(hp);
    hp.connect(body);
    body.connect(presence);
    presence.connect(lp);

    let output = lp;
    if (guitarType === 'electric') {
      const shaper = ctx.createWaveShaper();
      shaper.curve = makeSaturationCurve(0.22);
      shaper.oversample = '2x';
      lp.connect(shaper);
      output = shaper;
    }

    output.connect(dry);
    output.connect(convolver);
    convolver.connect(wet);
    dry.connect(destination);
    wet.connect(destination);

    fxCache = { key: cacheKey, destination, input };
    return input;
  }

  async function fetchAudioBuffer(ctx, url) {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Failed to load ${url} (${response.status})`);
    }
    const data = await response.arrayBuffer();
    return ctx.decodeAudioData(data);
  }

  async function loadMutedSamples(ctx) {
    if (mutedSamples.down && mutedSamples.up) {
      return mutedSamples;
    }
    if (!mutedSamples.loadPromise) {
      mutedSamples.loadPromise = Promise.all([
        fetchAudioBuffer(ctx, MUTED_SAMPLE_URLS.down),
        fetchAudioBuffer(ctx, MUTED_SAMPLE_URLS.up),
      ]).then(([down, up]) => {
        mutedSamples.down = down;
        mutedSamples.up = up;
        return mutedSamples;
      }).catch((err) => {
        mutedSamples.loadPromise = null;
        throw err;
      });
    }
    return mutedSamples.loadPromise;
  }

  function getMutedStrumBuffer(isUp) {
    return isUp ? mutedSamples.up : mutedSamples.down;
  }

  function playMutedStrum(ctx, destination, chord, time, tone, guitarType, strumType, accented = false) {
    const when = scheduleTime(ctx, time);
    const isUp = strumType === 'U';
    const buffer = getMutedStrumBuffer(isUp);
    if (!buffer) return;

    const duration = buffer.duration;
    const source = ctx.createBufferSource();
    source.buffer = buffer;

    const gain = ctx.createGain();
    const accentMul = accented ? 1.85 : 1;
    const peak = tone.muteGain * accentMul;
    const releaseStart = when + Math.max(0.004, duration - 0.012);

    gain.gain.setValueAtTime(0.0001, when);
    gain.gain.linearRampToValueAtTime(peak, when + 0.002);
    gain.gain.setValueAtTime(peak, releaseStart);
    gain.gain.exponentialRampToValueAtTime(0.0001, when + duration + 0.008);

    source.connect(gain);
    gain.connect(destination);
    source.start(when);
    source.stop(when + duration + 0.02);
  }

  function buildKarplusBuffer(ctx, freq, duration, damping, velocity) {
    const sampleRate = ctx.sampleRate;
    const period = Math.max(2, Math.round(sampleRate / freq));
    const len = Math.ceil(sampleRate * duration);
    const buffer = ctx.createBuffer(1, len, sampleRate);
    const data = buffer.getChannelData(0);

    for (let i = 0; i < period; i++) {
      const t = i / period;
      const excite = (Math.random() * 2 - 1) * (1 - t * 0.65);
      data[i] = excite * velocity * 0.72;
    }

    for (let i = period; i < len; i++) {
      data[i] = (data[i - period] + data[i - period + 1]) * 0.5 * damping;
    }

    return buffer;
  }

  function pluckString(ctx, destination, freq, time, velocity, tone, pan = 0, accented = false) {
    const when = scheduleTime(ctx, time);
    const detune = 1 + (Math.random() - 0.5) * 0.0018;
    const f = freq * detune;

    const buffer = buildKarplusBuffer(ctx, f, tone.decay, tone.damping, velocity);
    const source = ctx.createBufferSource();
    source.buffer = buffer;

    const stringFilter = ctx.createBiquadFilter();
    stringFilter.type = 'lowpass';
    stringFilter.frequency.setValueAtTime(
      Math.min(tone.brightness * (accented ? 1.45 : 1.2), 9000),
      when
    );
    stringFilter.frequency.exponentialRampToValueAtTime(Math.max(400, tone.brightness * 0.25), when + tone.decay);

    const gain = ctx.createGain();
    const peak = tone.stringGain * velocity;
    gain.gain.setValueAtTime(0.0001, when);
    gain.gain.linearRampToValueAtTime(peak, when + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.0001, when + tone.decay);

    const panner = ctx.createStereoPanner();
    panner.pan.value = Math.max(-1, Math.min(1, pan));

    source.connect(stringFilter);
    stringFilter.connect(gain);
    gain.connect(panner);
    panner.connect(destination);

    source.start(when);
    source.stop(when + tone.decay + 0.1);

    const pickLen = Math.ceil(ctx.sampleRate * 0.012);
    const pickBuf = ctx.createBuffer(1, pickLen, ctx.sampleRate);
    const pickData = pickBuf.getChannelData(0);
    for (let i = 0; i < pickLen; i++) {
      pickData[i] = (Math.random() * 2 - 1) * (1 - i / pickLen) ** 2;
    }

    const pick = ctx.createBufferSource();
    pick.buffer = pickBuf;
    const pickFilter = ctx.createBiquadFilter();
    pickFilter.type = 'bandpass';
    pickFilter.frequency.value = Math.min(f * 3, 5200);
    pickFilter.Q.value = 0.85;
    const pickGain = ctx.createGain();
    pickGain.gain.setValueAtTime(tone.pickGain * velocity * (accented ? 1.65 : 1), when);
    pickGain.gain.exponentialRampToValueAtTime(0.0001, when + 0.018);

    pick.connect(pickFilter);
    pickFilter.connect(pickGain);
    pickGain.connect(panner);
    pick.start(when);
    pick.stop(when + 0.02);
  }

  function getStrumNotes(notes, strumType) {
    if (strumType === 'U') {
      return notes.slice(-4).reverse();
    }
    return notes;
  }

  function strumPan(index, total, strumType) {
    const t = total <= 1 ? 0.5 : index / (total - 1);
    const spread = strumType === 'U' ? -1 : 1;
    return (t - 0.5) * 0.85 * spread;
  }

  function playStrum(ctx, destination, chordKey, strumType, guitarType, time, accented = false) {
    if (strumType === '.') return;

    const chord = CHORDS[chordKey];
    if (!chord) return;

    const tone = getTone(guitarType);
    const when = scheduleTime(ctx, time);

    if (strumType === 'M' || chord.muted) {
      const muteDir = strumType === 'M' ? 'D' : strumType;
      playMutedStrum(ctx, destination, chord, when, tone, guitarType, muteDir, accented);
      return;
    }

    const out = getFxChain(ctx, destination, guitarType);

    const notes = getStrumNotes(chord.notes, strumType);
    const stagger = strumType === 'U' ? UP_STAGGER : DOWN_STAGGER;
    const accentMul = accented ? 2.0 : 1;
    const velocityBase = (strumType === 'U' ? 0.82 : 1) * accentMul;
    const humanize = () => (Math.random() - 0.5) * 0.004;

    notes.forEach((midi, i) => {
      const velocity = velocityBase * (0.68 + (i / notes.length) * 0.32);
      const pan = strumPan(i, notes.length, strumType);
      pluckString(
        ctx,
        out,
        midiToFreq(midi),
        when + i * stagger + humanize(),
        velocity,
        tone,
        pan,
        accented
      );
    });
  }

  function preview(ctx, destination, chordKey, guitarType) {
    playStrum(ctx, destination, chordKey, 'D', guitarType, ctx.currentTime + 0.03);
  }

  return { CHORDS, playStrum, preview, loadMutedSamples };
})();
