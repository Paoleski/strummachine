const MIX = {
  GUITAR_BUS: 1.28,
  CLICK_BUS: 1.0,
  GUITAR_MAKEUP: 1.55,
  MASTER: 1.08,
  CLICK_NORMAL: 0.52,
  CLICK_ACCENT: 1.0,
};

const STORAGE_KEY = 'strummachine-patterns';
const STRUM_TYPES = ['D', 'U', 'M', '.'];
const STRUM_CYCLE = ['.', 'D', 'U'];

const TIME_SIGNATURES = {
  '4/4': {
    eighthSteps: 8,
    eighthLabels: ['1', '+', '2', '+', '3', '+', '4', '+'],
    eighthDownbeats: [0, 2, 4, 6],
    presets8: [
      { name: 'Old Faithful (D Du u D)', pattern: ['D', '.', 'D', 'U', '.', 'U', 'D', '.'] },
      { name: 'D D U U D U (folk)', pattern: ['D', 'D', 'U', 'U', 'D', 'U', '.', '.'] },
      { name: 'All down (beginner)', pattern: ['D', '.', 'D', '.', 'D', '.', 'D', '.'] },
      { name: 'Quarter-note downs', pattern: ['D', '.', '.', '.', 'D', '.', '.', '.'] },
      { name: 'Down-up constant', pattern: ['D', 'U', 'D', 'U', 'D', 'U', 'D', 'U'] },
      { name: 'Reggae offbeat', pattern: ['.', 'D', '.', 'D', '.', 'D', '.', 'D'] },
      { name: 'Folk boom-chuck', pattern: ['D', '.', 'D', 'U', 'D', '.', 'D', 'U'] },
      { name: 'Pop syncopated', pattern: ['D', 'U', '.', 'U', 'D', 'U', 'D', '.'] },
      { name: 'Muted ghost', pattern: ['D', 'M', 'U', 'M', 'D', 'M', 'U', 'M'] },
      {
        name: "Heaven's Door (beginner 8ths)",
        pattern: ['D', '.', '.', '.', 'D', '.', 'D', 'U'],
        accents: [true, false, false, false, true, false, true, false],
        hint: '~70 BPM · G D Am C',
      },
    ],
    presets16: [
      { name: 'Old Faithful (16ths)', pattern: ['D', '.', '.', '.', 'D', '.', 'U', '.', '.', '.', 'U', '.', 'D', '.', '.', '.'] },
      {
        name: "Heaven's Door (D Du per beat)",
        pattern: ['D', '.', 'D', 'U', 'D', '.', 'D', 'U', 'D', '.', 'D', 'U', 'D', '.', 'D', 'U'],
        accents: [true, false, false, false, true, false, false, false, true, false, false, false, true, false, false, false],
        hint: '~70 BPM · accent 1 2 3 4 · G D Am C',
      },
      { name: 'Constant 16ths', pattern: ['D', 'U', 'D', 'U', 'D', 'U', 'D', 'U', 'D', 'U', 'D', 'U', 'D', 'U', 'D', 'U'] },
      { name: 'Funk muted 16ths', pattern: ['D', 'M', 'U', 'M', 'D', 'M', 'U', 'M', 'D', 'M', 'U', 'M', 'D', 'M', 'U', 'M'] },
      { name: 'Boom on 1 & 3', pattern: ['D', '.', '.', '.', 'U', '.', 'D', '.', '.', '.', 'U', '.', 'D', '.', '.', '.'] },
    ],
    build16thLabels(_eighthLabels, _downbeats) {
      const labels = [];
      const db = [];
      for (let beat = 1; beat <= 4; beat++) {
        db.push(labels.length);
        labels.push(String(beat), 'e', '+', 'a');
      }
      return { labels, downbeats: db };
    },
  },
  '3/4': {
    eighthSteps: 6,
    eighthLabels: ['1', '+', '2', '+', '3', '+'],
    eighthDownbeats: [0, 2, 4],
    presets8: [
      { name: 'Waltz (D U U)', pattern: ['D', '.', 'U', '.', 'U', '.'] },
      { name: 'All down', pattern: ['D', '.', 'D', '.', 'D', '.'] },
      { name: 'Down-up constant', pattern: ['D', 'U', 'D', 'U', 'D', 'U'] },
      { name: 'Boom-chuck waltz', pattern: ['D', '.', 'U', 'D', '.', 'U'] },
      { name: 'Reggae offbeat', pattern: ['.', 'D', '.', 'D', '.', 'D'] },
      { name: 'Old Faithful (trimmed)', pattern: ['D', '.', 'D', 'U', '.', 'U'] },
    ],
    presets16: [
      { name: '16th strumming (D U D U)', pattern: ['D', 'U', 'D', 'U', 'D', 'U', 'D', 'U', 'D', 'U', 'D', 'U'] },
      { name: 'Waltz 16ths', pattern: ['D', '.', '.', '.', 'U', '.', '.', '.', 'U', '.', '.', '.'] },
      { name: 'Funk muted 16ths', pattern: ['D', 'M', 'U', 'M', 'D', 'M', 'U', 'M', 'D', 'M', 'U', 'M'] },
    ],
    build16thLabels(_eighthLabels, _downbeats) {
      const labels = [];
      const db = [];
      for (let beat = 1; beat <= 3; beat++) {
        db.push(labels.length);
        labels.push(String(beat), 'e', '+', 'a');
      }
      return { labels, downbeats: db };
    },
  },
  '6/8': {
    eighthSteps: 6,
    eighthsPerBeat: 3,
    eighthLabels: ['1 +', '2 +', '3 +', '4 +', '5 +', '6 +'],
    eighthDownbeats: [0, 3],
    presets8: [
      { name: 'Jig (D U D U D U)', pattern: ['D', '.', 'U', 'D', '.', 'U'] },
      { name: 'All down', pattern: ['D', '.', '.', 'D', '.', '.'] },
      { name: 'Constant eighths', pattern: ['D', 'U', 'D', 'U', 'D', 'U'] },
      { name: 'Emphasis on 1 and 4', pattern: ['D', 'U', 'U', 'D', 'U', 'U'] },
      { name: 'Muted jig', pattern: ['D', 'M', 'U', 'D', 'M', 'U'] },
      { name: 'Slow 6/8 ballad', pattern: ['D', '.', 'U', '.', 'U', '.'] },
    ],
    presets16: [
      { name: '16th strumming (D U D U)', pattern: ['D', 'U', 'D', 'U', 'D', 'U', 'D', 'U', 'D', 'U', 'D', 'U'] },
      { name: 'Jig 16ths', pattern: ['D', '.', '.', '.', 'U', '.', 'D', '.', '.', '.', 'U', '.'] },
    ],
    build16thLabels(_eighthLabels, _downbeats) {
      const labels = [];
      const db = [];
      for (let beat = 1; beat <= 3; beat++) {
        db.push(labels.length);
        labels.push(String(beat), 'e', '+', 'a');
      }
      return { labels, downbeats: db };
    },
  },
};

