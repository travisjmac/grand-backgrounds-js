// Weather for the storm styles: how hard it blows, when lightning strikes, and
// rain, wind and thunder made by the browser itself, so nothing is downloaded.
import { WEATHER_STYLES } from './settings.js';

const STRENGTH = { off: 0, light: 0.3, steady: 0.62, heavy: 1 };
const between = (low, high) => low + Math.random() * (high - low);

/** The weather of one layer, or null when its style has none. */
export function createWeather(style, options) {
  if (!WEATHER_STYLES.includes(style)) return null;
  let clock = between(0, 100), wait = between(1.2, 2.6), age = 99, seed = 1, far = 0.5, moments = 0;
  let amount = STRENGTH[options.storm], flash = 0;
  return {
    style,
    get amount() { return amount; },
    /** Values for the shader: amount, flash, strike seed, strike distance. */
    get uniform() { return [amount, flash, seed, far]; },
    /** Storms run faster when they are heavier, so gusts are seen as well as heard. */
    get pace() { return style === 'lightning' ? 1 : 0.62 + 0.62 * amount; },
    /** Take a new strength at once, for a picture that is standing still. */
    settle(settings) { amount = STRENGTH[settings.storm]; },
    strike() { seed = Math.floor(between(1, 900)); far = Math.random(); age = 0; flash = 1; return far; },
    /** Move on. Returns the distance of a new strike, 0 near to 1 far, or null. */
    advance(seconds, settings, levels, momentCount) {
      clock += seconds; age += seconds;
      const gust = 1 + 0.2 * Math.sin(clock * 0.43) + 0.14 * Math.sin(clock * 1.07 + 1.3);
      const goal = STRENGTH[settings.storm] * gust * (1 + 0.45 * levels.level * settings.reactivity);
      amount += (Math.min(1.25, goal) - amount) * (1 - Math.exp(-seconds / 1.1));
      // One flash and one echo of it: well under three flashes a second.
      flash = Math.exp(-age * 9) + (age > 0.17 ? 0.75 * Math.exp(-(age - 0.17) * 4.2) : 0);
      if (flash < 0.004) flash = 0;
      const surge = momentCount !== moments; moments = momentCount;
      if (!settings.lightning) return null;
      wait -= seconds * (style === 'lightning' ? 1.6 : 0.5 + STRENGTH[settings.storm] * 0.7);
      if ((wait > 0 && !surge) || age < 1.2) return null;
      wait = between(5, 15);
      return this.strike();
    },
  };
}

/** Looping noise. `smooth` rolls off the highs: 0 is hiss, near 1 is a rumble. */
function noiseBuffer(context, seconds, smooth) {
  const length = Math.round(seconds * context.sampleRate), join = Math.round(0.25 * context.sampleRate);
  const buffer = context.createBuffer(2, length, context.sampleRate);
  for (let channel = 0; channel < 2; channel++) {
    const raw = new Float32Array(length + join), data = buffer.getChannelData(channel);
    let last = 0, peak = 0;
    for (let index = 0; index < raw.length; index++) { last = last * smooth + (Math.random() * 2 - 1) * (1 - smooth); raw[index] = last; peak = Math.max(peak, Math.abs(last)); }
    // Fade the end into the beginning, so the loop has no click.
    for (let index = 0; index < length; index++) {
      const mix = Math.min(1, index / join);
      data[index] = (raw[index] * Math.sqrt(mix) + (index < join ? raw[length + index] * Math.sqrt(1 - mix) : 0)) / peak;
    }
  }
  return buffer;
}
/** Single drops: short clicks and plinks scattered through a loop. */
function dropBuffer(context, seconds, perSecond) {
  const rate = context.sampleRate, buffer = context.createBuffer(2, Math.round(seconds * rate), rate);
  for (let drop = 0; drop < seconds * perSecond; drop++) {
    const at = Math.floor(Math.random() * buffer.length), pitch = between(1400, 5200), size = between(0.1, 1) ** 2.4, fade = between(90, 420), side = Math.random();
    for (let channel = 0; channel < 2; channel++) {
      const data = buffer.getChannelData(channel), gain = size * Math.sqrt(channel ? side : 1 - side);
      for (let step = 0; step < rate * 0.03; step++) {
        const time = step / rate;
        data[(at + step) % buffer.length] += gain * Math.exp(-time * fade) * (Math.sin(time * pitch * 6.2832) * 0.6 + (Math.random() - 0.5) * 0.9) * Math.min(1, step / 12);
      }
    }
  }
  return buffer;
}
/** One roll of thunder. A near strike cracks first; a far one only rumbles. */
function thunderBuffer(context, far) {
  const rate = context.sampleRate, seconds = between(5, 8), buffer = context.createBuffer(2, Math.round(seconds * rate), rate);
  const rolls = Array.from({ length: 9 }, (_, index) => ({ at: index ? between(0.05, seconds * 0.55) : 0, size: index ? between(0.25, 0.8) : 1, fade: between(1.1, 3.2) }));
  const cracks = Array.from({ length: 5 }, () => between(0, 0.2));
  for (let channel = 0; channel < 2; channel++) {
    const data = buffer.getChannelData(channel);
    let low = 0, lower = 0, peak = 0;
    for (let index = 0; index < data.length; index++) {
      const time = index / rate, white = Math.random() * 2 - 1;
      low += (white - low) * (0.05 - 0.032 * far); lower += (low - lower) * 0.03;
      let swell = 0, crack = 0;
      for (const roll of rolls) if (time >= roll.at) swell += roll.size * Math.min(1, (time - roll.at) * 24) * Math.exp(-(time - roll.at) * roll.fade);
      if (time < 0.8) for (const at of cracks) if (time >= at) crack += Math.exp(-(time - at) * 26);
      const ending = Math.min(1, (seconds - time) * 0.8);
      data[index] = (lower * 9 * swell + low * 1.4 * swell * (1 - far) + white * crack * 0.17 * (1 - far) ** 2) * ending;
      peak = Math.max(peak, Math.abs(data[index]));
    }
    for (let index = 0; index < data.length; index++) data[index] /= peak;
  }
  return buffer;
}

