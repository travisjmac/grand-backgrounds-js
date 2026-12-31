import { RETRO } from './old-school-shaders.js';
// Fragment shader source, one entry per style. Edit here, then run `npm run build`.
// SHARED_GLSL holds the uniforms, noise and colour code that every style uses.
// Each style adds a body that writes pixelColor, plus helper functions if it needs them.
/** Where each of two colour sets shows, 0 to 1, for a background whose colours change. Also used by Galaxies. */
export const COLOR_FRONT = `uniform vec4 colorFront; // Style (0 off, 1 fade, 2 from the centre, 3 tug of war), amount, time and direction.
float colorShare(vec2 place, float shape, out float seam) {
  seam = 0.0;
  if (colorFront.x < 0.5) return 0.0;
  if (colorFront.x < 1.5) return colorFront.y;
  vec2 p = (place - 0.5) * vec2(shape, 1.0);
  float time = colorFront.z, away;
  float ragged = sin(p.x * 9.0 + time * 2.6) * 0.4 + sin(p.y * 13.0 - time * 3.4) * 0.35 + sin((p.x + p.y) * 23.0 + time * 5.2) * 0.25;
  if (colorFront.x < 2.5) away = colorFront.y * (length(vec2(shape, 1.0)) * 0.5 + 0.26) - 0.13 - length(p) + ragged * 0.03;
  else {
    vec2 rope = vec2(cos(colorFront.w), sin(colorFront.w));
    float reach = (abs(rope.x) * shape + abs(rope.y)) * 0.5 + 0.18;
    away = dot(p, rope) + colorFront.y * reach + ragged * 0.07;
  }
  seam = exp(-away * away * 900.0);
  return smoothstep(-0.035, 0.035, away);
}`;

export const SHARED_GLSL = `#version 300 es
precision highp float;
out vec4 pixelColor;
    in vec2 textureCoordinate;
// Uniforms are values JavaScript uploads before drawing each frame.
uniform vec2 resolution; // Canvas size in physical pixels.
uniform float elapsedSeconds; // Accumulated animation clock;
    // Stops on pause.
uniform vec2 pointerPosition; // Pointer position, normalized to 0..1.
uniform float density; // Number of ribbons and rings across the screen.
uniform int colorRange; // 0: palette, 1: warm, 2: cool, 3: rainbow, 4: monochrome.
uniform float bend; // The Distortion setting. Music adds to it in main().
uniform float patternScale; // Multiplier for spatial coordinates.
uniform float pointerInfluence; // Zero completely disables pointer disturbance.
uniform vec3 firstColors[3]; // Custom palette: dark, middle and highlight (RGB 0..1).
uniform vec3 secondColors[3]; // A second palette, while the colours are changing.
uniform vec2 recolored; // For each palette: 0 preserves the original effect colours.
uniform float brightness; // 1.0 keeps the original exposure.
uniform float contrast; // 1.0 keeps the original tonal range.
uniform vec4 audio; // Bass, mid, treble and beat, each 0..1. All zero without music.
uniform vec4 weather; // Weather styles: amount, flash, strike seed, strike distance.
uniform int seeThrough; // 1: weather styles draw only what falls, without their scenery. So do the drifting pieces.
uniform float audioFlow; // Extra travel accumulated from the music, in seconds.

float bass, mid, treble, beat, distortion;
vec3 backgroundColor, primaryColor, accentColor; // The palette at this pixel.
float customColors, colorSeam; // How far it replaces the original colours, and the glow where two palettes meet.
${COLOR_FRONT}

const float FULL_CIRCLE = 6.28318530718;
const int NOISE_LAYERS = 6;

// A repeatable pseudo-random number for a grid coordinate. It is not
// cryptographic randomness: repeatability makes the surface continuous.
float randomValue(vec2 gridPosition) {
    return fract(sin(dot(gridPosition, vec2(127.1, 311.7))) * 43758.5453123);
}

// Interpolate four neighbouring grid values with a smooth cubic curve.
// This turns blocky random values into a continuous two-dimensional field.
float smoothNoise(vec2 samplePoint) {
    vec2 cell = floor(samplePoint);
    // Not fract(): some graphics cards round it to 0 just below a whole number, which drew a line.
    vec2 fractionInCell = samplePoint - cell;
    vec2 blend = fractionInCell * fractionInCell * (3.0 - 2.0 * fractionInCell);

    float lowerLeft = randomValue(cell);
    float lowerRight = randomValue(cell + vec2(1.0, 0.0));
    float upperLeft = randomValue(cell + vec2(0.0, 1.0));
    float upperRight = randomValue(cell + vec2(1.0, 1.0));

    float lowerEdge = mix(lowerLeft, lowerRight, blend.x);
    float upperEdge = mix(upperLeft, upperRight, blend.x);
    return mix(lowerEdge, upperEdge, blend.y);
}

// Add six progressively smaller, finer noise layers. Rotating and shifting
// each layer reduces visible grid alignment. This is often called fBm.
float layeredNoise(vec2 samplePoint) {
    float noiseTotal = 0.0;
    float amplitude = 0.52;
    mat2 layerRotation = mat2(0.80, 0.60, -0.60, 0.80);

    for (int layer = 0;
    layer < NOISE_LAYERS;
    layer++) {
        noiseTotal += amplitude * smoothNoise(samplePoint);
        samplePoint = layerRotation * samplePoint * 2.03 + vec2(8.3, 2.8);
        amplitude *= 0.50;
    }
    return noiseTotal;
}

// The original Liquid Silk palette uses cosine waves to vary each RGB
// channel independently. Keep these defaults for the original warm look.
vec3 originalPalette(float positionOnPalette) {
    vec3 midpoint = vec3(0.24, 0.12, 0.30);
    vec3 colorRange = vec3(0.42, 0.36, 0.44);
    vec3 channelFrequency = vec3(1.0, 0.72, 0.48);
    vec3 channelOffset = vec3(0.02, 0.13, 0.31);
    return midpoint + colorRange * cos(
        FULL_CIRCLE * (channelFrequency * positionOnPalette + channelOffset)
    );
}

// A custom palette recolours the existing light pattern rather than
// replacing the geometry. Original colours pass through unchanged unless
// a preset, colour picker or colour cycle raises customColors.
// Convert a hue position on the colour wheel to RGB, without a texture.
vec3 hueColor(float hue) {
    vec3 channels = abs(fract(vec3(hue) + vec3(0.0, 0.666667, 0.333333)) * 6.0 - 3.0);
    return clamp(channels - 1.0, 0.0, 1.0);
}

vec3 finishColor(vec3 surfaceColor) {
    if (customColors > 0.0) {
        float lightLevel = clamp(dot(surfaceColor, vec3(0.2126, 0.7152, 0.0722)) * 1.7, 0.0, 1.0);
        vec3 lowerRange = mix(backgroundColor, primaryColor, smoothstep(0.0, 0.65, lightLevel));
        surfaceColor = mix(surfaceColor, mix(lowerRange, accentColor, smoothstep(0.55, 1.0, lightLevel)), customColors);
    }
    if (colorRange > 0) {
        float lightLevel = clamp(dot(surfaceColor, vec3(0.2126, 0.7152, 0.0722)) * 1.8, 0.0, 1.0);
        float hue = lightLevel;
        if (colorRange == 1) hue = 0.94 + lightLevel * 0.24;
        if (colorRange == 2) hue = 0.45 + lightLevel * 0.32;
        vec3 rangeColor = hueColor(hue);
        if (colorRange == 4) rangeColor = vec3(1.0);
        surfaceColor = rangeColor * (0.08 + lightLevel * 0.92);
    }
    surfaceColor = (surfaceColor - 0.5) * contrast + 0.5;
    return clamp(surfaceColor * brightness * (1.0 + 0.16 * bass + 0.14 * beat) * (1.0 + 0.7 * colorSeam), 0.0, 1.0);
}`;

const PRELUDE = `void main() {
  bass = audio.x; mid = audio.y; treble = audio.z; beat = audio.w;
  distortion = bend * (1.0 + 0.35 * mid);
  float second = colorShare(textureCoordinate, resolution.x / resolution.y, colorSeam);
  backgroundColor = mix(firstColors[0], secondColors[0], second);
  primaryColor = mix(firstColors[1], secondColors[1], second);
  accentColor = mix(firstColors[2], secondColors[2], second);
  customColors = mix(recolored.x, recolored.y, second);
  // Correct for screen shape so circular waves stay circular.
  vec2 aspectRatio = vec2(resolution.x / resolution.y, 1.0);
  vec2 samplePoint = (textureCoordinate - 0.5) * aspectRatio * patternScale;
  float animationTime = (elapsedSeconds + audioFlow) * 0.12;
  // Bass breathes the frame; mids sway it.
  samplePoint *= 1.0 - 0.06 * bass - 0.04 * beat;
  samplePoint += 0.035 * mid * vec2(sin(samplePoint.y * 4.0 + animationTime * 5.0), cos(samplePoint.x * 4.0 - animationTime * 4.0));
  // A pointer ripple bends the sampling coordinates instead of adding a flat overlay.
  vec2 pointer = (pointerPosition - 0.5) * aspectRatio;
  vec2 delta = samplePoint - pointer * patternScale;
  float distanceToPointer = length(delta);
  samplePoint += delta * exp(-distanceToPointer * distanceToPointer * 3.0) * sin(distanceToPointer * 12.0 - elapsedSeconds) * pointerInfluence * 0.16;`;

const CELL_FIELD = `// Nearest cell, its identity, and the even distance to the closest shared wall.
vec4 cellField(vec2 grid, float drift, float clock) {
  vec2 home = floor(grid);
  vec2 bestSite = vec2(0.0), bestCell = home;
  float nearest = 64.0;
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    vec2 cell = home + vec2(float(x), float(y));
    float seed = randomValue(cell) * 6.2831853;
    vec2 site = cell + 0.5 + 0.7 * (vec2(randomValue(cell + 5.3), randomValue(cell + 19.0)) - 0.5)
      + drift * vec2(sin(clock + seed), cos(clock * 0.8 + seed * 1.7));
    float gap = dot(grid - site, grid - site);
    if (gap < nearest) { nearest = gap; bestSite = site; bestCell = cell; }
  }
  float wall = 8.0;
  for (int y = -2; y <= 2; y++) for (int x = -2; x <= 2; x++) {
    vec2 cell = bestCell + vec2(float(x), float(y));
    if (cell == bestCell) continue;
    float seed = randomValue(cell) * 6.2831853;
    vec2 site = cell + 0.5 + 0.7 * (vec2(randomValue(cell + 5.3), randomValue(cell + 19.0)) - 0.5)
      + drift * vec2(sin(clock + seed), cos(clock * 0.8 + seed * 1.7));
    vec2 across = site - bestSite;
    wall = min(wall, dot(0.5 * (site + bestSite) - grid, across / max(length(across), 0.0001)));
  }
  return vec4(bestCell, sqrt(nearest), wall);
}`;