const SYMBOLS = {
  D: { label: 'Down', short: 'D', class: 'down' },
  U: { label: 'Up', short: 'U', class: 'up' },
  M: { label: 'Muted', short: '×', class: 'mute' },
  '.': { label: 'Rest', short: '·', class: 'rest' },
};

let timeSignature = '4/4';
let subdivision = 'eighth';
let pattern = [...TIME_SIGNATURES['4/4'].presets8[0].pattern];
let patternAccents = [];
let bpm = 90;
let isPlaying = false;
let currentStep = -1;
let countInRemaining = 0;
let nextNoteTime = 0;
let schedulerTimer = null;
let tapTimes = [];
let barsPlayed = 0;
let trainerActive = false;
let displayTimeouts = [];
let playbackGeneration = 0;

let audioCtx = null;
let guitarBus = null;
let clickBus = null;
let masterBus = null;

const els = {
  patternGrid: document.getElementById('patternGrid'),
  beatLabels: document.getElementById('beatLabels'),
  nowLabel: document.getElementById('nowLabel'),
  beatDisplay: document.getElementById('beatDisplay'),
  playBtn: document.getElementById('playBtn'),
  stopBtn: document.getElementById('stopBtn'),
  bpmSlider: document.getElementById('bpmSlider'),
  bpmValue: document.getElementById('bpmValue'),
  bpmDown: document.getElementById('bpmDown'),
  bpmUp: document.getElementById('bpmUp'),
  tapBtn: document.getElementById('tapBtn'),
  presetSelect: document.getElementById('presetSelect'),
  timeSignature: document.getElementById('timeSignature'),
  subdivision: document.getElementById('subdivision'),
  subdivLabel: document.getElementById('subdivLabel'),
  countInBars: document.getElementById('countInBars'),
  accentBeats: document.getElementById('accentBeats'),
  clearPatternBtn: document.getElementById('clearPatternBtn'),
  barProgress: document.getElementById('barProgress'),
  savePatternBtn: document.getElementById('savePatternBtn'),
  savedList: document.getElementById('savedList'),
  soundMode: document.getElementById('soundMode'),
  metronomeOptions: document.getElementById('metronomeOptions'),
  guitarType: document.getElementById('guitarType'),
  chordSelect: document.getElementById('chordSelect'),
  previewChordBtn: document.getElementById('previewChordBtn'),
  clickVolume: document.getElementById('clickVolume'),
  guitarVolume: document.getElementById('guitarVolume'),
  shareBtn: document.getElementById('shareBtn'),
  shareToast: document.getElementById('shareToast'),
  trainerEnabled: document.getElementById('trainerEnabled'),
  trainerFields: document.getElementById('trainerFields'),
  trainerStart: document.getElementById('trainerStart'),
  trainerTarget: document.getElementById('trainerTarget'),
  trainerStep: document.getElementById('trainerStep'),
  trainerIncrement: document.getElementById('trainerIncrement'),
  trainerStatus: document.getElementById('trainerStatus'),
  stickyBpm: document.getElementById('stickyBpm'),
  stickyStatus: document.getElementById('stickyStatus'),
};

