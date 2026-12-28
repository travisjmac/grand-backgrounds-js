// Restricted N-body model: massive galaxy centres attract each other and every
// individual star. Stars are test particles, not rigid spiral decals.
// Inspired by the classic Galaxy screensaver; see docs/galaxy-reference.md.
const STEP = 1 / 120;
const PHYSICS_STEP = STEP * 0.45;
const GRAVITY = 0.014;
const SOFTENING_SQUARED = 0.018 ** 2;
const CYCLE_SECONDS = 48;
export const BUILTIN_TINTS = [[0.40,0.72,1.0],[1.0,0.40,0.30],[0.82,0.40,1.0],[1.0,0.80,0.30],[0.30,1.0,0.75]];

function clampCount(value, fallback) {
  const number = Number(value);
  if (!Number.isFinite(number)) return fallback;
  return Math.max(2, Math.min(8, Math.round(number)));
}

export class GalaxySimulation {
  constructor({ density = 1.5, random = Math.random, galaxyCount = 3, galaxyMin = galaxyCount, galaxyMax = galaxyCount } = {}) {
    this.random = random;
    this.galaxyCount = 3;
    this.generation = 0;
    this.density = 0;
    this.appearanceDirty = false;
    this.tints = BUILTIN_TINTS.map(tint => tint.slice());
    this.galaxyMin = clampCount(galaxyMin, 3);
    this.galaxyMax = clampCount(galaxyMax, 3);
    if (this.galaxyMin > this.galaxyMax) [this.galaxyMin, this.galaxyMax] = [this.galaxyMax, this.galaxyMin];
    this.setDensity(density);
  }
  setGalaxyRange(min, max) {
    let low = clampCount(min, this.galaxyMin);
    let high = clampCount(max, this.galaxyMax);
    if (low > high) [low, high] = [high, low];
    if (low === this.galaxyMin && high === this.galaxyMax) return;
    this.galaxyMin = low;
    this.galaxyMax = high;
    this.reset();
  }
  setTints(tints) {
    const source = Array.isArray(tints) && tints.length ? tints : BUILTIN_TINTS;
    const next = source.map(tint => [tint[0], tint[1], tint[2]]);
    const same = next.length === this.tints.length && next.every((tint, index) => tint.every((channel, axis) => channel === this.tints[index][axis]));
    if (same) return;
    this.tints = next;
    if (this.appearance) this.applyTints();
  }
  applyTints() {
    for (let index = 0; index < this.count; index++) {
      const tint = this.tints[Math.floor(index / this.perGalaxy) % this.tints.length];
      const core = this.coreAmount[index];
      const light = this.appearance[index * 4 + 3];
      for (let axis = 0; axis < 3; axis++) this.appearance[index * 4 + axis] = (tint[axis] * (1 - core) + core) * light;
    }
    this.appearanceDirty = true;
  }
  setDensity(value) {
    const density = Math.max(0.4, Math.min(4, Number(value) || 1.5));
    if (density === this.density) return;
    this.density = density;
    this.reset();
  }
  reset() {
    const random = this.random;
    this.generation++;
    this.age = 0; this.remainder = 0;
    const span = this.galaxyMax - this.galaxyMin + 1;
    this.galaxyCount = this.galaxyMin + Math.floor(this.random() * span);
    this.perGalaxy = Math.round(1400 * this.density);
    this.count = this.perGalaxy * this.galaxyCount;
    this.positions = new Float32Array(this.count * 3);
    this.velocities = new Float32Array(this.count * 3);
    this.accelerations = new Float32Array(this.count * 3);
    this.appearance = new Float32Array(this.count * 4);
    this.coreAmount = new Float32Array(this.count);
    this.centres = [];
    const phase = random() * Math.PI * 2;
    for (let g = 0; g < this.galaxyCount; g++) {
      const angle = phase + g / this.galaxyCount * Math.PI * 2;
      const distance = 0.60 + random() * 0.12;
      this.centres.push({
        position: [Math.cos(angle) * distance, Math.sin(angle) * distance * 0.8, (random() - 0.5) * 0.30],
        velocity: [-Math.cos(angle) * 0.028 - Math.sin(angle) * 0.025, -Math.sin(angle) * 0.028 + Math.cos(angle) * 0.025, (random() - 0.5) * 0.012],
        acceleration: [0,0,0], mass: 0.8 + random() * 0.55,
      });
    }
    // Keep the camera centred on the conserved centre of mass.
    const mass = this.centres.reduce((sum, centre) => sum + centre.mass, 0);
    for (const field of ['position','velocity']) {
      const mean = [0,0,0];
      for (const centre of this.centres) for (let axis=0;axis<3;axis++) mean[axis] += centre[field][axis] * centre.mass / mass;
      for (const centre of this.centres) for (let axis=0;axis<3;axis++) centre[field][axis] -= mean[axis];
    }
    for (let g = 0; g < this.galaxyCount; g++) {
      const centre = this.centres[g];
      const tilt = 0.25 + random() * 1.25;
      const orientation = random() * Math.PI * 2;
      const c = Math.cos(orientation), s = Math.sin(orientation), ct = Math.cos(tilt), st = Math.sin(tilt);
      const radius = 0.19 + random() * 0.055;
      const direction = random() < 0.25 ? -1 : 1;
      const rotate = (x,y,z) => [c*x-s*(ct*y-st*z), s*x+c*(ct*y-st*z), st*y+ct*z];
      for (let n = 0; n < this.perGalaxy; n++) {
        const index = g * this.perGalaxy + n, p = index * 3, a = index * 4;
        const r = 0.016 + Math.pow(random(), 1.25) * radius;
        const theta = random() * Math.PI * 2;
        const height = (random() - 0.5) * 0.025 * Math.exp(-r / radius * 2);
        const offset = rotate(r*Math.cos(theta), r*Math.sin(theta), height);
        const speed = Math.sqrt(GRAVITY * centre.mass * r*r / Math.pow(r*r+SOFTENING_SQUARED,1.5));
        const orbit = rotate(-Math.sin(theta)*speed*direction, Math.cos(theta)*speed*direction, 0);
        for (let axis=0;axis<3;axis++) {
          this.positions[p+axis] = centre.position[axis] + offset[axis];
          this.velocities[p+axis] = centre.velocity[axis] + orbit[axis];
        }
        const light = 0.45 + random() * 0.55;
        const core = Math.exp(-r / 0.055) * 0.40;
        this.coreAmount[index] = core;
        const tint = this.tints[g % this.tints.length];
        for (let axis=0;axis<3;axis++) this.appearance[a+axis] = (tint[axis]*(1-core)+core) * light;
        this.appearance[a+3] = light;
      }
    }
    this.computeAccelerations(1);
    this.appearanceDirty = true;
  }
  computeAccelerations(distortion) {
    const centres = this.centres;
    for (const centre of centres) centre.acceleration.fill(0);
    for (let i=0;i<centres.length;i++) for (let j=i+1;j<centres.length;j++) {
      const a=centres[i], b=centres[j];
      const x=b.position[0]-a.position[0], y=b.position[1]-a.position[1], z=b.position[2]-a.position[2];
      const d=x*x+y*y+z*z+SOFTENING_SQUARED;
      const force=GRAVITY/(d*Math.sqrt(d));
      for (let axis=0;axis<3;axis++) {
        const component=[x,y,z][axis]*force;
        a.acceleration[axis] += component*b.mass;
        b.acceleration[axis] -= component*a.mass;
      }
    }
    const tidalStrength = 0.65 + Math.max(0,Math.min(2.5,distortion))*0.35;
    for (let i=0;i<this.count;i++) {
      const p=i*3, owner=Math.floor(i/this.perGalaxy);
      let ax=0,ay=0,az=0;
      for (let g=0;g<centres.length;g++) {
        const centre=centres[g];
        const x=centre.position[0]-this.positions[p], y=centre.position[1]-this.positions[p+1], z=centre.position[2]-this.positions[p+2];
        const d=x*x+y*y+z*z+SOFTENING_SQUARED;
        const pull=GRAVITY*centre.mass*(g===owner?1:tidalStrength)/(d*Math.sqrt(d));
        ax+=x*pull; ay+=y*pull; az+=z*pull;
      }
      this.accelerations[p]=ax; this.accelerations[p+1]=ay; this.accelerations[p+2]=az;
    }
  }
  advance(seconds, distortion = 1) {
    if (!Number.isFinite(seconds) || seconds <= 0) return;
    // A frame already clamps wall time to 50ms. At maximum speed (30×) that
    // is 1.5s of simulation. Anything larger is a hitch, not playback.
    this.remainder += Math.min(seconds, 1.5);
    while (this.remainder + 1e-10 >= STEP) {
      this.remainder -= STEP;
      const dt=PHYSICS_STEP;
      for (let p=0;p<this.positions.length;p++) {
        this.velocities[p] += this.accelerations[p]*dt*0.5;
        this.positions[p] += this.velocities[p]*dt;
      }
      for (const centre of this.centres) for (let axis=0;axis<3;axis++) {
        centre.velocity[axis] += centre.acceleration[axis]*dt*0.5;
        centre.position[axis] += centre.velocity[axis]*dt;
      }
      this.computeAccelerations(distortion);
      for (let p=0;p<this.velocities.length;p++) this.velocities[p] += this.accelerations[p]*dt*0.5;
      for (const centre of this.centres) for (let axis=0;axis<3;axis++) centre.velocity[axis] += centre.acceleration[axis]*dt*0.5;
      this.age += STEP;
      // Let escaped stars and tidal tails finish their encounter. A fast star or
      // a close pass must never trigger the old instantaneous whole-scene reset.
      if (this.age >= CYCLE_SECONDS) { this.reset(); break; }
    }
  }
}