const WEATHER = `// Weather styles share the uniform \`weather\`: amount, flash, strike seed, strike distance.
float wander(float place, float seed) {
  return smoothNoise(vec2(place, seed)) * 0.6 + smoothNoise(vec2(place * 2.7 + 5.0, seed + 9.0)) * 0.28 + smoothNoise(vec2(place * 7.0, seed + 3.0)) * 0.12;
}
// Falling rain: thin streaks at four distances, leaning with the wind.
float rainfall(vec2 place, float amount, float clock, float lean) {
  float total = 0.0;
  for (int depth = 0; depth < 4; depth++) {
    float far = float(depth) / 3.0;
    float columns = mix(9.0, 34.0, far) * sqrt(density);
    vec2 sheet = place + 3.7 * float(depth);
    sheet.x += sheet.y * lean * (1.0 - 0.3 * far);
    float column = floor(sheet.x * columns);
    float seed = randomValue(vec2(column, 11.0 + float(depth)));
    float reach = mix(0.62, 0.3, far);
    float fall = sheet.y / reach + clock * mix(4.6, 3.6, far) * (0.85 + 0.3 * seed) + seed * 17.0;
    vec2 cell = vec2(column, floor(fall));
    float there = smoothstep(0.0, 0.08, amount * 0.72 - randomValue(cell + 2.3));
    float inside = fract(fall);
    float aside = (fract(sheet.x * columns) - 0.2 - 0.6 * randomValue(cell + 7.7)) / columns;
    float width = max(mix(0.0021, 0.0009, far), 0.75 * patternScale / resolution.y);
    float extent = mix(0.42, 0.3, far);
    float streak = smoothstep(width * 1.6, width * 0.3, abs(aside)) * smoothstep(0.0, 0.03, inside) * smoothstep(extent, 0.03, inside);
    total += streak * there * mix(0.85, 0.32, far);
  }
  return total;
}
// One jagged stroke from the clouds down to \`ground\`, with two branches.
float lightningBolt(vec2 view, float seed, float ground, float width) {
  float middle = (randomValue(vec2(seed, 1.0)) - 0.5) * resolution.x / resolution.y * 0.72;
  float path = middle + (wander(view.y * 2.4, seed) - 0.5) * 0.55 + (smoothNoise(vec2(view.y * 17.0, seed)) - 0.5) * 0.06 + (smoothNoise(vec2(view.y * 60.0, seed)) - 0.5) * 0.014;
  float glow = smoothstep(ground - 0.01, ground + 0.01, view.y) * width / (abs(view.x - path) + width * 0.35);
  for (int branch = 0; branch < 3; branch++) {
    float index = float(branch), own = randomValue(vec2(seed + index, 5.0));
    float start = 0.34 - 0.2 * index + 0.12 * own, below = start - view.y;
    float side = own > 0.5 ? 1.0 : -1.0;
    float root = middle + (wander(start * 2.4, seed) - 0.5) * 0.55;
    float twig = root + side * below * (0.55 + 0.5 * own) + (smoothNoise(vec2(view.y * 15.0, seed + 20.0 + index)) - 0.5) * 0.09 * smoothstep(0.0, 0.06, below);
    glow += 0.5 * step(0.0, below) * smoothstep(0.2 + 0.1 * own, 0.0, below) * width * 0.6 / (abs(view.x - twig) + width * 0.4);
  }
  return glow;
}
// Pine tops along a line: 1 inside a tree, 0 above it.
float pines(vec2 view, float spacing, float line, float height, float seed) {
  float inside = 0.0;
  for (int shift = 0; shift < 2; shift++) {
    float along = view.x / spacing + float(shift) * 0.5 + seed;
    float tree = floor(along), own = randomValue(vec2(tree, seed + float(shift)));
    float across = abs(fract(along) - 0.5 - (own - 0.5) * 0.3) * spacing;
    float tall = height * (0.55 + 0.65 * own);
    float down = (line + tall - view.y) / tall;
    float boughs = down * spacing * 0.55 * (0.62 + 0.38 * fract(down * 5.5 + own));
    inside = max(inside, smoothstep(0.0, 1.5 / resolution.y, boughs - across) * step(0.0, down));
  }
  return max(inside, smoothstep(1.5 / resolution.y, 0.0, view.y - line - height * 0.13));
}`;

const PIECES = `// Drifting pieces: one to a cell, on sheets at several distances.
vec2 pieceIn(vec2 sheet, float sway, out vec2 cell) {
  // Columns are staggered, so the cells never line up into rows.
  sheet.y += randomValue(vec2(floor(sheet.x), 41.0)) * 7.0;
  cell = floor(sheet);
  vec2 spot = 0.36 + 0.28 * vec2(randomValue(cell + 3.1), randomValue(cell + 8.9));
  return fract(sheet) - spot - vec2(sway, 0.0);
}
vec2 turned(vec2 place, float angle) { float c = cos(angle), s = sin(angle); return vec2(c * place.x + s * place.y, c * place.y - s * place.x); }
// The colour of one piece: its own, or one from the chosen palette or range.
vec3 pieceColor(float own, vec3 original) {
  vec3 color = original;
  color = mix(color, own < 0.42 ? primaryColor : own < 0.78 ? accentColor : mix(primaryColor, accentColor, 0.5), customColors);
  if (colorRange == 1) color = hueColor(0.94 + own * 0.24);
  if (colorRange == 2) color = hueColor(0.45 + own * 0.32);
  if (colorRange == 3) color = hueColor(own);
  if (colorRange == 4) color = vec3(0.55 + 0.45 * own);
  return clamp(((color - 0.5) * contrast + 0.5) * brightness * (1.0 + 0.16 * bass + 0.14 * beat), 0.0, 1.0);
}
// Lay one piece over what has been drawn so far. Colours carry their cover.
void lay(inout vec4 drawn, vec3 color, float cover) { drawn = vec4(min(color, 1.0) * cover, cover) + drawn * (1.0 - cover); }
// Soft round lights far out of focus.
vec3 distantLights(vec2 view, vec3 first, vec3 second, float clock) {
  vec3 glow = vec3(0.0);
  for (int sheet = 0; sheet < 2; sheet++) {
    vec2 grid = view * (3.2 + 1.7 * float(sheet)) + float(sheet) * 5.3, cell = floor(grid);
    float own = randomValue(cell + 2.0);
    vec2 spot = 0.36 + 0.28 * vec2(randomValue(cell + 6.0), randomValue(cell + 12.0));
    float size = 0.14 + 0.19 * randomValue(cell + 21.0);
    glow += mix(first, second, own) * smoothstep(size, size * 0.8, length(fract(grid) - spot)) * step(0.45, own) * (0.5 + 0.5 * sin(clock * (0.8 + own) + own * 40.0));
  }
  return glow;
}
void finishPieces(vec4 drawn, vec3 scene) {
  if (seeThrough == 1) { pixelColor = drawn * 0.99; return; }
  pixelColor = vec4(finishColor(scene) * (1.0 - drawn.a) + drawn.rgb, 1.0);
}`;