function getTimeSigConfig() {
  return TIME_SIGNATURES[timeSignature];
}

function isSixteenth() {
  return subdivision === 'sixteenth';
}

function getStepCount() {
  const cfg = getTimeSigConfig();
  return cfg.eighthSteps * (isSixteenth() ? 2 : 1);
}

function getBeatLabels() {
  const cfg = getTimeSigConfig();
  if (!isSixteenth()) return cfg.eighthLabels;
  return cfg.build16thLabels(cfg.eighthLabels, cfg.eighthDownbeats).labels;
}

function getDownbeats() {
  const cfg = getTimeSigConfig();
  if (!isSixteenth()) return cfg.eighthDownbeats;
  return cfg.build16thLabels(cfg.eighthLabels, cfg.eighthDownbeats).downbeats;
}

function getSubdivLabel() {
  return isSixteenth() ? '16th notes' : '8th notes';
}

function getStepsPerBeat() {
  const cfg = getTimeSigConfig();
  const eighthsPerBeat = cfg.eighthsPerBeat ?? 2;
  return isSixteenth() ? eighthsPerBeat * 2 : eighthsPerBeat;
}

function getNoteDuration() {
  return 60 / bpm / getStepsPerBeat();
}

function expandPatternTo16ths(eighthPattern) {
  const out = [];
  for (const cell of eighthPattern) {
    out.push(cell, '.');
  }
  return out;
}

function collapsePatternTo8ths(sixteenthPattern) {
  const out = [];
  for (let i = 0; i < sixteenthPattern.length; i += 2) {
    const a = sixteenthPattern[i];
    const b = sixteenthPattern[i + 1] ?? '.';
    out.push(a !== '.' ? a : b);
  }
  return out;
}

function fitPattern(raw, steps) {
  const next = raw.slice(0, steps);
  while (next.length < steps) next.push('.');
  return next;
}

function fitAccents(raw, steps) {
  const next = raw.slice(0, steps);
  while (next.length < steps) next.push(false);
  return next;
}

function syncAccentsLength() {
  patternAccents = fitAccents(patternAccents, getStepCount());
}

function expandAccentsTo16ths(eighthAccents) {
  const out = [];
  for (const accent of eighthAccents) {
    out.push(accent, accent);
  }
  return out;
}

function collapseAccentsTo8ths(sixteenthAccents) {
  const out = [];
  for (let i = 0; i < sixteenthAccents.length; i += 2) {
    out.push(Boolean(sixteenthAccents[i] || sixteenthAccents[i + 1]));
  }
  return out;
}

function encodeAccentsParam() {
  return patternAccents.map((accent) => (accent ? '1' : '0')).join('');
}

function parseAccentsParam(raw, steps) {
  if (!raw || !/^[01]+$/.test(raw)) return fitAccents([], steps);
  return fitAccents(raw.split('').map((bit) => bit === '1'), steps);
}

function encodeShareUrl() {
  const params = new URLSearchParams();
  params.set('p', pattern.join(''));
  params.set('a', encodeAccentsParam());
  params.set('t', timeSignature);
  params.set('s', subdivision);
  params.set('b', String(bpm));
  params.set('c', els.chordSelect.value);
  params.set('g', els.guitarType.value);
  params.set('m', els.soundMode.value);
  return `${location.origin}${location.pathname}?${params.toString()}`;
}

function applySharedState() {
  const params = new URLSearchParams(location.search);
  if (!params.has('p')) return false;

  const rawPattern = params.get('p').split('');
  const valid = rawPattern.every((c) => STRUM_TYPES.includes(c));
  if (!valid) return false;

  if (params.get('t') && TIME_SIGNATURES[params.get('t')]) {
    timeSignature = params.get('t');
    els.timeSignature.value = timeSignature;
  }
  if (params.get('s') === 'sixteenth' || params.get('s') === 'eighth') {
    subdivision = params.get('s');
    els.subdivision.value = subdivision;
  }

  pattern = fitPattern(rawPattern, getStepCount());
  patternAccents = parseAccentsParam(params.get('a'), getStepCount());
  if (params.get('b')) setBpm(Number(params.get('b')));
  if (params.get('c') && Guitar.CHORDS[params.get('c')]) els.chordSelect.value = params.get('c');
  if (params.get('g')) els.guitarType.value = params.get('g');
  if (params.get('m')) els.soundMode.value = params.get('m');
  updateSoundControls();

  updateGridColumns();
  renderBeatLabels();
  initPresets();
  renderPatternGrid();
  return true;
}

async function sharePattern() {
  const url = encodeShareUrl();
  try {
    await navigator.clipboard.writeText(url);
    els.shareToast.hidden = false;
    setTimeout(() => { els.shareToast.hidden = true; }, 2000);
  } catch {
    prompt('Copy this link:', url);
  }
}

