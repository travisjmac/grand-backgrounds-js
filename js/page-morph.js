// Bends the live page itself, text included, with one filtered element above it.
// The layer's bend is drawn small, read back and handed to an SVG filter as a map.
// Only Chrome and other Chromium browsers can do this.
import { MAX_BEND } from './compositor.js';

const SVG = 'http://www.w3.org/2000/svg';
const TARGET_FPS = 60, NOISE = 2;     // 58 counts as 60; the margin only covers measuring noise.
const CHECK_SECONDS = 3, WARM_UP = 1, STUCK_FPS = 12;
export const canBendPage = () => CSS.supports('backdrop-filter', 'url(#a)') && Boolean(navigator.userAgentData?.brands?.some(({ brand }) => /Chromium/.test(brand)));

/**
 * Watches the frame rate. Level 0 is a quarter-size map, 1 an eighth and 2 is off.
 * Each step down is final, so a visitor's computer is never tested again and again.
 */
export function createSpeedGuard(stepped) {
  let level = 0, start = null, warm = false, frames = 0, passed = false, slow = 0;
  const begin = now => { start = now; frames = 0; };
  return {
    get level() { return level; },
    /** Forget the frames so far, for example after the tab was hidden. */
    restart() { start = null; warm = false; },
    frame(now) {
      if (level === 2) return;
      if (start === null) { begin(now); return; }
      const seconds = (now - start) / 1000;
      if (!warm) { if (seconds > WARM_UP) { warm = true; begin(now); } return; }
      frames++;
      const fps = frames / seconds, stuck = seconds >= 1 && fps < STUCK_FPS;
      if (seconds < CHECK_SECONDS && !stuck) return;
      begin(now);
      if (fps >= TARGET_FPS - NOISE) { passed = true; slow = 0; return; }
      if (passed && !stuck && ++slow < 2) return; // After it has passed once, one slow patch is not enough.
      level++; start = null; warm = passed = false; slow = 0;
      stepped(level, fps);
    },
  };
}

/** Uncompressed image file around raw pixels; far quicker to make than a PNG. */
function imageFile(pixels, width, height) {
  const head = new DataView(new ArrayBuffer(54));
  head.setUint16(0, 0x424d); head.setUint32(2, 54 + pixels.length, true); head.setUint32(10, 54, true); head.setUint32(14, 40, true);
  head.setInt32(18, width, true); head.setInt32(22, height, true); head.setUint16(26, 1, true); head.setUint16(28, 32, true); head.setUint32(34, pixels.length, true);
  return new Blob([head.buffer, pixels], { type: 'image/bmp' });
}

