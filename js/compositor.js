// Joins two rendered pictures into one: blend modes and the morph bend for
// layers, and transitions for changing from one style to another.

/** How a layer mixes with what is beneath it. */
export const BLEND_MODES = Object.freeze(['screen', 'add', 'normal', 'multiply', 'overlay', 'lighten', 'difference']);
/** The furthest a layer can bend what is beneath it, as a share of the picture's height. */
export const MAX_BEND = 0.08;
/** Ways to change from one style to the next. */
export const TRANSITIONS = Object.freeze(['morph', 'fade', 'dissolve', 'ripple', 'cut']);

const MODES = { normal: 0, screen: 1, add: 2, multiply: 3, overlay: 4, lighten: 5, difference: 6, morph: 7, fade: 8, dissolve: 9, ripple: 10, copy: 11, map: 12, place: 13, crt: 14 };

export const QUAD_VERTEX = `#version 300 es
in vec2 vertexPosition;
out vec2 textureCoordinate;
void main() {
  textureCoordinate = vertexPosition * 0.5 + 0.5;
  gl_Position = vec4(vertexPosition, 0.0, 1.0);
}`;

const FRAGMENT = `#version 300 es
precision highp float;
in vec2 textureCoordinate;
out vec4 pixelColor;
uniform sampler2D under;
uniform sampler2D over;
uniform int mode;
uniform float amount;
uniform float clock;
uniform float aspect;
uniform float blurLevel;
uniform int bare;       // 1: nothing is beneath this layer.
uniform int clearDark;  // 1: the dark parts of the layer become empty space.
uniform float bending;  // Morph, 0 to 1.
uniform vec4 fit;       // Placing a video: scale and offset.

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123); }
float noise(vec2 p) {
  vec2 cell = floor(p), f = p - cell;
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(cell), hash(cell + vec2(1.0, 0.0)), f.x), mix(hash(cell + vec2(0.0, 1.0)), hash(cell + 1.0), f.x), f.y);
}
float clouds(vec2 p) { return noise(p) * 0.6 + noise(p * 2.1 + 3.7) * 0.28 + noise(p * 4.3 + 9.1) * 0.12; }
float light(vec4 color) { return dot(color.rgb, vec3(0.2126, 0.7152, 0.0722)); }
// The morph reads shapes from small, blurred copies of each picture, so fine
// detail such as single stars or thin walls bends smoothly instead of tearing.
float soft(sampler2D image, vec2 uv) { return light(textureLod(image, uv, blurLevel)); }
vec2 slope(sampler2D image, vec2 uv) {
  vec2 reach = vec2(0.035 / aspect, 0.035);
  return vec2(soft(image, uv + vec2(reach.x, 0.0)) - soft(image, uv - vec2(reach.x, 0.0)),
              soft(image, uv + vec2(0.0, reach.y)) - soft(image, uv - vec2(0.0, reach.y)));
}
// Each picture is pulled along the other's shapes while a cloudy front,
// guided by brightness, decides which one shows.
vec4 morph(vec2 uv, float progress) {
  float strength = sin(progress * 3.14159265);
  vec2 p = uv * vec2(aspect, 1.0);
  vec2 drift = vec2(clouds(p * 2.6 + clock * 0.12), clouds(p * 2.6 + 17.0 - clock * 0.1)) - 0.5;
  vec2 pull = (slope(over, uv) - slope(under, uv)) * 0.22 + drift * 0.22;
  vec4 a = textureLod(under, uv + pull * strength * (0.35 + progress), 0.0);
  vec4 b = textureLod(over, uv - pull * strength * (1.35 - progress), 0.0);
  float front = progress + ((soft(over, uv) - soft(under, uv)) * 0.7 + drift.x * 0.9) * strength;
  return mix(a, b, smoothstep(0.0, 1.0, clamp(front, 0.0, 1.0)));
}
// How far a layer pushes what is beneath it, in picture heights. Its edges and
// highlights act as the surface of a lens; broad shapes pull more than fine ones.
float shape(vec2 uv, float level) { vec4 color = textureLod(over, uv, level); return light(color) + 0.35 * color.a; }
vec2 bendField(vec2 uv) {
  vec2 wide = vec2(0.035 / aspect, 0.035), fine = vec2(0.009 / aspect, 0.009);
  float sharp = max(0.0, blurLevel - 2.0);
  vec2 push = 0.30 * vec2(shape(uv + vec2(wide.x, 0.0), blurLevel) - shape(uv - vec2(wide.x, 0.0), blurLevel),
                          shape(uv + vec2(0.0, wide.y), blurLevel) - shape(uv - vec2(0.0, wide.y), blurLevel))
            + 0.14 * vec2(shape(uv + vec2(fine.x, 0.0), sharp) - shape(uv - vec2(fine.x, 0.0), sharp),
                          shape(uv + vec2(0.0, fine.y), sharp) - shape(uv - vec2(0.0, fine.y), sharp));
  return push / (1.0 + length(push) / ${MAX_BEND.toFixed(3)});
}
// Dark becomes empty and light stays, at the strength it needs over any page.
// Weather styles arrive with their own empty space, which is kept as it is.
vec4 emptied(vec4 color) {
  float peak = max(color.r, max(color.g, color.b));
  float kept = peak * smoothstep(0.06, 0.34, peak);
  return color.a < 0.998 ? color : vec4(color.rgb / max(peak, 0.001) * kept, kept);
}
void main() {
  vec2 uv = textureCoordinate;
  if (mode == 7) { pixelColor = morph(uv, amount); return; }
  if (mode == 12) {
    // The bend as an image file's bytes (blue, green, red), for bending the page itself.
    // Nothing is pushed at the edges, so nothing outside the page is needed.
    vec2 inside = min(uv, 1.0 - uv) * vec2(aspect, 1.0);
    vec2 push = bendField(uv) / ${MAX_BEND.toFixed(3)} * smoothstep(0.0, 0.05, min(inside.x, inside.y));
    pixelColor = vec4(0.5, 0.5 - push.y * 0.5, 0.5 + push.x * 0.5, 1.0);
    return;
  }
  if (mode == 13) {
    vec2 place = uv * fit.xy + fit.zw;
    pixelColor = place == clamp(place, 0.0, 1.0) ? texture(under, place) : vec4(0.0);
    return;
  }
  if (mode == 14) {
    vec2 q = uv * 2.0 - 1.0;
    vec2 sampleAt = uv + q * dot(q,q) * .018 * amount;
    sampleAt.x += sin(q.y * 23.0 + clock * 4.0) * bending * amount * .004;
    vec4 picture = texture(under, clamp(sampleAt,0.,1.));
    float scan = .76 + .24 * cos(gl_FragCoord.y * 2.094395);
    float edge = max(abs(sampleAt.x-.5),abs(sampleAt.y-.5));
    pixelColor = vec4(picture.rgb * mix(1.,scan,amount),picture.a) * (1.-smoothstep(.493,.502,edge)*amount);
    return;
  }
  vec4 a = texture(under, uv);
  if (mode == 11) { pixelColor = a; return; }
  vec4 b = texture(over, uv);
  if (mode == 8) { pixelColor = mix(a, b, amount); return; }
  if (mode == 9) {
    float grain = clouds(uv * vec2(aspect, 1.0) * 5.0) * 0.8 + 0.1;
    float shown = smoothstep(grain - 0.06, grain + 0.06, amount);
    float ember = shown * (1.0 - shown) * 4.0;
    pixelColor = mix(a, b, shown) + vec4(mix(a.rgb, b.rgb, 0.5) * ember * 0.9, 0.0);
    return;
  }
  if (mode == 10) {
    vec2 away = (uv - 0.5) * vec2(aspect, 1.0);
    float reach = length(away), edge = amount * (length(vec2(aspect, 1.0)) * 0.5 + 0.3) - 0.15;
    float wave = exp(-pow((reach - edge) * 9.0, 2.0)) * sin(amount * 3.14159265);
    vec2 bend = away / max(reach, 0.001) / vec2(aspect, 1.0) * wave * 0.07;
    pixelColor = mix(texture(under, uv - bend), texture(over, uv - bend), smoothstep(edge + 0.05, edge - 0.05, reach));
    pixelColor.rgb += pixelColor.rgb * wave * 0.5;
    return;
  }
  // Blend modes. Colours are premultiplied, so where nothing is beneath a layer it simply shows as it is.
  if (clearDark == 1) b = emptied(b);
  if (bare == 1) a = vec4(0.0);
  else if (bending > 0.0) a = textureLod(under, uv + bendField(uv) / vec2(aspect, 1.0) * bending, 0.0);
  float cover = b.a * amount;
  vec3 top = b.rgb * amount, both = top * a.a;
  if (mode == 1) both = top * a.a + a.rgb * cover - top * a.rgb;
  if (mode == 2) both = min(vec3(a.a * cover), top * a.a + a.rgb * cover);
  if (mode == 3) both = top * a.rgb;
  if (mode == 4) both = mix(2.0 * top * a.rgb, a.a * cover - 2.0 * (a.a - a.rgb) * (cover - top), step(0.5 * a.a, a.rgb));
  if (mode == 5) both = max(top * a.a, a.rgb * cover);
  if (mode == 6) both = abs(top * a.a - a.rgb * cover);
  float alpha = cover + a.a * (1.0 - cover);
  pixelColor = vec4(clamp(top * (1.0 - a.a) + a.rgb * (1.0 - cover) + both, 0.0, alpha), alpha);
}`;