function updateTrainerStatus() {
  if (!els.trainerEnabled.checked) {
    els.trainerStatus.textContent = 'Trainer off';
    return;
  }
  const target = Number(els.trainerTarget.value);
  els.trainerStatus.textContent = `Training: ${bpm} BPM → ${target} BPM`;
}

function initTrainerOnPlay() {
  trainerActive = els.trainerEnabled.checked;
  barsPlayed = 0;
  if (trainerActive) {
    setBpm(Number(els.trainerStart.value));
  }
  updateTrainerStatus();
}

function onBarComplete() {
  if (!trainerActive || !isPlaying) return;

  barsPlayed++;
  const every = Number(els.trainerStep.value);
  const increment = Number(els.trainerIncrement.value);
  const target = Number(els.trainerTarget.value);

  if (barsPlayed % every !== 0) return;

  if (bpm >= target) {
    els.trainerStatus.textContent = `Target reached: ${bpm} BPM`;
    return;
  }

  setBpm(Math.min(target, bpm + increment));
  updateTrainerStatus();
}

let guitarMakeup = null;

function getAudioContext() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();

    masterBus = audioCtx.createGain();
    masterBus.gain.value = MIX.MASTER;

    const compressor = audioCtx.createDynamicsCompressor();
    compressor.threshold.value = -10;
    compressor.knee.value = 12;
    compressor.ratio.value = 1.6;
    compressor.attack.value = 0.008;
    compressor.release.value = 0.16;

    guitarMakeup = audioCtx.createGain();
    guitarMakeup.gain.value = MIX.GUITAR_MAKEUP;

    guitarBus = audioCtx.createGain();
    guitarBus.gain.value = 0;

    clickBus = audioCtx.createGain();
    clickBus.gain.value = 0;

    guitarBus.connect(compressor);
    compressor.connect(guitarMakeup);
    guitarMakeup.connect(masterBus);
    clickBus.connect(masterBus);
    masterBus.connect(audioCtx.destination);
  }
  return audioCtx;
}

function getGuitarLevel() {
  return (Number(els.guitarVolume.value) / 100) * MIX.GUITAR_BUS;
}

function getClickLevel() {
  return (Number(els.clickVolume.value) / 100) * MIX.CLICK_BUS;
}

function applyMixLevels(ctx = getAudioContext()) {
  setChannelVolume(guitarBus, getGuitarLevel(), ctx);
  setChannelVolume(clickBus, getClickLevel(), ctx);
}

async function ensureAudioReady() {
  const ctx = getAudioContext();
  if (ctx.state === 'suspended') {
    await ctx.resume();
  }
  applyMixLevels(ctx);
  await Guitar.loadMutedSamples(ctx);
  return ctx;
}

function setChannelVolume(bus, level, ctx) {
  const t = ctx.currentTime;
  bus.gain.cancelScheduledValues(t);
  bus.gain.setValueAtTime(Math.max(0, level), t);
}

function scheduleAudioTime(ctx, time) {
  return Math.max(time, ctx.currentTime + 0.002);
}

function getGuitarBus() {
  getAudioContext();
  return guitarBus;
}

function getClickBus() {
  getAudioContext();
  return clickBus;
}

function clearDisplayTimeouts() {
  displayTimeouts.forEach(clearTimeout);
  displayTimeouts = [];
}

function scheduleDisplay(step, time, inCountIn, type) {
  const ctx = getAudioContext();
  const gen = playbackGeneration;
  const delay = Math.max(0, (time - ctx.currentTime) * 1000);
  const id = setTimeout(() => {
    if (!isPlaying || gen !== playbackGeneration) return;
    highlightStep(step, inCountIn);
    updateNowPlaying(inCountIn ? '.' : type, step, inCountIn);
    updateStickyStatus(inCountIn ? 'Count in…' : type, step, inCountIn);
  }, delay);
  displayTimeouts.push(id);
}

function patternCellBody(type) {
  const downArrow =
    '<svg class="cell-arrow cell-arrow-down" viewBox="0 0 24 32" aria-hidden="true"><path d="M12 3 L12 26 M12 26 L4 18 M12 26 L20 18" fill="none" stroke="currentColor" stroke-width="2.75" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const upArrow =
    '<svg class="cell-arrow cell-arrow-up" viewBox="0 0 24 32" aria-hidden="true"><path d="M12 29 L12 6 M12 6 L4 14 M12 6 L20 14" fill="none" stroke="currentColor" stroke-width="2.75" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  if (type === 'D') {
    return `<span class="cell-symbol down">D</span>${downArrow}`;
  }
  if (type === 'U') {
    return `<span class="cell-symbol up">U</span>${upArrow}`;
  }
  if (type === 'M') {
    return `<span class="cell-symbol mute">×</span>${downArrow}`;
  }
  return '<span class="cell-symbol rest">·</span>';
}

function patternCellLabel(type, accented) {
  const sym = SYMBOLS[type];
  if (accented && (type === 'D' || type === 'U')) {
    return `${sym.label} (accented)`;
  }
  return sym.label;
}

