// Turns sound into four numbers the shaders understand: bass, mid, treble and beat.
const BANDS = { bass: [25, 160], mid: [160, 2200], treble: [2200, 11000] };
const clamp01 = value => Math.min(1, Math.max(0, Number(value) || 0));
export const SILENCE = Object.freeze({ bass: 0, mid: 0, treble: 0, level: 0, beat: 0 });

/**
 * Find the big moments of a song: the drop after a build-up, or the band coming
 * in after a quiet verse. Each band is compared with the last few seconds. While
 * the usual bass is missing, the song is still building, so it waits for more.
 */
function createMomentFinder() {
  const WEIGHTS = [1, 0.8, 0.7]; // Bass, mids, treble.
  const now = [0, 0, 0], recent = [0, 0, 0];
  let heard = 0, silent = 0, since = 0, held = 0, usualBass = 0, bassAway = 0, strongest = 0, last = 0;
  return function find(raw, dt) {
    const ease = seconds => 1 - Math.exp(-dt / seconds);
    raw.forEach((value, index) => { now[index] += (value - now[index]) * ease(value > now[index] ? 0.05 : 0.7); });
    silent = now[0] + now[1] + now[2] < 0.06 ? silent + dt : 0;
    if (silent > 1.5) heard = strongest = usualBass = bassAway = held = 0; // Another song starts afresh.
    heard += dt; since += dt;
    let lift = 0;
    now.forEach((value, index) => {
      lift += WEIGHTS[index] * (value - recent[index]);
      recent[index] += (value - recent[index]) * ease(Math.min(5, Math.max(0.1, heard / 2)));
    });
    usualBass = Math.max(usualBass * Math.exp(-dt / 240), usualBass + (now[0] - usualBass) * ease(3));
    if (heard > 4) strongest = Math.max(lift, strongest * Math.exp(-dt / 30));
    let needed = Math.max(0.17, strongest * 0.65), drop = false;
    if (now[0] < usualBass * 0.85) { needed *= 2.2; bassAway = Math.min(4, bassAway + dt); }
    else {
      drop = bassAway > 1.5;
      if (drop) needed *= 0.6;
      bassAway = Math.max(0, bassAway - dt * 2);
    }
    // The lift has to last for a moment, so a single hit does not count.
    held = lift > needed ? held + dt * Math.min(3, lift / needed) : Math.max(0, held - dt * 2);
    const rested = since > 8 || (since > 3 && (drop || lift > last * 1.8));
    if (held <= 0.25 || heard <= 5 || !rested) return false;
    since = held = 0; last = lift;
    return true;
  };
}

/**
 * Follow a stream of frequency frames. Each band is measured against its own
 * recent peak, so a quiet recording moves the picture as much as a loud one.
 */
export function createLevelTracker() {
  const peaks = { bass: 0.25, mid: 0.2, treble: 0.12 };
  const levels = { ...SILENCE };
  let average = 0, previous = 0, sinceBeat = 1, beats = 0, moments = 0;
  const findMoment = createMomentFinder();
  return {
    get levels() { return { ...levels }; },
    get beats() { return beats; },
    get moments() { return moments; },
    update(bins, hertzPerBin, seconds) {
      const dt = Math.min(0.1, Math.max(0.001, seconds));
      const heights = [];
      for (const [name, [low, high]] of Object.entries(BANDS)) {
        const first = Math.max(1, Math.floor(low / hertzPerBin));
        const last = Math.min(bins.length - 1, Math.max(first, Math.ceil(high / hertzPerBin)));
        let sum = 0;
        for (let index = first; index <= last; index++) sum += bins[index];
        const raw = last >= first ? sum / ((last - first + 1) * 255) : 0;
        heights.push(raw);
        peaks[name] = Math.max(raw, peaks[name] * Math.exp(-dt / 9), 0.06);
        const target = raw < 0.02 ? 0 : clamp01((raw / peaks[name] - 0.25) / 0.75) ** 1.4;
        // Rise quickly, fall gently: hits land on time without flickering.
        levels[name] += (target - levels[name]) * (1 - Math.exp(-dt * (target > levels[name] ? 26 : 7)));
        if (levels[name] < 0.002) levels[name] = 0;
      }
      levels.level = levels.bass * 0.5 + levels.mid * 0.3 + levels.treble * 0.2;
      const [rawBass] = heights;
      if (findMoment(heights, dt)) moments++;
      sinceBeat += dt;
      // A beat is a sudden rise, so a steady drone does not count.
      if (rawBass > 0.08 && rawBass > previous && rawBass > average * 1.22 + 0.015 && sinceBeat > 0.22) { levels.beat = 1; sinceBeat = 0; beats++; }
      else levels.beat = levels.beat * Math.exp(-dt * 7) < 0.004 ? 0 : levels.beat * Math.exp(-dt * 7);
      previous = rawBass;
      average += (rawBass - average) * (1 - Math.exp(-dt * 5));
      return levels;
    },
  };
}

