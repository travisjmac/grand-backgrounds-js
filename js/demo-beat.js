// A short original groove, played by the browser itself, so the pages can show
// music reactions without shipping or downloading a recording.
const TEMPO = 112;
const STEP = 60 / TEMPO / 4; // One sixteenth note, in seconds.
const CHORDS = [[57, 60, 64], [53, 57, 60], [48, 52, 55], [55, 59, 62]]; // Am, F, C, G.
const BASS = [1, 0, 0, 1, 0, 0, 1, 0, 1, 0, 0, 1, 0, 1, 0, 0];
const hertz = note => 440 * 2 ** ((note - 69) / 12);

/** Start the groove. Returns the node to pass to connectAudio(), and stop(). */
export function startDemoBeat(volume = 0.5) {
  const context = new (globalThis.AudioContext || globalThis.webkitAudioContext)();
  const output = context.createGain(); output.gain.value = volume; output.connect(context.destination);
  const noise = context.createBuffer(1, context.sampleRate * 0.2, context.sampleRate);
  const samples = noise.getChannelData(0);
  for (let index = 0; index < samples.length; index++) samples[index] = Math.random() * 2 - 1;

  function voice(source, start, length, peak, attack = 0.004, filter = null) {
    const level = context.createGain();
    level.gain.setValueAtTime(0.0001, start);
    level.gain.exponentialRampToValueAtTime(peak, start + attack);
    level.gain.exponentialRampToValueAtTime(0.0001, start + length);
    if (filter) source.connect(filter).connect(level); else source.connect(level);
    level.connect(output); source.start(start); source.stop(start + length + 0.05);
  }
  function tone(type, frequency) { const source = context.createOscillator(); source.type = type; source.frequency.value = frequency; return source; }
  function filter(type, frequency) { const node = context.createBiquadFilter(); node.type = type; node.frequency.value = frequency; return node; }
  function kick(at) { const source = tone('sine', 150); source.frequency.setValueAtTime(150, at); source.frequency.exponentialRampToValueAtTime(46, at + 0.12); voice(source, at, 0.3, 0.95); }
  function hiss(at, length, peak, from) { const source = context.createBufferSource(); source.buffer = noise; voice(source, at, length, peak, 0.002, filter('highpass', from)); }

  // Sixteen bars: a groove, two quiet bars, two that build up, then the drop.
  const LOOP = 16, QUIET = 4, BUILD = 6, DROP = 8;
  let step = 0, next = context.currentTime + 0.06;
  function play(at) {
    const place = step % 16, bar = Math.floor(step / 16), chord = CHORDS[bar % CHORDS.length], part = bar % LOOP;
    const full = part < QUIET || part >= DROP, dropped = part >= DROP;
    if (full && place % 4 === 0) kick(at);
    if (full && place % 8 === 4) hiss(at, 0.16, 0.3, 1400);
    if (full && place % 4 === 2) hiss(at, 0.06, 0.22, 7000);
    if (full && BASS[place]) voice(tone('sawtooth', hertz(chord[0] - 24)), at, STEP * 1.7, 0.3, 0.008, filter('lowpass', 420));
    if (place === 0) for (const note of chord) voice(tone('triangle', hertz(note)), at, STEP * 15, 0.09, 0.25);
    if (part >= BUILD && part < DROP) {
      const progress = (part - BUILD + place / 16) / (DROP - BUILD);
      if (progress > 0.5 || place % 2 === 0) hiss(at, 0.1, 0.05 + progress * 0.2, 900 + progress * 3000); // A drum roll that rises.
    }
    if (part === DROP && place === 0) hiss(at, 0.2, 0.5, 3000);
    if (dropped && place % 2 === 0) voice(tone('square', hertz(chord[(place / 2) % 3] + 12)), at, STEP * 1.5, 0.045, 0.005, filter('lowpass', 2600));
    step++;
  }
  // Schedule a little ahead of time, so a busy page does not disturb the rhythm.
  function fill() { while (next < context.currentTime + 0.6) { play(next); next += STEP; } }
  fill();
  const timer = setInterval(fill, 150);
  context.resume().catch(() => {});
  return {
    node: output,
    setVolume(value) { output.gain.value = value; },
    stop() { clearInterval(timer); context.close().catch(() => {}); },
  };
}