function renderPatternCell(index) {
  const type = pattern[index];
  const accented = Boolean(patternAccents[index]);
  const labels = getBeatLabels();
  const downbeats = getDownbeats();
  const beatStart = downbeats.includes(index) && index > 0 ? ' beat-start' : '';
  const active = index === currentStep ? ' active' : '';
  const accentClass = accented ? ' is-accented' : '';
  const accentOn = accented ? 'true' : 'false';

  return `
    <div class="pattern-cell type-${type}${beatStart}${active}${accentClass}" data-index="${index}">
      <button type="button" class="accent-toggle${accented ? ' is-on' : ''}" data-index="${index}" aria-label="Toggle accent on beat ${labels[index]}" aria-pressed="${accentOn}">›</button>
      <div class="pattern-cell-body" data-index="${index}" role="button" tabindex="0" aria-label="Beat ${labels[index]}: ${patternCellLabel(type, accented)}">
        ${patternCellBody(type)}
      </div>
    </div>
  `;
}

function highlightStep(step, inCountIn = false) {
  const cells = els.patternGrid.querySelectorAll('.pattern-cell');
  cells.forEach((cell, i) => {
    cell.classList.toggle('active', !inCountIn && step >= 0 && i === step);
    cell.classList.toggle('count-in-active', inCountIn && step >= 0 && i === step);
  });
  updateBarProgress(step);
}

function updateBarProgress(step) {
  if (step < 0) {
    els.barProgress.style.width = '0%';
    return;
  }
  const steps = getStepCount();
  els.barProgress.style.width = `${((step + 1) / steps) * 100}%`;
}

function updateStickyStatus(type, step, inCountIn = false) {
  if (inCountIn) {
    els.stickyStatus.textContent = 'Count in…';
    return;
  }
  if (step < 0) {
    els.stickyStatus.textContent = 'Ready';
    return;
  }
  const sym = SYMBOLS[type];
  const accentLabel = patternAccents[step] && (type === 'D' || type === 'U') ? ' (accented)' : '';
  els.stickyStatus.textContent = `${sym.label}${accentLabel} · ${getBeatLabels()[step]}`;
}

function getSoundMode() {
  return els.soundMode.value;
}

function shouldPlayClicks() {
  const mode = getSoundMode();
  return mode === 'both' || mode === 'clicks';
}

function shouldPlayGuitar() {
  return getSoundMode() !== 'clicks';
}

function updateSoundControls() {
  const clicksOn = shouldPlayClicks();
  els.metronomeOptions.hidden = !clicksOn;
}

function playClick(time, accent = false) {
  if (!shouldPlayClicks()) return;

  const ctx = getAudioContext();
  const when = scheduleAudioTime(ctx, time);

  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.connect(gain);
  gain.connect(getClickBus());

  if (accent) {
    osc.type = 'sine';
    osc.frequency.value = 1200;
  } else {
    osc.type = 'triangle';
    osc.frequency.value = 480;
  }

  const peak = accent ? MIX.CLICK_ACCENT : MIX.CLICK_NORMAL;
  const decay = accent ? 0.034 : 0.022;
  gain.gain.setValueAtTime(peak, when);
  gain.gain.exponentialRampToValueAtTime(0.001, when + decay);

  osc.start(when);
  osc.stop(when + decay + 0.004);
}

function playStrumCue(time, type, stepIndex) {
  if (type === '.') return;

  const accented = Boolean(patternAccents[stepIndex]);

  if (shouldPlayGuitar()) {
    const ctx = getAudioContext();
    const when = scheduleAudioTime(ctx, time);
    Guitar.playStrum(
      ctx,
      getGuitarBus(),
      els.chordSelect.value,
      type,
      els.guitarType.value,
      when,
      accented
    );
    return;
  }

  const ctx = getAudioContext();
  const when = scheduleAudioTime(ctx, time);
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.connect(gain);
  gain.connect(ctx.destination);

  if (type === 'D') {
    osc.type = 'triangle';
    osc.frequency.value = 180;
  } else if (type === 'U') {
    osc.type = 'sine';
    osc.frequency.value = 280;
  } else {
    osc.type = 'square';
    osc.frequency.value = 120;
  }

  gain.gain.setValueAtTime(0.08, when);
  gain.gain.exponentialRampToValueAtTime(0.001, when + 0.04);

  osc.start(when);
  osc.stop(when + 0.04);
}

function updateGridColumns() {
  const steps = getStepCount();
  const dense = steps > 8;
  const colMin = dense ? '44px' : '0';
  const cols = `repeat(${steps}, minmax(${colMin}, 1fr))`;
  els.patternGrid.style.gridTemplateColumns = cols;
  els.beatLabels.style.gridTemplateColumns = cols;
  const scroll = els.patternGrid.closest('.pattern-scroll');
  scroll?.style.setProperty('--pattern-steps', steps);
  scroll?.classList.toggle('is-dense', dense);
}