/** The storm's sound. Call update() with how hard it rains and blows; thunder() after a strike. */
export function createWeatherSound(context, destination = context.destination) {
  const output = context.createGain(), squeeze = context.createDynamicsCompressor();
  squeeze.threshold.value = -8; squeeze.ratio.value = 14; squeeze.attack.value = 0.001;
  // Everything meets in the compressor first, so thunder stands out without clipping.
  output.gain.value = 0; squeeze.connect(output).connect(destination);
  const playing = new Set();
  function loop(buffer, ...filters) {
    const source = context.createBufferSource(), gain = context.createGain(); gain.gain.value = 0;
    source.buffer = buffer; source.loop = true;
    let node = source;
    for (const [type, frequency, q] of filters) { const filter = context.createBiquadFilter(); filter.type = type; filter.frequency.value = frequency; filter.Q.value = q ?? 0.5; node = node.connect(filter); }
    node.connect(gain).connect(squeeze); source.start(); playing.add(source);
    return { level: gain.gain, tone: node.frequency };
  }
  const hiss = noiseBuffer(context, 5, 0.25), rumble = noiseBuffer(context, 7, 0.97);
  const drops = loop(dropBuffer(context, 6, 70), ['highpass', 700]);
  const sheet = loop(hiss, ['highpass', 1100], ['lowpass', 8500]);
  const roar = loop(noiseBuffer(context, 6, 0.8), ['lowpass', 1300]);
  const wind = loop(rumble, ['bandpass', 420, 1.6]), howl = loop(rumble, ['bandpass', 760, 7]);
  const glide = (param, value, seconds = 0.5) => param.setTargetAtTime(value, context.currentTime, seconds);
  return {
    /** Rain, blowing and quick gusts, each 0 to about 1.2. */
    update(rain, blow, gust = 0) {
      glide(drops.level, rain > 0 ? 1.9 * Math.sqrt(rain) * (1 - 0.35 * Math.min(1, rain)) : 0);
      glide(sheet.level, 0.7 * rain ** 1.2); glide(roar.level, 1.3 * rain ** 2.2);
      glide(wind.level, 3.2 * blow ** 1.3 * (0.75 + 0.35 * gust)); glide(howl.level, 4 * blow ** 2 * (0.4 + 0.5 * gust));
      glide(wind.tone, 330 + 260 * blow + 130 * gust, 0.9); glide(howl.tone, 560 + 340 * blow + 240 * gust, 0.9);
    },
    thunder(far) {
      const source = context.createBufferSource(), gain = context.createGain();
      source.buffer = thunderBuffer(context, far); gain.gain.value = 2.6 - 1.3 * far;
      source.connect(gain).connect(squeeze); playing.add(source);
      source.onended = () => { playing.delete(source); gain.disconnect(); };
      source.start(context.currentTime + 0.12 + far * 2.4); // Light arrives before sound.
    },
    setVolume(value, seconds = 0.4) { glide(output.gain, value * 0.5, seconds); },
    stop() { for (const source of playing) { source.onended = null; try { source.stop(); } catch { /* It never started. */ } } playing.clear(); output.disconnect(); squeeze.disconnect(); },
  };
}
