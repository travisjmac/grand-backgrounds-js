// Changes the colours of one background while its style stays. Two sets of
// colours are on hand at any time, and a moving front decides where each shows.
import { COLOR_PRESETS } from './config.js';

export const CYCLE_STYLES = Object.freeze(['tug', 'center', 'fade']);
const DEFAULTS = { colors: ['random'], every: [3, 10], beats: 0, moments: false, style: 'tug', order: 'sequence', duration: 800 };
/** Seconds between changes at the very least. Faster flashing can trigger seizures. */
export const SHORTEST = 1 / 3;
const within = value => (Array.isArray(value) ? value[0] + Math.random() * (value[1] - value[0]) : value);
const clamp = (value, low, high) => Math.min(high, Math.max(low, value));
const ease = t => t * t * (3 - 2 * t);

const toHex = parts => `#${parts.map(part => Math.round(clamp(part, 0, 1) * 255).toString(16).padStart(2, '0')).join('')}`;
const toParts = hex => [1, 3, 5].map(at => parseInt(hex.slice(at, at + 2), 16) / 255);
const toward = (hex, goal, share) => toHex(toParts(hex).map(part => part + (goal - part) * share));
/** A colour from its hue, 0 to 1, with strength and lightness. */
function hue(turn, strength, lightness) {
  const reach = strength * Math.min(lightness, 1 - lightness), at = step => { const place = (step + turn * 12) % 12; return lightness - reach * Math.max(-1, Math.min(place - 3, 9 - place, 1)); };
  return toHex([at(0), at(8), at(4)]);
}
/** Colours for one turn. One colour alone gets a dark and a light companion, so the pattern stays visible. */
function mixed(entry, hueNow) {
  if (entry === 'random') {
    const turn = (hueNow.value + 0.22 + Math.random() * 0.56) % 1; hueNow.value = turn;
    return { custom: true, colors: [hue(turn, 0.7, 0.08), hue((turn + Math.random() * 0.1) % 1, 0.85, 0.48), hue((turn + 0.08 + Math.random() * 0.12) % 1, 0.95, 0.8)] };
  }
  if (typeof entry === 'string' && !entry.startsWith('#')) return { custom: COLOR_PRESETS[entry].custom, colors: [...COLOR_PRESETS[entry].colors] };
  const list = [entry].flat();
  return { custom: true, colors: list.length === 1 ? [toward(list[0], 0, 0.88), list[0], toward(list[0], 1, 0.65)] : [...list] };
}
const same = (one, two) => one.custom === two.custom && (!one.custom || one.colors.join() === two.colors.join());

/**
 * `own` is the background's own { custom, colors }. `start` is what is on screen
 * now, when another cycle came before this one.
 */