function renderBeatLabels() {
  const labels = getBeatLabels();
  const downbeats = getDownbeats();
  els.beatLabels.innerHTML = labels.map((label, i) =>
    `<span class="${downbeats.includes(i) ? 'downbeat' : ''}">${label}</span>`
  ).join('');
  els.subdivLabel.textContent = getSubdivLabel();
}

function getPresets() {
  const cfg = getTimeSigConfig();
  return isSixteenth() ? cfg.presets16 : cfg.presets8;
}

function renderPatternGrid() {
  syncAccentsLength();
  els.patternGrid.innerHTML = pattern.map((_, i) => renderPatternCell(i)).join('');
}

function updateNowPlaying(type, step, inCountIn = false) {
  const labels = getBeatLabels();

  if (inCountIn) {
    els.nowLabel.textContent = 'Count in…';
    els.beatDisplay.textContent = `Beat ${labels[step] ?? '—'}`;
    return;
  }

  if (step < 0) {
    els.nowLabel.textContent = 'Ready';
    els.beatDisplay.textContent = 'Press play to begin';
    return;
  }

  const sym = SYMBOLS[type];
  const accentLabel = patternAccents[step] && (type === 'D' || type === 'U') ? ' (accented)' : '';
  els.nowLabel.textContent = sym.label + accentLabel + ' strum';
  els.beatDisplay.textContent = `Beat ${labels[step]}`;
}

function setBpm(value) {
  bpm = Math.max(40, Math.min(220, value));
  els.bpmSlider.value = bpm;
  els.bpmValue.textContent = bpm;
  els.stickyBpm.textContent = bpm;
}

function setCellType(index, type) {
  pattern[index] = type;
  if (type === '.' || type === 'M') patternAccents[index] = false;
  updatePatternCell(index);
}

function cycleCell(index, reverse = false) {
  if (isPlaying) return;
  const current = pattern[index];
  let idx = STRUM_CYCLE.indexOf(current);
  if (idx === -1) {
    setCellType(index, reverse ? 'U' : '.');
    return;
  }
  const nextIdx = reverse
    ? (idx - 1 + STRUM_CYCLE.length) % STRUM_CYCLE.length
    : (idx + 1) % STRUM_CYCLE.length;
  setCellType(index, STRUM_CYCLE[nextIdx]);
}

function toggleAccent(index) {
  if (isPlaying) return;
  const type = pattern[index];
  if (type !== 'D' && type !== 'U') return;
  patternAccents[index] = !patternAccents[index];
  updatePatternCell(index);
}

function updatePatternCell(index) {
  const cell = els.patternGrid.querySelector(`.pattern-cell[data-index="${index}"]`);
  if (!cell) {
    renderPatternGrid();
    return;
  }
  cell.outerHTML = renderPatternCell(index);
}

function clearPattern() {
  if (isPlaying) stop();
  pattern = pattern.map(() => '.');
  patternAccents = pattern.map(() => false);
  renderPatternGrid();
}

function loadPreset(index) {
  if (isPlaying) stop();
  const presets = getPresets();
  const preset = presets[index];
  pattern = [...preset.pattern];
  patternAccents = fitAccents(preset.accents ?? pattern.map(() => false), getStepCount());
  renderPatternGrid();
}

function resizePattern(steps) {
  return fitPattern(
    isSixteenth() ? expandPatternTo16ths(collapsePatternTo8ths(pattern)) : pattern,
    steps
  );
}

function changeTimeSignature(nextSig) {
  if (isPlaying) stop();
  timeSignature = nextSig;
  els.timeSignature.value = nextSig;

  updateGridColumns();
  renderBeatLabels();
  initPresets();
  els.presetSelect.value = '0';
  pattern = [...getPresets()[0].pattern];
  patternAccents = pattern.map(() => false);
  renderPatternGrid();
}

function changeSubdivision(nextSub) {
  if (isPlaying) stop();
  subdivision = nextSub;
  els.subdivision.value = nextSub;

  if (isSixteenth()) {
    pattern = resizePattern(getStepCount());
    patternAccents = fitAccents(
      expandAccentsTo16ths(collapseAccentsTo8ths(patternAccents)),
      getStepCount()
    );
  } else {
    pattern = fitPattern(collapsePatternTo8ths(pattern), getStepCount());
    patternAccents = fitAccents(
      collapseAccentsTo8ths(patternAccents),
      getStepCount()
    );
  }

  updateGridColumns();
  renderBeatLabels();
  initPresets();
  renderPatternGrid();
}

function getSavedPatterns() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
  } catch {
    return [];
  }
}

function savePatterns(list) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
}

function renderSavedList() {
  const saved = getSavedPatterns();
  els.savedList.innerHTML = saved.map((item, i) => `
    <li class="saved-item">
      <div class="saved-item-info">
        <div class="saved-item-name">${escapeHtml(item.name)}</div>
        <div class="saved-item-pattern">${item.timeSignature ?? '4/4'} ${item.subdivision === 'sixteenth' ? '· 16ths' : ''} · ${item.pattern.join(' ')}</div>
      </div>
      <div class="saved-item-actions">
        <button type="button" data-load="${i}">Load</button>
        <button type="button" class="delete" data-delete="${i}">Delete</button>
      </div>
    </li>
  `).join('');
}

