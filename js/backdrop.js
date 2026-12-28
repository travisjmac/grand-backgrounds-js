// The picture beneath every layer: the target's own CSS background, or one given
// in `background`. It is drawn inside the canvas, so blends and morph reach it.
const VIDEO_FILE = /^data:video\/|\.(mp4|m4v|webm|ogv|mov)([?#]|$)/i;
const LONGHANDS = ['background-color', 'background-image', 'background-size', 'background-position', 'background-repeat', 'background-origin', 'background-clip', 'background-blend-mode'];
const FITS = ['cover', 'contain', 'fill'];
const isElement = value => value instanceof HTMLImageElement || value instanceof HTMLVideoElement || value instanceof HTMLCanvasElement;

/**
 * Understand a `background` value. Returns { kind } with kind `target`, `none`,
 * `css`, `file` or `element`, or null when nothing usable was given.
 */
export function readBackground(value) {
  if (value === undefined || value === null || value === '') return null;
  if (value === 'target' || value === 'none') return { kind: value };
  if (isElement(value)) return { kind: 'element', source: value, fit: 'cover', position: 'center' };
  if (typeof value === 'object') {
    const own = readBackground(value.source);
    if (!own || own.kind === 'target' || own.kind === 'none') throw new TypeError('A background object needs a source: a file address, a CSS background, or an image, video or canvas element.');
    if (value.fit !== undefined && !FITS.includes(value.fit)) throw new RangeError(`Unknown fit "${value.fit}". Choose ${FITS.join(', ')}.`);
    return own.kind === 'css' ? own : { ...own, fit: value.fit || 'cover', position: String(value.position ?? 'center') };
  }
  const text = String(value).trim();
  if (CSS.supports('background', text)) return { kind: 'css', css: text };
  return { kind: 'file', source: text, fit: 'cover', position: 'center' };
}

/** The CSS background an element shows, as computed values. The page's own may sit on <html>. */
export function ownBackground(element) {
  const read = item => { const style = getComputedStyle(item); return Object.fromEntries(LONGHANDS.map(name => [name, style.getPropertyValue(name)])); };
  const own = read(element);
  return element === document.body && isEmpty(own) ? read(document.documentElement) : own;
}
const isClear = color => color === 'transparent' || /^rgba\(.*, 0\)$/.test(color);
export const isEmpty = style => style['background-image'] === 'none' && isClear(style['background-color']);

/** Share of the free space before the picture, from a CSS position such as "left 20%". */
function readPosition(text) {
  const names = { left: [0, null], right: [1, null], top: [null, 0], bottom: [null, 1] }, found = [null, null];
  for (const word of text.toLowerCase().split(/\s+/)) {
    if (names[word]) names[word].forEach((share, axis) => { if (share !== null) found[axis] = share; });
    else { const axis = found[0] === null ? 0 : 1; found[axis] = word.endsWith('%') ? Math.min(1, Math.max(0, parseFloat(word) / 100)) || 0 : 0.5; }
  }
  return found.map(share => share ?? 0.5);
}
/** Where a picture lands inside a box: left, top, width and height. */
export function fitBox(fit, position, width, height, boxWidth, boxHeight) {
  if (fit === 'fill') return [0, 0, boxWidth, boxHeight];
  const size = Math[fit === 'contain' ? 'min' : 'max'](boxWidth / width, boxHeight / height), [x, y] = readPosition(position);
  return [(boxWidth - width * size) * x, (boxHeight - height * size) * y, width * size, height * size];
}

function loadImage(source) {
  return new Promise((resolve, reject) => {
    const image = new Image(); image.crossOrigin = 'anonymous';
    image.onload = () => resolve(image); image.onerror = () => reject(new Error(`${String(source).slice(0, 80)} could not be read`)); image.src = source;
  });
}
async function dataAddress(address) {
  if (address.startsWith('data:')) return address;
  const response = await fetch(address);
  if (!response.ok) throw new Error(`${address} answered ${response.status}`);
  const blob = await response.blob();
  return new Promise((resolve, reject) => { const reader = new FileReader(); reader.onload = () => resolve(reader.result); reader.onerror = () => reject(reader.error); reader.readAsDataURL(blob); });
}
/** Paint a computed CSS background. The browser does the drawing, so gradients and sizes match the page. */
async function paintCss(style, cssWidth, cssHeight, width, height, files) {
  let images = style['background-image'];
  for (const [whole, , address] of images.matchAll(/url\((["']?)(.*?)\1\)/g)) {
    if (!files.has(address)) files.set(address, await dataAddress(address));
    images = images.replace(whole, `url("${files.get(address)}")`);
  }
  const canvas = document.createElement('canvas'); canvas.width = width; canvas.height = height;
  const context = canvas.getContext('2d');
  const box = document.createElement('div');
  for (const name of LONGHANDS) box.style.setProperty(name, name === 'background-image' ? images : style[name]);
  box.style.width = `${cssWidth}px`; box.style.height = `${cssHeight}px`;
  const markup = new XMLSerializer().serializeToString(box);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${cssWidth} ${cssHeight}"><foreignObject width="100%" height="100%">${markup}</foreignObject></svg>`;
  context.drawImage(await loadImage(`data:image/svg+xml,${encodeURIComponent(svg)}`), 0, 0, width, height);
  try { context.getImageData(0, 0, 1, 1); return canvas; } catch { /* Safari does not allow this; draw the common case by hand. */ }
  if (/gradient\(/.test(images)) throw new Error('this browser cannot read a CSS gradient');
  const plain = document.createElement('canvas'); plain.width = width; plain.height = height;
  const pen = plain.getContext('2d'); pen.fillStyle = style['background-color']; pen.fillRect(0, 0, width, height);
  const [first] = [...images.matchAll(/url\("(.*?)"\)/g)];
  if (first) { const image = await loadImage(first[1]); pen.drawImage(image, ...fitBox(style['background-size'].startsWith('contain') ? 'contain' : 'cover', style['background-position'].split(',')[0], image.naturalWidth, image.naturalHeight, width, height)); }
  return plain;
}

/**
 * Keeps one backdrop ready as a texture. `redraw` runs when it changes by itself,
 * and `warn` with a reason when it cannot be used.
 */
export function createBackdrop({ gl, target, warn, redraw }) {
  let key = null, current = null, image = null, live = null, texture = null, stamp = -1, turn = 0, problem = false, timer = 0, painted = '';
  const files = new Map();
  function upload(source) {
    texture ??= gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    try { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source); }
    finally { gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); }
    for (const [name, value] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.MIRRORED_REPEAT], [gl.TEXTURE_WRAP_T, gl.MIRRORED_REPEAT]]) gl.texParameteri(gl.TEXTURE_2D, name, value);
    gl.bindTexture(gl.TEXTURE_2D, null);
  }
  function fail(error) {
    problem = true; image = null; closeVideo();
    warn(`the background could not be used: ${error.message}. A file from another website needs that site's permission (CORS). The layers carry on without it`);
    redraw();
  }
  function closeVideo() { if (live?.ours) { live.element.pause(); live.element.removeAttribute('src'); live.element.load(); } live = null; }
  function openVideo(source, wanted) {
    const video = document.createElement('video');
    // Browsers only let a silent video start by itself.
    Object.assign(video, { muted: true, defaultMuted: true, loop: true, playsInline: true, crossOrigin: 'anonymous', preload: 'auto' });
    const mine = turn;
    video.addEventListener('loadeddata', () => { if (mine === turn) redraw(); });
    video.addEventListener('error', () => { if (mine === turn) fail(new Error(`${String(source).slice(0, 80)} could not be read`)); });
    video.src = source; live = { element: video, ours: true, ...wanted };
    if (playing) video.play().catch(() => {});
  }
  let playing = true;
  async function paint(size) {
    const mine = ++turn, wanted = current;
    try {
      let next = null;
      if (wanted.style) next = isEmpty(wanted.style) ? null : await paintCss(wanted.style, size.cssWidth, size.cssHeight, size.width, size.height, files);
      else {
        let picture = wanted.source;
        if (typeof picture === 'string') { try { picture = files.get(picture) || await loadImage(picture); files.set(wanted.source, picture); } catch (error) { if (mine !== turn) return; openVideo(wanted.source, wanted); return; } }
        else if (!picture.complete || !picture.naturalWidth) await picture.decode();
        next = document.createElement('canvas'); next.width = size.width; next.height = size.height;
        const context = next.getContext('2d');
        context.drawImage(picture, ...fitBox(wanted.fit, wanted.position, picture.naturalWidth, picture.naturalHeight, size.width, size.height));
        context.getImageData(0, 0, 1, 1); // Throws when another website's picture may not be read.
      }
      if (mine !== turn) return;
      image = next; stamp = -1; redraw();
    } catch (error) { if (mine === turn) fail(error); }
  }
  return {
    /** CSS that cannot be read is still shown behind the canvas by the browser. */
    get behind() { return problem && Boolean(current?.style); },
    /** Whether it moves by itself, so the picture has to be drawn again and again. */
    get live() { return Boolean(live && !problem && (live.element instanceof HTMLCanvasElement || !live.element.paused)); },
    /** Choose what to show. `wanted` is null, or what readBackground() returned with `style` for CSS. */
    show(wanted, size) {
      const name = wanted && (wanted.style ? JSON.stringify(wanted.style) : [wanted.source, wanted.fit, wanted.position]);
      const same = wanted && key && (Array.isArray(name) && Array.isArray(key) ? name.every((part, index) => part === key[index]) : name === key);
      const area = `${size.cssWidth} ${size.cssHeight} ${size.width} ${size.height}`;
      if (same) {
        if (area !== painted && !live && !problem) { painted = area; clearTimeout(timer); timer = setTimeout(() => paint(size), 120); }
        return;
      }
      turn++; clearTimeout(timer); closeVideo(); image = null; problem = false; stamp = -1; key = name; current = wanted; painted = area;
      if (!wanted) { files.clear(); return; }
      const { source } = wanted;
      if (source instanceof HTMLVideoElement || source instanceof HTMLCanvasElement) live = { element: source, ours: false, ...wanted };
      else if (typeof source === 'string' && VIDEO_FILE.test(source)) openVideo(source, wanted);
      else paint(size);
    },
    /** The backdrop as a picture for the compositor, or null while there is none. `release` it afterwards. */
    picture(compositor) {
      if (problem || !gl) return null;
      if (live) {
        const { element } = live, video = element instanceof HTMLVideoElement;
        const width = video ? element.videoWidth : element.width, height = video ? element.videoHeight : element.height;
        if (!width || !height || (video && element.readyState < 2)) return null;
        try { if (!video || stamp !== element.currentTime || !texture) { upload(element); stamp = video ? element.currentTime : 0; } }
        catch (error) { queueMicrotask(() => fail(error)); return null; }
        const target = compositor.acquire(), { width: w, height: h } = gl.canvas;
        const [left, top, wide, high] = fitBox(live.fit, live.position, width, height, w, h);
        compositor.place({ texture }, [w / wide, h / high, -left / wide, 1 - (h - top) / high], target);
        return target;
      }
      if (!image) return null;
      if (stamp !== 1) { upload(image); stamp = 1; }
      return { texture, shared: true };
    },
    play() { playing = true; if (live?.ours) live.element.play().catch(() => {}); },
    pause() { playing = false; if (live?.ours) live.element.pause(); },
    /** The graphics context is gone, and the texture with it. */
    forget() { texture = null; stamp = -1; },
    destroy() { turn++; clearTimeout(timer); closeVideo(); if (texture) gl.deleteTexture(texture); texture = image = null; files.clear(); },
  };
}