export function createColorCycle(request, own, start) {
  const wanted = { ...DEFAULTS, ...(request === true ? {} : request) }, tug = wanted.style === 'tug', hueNow = { value: Math.random() };
  if (request.beats && request.every === undefined) wanted.every = DEFAULTS.every; // Without music there are no beats to count.
  const list = wanted.colors.length === 1 && wanted.colors[0] !== 'random' ? [null, ...wanted.colors] : wanted.colors;
  let place = 0;
  const entry = index => (list[index] === null ? own : mixed(list[index], hueNow));
  function next(beside) {
    if (wanted.order === 'shuffle') {
      const others = list.map((_, index) => index).filter(index => index !== place);
      place = others.length ? others[Math.floor(Math.random() * others.length)] : place;
    } else place = (place + 1) % list.length;
    // Never the colours that are already on the other side.
    for (let tries = 0; tries < list.length; tries++) { const found = entry(place); if (!same(found, beside)) return found; place = (place + 1) % list.length; }
    return entry(place);
  }
  // Sides of the front. A tug of war starts with the first side covering everything.
  const sides = [start || (list[0] === 'random' ? own : entry(0)), null];
  // After another cycle, its colours stay on one side and this list begins on the other.
  sides[1] = start && list[0] !== null && !same(entry(0), start) ? entry(0) : next(sides[0]);
  let pull = -1, speed = 0, surge = 0, champion = 0, streak = 0, mean = 0; // Tug of war: -1 is all first side, 1 is all second side.
  let progress = 0, running = false; // Center and fade.
  let angle = Math.random() * 6.28, clock = 0, since = SHORTEST, wait = 0, seconds = 0, beatGoal = 0, lastBeat = null, lastMoment = null, ending = 0, done = false;
  function plan() { wait = 0; seconds = Math.max(SHORTEST, within(wanted.every) || Infinity); beatGoal = Math.round(within(wanted.beats)); }
  plan();

  function isDue(step, { beats, moments, listening }) {
    if (lastBeat === null || beats < lastBeat) lastBeat = beats;
    if (lastMoment === null || moments < lastMoment) lastMoment = moments;
    wait += step; since += step;
    const due = (wanted.moments && moments > lastMoment) || (beatGoal && listening ? beats - lastBeat >= beatGoal : wait >= seconds);
    if (!due || since < SHORTEST || running || surge) return false;
    lastBeat = beats; lastMoment = moments; since = 0; plan();
    return true;
  }
  function pullRope(step, { bass, treble, listening }) {
    const length = Math.max(0.15, wanted.duration / 1000);
    if (surge) {
      pull = clamp(pull + surge * step * 2 / length, -1, 1); speed = 0;
      if (pull !== surge) return;
      const winner = surge > 0 ? 1 : 0; surge = 0;
      streak = winner === champion ? streak + 1 : 1; champion = winner;
      if (ending === 2) { done = true; return; }
      sides[1 - winner] = ending ? own : next(sides[winner]); angle = Math.random() * 6.28;
      if (ending) { ending = 2; surge = winner ? -1 : 1; }
      return;
    }
    let goal;
    if (listening && (bass || treble)) { const lead = bass - treble; mean += (lead - mean) * Math.min(1, step / 3); goal = clamp((lead - mean) * 2.2, -0.8, 0.8); }
    else goal = 0.34 * Math.sin(clock * 2.3) + 0.26 * Math.sin(clock * 3.7 + 1.3) + 0.16 * Math.sin(clock * 0.9 + 4);
    speed += ((goal - pull) * 34 - speed * 8) * step; pull = clamp(pull + speed * step, -0.99, 0.99);
  }
  return {
    get done() { return done; },
    get sides() { return sides; },
    /** What covers most of the picture. */
    get main() { return sides[tug ? (pull > 0 ? 1 : 0) : progress > 0.5 ? 1 : 0]; },
    /** For the shaders: style (0 is one colour set), how far, time and direction. */
    get front() { return tug ? [3, pull, clock, angle] : [wanted.style === 'center' ? 2 : 1, wanted.style === 'center' ? progress : ease(progress), clock, angle]; },
    /** Go back to the background's own colours and finish. */
    end(home) { own = home; ending ||= 1; if (tug && !surge) surge = pull > 0 ? 1 : -1; },
    /** Move on. `heard` has bass, treble (0 to 1), beats, moments and listening. */
    advance(step, heard) {
      if (done) return;
      clock += step;
      const due = !ending && isDue(step, heard);
      if (tug) {
        // Whoever is ahead wins the round, but nobody wins more than twice in a row.
        if (due) { surge = pull > 0 ? 1 : -1; if (streak >= 2 && (surge > 0 ? 1 : 0) === champion) surge = -surge; }
        pullRope(step, heard); return;
      }
      if (due) running = true;
      if (ending === 1 && !running) { sides[1] = own; running = true; ending = 2; }
      if (!running) return;
      progress = wanted.duration ? Math.min(1, progress + step * 1000 / wanted.duration) : 1;
      if (progress < 1) return;
      running = false; progress = 0; sides[0] = sides[1];
      if (ending === 2) { done = true; return; }
      sides[1] = next(sides[0]);
    },
  };
}