function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

function saveCurrentPattern() {
  const name = prompt('Name this pattern:', `Pattern ${getSavedPatterns().length + 1}`);
  if (!name) return;

  const saved = getSavedPatterns();
  saved.push({
    name: name.trim(),
    pattern: [...pattern],
    accents: [...patternAccents],
    timeSignature,
    subdivision,
  });
  savePatterns(saved);
  renderSavedList();
}

function getCountInSteps() {
  const bars = Number(els.countInBars.value);
  return bars * getStepCount();
}

function scheduleNote(step, time, inCountIn) {
  const steps = getStepCount();
  const stepIndex = step % steps;
  const downbeats = getDownbeats();
  const isDownbeat = downbeats.includes(stepIndex);

  if (isDownbeat) {
    const accent = els.accentBeats.checked && stepIndex === downbeats[0];
    playClick(time, accent);
  }

  const strumType = pattern[stepIndex];
  if (strumType !== '.') {
    playStrumCue(time, strumType, stepIndex);
  }
}

function scheduler() {
  const ctx = getAudioContext();
  const noteDuration = getNoteDuration();
  const steps = getStepCount();
  const scheduleAhead = 0.1;

  if (nextNoteTime < ctx.currentTime - noteDuration) {
    nextNoteTime = ctx.currentTime + 0.02;
  }

  while (nextNoteTime < ctx.currentTime + scheduleAhead) {
    let step;
    let inCountIn = false;

    if (countInRemaining > 0) {
      const totalCountIn = getCountInSteps();
      step = (totalCountIn - countInRemaining) % steps;
      inCountIn = true;
      countInRemaining--;
    } else {
      if (currentStep < 0) currentStep = 0;
      else {
        if (currentStep === steps - 1) onBarComplete();
        currentStep = (currentStep + 1) % steps;
      }
      step = currentStep;
    }

    scheduleNote(step, nextNoteTime, inCountIn);
    scheduleDisplay(step, nextNoteTime, inCountIn, pattern[step % steps]);

    nextNoteTime += noteDuration;
  }
}

function setPlayingUi(playing) {
  els.playBtn.classList.toggle('playing', playing);
  els.playBtn.innerHTML = playing
    ? '<svg viewBox="0 0 24 24" width="26" height="26"><rect fill="currentColor" x="6" y="5" width="4" height="14"/><rect fill="currentColor" x="14" y="5" width="4" height="14"/></svg>'
    : '<svg viewBox="0 0 24 24" width="26" height="26"><path fill="currentColor" d="M8 5v14l11-7z"/></svg>';
  els.playBtn.setAttribute('aria-label', playing ? 'Pause' : 'Play');
  document.body.classList.toggle('is-playing', playing);
}

async function startScheduler() {
  const ctx = await ensureAudioReady();

  clearDisplayTimeouts();
  playbackGeneration++;
  currentStep = -1;
  countInRemaining = getCountInSteps();
  nextNoteTime = ctx.currentTime + 0.05;
  isPlaying = true;

  initTrainerOnPlay();
  setPlayingUi(true);

  schedulerTimer = setInterval(scheduler, 25);
  scheduler();
}

async function resumeScheduler() {
  const ctx = await ensureAudioReady();

  playbackGeneration++;
  nextNoteTime = ctx.currentTime + 0.05;
  isPlaying = true;
  setPlayingUi(true);

  schedulerTimer = setInterval(scheduler, 25);
  scheduler();
}

function pause() {
  isPlaying = false;
  clearInterval(schedulerTimer);
  schedulerTimer = null;
  clearDisplayTimeouts();
  setPlayingUi(false);
}

function stop() {
  pause();
  playbackGeneration++;
  currentStep = -1;
  countInRemaining = 0;
  highlightStep(-1);
  updateNowPlaying('.', -1);
  updateStickyStatus('.', -1);
}

async function togglePlay() {
  if (isPlaying) pause();
  else if (currentStep >= 0 || countInRemaining > 0) await resumeScheduler();
  else await startScheduler();
}

function handleTapTempo() {
  const now = Date.now();
  tapTimes.push(now);
  if (tapTimes.length > 4) tapTimes.shift();

  if (tapTimes.length >= 2) {
    const intervals = [];
    for (let i = 1; i < tapTimes.length; i++) {
      intervals.push(tapTimes[i] - tapTimes[i - 1]);
    }
    const avgInterval = intervals.reduce((a, b) => a + b, 0) / intervals.length;
    const tappedBpm = Math.round(60000 / (avgInterval * getStepsPerBeat()));
    setBpm(tappedBpm);
  }

  els.tapBtn.textContent = tapTimes.length >= 2 ? `Tap tempo (${bpm})` : 'Tap tempo';
  setTimeout(() => { els.tapBtn.textContent = 'Tap tempo'; }, 800);
}