let made = 0;
export function createPageMorph({ gl, host, fixed, warn }) {
  let parts = null, target = null, buffer = null, busy = false, turn = 0, address = null;
  const guard = createSpeedGuard((level, fps) => {
    const got = `averaged ${fps.toFixed(0)} fps, target ${TARGET_FPS}`;
    warn(level === 1 ? `performance reduced: the map that bends the page dropped from a quarter to an eighth of the window (${got})` : `performance reduced: bending the page is off, because it was still too slow (${got}). Everything else carries on`);
    if (level === 2) remove();
  });
  const make = (name, values) => { const element = document.createElementNS(SVG, name); for (const [key, value] of Object.entries(values)) element.setAttribute(key, value); return element; };
  function build() {
    const id = `grand-backgrounds-bend-${++made}`;
    const svg = make('svg', { width: 0, height: 0, 'aria-hidden': 'true' }); svg.style.cssText = 'position:absolute;width:0;height:0;pointer-events:none';
    const filter = make('filter', { id, x: 0, y: 0, width: '100%', height: '100%', 'color-interpolation-filters': 'sRGB' });
    const image = make('feImage', { x: 0, y: 0, preserveAspectRatio: 'none', result: 'map' });
    const move = make('feDisplacementMap', { in: 'SourceGraphic', in2: 'map', xChannelSelector: 'R', yChannelSelector: 'G', scale: 0 });
    filter.append(image, move); svg.append(filter);
    const glass = document.createElement('div'); glass.setAttribute('aria-hidden', 'true'); glass.dataset.grandBackgrounds = 'bend';
    glass.style.cssText = `position:${fixed ? 'fixed' : 'absolute'};inset:0;pointer-events:none;z-index:2147482999;opacity:0;backdrop-filter:url(#${id})`;
    host.append(svg, glass);
    parts = { svg, image, move, glass };
  }
  function remove() {
    turn++; busy = false;
    if (parts) { parts.svg.remove(); parts.glass.remove(); parts = null; }
    if (address) URL.revokeObjectURL(address);
    address = null;
  }
  function room(width, height) {
    if (target?.width === width && target.height === height) return;
    if (target) { gl.deleteFramebuffer(target.framebuffer); gl.deleteTexture(target.texture); }
    target = { texture: gl.createTexture(), framebuffer: gl.createFramebuffer(), width, height };
    gl.bindTexture(gl.TEXTURE_2D, target.texture); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, width, height, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    gl.bindFramebuffer(gl.FRAMEBUFFER, target.framebuffer); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, target.texture, 0);
    gl.bindTexture(gl.TEXTURE_2D, null);
  }
  async function present(pixels, width, height, mine, size) {
    const next = URL.createObjectURL(imageFile(pixels, width, height)), picture = new Image(); picture.src = next;
    try { await picture.decode(); } catch { /* The filter reports nothing; the next map replaces it. */ }
    if (mine !== turn || !parts) { URL.revokeObjectURL(next); return; }
    parts.image.setAttribute('width', size.cssWidth); parts.image.setAttribute('height', size.cssHeight);
    parts.image.setAttribute('href', next); parts.glass.style.opacity = '1';
    const old = address; address = next; busy = false;
    if (old) setTimeout(() => URL.revokeObjectURL(old), 200);
  }
  return {
    get active() { return guard.level < 2; },
    get level() { return guard.level; },
    guard,
    /** Take a new map from the layer picture `over`, unless one is still on its way. */
    capture(compositor, over, bend, size) {
      if (guard.level === 2) return;
      if (!parts) build();
      parts.move.setAttribute('scale', (2 * MAX_BEND * size.cssHeight * bend).toFixed(2));
      if (busy) return;
      busy = true;
      const mine = turn, share = guard.level ? 8 : 4, ratio = globalThis.devicePixelRatio || 1;
      const width = Math.max(8, Math.round(size.cssWidth * ratio / share)), height = Math.max(8, Math.round(size.cssHeight * ratio / share));
      room(width, height); compositor.map(over, target, width, height);
      // Read it back without making the page wait for the graphics card.
      gl.bindFramebuffer(gl.FRAMEBUFFER, target.framebuffer);
      buffer ??= gl.createBuffer(); gl.bindBuffer(gl.PIXEL_PACK_BUFFER, buffer);
      gl.bufferData(gl.PIXEL_PACK_BUFFER, width * height * 4, gl.STREAM_READ); gl.readPixels(0, 0, width, height, gl.RGBA, gl.UNSIGNED_BYTE, 0);
      gl.bindBuffer(gl.PIXEL_PACK_BUFFER, null); gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      const fence = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0); gl.flush();
      const poll = () => {
        if (mine !== turn || gl.isContextLost()) { if (mine === turn) busy = false; return; }
        if (gl.clientWaitSync(fence, 0, 0) === gl.TIMEOUT_EXPIRED) { requestAnimationFrame(poll); return; }
        gl.deleteSync(fence);
        const pixels = new Uint8Array(width * height * 4);
        gl.bindBuffer(gl.PIXEL_PACK_BUFFER, buffer); gl.getBufferSubData(gl.PIXEL_PACK_BUFFER, 0, pixels); gl.bindBuffer(gl.PIXEL_PACK_BUFFER, null);
        present(pixels, width, height, mine, size);
      };
      requestAnimationFrame(poll);
    },
    forget() { turn++; busy = false; target = buffer = null; },
    destroy() {
      remove();
      if (gl.isContextLost()) return;
      if (target) { gl.deleteFramebuffer(target.framebuffer); gl.deleteTexture(target.texture); }
      if (buffer) gl.deleteBuffer(buffer);
      target = buffer = null;
    },
  };
}