export function buildProgram(gl, vertex, fragment) {
  const shaders = [];
  let program = null;
  try {
    for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]]) {
      const shader = gl.createShader(type); shaders.push(shader);
      gl.shaderSource(shader, source); gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(shader) || 'Shader compilation failed.');
    }
    program = gl.createProgram();
    shaders.forEach(shader => gl.attachShader(program, shader));
    gl.bindAttribLocation(program, 0, 'vertexPosition');
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program) || 'Shader linking failed.');
    return program;
  } catch (error) {
    if (program) gl.deleteProgram(program);
    throw error;
  } finally { shaders.forEach(shader => gl.deleteShader(shader)); }
}

/** Off-screen pictures and the shader that joins them. Nothing is allocated until two layers meet. */
export function createCompositor(gl) {
  let program = null, uniforms = null;
  const pool = [];
  function acquire() {
    let target = pool.find(item => !item.used);
    if (!target) { target = { texture: gl.createTexture(), framebuffer: gl.createFramebuffer(), width: 0, height: 0, used: false }; pool.push(target); }
    const { width, height } = gl.canvas;
    if (target.width !== width || target.height !== height) {
      gl.bindTexture(gl.TEXTURE_2D, target.texture);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, width, height, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
      for (const [name, value] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.MIRRORED_REPEAT], [gl.TEXTURE_WRAP_T, gl.MIRRORED_REPEAT]]) gl.texParameteri(gl.TEXTURE_2D, name, value);
      gl.bindFramebuffer(gl.FRAMEBUFFER, target.framebuffer);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, target.texture, 0);
      target.width = width; target.height = height;
    }
    target.used = true; target.blurred = false;
    return target;
  }
  function use(under, over, mode, destination, width, height) {
    if (!program) {
      program = buildProgram(gl, QUAD_VERTEX, FRAGMENT);
      uniforms = Object.fromEntries(['under', 'over', 'mode', 'amount', 'clock', 'aspect', 'blurLevel', 'bare', 'clearDark', 'bending', 'fit'].map(name => [name, gl.getUniformLocation(program, name)]));
    }
    gl.bindFramebuffer(gl.FRAMEBUFFER, destination ? destination.framebuffer : null);
    gl.viewport(0, 0, width, height);
    gl.useProgram(program);
    [[under || over, mode === 'morph'], [over || under, true]].forEach(([image, blurred], unit) => {
      gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, image.texture);
      const small = blurred && image.blurred;
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, small ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR);
    });
    gl.uniform1i(uniforms.under, 0); gl.uniform1i(uniforms.over, 1);
    gl.uniform1f(uniforms.blurLevel, Math.max(0, Math.log2(gl.canvas.height / 26)));
    gl.uniform1i(uniforms.mode, MODES[mode] ?? MODES.fade);
    gl.uniform1f(uniforms.aspect, gl.canvas.width / gl.canvas.height);
  }
  function finish() {
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, null);
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, null);
    gl.viewport(0, 0, gl.canvas.width, gl.canvas.height);
  }
  // Small blurred copies, made once for each new picture that needs them.
  function blur(image) {
    if (image.blurred) return;
    gl.bindTexture(gl.TEXTURE_2D, image.texture); gl.generateMipmap(gl.TEXTURE_2D); image.blurred = true;
  }
  return {
    acquire,
    release(target) { if (target) target.used = false; },
    /**
     * Draw `over` on top of `under` into `destination`, or onto the canvas when it
     * is null. `under` may be null. `bend` is the morph, 0 to 1.
     */
    join(under, over, mode, amount, clock, destination, { bend = 0, clearDark = false } = {}) {
      if (mode === 'morph') { blur(under); blur(over); } else if (bend > 0) blur(over);
      use(under, over, mode, destination, gl.canvas.width, gl.canvas.height);
      gl.uniform1f(uniforms.amount, amount); gl.uniform1f(uniforms.clock, clock);
      gl.uniform1i(uniforms.bare, under ? 0 : 1); gl.uniform1i(uniforms.clearDark, clearDark ? 1 : 0); gl.uniform1f(uniforms.bending, bend);
      finish();
    },
    crt(image, amount, clock, bass) {
      use(image, null, 'crt', null, gl.canvas.width, gl.canvas.height);
      gl.uniform1f(uniforms.amount, amount);
      gl.uniform1f(uniforms.clock, clock);
      gl.uniform1f(uniforms.bending, bass);
      finish();
    },
    copy(image, destination) { use(image, null, 'copy', destination, gl.canvas.width, gl.canvas.height); finish(); },
    /** Draw a video or canvas at the size and place that `fit` describes. */
    place(image, fit, destination) { use(image, null, 'place', destination, gl.canvas.width, gl.canvas.height); gl.uniform4f(uniforms.fit, ...fit); finish(); },
    /** Write how `over` bends what is beneath it into a small picture. */
    map(over, destination, width, height) { blur(over); use(null, over, 'map', destination, width, height); finish(); },
    /** Free idle pictures once a single layer remains. */
    trim() {
      for (let index = pool.length - 1; index >= 0; index--) {
        if (pool[index].used) continue;
        gl.deleteFramebuffer(pool[index].framebuffer); gl.deleteTexture(pool[index].texture); pool.splice(index, 1);
      }
    },
    get size() { return pool.length; },
    destroy() {
      for (const target of pool) { gl.deleteFramebuffer(target.framebuffer); gl.deleteTexture(target.texture); }
      pool.length = 0;
      if (program) gl.deleteProgram(program);
      program = null;
    },
  };
}
