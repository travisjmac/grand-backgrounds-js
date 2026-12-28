import test from 'node:test';
import assert from 'node:assert/strict';
import { createLevelTracker } from '../js/audio.js';

const HERTZ = 23.4375; // 48 kHz with a 2048-point analyser.
function bins(bands) {
  const data = new Uint8Array(1024);
  for (const [low, high, value] of bands) data.fill(value, Math.ceil(low / HERTZ), Math.ceil(high / HERTZ));
  return data;
}
function play(tracker, data, frames) { for (let index = 0; index < frames; index++) tracker.update(data, HERTZ, 1 / 60); return tracker.levels; }

test('silence stays at zero', () => {
  assert.deepEqual(play(createLevelTracker(), bins([]), 120), { bass: 0, mid: 0, treble: 0, level: 0, beat: 0 });
});
test('each band answers to its own part of the sound', () => {
  const low = play(createLevelTracker(), bins([[20, 170, 220]]), 30);
  assert.ok(low.bass > 0.7 && low.mid < 0.2 && low.treble === 0);
  const high = play(createLevelTracker(), bins([[2500, 11000, 200]]), 30);
  assert.ok(high.treble > 0.7 && high.bass === 0);
});
test('a quiet recording moves the picture nearly as much as a loud one', () => {
  const loud = play(createLevelTracker(), bins([[20, 170, 240]]), 30).bass;
  const quiet = play(createLevelTracker(), bins([[20, 170, 90]]), 60 * 25).bass;
  assert.ok(quiet > loud * 0.7, `${quiet} against ${loud}`);
});
test('a kick drum at 120 beats a minute is counted once per kick', () => {
  const tracker = createLevelTracker();
  for (let frame = 0; frame < 60 * 10; frame++) tracker.update(bins([[20, 170, 230 * Math.exp(-(frame % 30) / 6)]]), HERTZ, 1 / 60);
  assert.ok(tracker.beats >= 19 && tracker.beats <= 21, `${tracker.beats} beats`);
});
test('the drop is a big moment, while the build-up and a steady groove are not', () => {
  const tracker = createLevelTracker(), at = [];
  for (let frame = 0; frame < 60 * 50; frame++) {
    const time = frame / 60, hit = Math.exp(-(frame % 30) / 9), building = time >= 28 && time < 32;
    const before = tracker.moments;
    if (time < 20 || time >= 32) tracker.update(bins([[20, 170, 110 + 130 * hit], [170, 2200, 130], [2200, 11000, 50 + 60 * hit]]), HERTZ, 1 / 60);
    else tracker.update(bins([[20, 170, 50], [170, 2200, 90], [2200, 11000, building ? 20 + (time - 28) * 25 : 20]]), HERTZ, 1 / 60);
    if (tracker.moments > before) at.push(time);
  }
  assert.equal(at.length, 1, `moments at ${at}`);
  assert.ok(at[0] >= 32 && at[0] < 32.6, `the drop at 32 was found at ${at[0]}`);
});
test('a steady drone is not a beat', () => {
  const tracker = createLevelTracker();
  play(tracker, bins([[20, 170, 200]]), 600);
  assert.ok(tracker.beats <= 1);
});