function initChords() {
  const keys = Object.keys(Guitar.CHORDS).filter((key) => key !== 'none');
  keys.push('none');
  els.chordSelect.innerHTML = keys.map((key) =>
    `<option value="${key}">${Guitar.CHORDS[key].name}</option>`
  ).join('');
}

async function previewChord() {
  const ctx = await ensureAudioReady();
  Guitar.preview(ctx, getGuitarBus(), els.chordSelect.value, els.guitarType.value);
}

function initPresets() {
  const presets = getPresets();
  els.presetSelect.innerHTML = presets.map((p, i) =>
    `<option value="${i}">${p.name}</option>`
  ).join('');
}

function bindEvents() {
  els.patternGrid.addEventListener('click', (e) => {
    const accentBtn = e.target.closest('.accent-toggle');
    if (accentBtn) {
      e.stopPropagation();
      toggleAccent(Number(accentBtn.dataset.index));
      return;
    }
    const body = e.target.closest('.pattern-cell-body');
    if (body) cycleCell(Number(body.dataset.index));
  });

  els.patternGrid.addEventListener('contextmenu', (e) => {
    if (e.target.closest('.accent-toggle')) return;
    const body = e.target.closest('.pattern-cell-body');
    if (body) {
      e.preventDefault();
      cycleCell(Number(body.dataset.index), true);
    }
  });

  els.patternGrid.addEventListener('keydown', (e) => {
    if (e.target.matches('.pattern-cell-body') && (e.code === 'Enter' || e.code === ' ')) {
      e.preventDefault();
      cycleCell(Number(e.target.dataset.index));
    }
  });

  els.playBtn.addEventListener('click', togglePlay);
  els.stopBtn.addEventListener('click', stop);

  els.bpmSlider.addEventListener('input', () => setBpm(Number(els.bpmSlider.value)));
  els.bpmDown.addEventListener('click', () => setBpm(bpm - 1));
  els.bpmUp.addEventListener('click', () => setBpm(bpm + 1));
  els.tapBtn.addEventListener('click', handleTapTempo);

  els.presetSelect.addEventListener('change', () => loadPreset(Number(els.presetSelect.value)));

  els.timeSignature.addEventListener('change', () => changeTimeSignature(els.timeSignature.value));

  els.subdivision.addEventListener('change', () => changeSubdivision(els.subdivision.value));

  els.soundMode.addEventListener('change', updateSoundControls);

  els.clearPatternBtn.addEventListener('click', clearPattern);

  els.guitarVolume.addEventListener('input', () => applyMixLevels());
  els.clickVolume.addEventListener('input', () => applyMixLevels());

  document.addEventListener('pointerdown', () => { void ensureAudioReady(); }, { once: true });

  els.previewChordBtn.addEventListener('click', () => { void previewChord(); });

  els.shareBtn.addEventListener('click', sharePattern);

  els.trainerEnabled.addEventListener('change', () => {
    els.trainerFields.classList.toggle('disabled', !els.trainerEnabled.checked);
    updateTrainerStatus();
  });

  els.savePatternBtn.addEventListener('click', saveCurrentPattern);

  els.savedList.addEventListener('click', (e) => {
    const loadBtn = e.target.closest('[data-load]');
    const deleteBtn = e.target.closest('[data-delete]');

    if (loadBtn) {
      const saved = getSavedPatterns();
      const item = saved[Number(loadBtn.dataset.load)];
      if (item) {
        if (isPlaying) stop();
        if (item.timeSignature && TIME_SIGNATURES[item.timeSignature]) {
          timeSignature = item.timeSignature;
          els.timeSignature.value = timeSignature;
        }
        if (item.subdivision) {
          subdivision = item.subdivision;
          els.subdivision.value = subdivision;
        }
        updateGridColumns();
        renderBeatLabels();
        initPresets();
        pattern = fitPattern(item.pattern, getStepCount());
        patternAccents = fitAccents(item.accents ?? [], getStepCount());
        renderPatternGrid();
      }
    }

    if (deleteBtn) {
      const saved = getSavedPatterns();
      saved.splice(Number(deleteBtn.dataset.delete), 1);
      savePatterns(saved);
      renderSavedList();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.target.matches('input, select, textarea')) return;

    if (e.code === 'Space') {
      e.preventDefault();
      togglePlay();
    }
    if (e.code === 'ArrowUp') {
      e.preventDefault();
      setBpm(bpm + 1);
    }
    if (e.code === 'ArrowDown') {
      e.preventDefault();
      setBpm(bpm - 1);
    }
  });
}

function init() {
  initPresets();
  initChords();
  syncAccentsLength();
  updateGridColumns();
  renderBeatLabels();
  if (!applySharedState()) renderPatternGrid();
  renderSavedList();
  bindEvents();
  setBpm(90);
  els.stickyBpm.textContent = '90';
  updateNowPlaying('.', -1);
  updateSoundControls();
  els.trainerFields.classList.toggle('disabled', !els.trainerEnabled.checked);
  updateTrainerStatus();
}

init();
