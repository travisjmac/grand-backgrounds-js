// Shared by the meters, marquee and skyline. Never expose mutable input arrays.
export const DETAILS = ['spectrum-bars', 'oscilloscope', 'copper-bars', 'falling-code', 'scrolling-text', 'synthwave'];
const clamp = x => Math.max(0, Math.min(1, x));

export function readSamples(values, length, signed = false) {
  if (!values?.length) return null;
  const output = new Float32Array(length);
  for (let i = 0; i < length; i++) {
    const pos = i * (values.length - 1) / (length - 1);
    const k = Math.floor(pos), f = pos - k;
    const v = Number(values[k]) * (1-f) + Number(values[Math.min(k+1, values.length-1)]) * f;
    output[i] = Number.isFinite(v) ? (signed ? Math.max(-1, Math.min(1, v)) : clamp(v / 100)) : 0;
  }
  return output;
}

export function createScope() {
  const bands = new Float32Array(64), wave = new Float32Array(256);
  const peaks = new Float32Array(64), hold = new Float32Array(64);
  let age = 0, drift = 1;
  function update(dt, input, levels) {
    age += dt;
    const idle = !input || input.paused;
    drift = idle ? Math.min(1,drift+dt*1.25) : 0;
    const signal = !idle && input.sampleScope ? input.sampleScope() : input;
    const { bins, hz, spectrum, waveform } = signal || {};
    for (let i = 0; i < bands.length; i++) {
      const x = i / 63;
      let value;
      if (idle) {
        const swell = .145 + .065 * Math.sin(10*x-age) + .04 * Math.cos(19*x+age*.7);
        value = Math.max(0,bands[i] - dt*1.8,swell*drift);
        if (drift === 1) value = swell;
      } else if (bins) {
        const from = 40 * 400 ** (i / 64) / hz, to = 40 * 400 ** ((i+1) / 64) / hz;
        const k = Math.floor(from);
        let height = (bins[k] || 0) * (1 - from + k) + (bins[k+1] || 0) * (from-k);
        for (let j = k+1; j < to && j < bins.length; j++) height = Math.max(height, bins[j]);
        value = height / 255;
      } else if (spectrum) value = spectrum[i];
      else {
        const a = x < .5 ? levels.bass : levels.mid, b = x < .5 ? levels.mid : levels.treble;
        value = a + (b-a) * (x < .5 ? x*2 : x*2-1);
      }
      bands[i] = clamp(value);
      if (bands[i] >= peaks[i]) { peaks[i] = bands[i]; hold[i] = .22; }
      else if (hold[i] > 0) hold[i] -= dt;
      else peaks[i] = Math.max(bands[i],peaks[i]-dt*.72);
    }
    // Keep a short real window and trigger at an upward zero crossing.
    let first = 0;
    if (waveform?.length > wave.length) {
      first = Math.floor((waveform.length - wave.length) / 2);
      while (first + wave.length < waveform.length && (waveform[first] < 0 || waveform[first-1] > 0)) first++;
    }
    for (let i = 0; i < wave.length; i++) {
      wave[i] = idle ? .08 * drift * Math.sin(i*.05 + age) : waveform?.[first+i] ?? 0;
    }
  }
  return { bands, peaks, wave, update };
}