// A media element can be routed through Web Audio only once in its lifetime.
const elementRoutes = new WeakMap();
let sharedContext = null;
export function audioContext() {
  const Context = globalThis.AudioContext || globalThis.webkitAudioContext;
  if (!Context) throw new Error('Web Audio is unavailable in this browser.');
  if (!sharedContext || sharedContext.state === 'closed') sharedContext = new Context();
  return sharedContext;
}

/**
 * Listen to an <audio>/<video> element, a selector for one, a MediaStream, an
 * AudioNode or an existing AnalyserNode. Playback stays with the page.
 */
export function createAudioInput(input) {
  const source = typeof input === 'string' ? document.querySelector(input) : input;
  if (!source) throw new TypeError('connectAudio() could not find that audio source.');
  const tracker = createLevelTracker();
  let analyser, release = () => {}, element = null;
  const isAnalyser = typeof AnalyserNode !== 'undefined' && source instanceof AnalyserNode;
  if (isAnalyser) analyser = source;
  else {
    const isElement = typeof HTMLMediaElement !== 'undefined' && source instanceof HTMLMediaElement;
    const isStream = typeof MediaStream !== 'undefined' && source instanceof MediaStream;
    const isNode = typeof AudioNode !== 'undefined' && source instanceof AudioNode;
    if (!isElement && !isStream && !isNode) throw new TypeError('connectAudio() needs an audio or video element, a MediaStream, an AudioNode or an AnalyserNode.');
    let node = source;
    if (isElement) {
      element = source;
      node = elementRoutes.get(source);
      if (!node) {
        node = audioContext().createMediaElementSource(source);
        node.connect(node.context.destination); // Keep the page's sound audible.
        elementRoutes.set(source, node);
      }
    } else if (isStream) node = audioContext().createMediaStreamSource(source);
    analyser = node.context.createAnalyser();
    analyser.fftSize = 2048; analyser.smoothingTimeConstant = 0.55;
    node.connect(analyser);
    release = () => { try { node.disconnect(analyser); } catch { /* Already disconnected by the page. */ } };
  }
  const context = analyser.context;
  const wake = () => { if (context.state === 'suspended') context.resume?.().catch(() => {}); };
  element?.addEventListener('play', wake);
  wake();
  // The beat tracker keeps its short window. Attach the finer meter lazily;
  // never change a host's analyser or connect another route to the speakers.
  let meter, samples, detailed;
  const bins = new Uint8Array(analyser.frequencyBinCount);
  function sampleScope() {
    if (!meter) {
      meter = context.createAnalyser();
      meter.fftSize = 4096;
      meter.smoothingTimeConstant = .35;
      analyser.connect(meter);
      detailed = new Uint8Array(meter.frequencyBinCount);
      samples = new Float32Array(meter.fftSize);
    }
    meter.getByteFrequencyData(detailed);
    meter.getFloatTimeDomainData(samples);
    return { bins: detailed, hz: context.sampleRate / meter.fftSize, waveform: samples };
  }
  return {
    sampleScope,
    get paused() { return !!element?.paused || context.state !== 'running'; },
    read(seconds) {
      analyser.getByteFrequencyData(bins);
      return tracker.update(bins, context.sampleRate / analyser.fftSize, seconds);
    },
    get beats() { return tracker.beats; },
    get moments() { return tracker.moments; },
    destroy() {
      if (meter) analyser.disconnect(meter);
      element?.removeEventListener('play', wake); release();
    },
  };
}