const canvasStyle = {
  helpers: 'uniform sampler2D studio;',
  body: `  vec2 q = samplePoint / aspectRatio + .5;
  vec3 ink = texture(studio, vec2(q.x,1.-q.y)).rgb;
  pixelColor = vec4(finishColor(ink),1.);`,
};
const STYLES = {
  'pipes': canvasStyle,
  'bouncing-curves': canvasStyle,
  'scrolling-text': canvasStyle,
  'wireframe': canvasStyle,
  'bouncing-logo': canvasStyle,
  'falling-blocks': canvasStyle,
  'game-of-life': canvasStyle,
  'looping-curves': canvasStyle,
  'strange-attractors': canvasStyle,

  ...RETRO,
  'spectrum-bars': {
    helpers: 'uniform vec3 audioGain; uniform float bands[64], caps[64];',
    body: `  vec2 uv = textureCoordinate;
  float count = clamp(round(density * 64.0), 8., min(128.,max(8.,floor(resolution.x / 3.))));
  float x = uv.x * count;
  int k = min(63,int((floor(x)+.5)*64./count));
  float gain = mix(mix(audioGain.x,audioGain.y,min(1.,uv.x*2.)),audioGain.z,max(0.,uv.x*2.-1.));
  float height = min(.96, bands[k]*gain*.95);
  float peak = min(.98,caps[k]*gain*.95+.009);
  float gap = smoothstep(.43,.47,abs(fract(x)-.5));
  float strip = .62 + .38*smoothstep(.04,.16,fract(uv.y*48.));
  float bar = (1.-smoothstep(height,height+.002,uv.y))*strip;
  float cap = (1.-smoothstep(.003,.007,abs(uv.y-peak)))*step(.012,peak);
  vec3 shade = mix(vec3(.02,.98,.67),vec3(1.,.87,.05),smoothstep(.2,.7,uv.y));
  shade = mix(shade,vec3(1.,.11,.2),smoothstep(.71,.94,uv.y));
  vec3 col = vec3(.005,.011,.028) + (shade*bar+cap*vec3(1.,.97,.71))*(1.-gap);
  pixelColor = vec4(finishColor(col),1.);`,
  },
  'oscilloscope': {
    helpers: 'uniform vec3 audioGain; uniform float trace[256];',
    body: `  float x = textureCoordinate.x*255.;
  int k = min(int(x),254);
  float height = mix(trace[k],trace[k+1],fract(x)) * .43 * dot(audioGain,vec3(.333333));
  float y = textureCoordinate.y-.5;
  float d = abs(y-height) / max(.0015,fwidth(y-height));
  vec2 mesh = abs(fract(textureCoordinate*vec2(16.,10.)+.5)-.5);
  vec3 col = vec3(.002,.017,.026) + vec3(.01,.065,.073)*(1.-smoothstep(.0,.026,min(mesh.x,mesh.y)));
  col += vec3(.03,1.,.75)*(.9*exp(-d*.66)+.42*exp(-abs(y-height)*52.)) + .76*exp(-d*d);
  pixelColor = vec4(finishColor(col),1.);`,
  },

  'liquid-silk': {
    body: `  samplePoint *= sqrt(density);
  // Liquid Silk: sample noise, warp the coordinates, then sample again.
  // Layered domain warping creates slow liquid folds rather than plain noise.
  vec2 firstWarp = vec2(
      layeredNoise(samplePoint * 1.25 + vec2(animationTime * 0.22, -animationTime * 0.16)),
      layeredNoise(samplePoint * 1.25 + vec2(4.7, -3.1) - vec2(animationTime * 0.13, animationTime * 0.19))
  );
  vec2 secondWarp = vec2(
      layeredNoise(samplePoint * 1.75 + 3.8 * firstWarp * distortion + vec2(-animationTime * 0.34, animationTime * 0.11)),
      layeredNoise(samplePoint * 1.65 + 3.5 * firstWarp * distortion + vec2(animationTime * 0.15, -animationTime * 0.28))
  );
  float liquid = layeredNoise(samplePoint*1.7+4.6*secondWarp*distortion);
  
  float folds = 0.5+0.5*sin(8.0*(samplePoint.x*0.48+samplePoint.y*0.22)+liquid*8.5*distortion+secondWarp.x*5.0*distortion-animationTime*1.15);
  folds = pow(folds,2.2);
  float ribbon = 0.5+0.5*sin(5.5*length(samplePoint+vec2(secondWarp.x-0.5,secondWarp.y-0.5)*0.65)-animationTime*1.2+liquid*5.0);
  
  vec3 surfaceColor = originalPalette(liquid*0.85+secondWarp.x*0.32+animationTime*0.025);
  surfaceColor = mix(vec3(0.018,0.006,0.045),surfaceColor,0.48+0.52*liquid);
  surfaceColor+=vec3(1.0,0.18,0.035)*folds*(0.48+0.55*bass);
  surfaceColor+=vec3(0.12,0.20,0.95)*pow(ribbon,4.0)*(0.26+0.6*treble);
  
  // Soft pointer disturbance and travelling highlights.
  float pointerDistance = length(samplePoint-pointer*0.22);
  surfaceColor+=vec3(0.85,0.20,0.62)*exp(-pointerDistance*pointerDistance*5.5)*(0.16+0.16*sin(elapsedSeconds*1.2))*pointerInfluence;
  surfaceColor+=0.10*originalPalette(elapsedSeconds*0.035+textureCoordinate.x+liquid)*pow(max(0.0,1.0-abs(liquid-0.56)*5.0),3.0);
  
  float vignette = 1.0-smoothstep(0.30,1.15,length(samplePoint));
  surfaceColor*=0.66+0.42*vignette;
  surfaceColor = pow(max(surfaceColor,0.0),vec3(0.88));
  pixelColor = vec4(finishColor(surfaceColor), 1.0);`,
  },
  'aurora': {
    body: `  // Several offset curtains overlap. Narrow filaments add detail inside
  // the broader haze, so zooming out reveals a field of moving light.
  vec3 aurora = vec3(0.015, 0.025, 0.08);
  for (int curtainIndex = 0; curtainIndex < 3; curtainIndex++) {
      float offset = float(curtainIndex) * 1.73;
      float warp = layeredNoise(samplePoint * 1.6 + vec2(animationTime * 0.25, offset));
      float curtain = samplePoint.y + 0.22 * sin(samplePoint.x * 2.8 + animationTime + offset);
      curtain += warp * distortion * 0.42 + offset;
      float phase = curtain * 11.0 * density + animationTime;
      float light = pow(0.5 + 0.5 * sin(phase), 10.0);
      float filaments = pow(0.5 + 0.5 * sin(samplePoint.x * 26.0 * density + warp * 8.0), 3.0);
      float haze = pow(0.5 + 0.5 * sin(curtain * 5.0 - animationTime * 0.4), 2.0);
      vec3 curtainColor = mix(vec3(0.03, 0.65, 0.48), vec3(0.35, 0.12, 0.7), float(curtainIndex) * 0.5);
      aurora += curtainColor * light * (0.25 + (0.5 + treble) * filaments) * (1.0 + 1.3 * bass);
      aurora += vec3(0.12, 0.06, 0.25) * haze * 0.18;
  }
  pixelColor = vec4(finishColor(aurora), 1.0);`,
  },
  'ripple-glass': {
    body: `  float ripple = length(samplePoint)*13.0*density+layeredNoise(samplePoint*2.0+vec2(animationTime*0.3))*distortion*4.0-animationTime*2.0;
  // A second off-centre wave intersects the main rings, adding the
  // interference patterns seen where ripples meet on water.
  float crossingWave = length(samplePoint - vec2(0.45, -0.3)) * 9.0 * density + animationTime * 1.3;
  ripple += sin(crossingWave) * 0.6 * distortion;
  // A bass hit pushes the rings out from the centre.
  ripple -= (bass * 2.4 + beat * 1.6) * exp(-length(samplePoint) * 1.4);
  float rings = 0.5+0.5*sin(ripple);
  vec3 glass = mix(vec3(0.015,0.04,0.10),vec3(0.1,0.4,0.58),rings);
  glass+=vec3(0.65,0.32,0.8)*pow(rings,12.0)*(0.55+0.7*treble);
  glass+=vec3(0.28,0.75,0.8)*pow(0.5+0.5*cos(ripple+0.4),30.0)*0.5;
  pixelColor = vec4(finishColor(glass), 1.0);`,
  },
  'ember': {
    body: `  float coals = layeredNoise(samplePoint * 1.5 * density + vec2(animationTime * 0.22, -animationTime * 0.16));
  float pulse = 0.5 + 0.5 * sin(length(samplePoint) * 7.0 * density - animationTime * 3.2);
  float core = exp(-length(samplePoint) * (1.2 + distortion * 0.35));
  vec3 ember = mix(vec3(0.04, 0.0, 0.015), vec3(0.72, 0.16, 0.03), coals);
  ember += vec3(1.0, 0.42, 0.08) * pow(pulse, 5.0) * core * (1.0 + 1.6 * bass);
  ember += vec3(1.0, 0.78, 0.35) * pow(coals, 7.0) * (0.45 + 2.0 * treble);
  pixelColor = vec4(finishColor(ember), 1.0);`,
  },
  'starfield': {
    body: `  // Starfield: most grid cells stay dark and a few become stars. Three depths
  // drift at different rates, and no star is ever smaller than a pixel can show.
  vec3 stars = vec3(0.0);
  for (int depth = 0; depth < 3; depth++) {
    float far = float(depth);
    float scale = 7.0 * density * (1.0 - 0.27 * far);
    vec2 starGrid = (samplePoint + vec2(animationTime * 0.012 * (1.0 + far * 1.4), far * 3.7)) * scale;
    vec2 cell = floor(starGrid);
    float seed = randomValue(cell + far * 13.0);
    vec2 starOffset = vec2(randomValue(cell + 3.1), randomValue(cell + 8.7)) - 0.5;
    float twinkle = 0.62 + 0.38 * sin(animationTime * 8.0 + seed * 400.0);
    float magnitude = pow(randomValue(cell + 5.5), 3.0);
    float pixel = scale * patternScale / resolution.y;
    float radius = max(0.045 + 0.05 * magnitude, pixel * (1.1 + 0.9 * magnitude));
    float away = length(fract(starGrid) - 0.5 - starOffset * 0.55);
    float star = smoothstep(radius, radius * 0.2, away) + 0.22 * magnitude * exp(-away * away * 40.0 / (0.3 + magnitude));
    vec3 tint = mix(vec3(0.68, 0.8, 1.0), vec3(1.0, 0.84, 0.66), randomValue(cell + 2.2));
    stars += mix(vec3(1.0), tint, 0.7) * star * step(0.84, seed) * twinkle * (0.45 + 0.75 * magnitude + 0.2 * far);
  }
  float dust = layeredNoise(samplePoint * 0.55 + vec2(animationTime * 0.04, distortion));
  vec3 sky = mix(vec3(0.012, 0.012, 0.04), vec3(0.10, 0.05, 0.20), dust);
  sky += stars * (1.0 + 2.2 * treble + beat);
  sky += vec3(0.40, 0.22, 0.62) * pow(dust, 3.0) * (0.4 + 1.6 * bass);
  pixelColor = vec4(finishColor(sky), 1.0);`,
  },
  'oil-slick': {
    body: `  float film = layeredNoise(samplePoint * 1.4 * density + vec2(animationTime * 0.2, -animationTime * 0.15 + mid * 0.22));
  float warp = layeredNoise(samplePoint * 2.2 + film * distortion);
  vec3 oil = hueColor(film * 0.8 + warp * 0.45 + animationTime * 0.15) * (0.25 + 0.75 * film);
  pixelColor = vec4(finishColor(oil * (0.35 + 0.65 * smoothstep(0.2 - 0.2 * bass, 0.8 - 0.25 * bass, warp))), 1.0);`,
  },
  'ink-drop': {
    body: `  vec2 drop = samplePoint - vec2(sin(animationTime * 0.3), cos(animationTime * 0.22)) * 0.15 * distortion;
  float bloom = layeredNoise(drop * 2.0 * density + animationTime * 0.1);
  float edge = smoothstep(0.35, 0.75, length(drop) * (1.25 - bloom * 0.45) * (1.0 - 0.32 * bass));
  float tendril = layeredNoise(drop * 5.0 + bloom * distortion * 3.0 + treble * 0.8);
  vec3 ink = mix(vec3(0.02, 0.03, 0.08), vec3(0.86, 0.9, 0.94), edge);
  ink = mix(ink, vec3(0.02, 0.03, 0.08), smoothstep(0.55, 0.9, tendril) * (1.0 - edge));
  pixelColor = vec4(finishColor(ink), 1.0);`,
  },
  'caustics': {
    body: `  vec2 pool = samplePoint * 3.0 * density;
  float waveA = sin(pool.x * 2.1 + animationTime) + sin(pool.y * 1.7 - animationTime * 0.8);
  float waveB = sin((pool.x + pool.y) * 1.5 + layeredNoise(pool) * distortion * 2.0 + bass * 1.4);
  float net = pow(1.0 - abs(sin(waveA * 3.0 + waveB)), 10.0);
  vec3 water = vec3(0.02, 0.07, 0.14) + vec3(0.45, 0.85, 1.0) * net * (1.0 + 1.4 * treble);
  pixelColor = vec4(finishColor(water), 1.0);`,
  },
  'lava-lamp': {
    body: `  float blobs = 0.0;
  for (int blob = 0; blob < 5; blob++) {
    float index = float(blob);
    vec2 centre = vec2(sin(animationTime * 0.35 + index * 1.7), cos(animationTime * 0.28 + index) * 0.75);
    centre += distortion * 0.18 * vec2(layeredNoise(samplePoint + index), layeredNoise(samplePoint + index + 4.0));
    blobs += exp(-length(samplePoint * density - centre) * (3.4 - 1.1 * bass));
  }
  float lamp = smoothstep(0.45, 0.9, blobs);
  vec3 lava = mix(vec3(0.12, 0.0, 0.04), vec3(1.0, 0.32, 0.04), lamp);
  lava += vec3(1.0, 0.8, 0.3) * pow(lamp, 4.0) * (0.45 + 0.6 * beat);
  pixelColor = vec4(finishColor(lava), 1.0);`,
  },
  'frost': {
    helpers: `// One feather of ice: a spine with side needles that shorten toward the tip,
// and finer needles along each of those.
float feather(vec2 point, float reach) {
  float along = clamp(point.x / reach, 0.0, 1.0);
  float side = abs(point.y);
  float spine = smoothstep(0.012, 0.0, side - 0.006 * (1.0 - along));
  float room = reach * 0.36 * (1.0 - along) * smoothstep(0.0, 0.12, along);
  // Side needles lean forward at sixty degrees.
  float lean = point.x - side * 0.577;
  float comb = abs(fract(lean * 15.0) - 0.5) / 15.0;
  float needles = smoothstep(0.011, 0.002, comb) * smoothstep(room, room * 0.55, side);
  float fine = abs(fract((point.x + side * 1.7) * 38.0) - 0.5) / 38.0;
  float barbs = smoothstep(0.006, 0.001, fine) * smoothstep(0.024, 0.008, comb) * smoothstep(room, room * 0.4, side) * 0.55;
  return (max(spine, needles * 0.8) + barbs) * step(0.0, point.x) * step(point.x, reach);
}
// Feathers scattered over the glass, each with its own place, angle and length.
float feathers(vec2 point, float salt, float grown) {
  vec2 home = floor(point);
  float ice = 0.0;
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    vec2 cell = home + vec2(float(x), float(y));
    vec2 root = cell + vec2(randomValue(cell + salt), randomValue(cell + salt + 7.7));
    float turn = randomValue(cell + salt + 3.1) * 6.2831853;
    vec2 away = point - root;
    away = mat2(cos(turn), -sin(turn), sin(turn), cos(turn)) * away;
    away.y += away.x * away.x * (randomValue(cell + salt + 5.9) - 0.5) * 0.7;
    ice = max(ice, feather(away, (0.55 + 0.45 * randomValue(cell + salt + 1.3)) * grown));
  }
  return ice;
}`,
    body: `  // Frost: feathers of ice creep in from the edge of the glass, thaw a little, and regrow.
  vec2 pane = samplePoint * density * 1.9;
  vec2 bent = pane + (vec2(layeredNoise(pane * 0.8), layeredNoise(pane * 0.8 + 7.4)) - 0.5) * 0.28 * distortion;
  vec2 edge = abs(textureCoordinate - 0.5) * 2.0;
  float inward = max(edge.x, edge.y) + (layeredNoise(pane * 0.9 + 11.0) - 0.5) * 0.8;
  float breath = 0.5 - 0.5 * cos(animationTime * 1.6 + 1.2);
  float front = mix(0.55, -0.4, breath) - 0.35 * bass;
  float covered = smoothstep(front, front + 0.5, inward);
  float grown = 0.25 + 0.75 * covered;
  float ice = max(feathers(bent * 0.8, 2.0, grown), 0.85 * feathers(bent * 1.15 + 13.0, 83.0, grown));
  ice = max(ice, 0.6 * feathers(bent * 1.9 + 5.0, 31.0, grown)) + 0.35 * feathers(bent * 3.2 + 9.0, 57.0, grown);
  float grain = layeredNoise(pane * 7.0);
  // A slow light crosses the glass and picks out the needles it meets.
  float sheen = pow(0.5 + 0.5 * sin(dot(samplePoint, vec2(1.8, 2.6)) + layeredNoise(pane) * 3.0 - animationTime * 5.0), 3.0);
  float rim = exp(-abs(inward - front - 0.15) * 9.0);
  vec3 frost = mix(vec3(0.01, 0.035, 0.08), vec3(0.045, 0.13, 0.23), layeredNoise(samplePoint * 1.2 + animationTime * 0.15));
  frost += vec3(0.3, 0.48, 0.62) * covered * (0.1 + 0.32 * grain);
  frost += vec3(0.7, 0.88, 1.0) * ice * covered * (0.42 + 0.5 * sheen + 0.7 * treble);
  frost += vec3(0.25, 0.55, 0.8) * rim * (0.12 + 0.35 * beat);
  pixelColor = vec4(finishColor(frost), 1.0);`,
  },
  'voronoi': {
    helpers: CELL_FIELD,
    body: `  // Voronoi: breathing cells with bright shared walls. Colour follows the cell.
  vec4 cell = cellField(samplePoint * 3.4 * density, 0.16 * distortion, animationTime * 2.0);
  float seed = randomValue(cell.xy + 3.7);
  float glow = 0.5 + 0.5 * sin(animationTime * 3.0 + seed * 12.0);
  vec3 cellColor = 0.5 + 0.5 * cos(vec3(0.0, 2.0, 4.0) + seed * 5.0 + mid * 1.2);
  vec3 cells = cellColor * (0.16 + 0.55 * smoothstep(0.75, 0.0, cell.z) + 0.2 * glow + 0.7 * bass * step(0.55, seed));
  cells += cellColor * exp(-cell.w * 9.0) * 0.5;
  cells += vec3(0.85, 0.95, 1.0) * smoothstep(0.035, 0.008, cell.w) * (0.8 + treble);
  pixelColor = vec4(finishColor(cells), 1.0);`,
  },
  'circuit': {
    helpers: `// A wire is shared by the two pads it joins, so every trace connects.
float wireOn(vec2 pad, float axis) { return step(0.42, randomValue(pad * 1.37 + axis * 41.7)); }
// x: trace, y: solder pad, z: how many wires meet here
vec3 traceLayer(vec2 board, float width) {
  vec2 pad = floor(board);
  vec2 local = board - pad - 0.5;
  float right = wireOn(pad, 1.0), left = wireOn(pad - vec2(1.0, 0.0), 1.0);
  float up = wireOn(pad, 2.0), down = wireOn(pad - vec2(0.0, 1.0), 2.0);
  float gap = 1.0;
  if (right > 0.5) gap = min(gap, length(vec2(local.x - clamp(local.x, 0.0, 0.5), local.y)));
  if (left > 0.5) gap = min(gap, length(vec2(local.x - clamp(local.x, -0.5, 0.0), local.y)));
  if (up > 0.5) gap = min(gap, length(vec2(local.x, local.y - clamp(local.y, 0.0, 0.5))));
  if (down > 0.5) gap = min(gap, length(vec2(local.x, local.y - clamp(local.y, -0.5, 0.0))));
  float wires = right + left + up + down;
  float ring = abs(length(local) - 0.15);
  float solder = (wires == 1.0 || wires == 3.0) ? smoothstep(width * 1.5, width * 0.4, ring) : 0.0;
  if (wires == 1.0 && length(local) < 0.13) gap = 1.0;
  return vec3(smoothstep(width * 1.6, width * 0.5, gap), solder, wires);
}`,
    body: `  // Circuit: connected traces, solder pads and chips, with signals running through.
  vec2 board = samplePoint * 5.0 * density;
  vec2 block = floor(board / 4.0);
  vec2 inBlock = (board / 4.0 - block - 0.5) * 4.0;
  float hasChip = step(0.68, randomValue(block + 2.9));
  vec2 chipSize = vec2(0.92, 0.92 - 0.5 * step(0.5, randomValue(block + 6.1)));
  vec2 outside = abs(inBlock) - chipSize;
  float chipEdge = length(max(outside, 0.0)) + min(max(outside.x, outside.y), 0.0) - 0.06;
  float chip = hasChip * smoothstep(0.02, -0.02, chipEdge);
  float outline = hasChip * smoothstep(0.035, 0.005, abs(chipEdge));
  vec3 near = traceLayer(board, 0.035);
  vec3 far = traceLayer(board * 2.0 + 17.0, 0.05);
  // Signals follow x + y, so they stay continuous through corners and junctions.
  float route = board.x + board.y + (randomValue(floor(vec2(board.x - board.y, 0.0) * 0.34)) * 3.0);
  float signal = pow(fract(route * 0.11 - animationTime * (1.5 + distortion)), 14.0);
  float counter = pow(fract(-(board.x - board.y) * 0.09 - animationTime * 1.1), 18.0);
  float lit = (signal + 0.7 * counter) * (1.0 + 1.5 * treble) + 0.35 * beat;
  vec3 green = vec3(0.1, 0.72, 0.42);
  vec3 circuit = vec3(0.004, 0.022, 0.02) + vec3(0.0, 0.03, 0.022) * layeredNoise(board * 0.5);
  circuit += green * far.x * 0.1;
  circuit += green * near.x * (0.32 + 0.5 * bass) + vec3(0.75, 1.0, 0.8) * near.x * lit;
  circuit += vec3(0.95, 0.72, 0.3) * near.y * (0.55 + lit);
  circuit = mix(circuit, vec3(0.012, 0.03, 0.034), chip);
  circuit += vec3(0.2, 0.85, 0.75) * outline * (0.5 + 0.5 * sin(animationTime * 7.0 + randomValue(block) * 20.0) * 0.5 + 0.8 * bass);
  circuit += vec3(0.95, 0.72, 0.3) * chip * smoothstep(0.07, 0.04, length(inBlock - vec2(-chipSize.x, chipSize.y) + vec2(-0.2, 0.2))) * 0.8;
  pixelColor = vec4(finishColor(circuit), 1.0);`,
  },
  'kaleidoscope': {
    body: `  // Kaleidoscope: tumbling pieces of coloured glass between two mirrors.
  float reach = length(samplePoint);
  float turn = atan(samplePoint.y, samplePoint.x) + animationTime * 0.09;
  float angle = abs(mod(turn, 1.04719755) - 0.523598775);
  vec2 glass = vec2(cos(angle), sin(angle)) * reach * density * (1.25 - 0.12 * bass);
  glass += vec2(sin(animationTime * 0.21), cos(animationTime * 0.17)) * 0.45;
  float edge = 1.0, shard = 0.0, scale = 1.0;
  for (int fold = 0; fold < 5; fold++) {
    float index = float(fold);
    float lean = 0.7 + 0.35 * distortion * sin(animationTime * 0.13 + index * 1.7) + index * 0.4;
    glass = mat2(cos(lean), -sin(lean), sin(lean), cos(lean)) * glass;
    shard += step(0.0, glass.x) * (0.31 + 0.17 * index) + step(0.0, glass.y) * (0.13 + 0.23 * index);
    edge = min(edge, min(abs(glass.x), abs(glass.y)) / scale);
    glass = (abs(glass) - vec2(0.42, 0.3)) * 1.25;
    scale *= 1.25;
  }
  vec3 dye = 0.5 + 0.5 * cos(FULL_CIRCLE * (vec3(0.0, 0.33, 0.67) + shard * 0.62 + reach * 0.12 + animationTime * 0.025));
  dye *= dye;
  float facet = 0.5 + 0.5 * sin(glass.x * 3.0 + glass.y * 2.0 + animationTime * 0.8);
  float sparkle = pow(facet, 9.0) * (0.35 + 1.4 * treble);
  vec3 mandala = dye * (0.35 + 0.6 * facet) * (0.85 + 0.5 * mid) + sparkle * (0.35 + dye);
  mandala *= smoothstep(0.0, 0.022, edge) * 0.92 + 0.08;
  mandala += (0.5 + 0.5 * dye) * smoothstep(0.03, 0.018, abs(edge - 0.028) + 0.012) * 0.25;
  mandala *= smoothstep(2.3 * patternScale, 0.2, reach) * (1.0 + 0.4 * beat);
  pixelColor = vec4(finishColor(mandala), 1.0);`,
  },
  'rain-glass': {
    body: `  // Rain glass: beads and running drops bend the blurred lights behind a window.
  vec2 lens = vec2(0.0);
  float wet = 0.0, shine = 0.0;
  for (int depth = 0; depth < 3; depth++) {
    float far = float(depth);
    vec2 scale = vec2(5.0 + far * 3.0, 1.6 + far * 0.9) * density;
    vec2 sheet = samplePoint * scale + far * 7.1;
    float column = floor(sheet.x);
    float pace = randomValue(vec2(column, 3.0 + far));
    sheet.y += animationTime * (1.6 + 2.2 * pace) * (1.0 + 0.5 * bass) + pace * 9.0;
    vec2 cell = vec2(column, floor(sheet.y));
    vec2 local = fract(sheet) - 0.5;
    float seed = randomValue(cell + 4.0);
    // Drops wander sideways as they run, and leave a trail of small beads above.
    float path = (seed - 0.5) * 0.5 + 0.09 * distortion * sin(sheet.y * 6.0 + seed * 9.0);
    vec2 away = vec2(local.x - path, (local.y + 0.28) * scale.x / scale.y);
    float drop = smoothstep(0.15, 0.03, length(away * vec2(1.0, 0.8))) * step(0.35, seed);
    vec2 bead = vec2(local.x - path, (fract(sheet.y * 7.0) - 0.5) * scale.x / scale.y / 7.0);
    float trail = smoothstep(0.075, 0.015, length(bead)) * smoothstep(-0.26, -0.18, local.y) * smoothstep(0.5, -0.1, local.y) * step(0.35, seed);
    lens += away * drop * 1.1 + bead * trail * 1.6;
    wet += drop + trail * 0.6;
    shine += smoothstep(0.05, 0.0, length(away - vec2(-0.045, 0.06))) * drop + trail * 0.12;
  }
  vec2 street = samplePoint + lens * 0.9;
  vec3 glass = mix(vec3(0.02, 0.035, 0.07), vec3(0.07, 0.12, 0.2), layeredNoise(street * 1.4 + 3.0));
  for (int lamp = 0; lamp < 7; lamp++) {
    float index = float(lamp);
    vec2 place = vec2(randomValue(vec2(index, 1.0)) - 0.5, randomValue(vec2(index, 2.0)) - 0.5) * vec2(2.0, 1.0) * patternScale;
    place.x += 0.12 * sin(animationTime * (0.7 + 0.3 * index) + index * 2.0);
    vec3 hue = 0.55 + 0.45 * cos(vec3(0.0, 1.6, 3.4) + index * 1.9);
    float soft = length(street - place);
    glass += hue * smoothstep(0.26, 0.12, soft) * 0.2 * (1.0 + 0.9 * bass) + hue * exp(-soft * soft * 14.0) * 0.16;
  }
  glass *= 0.86 + 0.5 * min(wet, 1.0);
  glass += vec3(0.75, 0.88, 1.0) * shine * (0.55 + 1.2 * treble);
  pixelColor = vec4(finishColor(glass), 1.0);`,
  },
  'galaxy': {
    body: `  float radius = length(samplePoint);
  float arm = sin(atan(samplePoint.y, samplePoint.x) * 2.0 - log(radius + 0.05) * (4.0 + distortion * 2.0) + animationTime);
  float disk = exp(-radius * 1.5 * density);
  vec3 spiral = vec3(0.03, 0.01, 0.06) + vec3(0.4, 0.22, 0.8) * disk * 0.55;
  spiral += vec3(0.92, 0.94, 1.0) * smoothstep(0.5 - 0.5 * mid, 1.0, arm) * disk * (1.0 + 0.8 * treble);
  spiral += vec3(1.0, 0.72, 0.4) * exp(-radius * radius * (16.0 - 10.0 * bass)) * (1.0 + 0.6 * beat);
  pixelColor = vec4(finishColor(spiral), 1.0);`,
  },
  'stained-glass': {
    helpers: CELL_FIELD,
    body: `  // Stained glass: even leading, rippled panes, and sunlight crossing the window.
  vec4 cell = cellField(samplePoint * 3.0 * density, 0.1 + 0.08 * distortion, animationTime * 0.9);
  float seed = randomValue(cell.xy + 8.1);
  vec3 pane = 0.5 + 0.5 * cos(vec3(0.2, 2.0, 4.0) + seed * 7.0);
  pane = mix(pane, pane * pane * 1.25, 0.6);
  float glassGrain = layeredNoise(samplePoint * 9.0 + cell.xy * 3.0);
  float beam = 0.5 + 0.5 * sin(dot(samplePoint, vec2(2.1, 1.3)) - animationTime * 4.0 + layeredNoise(samplePoint * 1.2) * 2.0 * distortion);
  float light = 0.5 + 0.35 * glassGrain + 1.05 * beam * beam + bass * 0.7 * step(0.5, seed);
  vec3 window = pane * light + vec3(1.0, 0.9, 0.7) * pow(beam, 6.0) * (0.12 + 0.3 * treble);
  // A soft bevel lets the lead read as a raised strip.
  float lead = smoothstep(0.075, 0.045, cell.w);
  vec3 metal = vec3(0.02) + vec3(0.1, 0.1, 0.12) * smoothstep(0.03, 0.0, abs(cell.w - 0.022));
  window *= 0.7 + 0.3 * smoothstep(0.045, 0.2, cell.w);
  pixelColor = vec4(finishColor(mix(window, metal, lead)), 1.0);`,
  },
  'magnetic-fields': {
    body: `  vec2 north = vec2(-0.42, 0.0);
  vec2 south = vec2(0.42, sin(animationTime * 0.6) * 0.25 * distortion + bass * 0.3);
  vec2 fromNorth = samplePoint - north;
  vec2 fromSouth = samplePoint - south;
  float alignment = dot(normalize(fromNorth + vec2(0.0001)), normalize(fromSouth + vec2(0.0001)));
  float lines = pow(0.5 + 0.5 * sin(alignment * 16.0 * density + length(fromNorth) - length(fromSouth)), 14.0);
  vec3 field = vec3(0.015, 0.02, 0.06) + vec3(0.25, 0.7, 1.0) * lines * (1.0 + 1.4 * treble);
  field += vec3(1.0, 0.35, 0.25) * exp(-dot(fromNorth, fromNorth) * 10.0);
  field += vec3(0.3, 0.45, 1.0) * exp(-dot(fromSouth, fromSouth) * 10.0);
  pixelColor = vec4(finishColor(field), 1.0);`,
  },
  'embers-rising': {
    body: `  // Embers rising: round sparks lifting off a bed of coals, swaying as they cool.
  vec3 fire = vec3(0.028, 0.004, 0.006);
  float height = textureCoordinate.y;
  float bed = layeredNoise(vec2(samplePoint.x * 2.4, samplePoint.y * 2.0 - animationTime * 1.6));
  fire += vec3(0.62, 0.12, 0.02) * bed * pow(1.0 - height, 3.0) * (1.0 + 1.2 * bass);
  fire += vec3(1.0, 0.45, 0.1) * pow(bed, 3.0) * pow(1.0 - height, 7.0) * 1.6;
  for (int depth = 0; depth < 4; depth++) {
    float far = float(depth);
    float scale = (3.2 + far * 1.7) * density;
    vec2 air = samplePoint * scale;
    air.y -= animationTime * (4.6 - 0.6 * far);
    air.x += sin(air.y * 0.9 + far * 2.1 + animationTime * 1.4) * 0.32 * (0.4 + distortion) + far * 5.3;
    vec2 cell = floor(air);
    float seed = randomValue(cell + far * 17.0);
    vec2 place = 0.25 + 0.5 * vec2(randomValue(cell + 2.7), randomValue(cell + 6.3));
    vec2 away = fract(air) - place;
    float size = 0.022 + 0.035 * randomValue(cell + 9.4);
    float glow = exp(-dot(away, away) / (size * size * 5.0)) * 0.4 + smoothstep(size, size * 0.3, length(away * vec2(1.0, 0.72)));
    float flicker = 0.65 + 0.35 * sin(animationTime * (18.0 + 14.0 * seed) + seed * 60.0);
    float life = smoothstep(1.15, 0.1, height + 0.3 * randomValue(cell + 1.9));
    vec3 heat = mix(vec3(1.0, 0.2, 0.03), vec3(1.0, 0.76, 0.34), life * flicker);
    fire += heat * glow * flicker * life * step(0.56 - 0.25 * bass, seed) * (1.25 - 0.18 * far) * (1.0 + treble);
  }
  pixelColor = vec4(finishColor(fire), 1.0);`,
  },
  'truchet': {
    body: `  // Truchet: a tile thins its arcs away, turns, and draws them back in, so
  // the paths keep reconnecting without a hard cut.
  vec2 tiles = samplePoint * 4.2 * density + 8.0;
  vec2 tileId = floor(tiles);
  vec2 local = tiles - tileId - 0.5;
  float seed = randomValue(tileId);
  float turns = animationTime * (0.3 + 0.25 * randomValue(tileId + 4.4)) + seed * 8.0;
  float turning = smoothstep(0.0, 0.3, fract(turns));
  float facing = floor(turns) + step(0.5, turning) + step(0.5, randomValue(tileId + 9.2));
  if (mod(facing, 2.0) > 0.5) local.x = -local.x;
  float drawn = abs(1.0 - 2.0 * turning);
  float arc = min(abs(length(local + 0.5) - 0.5), abs(length(local - 0.5) - 0.5));
  float width = (0.075 + 0.05 * bass) * drawn;
  float path = smoothstep(width + 0.012, width - 0.018, arc) * smoothstep(0.0, 0.2, drawn);
  float core = smoothstep(width * 0.5, 0.0, arc) * drawn;
  float flow = 0.5 + 0.5 * sin(layeredNoise(samplePoint * 1.3 + animationTime * 0.12) * (9.0 + 5.0 * distortion) - animationTime * 9.0);
  vec3 ribbon = mix(vec3(0.12, 0.45, 0.85), vec3(0.45, 0.98, 0.86), flow);
  vec3 maze = vec3(0.018, 0.024, 0.05) + ribbon * exp(-arc * 9.0) * 0.16 * drawn;
  maze = mix(maze, ribbon * (0.42 + 0.5 * flow + 0.5 * (1.0 - drawn)), path);
  maze += vec3(0.9, 1.0, 0.98) * core * (0.12 + 0.55 * pow(flow, 4.0) + 1.1 * treble);
  pixelColor = vec4(finishColor(maze), 1.0);`,
  },
  'neon-city': {
    body: `  // Neon City: a night skyline in layers above a wet, glowing street grid.
  float aspect = resolution.x / resolution.y;
  vec2 view = vec2((textureCoordinate.x - 0.5) * aspect, textureCoordinate.y - 0.36) * patternScale / 1.2;
  view.x += (pointerPosition.x - 0.5) * pointerInfluence * 0.05;
  bool street = view.y < 0.0;
  // The street mirrors the skyline; its ripples follow Distortion.
  vec2 seen = vec2(view.x, abs(view.y));
  if (street) seen += vec2((smoothNoise(vec2(view.x * 9.0, view.y * 60.0 + animationTime * 2.0)) - 0.5) * 0.09 * (0.3 + distortion), 0.0);
  vec3 city = mix(vec3(0.42, 0.05, 0.38), vec3(0.015, 0.01, 0.06), smoothstep(0.0, 0.55, seen.y));
  city += vec3(1.0, 0.25, 0.4) * exp(-seen.y * 7.0) * (0.25 + 0.5 * bass);
  for (int row = 0; row < 3; row++) {
    float near = float(row);
    float width = (0.055 + 0.03 * near) / (0.55 + 0.45 * density / 1.8);
    float along = seen.x / width + animationTime * (0.12 + 0.13 * near) + near * 37.0;
    float block = floor(along), across = fract(along);
    float seed = randomValue(vec2(block, near + 3.0));
    float height = (0.5 - 0.115 * near) * (0.35 + 0.65 * seed);
    float setback = step(0.55, randomValue(vec2(block, near + 8.0))) * 0.18 * step(height * 0.72, seen.y);
    if (seen.y > height || across < 0.03 + setback || across > 0.97 - setback) continue;
    vec3 hue = 0.55 + 0.45 * cos(vec3(0.0, 2.2, 4.0) + seed * 7.0 + near);
    vec3 tower = mix(vec3(0.1, 0.03, 0.17), vec3(0.012, 0.01, 0.035), near * 0.5);
    vec2 floors = vec2(across * (5.0 + floor(seed * 3.0)), seen.y / (0.013 + 0.004 * near));
    vec2 pane = fract(floors);
    float lit = randomValue(floor(floors) + vec2(block * 7.0, near * 31.0));
    float awake = step(0.6 - 0.2 * mid, fract(lit + floor(animationTime * 0.25 + lit * 9.0) * 0.37));
    float window = step(0.22, pane.x) * step(pane.x, 0.8) * step(0.25, pane.y) * step(pane.y, 0.75);
    tower += mix(vec3(1.0, 0.72, 0.36), hue, step(0.6, seed)) * window * awake * (0.4 + 0.25 * near) * (1.0 + 0.8 * beat);
    // Neon trim along the roof, and a sign down some of the towers.
    tower += hue * smoothstep(0.007, 0.0, height - seen.y) * (0.7 + 1.2 * treble);
    float sign = step(0.74, randomValue(vec2(block, near + 5.0))) * step(abs(across - 0.5), 0.09) * step(height * 0.3, seen.y) * step(seen.y, height * 0.85);
    tower = mix(tower, hue * (0.75 + 0.7 * bass + 0.15 * sin(animationTime * 3.0 + seed * 40.0)), sign * step(0.12, fract(seen.y * 40.0)));
    city = tower;
  }
  if (street) {
    float depth = 0.12 / (0.02 - view.y);
    vec2 lanes = vec2(view.x * depth * 5.0, depth * 2.2 + animationTime * 0.9);
    vec2 line = abs(fract(lanes) - 0.5);
    float grid = smoothstep(0.46, 0.5, line.x) + smoothstep(0.45, 0.5, line.y);
    float fade = smoothstep(0.0, 0.1, -view.y);
    city *= 0.42 * (1.0 - 0.6 * fade);
    city += vec3(1.0, 0.1, 0.6) * grid * fade * (0.45 + 1.1 * bass);
  }
  city += vec3(1.0, 0.35, 0.75) * exp(-abs(view.y) * 90.0) * (0.5 + 0.8 * beat);
  pixelColor = vec4(finishColor(city), 1.0);`,
  },
  'rainstorm': {
    helpers: WEATHER,
    body: `  // Rainstorm: heavy cloud, leaning rain and rings where the drops land.
  vec2 view = (textureCoordinate - 0.5) * aspectRatio;
  float amount = weather.x, flash = weather.y;
  float drops = rainfall(samplePoint, amount, animationTime * 1.9, 0.1 + 0.14 * distortion);
  float bolt = flash > 0.01 ? min(lightningBolt(view, weather.z, -0.3, mix(0.003, 0.0014, weather.w)), 2.5) * flash : 0.0;
  float landing = smoothstep(-0.27, -0.33, view.y), rings = 0.0;
  if (landing > 0.0) {
    float away = 0.09 / (-0.22 - view.y);
    vec2 floorPlace = vec2(view.x * away * 9.0, away * 11.0) * sqrt(density) * patternScale;
    for (int set = 0; set < 3; set++) {
      vec2 grid = floorPlace + float(set) * vec2(3.3, 7.1), cell = floor(grid);
      float age = animationTime * 3.4 + randomValue(cell) * 9.0, turn = floor(age); age = fract(age);
      vec2 spot = cell + 0.3 + 0.4 * vec2(randomValue(cell + turn), randomValue(cell - turn));
      float ring = abs(length(grid - spot) - age * 0.3);
      rings += smoothstep(0.07, 0.0, ring) * (1.0 - age) * step(randomValue(cell + turn * 3.1), amount * 0.8);
    }
    rings *= landing;
  }
  vec3 tint = vec3(0.66, 0.78, 0.94);
  if (seeThrough == 1) {
    float cover = clamp(drops * 0.8 + rings * 0.4 + bolt * 0.8 + flash * 0.1, 0.0, 1.0);
    pixelColor = vec4(finishColor(mix(tint * vec3(0.74, 0.8, 0.88), vec3(0.95, 0.96, 1.0), smoothstep(0.5, 1.8, bolt))) * cover, cover);
    return;
  }
  vec2 sky = vec2(view.x * 1.5, view.y * 2.6 + 0.4) + vec2(animationTime * 0.1, 0.0);
  float cloud = layeredNoise(sky + layeredNoise(sky * 1.6 + 4.0) * 0.8);
  vec3 storm = mix(vec3(0.018, 0.028, 0.05), vec3(0.12, 0.16, 0.22), smoothstep(0.25, 0.85, cloud)) * (0.62 + 0.75 * smoothstep(-0.45, 0.5, view.y));
  storm += vec3(0.05, 0.075, 0.1) * exp(-pow((view.y + 0.24) * 5.0, 2.0)) * (0.6 + 0.6 * amount);
  storm = mix(storm, storm * 0.55 + vec3(0.012, 0.02, 0.03), landing);
  storm += vec3(0.5, 0.58, 0.8) * flash * (0.16 + 0.75 * cloud * cloud);
  storm += tint * (drops * (0.5 + 0.5 * flash + 0.3 * treble) + rings * (0.24 + 0.4 * flash)) + vec3(0.86, 0.9, 1.0) * bolt;
  pixelColor = vec4(finishColor(storm), 1.0);`,
  },
  'snowstorm': {
    helpers: WEATHER,
    body: `  // Snowstorm: soft flakes at seven depths over snowy hills and pines.
  vec2 view = (textureCoordinate - 0.5) * aspectRatio;
  float amount = weather.x, flash = weather.y, snow = 0.0;
  float gale = (0.12 + 1.5 * amount * amount) * (0.4 + distortion);
  for (int depth = 0; depth < 7; depth++) {
    float far = float(depth) / 6.0;
    float scale = mix(3.2, 19.0, far) * sqrt(density);
    vec2 sheet = samplePoint * scale;
    float pace = mix(2.1, 5.2, far);
    sheet += vec2(-animationTime * pace * gale, animationTime * pace * (0.8 + 0.6 * amount)) + 5.3 * float(depth);
    sheet.x += sin(sheet.y * 0.7 + float(depth) * 2.0) * 0.45;
    vec2 cell = floor(sheet);
    float own = randomValue(cell + 1.7);
    vec2 spot = 0.25 + 0.5 * vec2(randomValue(cell + 3.1), randomValue(cell + 8.9));
    spot.x += 0.14 * sin(animationTime * 7.0 + own * 40.0);
    vec2 gap = fract(sheet) - spot;
    // A gale smears each flake along its path.
    vec2 along = normalize(vec2(-gale, 1.0));
    gap = vec2(dot(gap, along) / (1.0 + 1.3 * pow(amount, 4.0)), dot(gap, vec2(-along.y, along.x)));
    float size = mix(0.065, 0.12, own) * mix(1.25, 0.95, far), soft = mix(0.75, 0.35, far);
    float flake = smoothstep(size, size * (1.0 - soft), length(gap)) * smoothstep(0.0, 0.1, amount * 0.95 + 0.04 - randomValue(cell + 6.6));
    snow += flake * mix(0.95, 0.42, far) * (depth == 0 ? 0.5 : 1.0);
  }
  float haze = amount * amount * (0.25 + 0.75 * layeredNoise(vec2(view.x * 1.4 + animationTime * gale * 1.4, view.y * 3.2 + animationTime * 0.4)));
  vec3 white = vec3(0.92, 0.96, 1.0);
  if (seeThrough == 1) {
    float cover = clamp(snow + haze * 0.22 + flash * 0.1, 0.0, 1.0);
    // A hint of blue at the edges keeps flakes visible on pale pages.
    pixelColor = vec4(finishColor(mix(vec3(0.62, 0.73, 0.9), white, smoothstep(0.35, 0.95, cover))) * cover, cover);
    return;
  }
  vec3 scene = mix(vec3(0.24, 0.32, 0.45), vec3(0.045, 0.075, 0.15), smoothstep(-0.3, 0.5, view.y));
  scene += vec3(0.03, 0.04, 0.05) * layeredNoise(view * vec2(1.6, 3.0) + vec2(animationTime * 0.12, 0.0));
  for (int hill = 0; hill < 3; hill++) {
    float near = float(hill);
    float line = -0.1 - 0.12 * near + (wander(view.x * (1.5 - 0.3 * near) + near * 7.0, near + 2.0) - 0.5) * 0.24;
    vec3 bank = mix(vec3(0.21, 0.28, 0.4), vec3(0.42, 0.52, 0.68), near * 0.36) * (0.72 + 0.5 * smoothstep(-0.28, 0.0, view.y - line));
    if (hill < 2) {
      float woods = pines(view, 0.05 + 0.045 * near, line - 0.012, 0.075 + 0.075 * near, near * 13.0 + 1.0);
      scene = mix(scene, mix(vec3(0.15, 0.21, 0.31), vec3(0.07, 0.11, 0.18), near) + white * 0.1 * smoothNoise(view * 90.0), woods);
    }
    scene = mix(scene, bank, smoothstep(2.0 / resolution.y, 0.0, view.y - line));
  }
  scene += vec3(0.45, 0.5, 0.62) * flash * 0.6;
  scene = mix(scene, vec3(0.5, 0.58, 0.7), clamp(haze * 0.85, 0.0, 0.8));
  scene = mix(scene, white, clamp(snow * 0.92, 0.0, 1.0));
  pixelColor = vec4(finishColor(scene), 1.0);`,
  },
  'lightning': {
    helpers: WEATHER,
    body: `  // Lightning: strikes behind mountains, lighting the peaks and the forest below.
  vec2 view = (textureCoordinate - 0.5) * aspectRatio;
  float amount = weather.x, flash = weather.y, seed = weather.z;
  float middle = (randomValue(vec2(seed, 1.0)) - 0.5) * aspectRatio.x * 0.72;
  float bolt = flash > 0.01 ? min(lightningBolt(view, seed, -0.2, mix(0.0032, 0.0015, weather.w)), 2.6) * flash : 0.0;
  float drops = amount > 0.01 ? rainfall(samplePoint, amount, animationTime * 1.9, 0.1 + 0.14 * distortion) : 0.0;
  if (seeThrough == 1) {
    // A violet edge keeps the bolt visible on pale pages.
    float cover = clamp(bolt * 0.9 + drops * 0.75 + flash * 0.12 * exp(-abs(view.x - middle) * 1.5), 0.0, 1.0);
    pixelColor = vec4(finishColor(mix(vec3(0.5, 0.56, 0.98), vec3(0.95, 0.96, 1.0), smoothstep(0.5, 1.8, bolt))) * cover, cover);
    return;
  }
  vec2 sky = vec2(view.x * 1.3, view.y * 2.4) * (0.7 + 0.3 * density) + vec2(animationTime * 0.12, 0.0);
  float cloud = layeredNoise(sky + (0.5 + 0.4 * distortion) * layeredNoise(sky * 1.7 + vec2(4.0, animationTime * 0.08)));
  vec3 scene = mix(vec3(0.035, 0.04, 0.085), vec3(0.2, 0.2, 0.32), smoothstep(0.25, 0.85, cloud));
  scene += vec3(0.17, 0.155, 0.25) * exp(-pow((view.y + 0.1) * 4.5, 2.0));
  float near = exp(-abs(view.x - middle) * 1.7);
  scene += vec3(0.5, 0.48, 0.85) * flash * (0.1 + near) * (0.15 + 1.1 * cloud * cloud);
  scene += vec3(0.88, 0.88, 1.0) * bolt;
  for (int range = 0; range < 3; range++) {
    float step3 = float(range), slope = 1.25 + 0.55 * step3;
    float peak = wander(view.x * slope + 3.0 + step3 * 11.0, 4.0 + step3), rough = layeredNoise(vec2(view.x * 7.0, step3 * 5.0 + 2.0));
    // Folding the noise gives sharp crests instead of round hills.
    float crest = 1.0 - abs(2.0 * wander(view.x * slope * 1.25 + step3 * 7.0, 31.0 + step3) - 1.0);
    float line = 0.0 - 0.13 * step3 + crest * (0.2 - 0.05 * step3) + (peak - 0.5) * 0.24 + (rough - 0.5) * 0.08;
    float inside = smoothstep(1.8 / resolution.y, 0.0, view.y - line);
    if (inside <= 0.0) continue;
    // Shade each face by its slope, so the flash picks out one side of the ridges.
    vec2 rock = vec2(view.x * 9.0 + (line - view.y) * 6.0, view.y * 7.0) + step3 * 4.0;
    float here = layeredNoise(rock), beside = layeredNoise(rock + vec2(0.35 * clamp((middle - view.x) * 5.0, -1.0, 1.0), 0.12));
    float facing = clamp(0.42 + (here - beside) * 2.6, 0.0, 1.0);
    float snowcap = smoothstep(0.16, 0.0, line - view.y + (here - 0.5) * 0.16) * smoothstep(-0.02, 0.2, line);
    vec3 stone = mix(vec3(0.1, 0.105, 0.175), vec3(0.045, 0.05, 0.085), step3 * 0.5) * (0.6 + 0.8 * facing) + vec3(0.13, 0.145, 0.21) * snowcap;
    stone += vec3(0.55, 0.58, 0.95) * flash * (0.12 + 0.8 * near) * (0.1 + facing * facing) * (0.5 + 0.9 * snowcap) * (1.0 - 0.2 * step3);
    stone = mix(stone, vec3(0.1, 0.1, 0.17) + vec3(0.3, 0.3, 0.5) * flash * near, 0.35 * smoothstep(0.0, 0.3, line - view.y) * (1.0 - 0.35 * step3));
    scene = mix(scene, stone, inside);
  }
  for (int row = 0; row < 3; row++) {
    float close = float(row);
    float ground = -0.25 - 0.095 * close + (wander(view.x * 1.7 + close * 6.0, close + 20.0) - 0.5) * 0.1;
    float woods = pines(view, 0.034 + 0.03 * close, ground, 0.07 + 0.055 * close, close * 17.0 + 3.0);
    vec3 leaf = mix(vec3(0.038, 0.052, 0.075), vec3(0.008, 0.013, 0.02), close * 0.5);
    leaf += vec3(0.22, 0.27, 0.42) * flash * (0.1 + 0.6 * near) * (1.0 - 0.4 * close) * (0.55 + 0.5 * smoothNoise(view * vec2(170.0, 60.0)));
    scene = mix(scene, leaf, woods);
  }
  scene += vec3(0.66, 0.78, 0.94) * drops * (0.32 + 0.5 * flash);
  pixelColor = vec4(finishColor(scene), 1.0);`,
  },
  'falling-leaves': {
    helpers: PIECES,
    body: `  // Falling leaves: each one swings, turns and shows its underside on the way down.
  vec2 view = (textureCoordinate - 0.5) * aspectRatio;
  vec4 drawn = vec4(0.0);
  for (int depth = 5; depth >= 0; depth--) {
    float far = float(depth) / 5.0, scale = mix(2.1, 7.5, far) * sqrt(density), pace = mix(0.62, 1.5, far);
    vec2 cell;
    vec2 sheet = samplePoint * scale + vec2(-animationTime * pace * 0.5 * distortion, animationTime * pace) + float(depth) * 4.7;
    float swing = sin(animationTime * 3.1 + sheet.y * 1.7 + float(depth)) * 0.13;
    vec2 gap = pieceIn(sheet, swing, cell);
    float own = randomValue(cell + 1.3);
    if (own < 0.3) continue;
    float kind = fract(own * 17.0), spin = animationTime * mix(1.2, 3.2, kind) + own * 40.0;
    vec2 leaf = turned(gap, swing * 5.0 + spin * 0.35) / (0.15 + 0.05 * kind) / (1.0 + 0.1 * beat);
    float roll = cos(spin);
    leaf.x /= mix(0.32, 1.0, abs(roll));
    float halfWidth = 0.56 * (1.0 - leaf.y * leaf.y) * (1.0 - 0.28 * leaf.y) * (1.0 + 0.13 * sin(leaf.y * 26.0) * step(0.4, kind));
    float soft = mix(0.2, 0.05, smoothstep(0.0, 0.3, far));
    float cover = smoothstep(soft, -soft * 0.4, abs(leaf.x) - halfWidth) * step(abs(leaf.y), 1.0);
    float stem = smoothstep(0.075, 0.03, abs(leaf.x + 0.1 * (leaf.y + 1.0))) * step(-1.42, leaf.y) * step(leaf.y, -0.85);
    vec3 autumn = kind < 0.3 ? vec3(0.8, 0.2, 0.07) : kind < 0.6 ? vec3(0.95, 0.5, 0.09) : kind < 0.85 ? vec3(0.98, 0.74, 0.18) : vec3(0.52, 0.3, 0.1);
    float veins = smoothstep(0.05, 0.0, abs(leaf.x)) + 0.5 * smoothstep(0.16, 0.0, abs(fract((leaf.y - abs(leaf.x) * 0.8) * 3.5) - 0.5));
    vec3 color = pieceColor(kind, autumn) * (0.72 + 0.32 * step(0.0, roll) + 0.18 * leaf.y * roll) * (1.0 - 0.2 * veins);
    lay(drawn, color * mix(1.0, 0.72, far), max(cover, stem) * mix(0.96, 0.88, far));
  }
  vec3 scene = mix(vec3(0.3, 0.13, 0.05), vec3(0.07, 0.045, 0.07), smoothstep(-0.45, 0.45, view.y));
  scene += vec3(0.5, 0.24, 0.07) * exp(-dot(view - vec2(0.32, 0.12), view - vec2(0.32, 0.12)) * 5.0) * 0.6;
  scene += distantLights(view, vec3(0.5, 0.2, 0.04), vec3(0.5, 0.36, 0.1), animationTime) * 0.24;
  float floorLine = -0.36 + 0.05 * smoothNoise(vec2(view.x * 3.0, 2.0));
  scene = mix(scene, vec3(0.15, 0.065, 0.025) + vec3(0.32, 0.14, 0.03) * layeredNoise(vec2(view.x * 22.0, view.y * 48.0)), smoothstep(0.05, -0.05, view.y - floorLine) * 0.85);
  finishPieces(drawn, scene);`,
  },
  'cherry-blossoms': {
    helpers: PIECES,
    body: `  // Cherry blossoms: notched petals riding a breeze past a dusk sky.
  vec2 view = (textureCoordinate - 0.5) * aspectRatio;
  vec4 drawn = vec4(0.0);
  for (int depth = 6; depth >= 0; depth--) {
    float far = float(depth) / 6.0, scale = mix(2.6, 9.5, far) * sqrt(density), pace = mix(0.7, 1.55, far);
    vec2 cell;
    vec2 sheet = samplePoint * scale + vec2(-animationTime * pace * (0.35 + 0.9 * distortion), animationTime * pace * 0.8) + float(depth) * 3.9;
    float swing = sin(animationTime * 2.4 + sheet.y * 1.5 + float(depth) * 2.0) * 0.12;
    vec2 gap = pieceIn(sheet, swing, cell);
    float own = randomValue(cell + 1.9);
    if (own < 0.25) continue;
    float kind = fract(own * 23.0), spin = animationTime * mix(1.5, 3.4, kind) + own * 50.0;
    vec2 petal = turned(gap, spin * 0.5 + own * 9.0) / (0.12 + 0.04 * kind) / (1.0 + 0.12 * beat);
    float roll = cos(spin * 1.3);
    petal.x /= mix(0.35, 1.0, abs(roll));
    // Narrow at the base, broad at the tip, with a small notch.
    float reach = clamp(petal.y * 0.5 + 0.5, 0.0, 1.0);
    float halfWidth = 0.74 * pow(reach, 0.62) * sqrt(max(0.0, 1.0 - pow(reach, 4.0)));
    float notch = smoothstep(0.0, 0.1, abs(petal.x) * 0.9 + 0.8 - petal.y);
    float soft = mix(0.26, 0.07, smoothstep(0.0, 0.3, far));
    float cover = smoothstep(soft, -soft * 0.4, abs(petal.x) - halfWidth) * step(abs(petal.y), 1.0) * notch;
    vec3 pink = mix(vec3(1.0, 0.68, 0.79), vec3(1.0, 0.9, 0.93), kind);
    vec3 color = pieceColor(kind, pink) * (0.88 + 0.12 * step(0.0, roll)) * mix(vec3(0.96, 0.7, 0.8), vec3(1.0), smoothstep(-0.9, 0.3, petal.y));
    lay(drawn, color * mix(1.0, 0.9, far), cover * mix(0.95, 0.85, far));
  }
  vec3 scene = mix(vec3(0.42, 0.22, 0.32), vec3(0.09, 0.08, 0.19), smoothstep(-0.42, 0.45, view.y));
  scene += vec3(0.5, 0.3, 0.32) * exp(-dot(view + vec2(0.35, 0.08), view + vec2(0.35, 0.08)) * 6.0) * 0.45;
  scene += distantLights(view, vec3(0.55, 0.2, 0.34), vec3(0.6, 0.42, 0.5), animationTime) * 0.26;
  // Blossoming boughs lean in from the top corners.
  float bough = layeredNoise(view * 4.0 + 3.0) - 0.5 + (view.y + abs(view.x) * 0.36 - 0.34) * 1.5;
  for (int sheet = 0; sheet < 3; sheet++) {
    vec2 grid = turned(view, 0.5 + 0.9 * float(sheet)) * (17.0 + 5.0 * float(sheet)) + float(sheet) * 3.7;
    grid.y += randomValue(vec2(floor(grid.x), 5.0)) * 3.0;
    vec2 bloom = floor(grid);
    float own = randomValue(bloom + 14.0);
    vec2 away = fract(grid) - 0.34 - 0.32 * vec2(own, randomValue(bloom + 31.0));
    // Five round petals make one flower.
    float flower = smoothstep(0.03, -0.05, length(away) - 0.24 - 0.07 * cos(atan(away.y, away.x) * 5.0 + own * 6.0));
    vec3 bloomColor = mix(vec3(0.62, 0.3, 0.43), vec3(0.98, 0.74, 0.82), own) * (0.72 + 0.14 * float(sheet));
    bloomColor = mix(vec3(0.78, 0.26, 0.4), bloomColor, smoothstep(0.03, 0.1, length(away)));
    scene = mix(scene, bloomColor, flower * smoothstep(0.0, 0.16, bough - 0.16 * own));
  }
  finishPieces(drawn, scene);`,
  },
  'fireflies': {
    helpers: PIECES,
    body: `  // Fireflies: small lamps that wander, glow and fade over a dark meadow.
  vec2 view = (textureCoordinate - 0.5) * aspectRatio;
  vec3 lights = vec3(0.0);
  for (int depth = 0; depth < 4; depth++) {
    float far = float(depth) / 3.0, scale = mix(2.4, 6.4, far) * sqrt(density);
    vec2 sheet = samplePoint * scale + float(depth) * 6.1;
    sheet += 0.32 * distortion * vec2(sin(animationTime * 0.9 + sheet.y), cos(animationTime * 0.8 + sheet.x));
    vec2 home = floor(sheet);
    // A lamp may cross into the next cell, so the neighbours are looked at too.
    for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
      vec2 cell = home + vec2(float(x), float(y));
      float own = randomValue(cell + 1.1);
      if (own < 0.42) continue;
      vec2 roam = 0.36 * vec2(sin(animationTime * (0.9 + own) + own * 30.0), cos(animationTime * (0.7 + 0.8 * own) + own * 50.0));
      float gap = length(sheet - cell - 0.5 - roam) / scale;
      float glow = pow(max(0.0, 0.5 + 0.5 * sin(animationTime * (1.7 + 1.5 * own) + own * 90.0)), 2.5) * (1.0 + 0.8 * bass + 0.9 * beat);
      float size = mix(0.0078, 0.0034, far);
      lights += pieceColor(fract(own * 13.0), mix(vec3(0.72, 1.0, 0.26), vec3(1.0, 0.85, 0.3), fract(own * 13.0))) * glow
        * (smoothstep(size, size * 0.35, gap) + 0.42 * exp(-gap / size * 0.5) + 0.05 * exp(-gap * 16.0)) * mix(1.0, 0.65, far);
    }
  }
  if (seeThrough == 1) {
    float cover = clamp(max(lights.r, max(lights.g, lights.b)), 0.0, 0.99);
    pixelColor = vec4(min(lights, vec3(cover)), cover);
    return;
  }
  vec3 scene = mix(vec3(0.06, 0.14, 0.14), vec3(0.018, 0.032, 0.085), smoothstep(-0.25, 0.45, view.y));
  vec2 stars = view * 46.0;
  scene += vec3(0.6, 0.7, 0.85) * smoothstep(0.09, 0.0, length(fract(stars) - 0.5)) * step(0.955, randomValue(floor(stars))) * smoothstep(-0.05, 0.3, view.y) * 0.8;
  for (int row = 0; row < 3; row++) {
    float close = float(row);
    float line = -0.06 - 0.1 * close + (smoothNoise(vec2(view.x * (2.2 + close) + close * 9.0, close)) - 0.5) * 0.13;
    float leafy = (layeredNoise(vec2(view.x * (9.0 - 2.0 * close), close * 4.0)) - 0.5) * 0.17;
    scene = mix(scene, mix(vec3(0.03, 0.075, 0.08), vec3(0.008, 0.025, 0.022), close * 0.5), smoothstep(0.004, -0.004, view.y - line - leafy));
  }
  // Grass blades along the bottom sway with the air.
  for (int row = 0; row < 2; row++) {
    float close = float(row), along = view.x * (62.0 - 22.0 * close) + close * 3.0;
    along += (view.y + 0.5) * (3.0 + 2.0 * sin(animationTime * 1.2 + view.x * 3.0)) * (0.5 + distortion);
    float blade = floor(along), tall = -0.41 - 0.03 * close + 0.13 * randomValue(vec2(blade, close));
    float thin = 0.5 * clamp((tall - view.y) * 9.0, 0.0, 1.0);
    scene = mix(scene, vec3(0.012, 0.036, 0.02) * (1.0 - 0.45 * close), smoothstep(0.12, 0.0, abs(fract(along) - 0.5) - thin) * step(view.y, tall));
  }
  pixelColor = vec4(clamp(finishColor(scene) + lights, 0.0, 1.0), 1.0);`,
  },
  'fog': {
    helpers: WEATHER,
    body: `  // Fog: banks of mist sliding between rows of pines.
  vec2 view = (textureCoordinate - 0.5) * aspectRatio;
  vec2 drift = vec2(animationTime * 0.34, 0.0);
  if (seeThrough == 1) {
    vec2 bank = samplePoint * vec2(1.3, 2.3) * sqrt(density) + drift;
    float mist = layeredNoise(bank + distortion * 0.7 * layeredNoise(bank * 1.4 - drift * 0.7));
    float cover = clamp(smoothstep(0.3, 0.86, mist) * (0.5 + 0.45 * smoothstep(0.4, -0.45, view.y)) * (1.0 + 0.3 * bass), 0.0, 0.92);
    pixelColor = vec4(finishColor(vec3(0.82, 0.87, 0.92)) * cover, cover);
    return;
  }
  vec3 air = mix(vec3(0.48, 0.55, 0.6), vec3(0.25, 0.32, 0.4), smoothstep(-0.2, 0.5, view.y));
  vec3 scene = air + vec3(0.2, 0.18, 0.13) * exp(-dot(view - vec2(-0.3, 0.2), view - vec2(-0.3, 0.2)) * 9.0);
  for (int row = 0; row < 5; row++) {
    float close = float(row) / 4.0;
    float ground = 0.05 - 0.36 * close + (wander(view.x * (1.8 - 0.6 * close) + float(row) * 5.0, float(row) + 11.0) - 0.5) * 0.2;
    float woods = pines(view, mix(0.03, 0.17, close), ground, mix(0.07, 0.34, close), float(row) * 7.0 + 2.0);
    scene = mix(scene, mix(vec3(0.33, 0.4, 0.46), vec3(0.03, 0.05, 0.065), close), woods * mix(0.6, 1.0, close));
    vec2 bank = view * vec2(1.5 - 0.5 * close, 3.4) * sqrt(density) * patternScale + drift * (0.5 + close) + float(row) * 6.0;
    float mist = layeredNoise(bank + distortion * 0.6 * layeredNoise(bank * 1.5 - drift));
    scene = mix(scene, air * 1.12 + 0.05, smoothstep(0.2, 0.68, mist) * smoothstep(0.3, -0.12, view.y - ground) * mix(0.8, 0.74, close) + 0.16 * close * smoothstep(0.1, -0.2, view.y - ground) * (1.0 + 0.35 * bass));
  }
  pixelColor = vec4(finishColor(scene), 1.0);`,
  },
  'bubbles': {
    helpers: PIECES,
    body: `  // Bubbles: thin shells with a rainbow rim, wobbling upward through light rays.
  vec2 view = (textureCoordinate - 0.5) * aspectRatio;
  vec4 drawn = vec4(0.0);
  for (int depth = 5; depth >= 0; depth--) {
    float far = float(depth) / 5.0, scale = mix(1.7, 7.5, far) * sqrt(density), pace = mix(0.42, 1.35, far);
    vec2 cell;
    vec2 sheet = samplePoint * scale + vec2(0.0, -animationTime * pace) + float(depth) * 5.9;
    vec2 gap = pieceIn(sheet, 0.08 * distortion * sin(animationTime * 2.2 + sheet.y * 2.0 + float(depth)), cell);
    float own = randomValue(cell + 2.7);
    if (own < 0.38) continue;
    float size = (0.1 + 0.17 * fract(own * 19.0)) * (1.0 + 0.16 * beat), wobble = 0.05 * distortion * sin(animationTime * 6.0 + own * 30.0);
    vec2 ball = gap * vec2(1.0 + wobble, 1.0 - wobble) / size;
    float reach = length(ball), fine = 1.5 * patternScale * scale / resolution.y / size;
    float inside = smoothstep(1.0 + fine, 1.0 - fine, reach);
    if (inside <= 0.0) continue;
    float rim = pow(clamp(reach, 0.0, 1.0), 7.0), angle = atan(ball.y, ball.x);
    vec3 film = 0.62 + 0.38 * cos(vec3(0.0, 2.1, 4.2) + angle * 1.5 + reach * 5.0 + own * 20.0 + animationTime);
    vec3 color = pieceColor(fract(own * 7.0), mix(vec3(0.6, 0.86, 1.0), film, 0.62));
    float glint = smoothstep(0.24, 0.08, length((ball - vec2(-0.42, 0.46)) * vec2(1.0, 1.5))) + 0.6 * smoothstep(0.13, 0.04, length(ball - vec2(0.45, -0.5)));
    float cover = inside * clamp(0.07 + 0.72 * rim + 0.2 * treble * rim, 0.0, 1.0);
    lay(drawn, mix(color, vec3(1.0), glint), max(cover, glint * 0.92 * inside) * mix(1.0, 0.7, far));
  }
  vec3 scene = mix(vec3(0.012, 0.05, 0.13), vec3(0.04, 0.24, 0.4), smoothstep(-0.5, 0.55, view.y));
  float slant = view.x + view.y * 0.35;
  float rays = smoothNoise(vec2(slant * 6.0 + animationTime * 0.3, animationTime * 0.22)) * smoothNoise(vec2(slant * 13.0 - animationTime * 0.24, 7.0));
  scene += vec3(0.16, 0.42, 0.5) * rays * smoothstep(-0.45, 0.5, view.y) * (0.9 + 0.8 * bass);
  finishPieces(drawn, scene);`,
  },
  'confetti': {
    helpers: PIECES,
    body: `  // Confetti: paper strips, squares and dots that tumble and catch the light.
  vec2 view = (textureCoordinate - 0.5) * aspectRatio;
  vec4 drawn = vec4(0.0);
  for (int depth = 6; depth >= 0; depth--) {
    float far = float(depth) / 6.0, scale = mix(3.0, 11.0, far) * sqrt(density), pace = mix(1.35, 2.7, far);
    vec2 cell;
    vec2 sheet = samplePoint * scale + vec2(animationTime * 0.12 * (float(depth) - 3.0), animationTime * pace) + float(depth) * 4.3;
    float swing = sin(animationTime * 3.6 + sheet.y * 1.4 + float(depth)) * 0.12 * (0.4 + distortion);
    vec2 gap = pieceIn(sheet, clamp(swing, -0.2, 0.2), cell);
    float own = randomValue(cell + 5.1);
    if (own < 0.2) continue;
    float kind = fract(own * 29.0), hue = fract(own * 61.0), spin = animationTime * mix(5.0, 12.0, kind) + own * 70.0;
    vec2 paper = turned(gap, own * 20.0 + animationTime * (kind - 0.5) * 3.0) / (1.0 + 0.2 * beat);
    float roll = cos(spin);
    vec2 size = kind < 0.45 ? vec2(0.062, 0.13) : kind < 0.8 ? vec2(0.085, 0.085) : vec2(0.08);
    paper.y /= mix(0.12, 1.0, abs(roll));
    float fine = 1.2 * patternScale * scale / resolution.y + (depth == 0 ? 0.02 : 0.0);
    float edge = kind < 0.8 ? max(abs(paper.x) - size.x, abs(paper.y) - size.y) : length(paper) - size.x;
    float cover = smoothstep(fine, -fine, edge);
    vec3 party = hue < 0.17 ? vec3(1.0, 0.25, 0.36) : hue < 0.34 ? vec3(1.0, 0.78, 0.16) : hue < 0.5 ? vec3(0.2, 0.82, 0.5) : hue < 0.67 ? vec3(0.2, 0.62, 1.0) : hue < 0.84 ? vec3(0.7, 0.36, 1.0) : vec3(1.0, 0.45, 0.8);
    float shine = pow(max(0.0, sin(spin + 0.6)), 14.0);
    lay(drawn, pieceColor(hue, party) * (0.66 + 0.34 * step(0.0, roll)) * mix(1.0, 0.76, far) + shine * 0.45, cover);
  }
  vec3 scene = mix(vec3(0.11, 0.04, 0.17), vec3(0.03, 0.03, 0.1), smoothstep(-0.45, 0.45, view.y));
  scene += vec3(0.34, 0.1, 0.36) * exp(-dot(view + vec2(0.5, -0.4), view + vec2(0.5, -0.4)) * 3.5) + vec3(0.07, 0.17, 0.42) * exp(-dot(view - vec2(0.5, 0.4), view - vec2(0.5, 0.4)) * 3.5);
  scene += distantLights(view, vec3(0.5, 0.18, 0.5), vec3(0.5, 0.36, 0.12), animationTime * 2.0) * (0.2 + 0.4 * bass);
  finishPieces(drawn, scene);`,
  },
  'hearts': {
    helpers: `${PIECES}
// Distance to the edge of a heart about one unit tall, negative inside.
float heartEdge(vec2 place) {
  place = vec2(abs(place.x), place.y + 0.55);
  if (place.x + place.y > 1.0) return length(place - vec2(0.25, 0.75)) - 0.35355;
  vec2 low = place - 0.5 * max(place.x + place.y, 0.0), top = place - vec2(0.0, 1.0);
  return sqrt(min(dot(top, top), dot(low, low))) * sign(place.x - place.y);
}`,
    body: `  // Hearts: glossy hearts floating up, swelling with the beat.
  vec2 view = (textureCoordinate - 0.5) * aspectRatio;
  vec4 drawn = vec4(0.0);
  for (int depth = 5; depth >= 0; depth--) {
    float far = float(depth) / 5.0, scale = mix(1.9, 7.0, far) * sqrt(density), pace = mix(0.5, 1.3, far);
    vec2 cell;
    vec2 sheet = samplePoint * scale + vec2(0.0, -animationTime * pace) + float(depth) * 6.7;
    float swing = sin(animationTime * 1.8 + sheet.y * 1.6 + float(depth)) * 0.08 * (0.5 + distortion);
    vec2 gap = pieceIn(sheet, clamp(swing, -0.16, 0.16), cell);
    float own = randomValue(cell + 4.4);
    if (own < 0.36) continue;
    float kind = fract(own * 31.0), pulse = 1.0 + 0.05 * sin(animationTime * 9.0 + own * 40.0) + 0.24 * beat;
    float size = (0.2 + 0.2 * kind) * pulse;
    vec2 heart = turned(gap, swing * 2.6 + (own - 0.68) * 0.7) / size;
    float fine = 1.3 * patternScale * scale / resolution.y / size + (depth == 0 ? 0.05 : 0.0);
    float edge = heartEdge(heart), cover = smoothstep(fine, -fine, edge);
    if (cover <= 0.0) continue;
    vec3 love = kind < 0.4 ? vec3(0.93, 0.13, 0.27) : kind < 0.75 ? vec3(1.0, 0.36, 0.52) : vec3(1.0, 0.68, 0.77);
    vec3 color = pieceColor(kind, love) * (0.74 + 0.5 * smoothstep(-0.5, 0.45, heart.y) * smoothstep(0.0, -0.25, edge));
    color += 0.5 * smoothstep(0.13, 0.02, length((turned(heart - vec2(-0.25, 0.27), 0.7)) * vec2(1.0, 2.1)));
    lay(drawn, color * mix(1.0, 0.72, far), cover * mix(0.96, 0.85, far));
  }
  vec3 scene = mix(vec3(0.25, 0.03, 0.12), vec3(0.075, 0.015, 0.09), smoothstep(-0.45, 0.5, view.y));
  scene += vec3(0.42, 0.07, 0.2) * exp(-dot(view, view) * 3.0) * (0.55 + 0.7 * bass);
  scene += distantLights(view, vec3(0.6, 0.1, 0.25), vec3(0.6, 0.25, 0.4), animationTime) * 0.26;
  finishPieces(drawn, scene);`,
  },
};

/** Everything after the shared code for one style. Galaxies has no fragment style. */
export function styleGlsl(slug) {
  const style = STYLES[slug];
  return style ? `\n${style.helpers ? `${style.helpers}\n` : ''}${PRELUDE}\n${style.body}\n}` : null;
}

/** The complete fragment shader for one style, or null for Galaxies. */
export function fragmentShaderFor(slug) {
  const own = styleGlsl(slug);
  return own && SHARED_GLSL + own;
}
