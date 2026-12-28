import { BUILTIN_TINTS, GalaxySimulation } from './galaxy-simulation.js';
import { hexToRgb } from './config.js';
import { COLOR_FRONT } from './shaders.js';

const VERTEX = `#version 300 es
precision highp float;
in vec3 starPosition;
in vec4 starAppearance;
in float starCore;
uniform vec3 nextTints[8]; // The second colour set, one for each galaxy.
uniform int perGalaxy;
uniform vec2 resolution;
uniform float clock;
uniform float scale;
uniform float pixelRatio;
uniform vec2 pointer;
uniform float influence;
uniform vec4 audio;
out vec3 starColor;
${COLOR_FRONT}
void main() {
  float yaw=0.35+clock*0.065;
  float pitch=0.24+sin(clock*0.035)*0.22;
  vec3 p=starPosition;
  p=vec3(cos(yaw)*p.x-sin(yaw)*p.z,p.y,sin(yaw)*p.x+cos(yaw)*p.z);
  p=vec3(p.x,cos(pitch)*p.y-sin(pitch)*p.z,sin(pitch)*p.y+cos(pitch)*p.z);
  // Bass swells each star; beats give the whole encounter a small push.
  vec2 projected=p.xy/scale*(1.0+audio.x*0.07+audio.w*0.05);
  vec2 delta=projected-(pointer-0.5)*2.0;
  projected+=delta*exp(-dot(delta,delta)*6.0)*influence*0.08;
  projected.x*=resolution.y/resolution.x;
  gl_Position=vec4(projected,0.0,1.0);
  gl_PointSize=clamp((1.05+starAppearance.a*0.75)*(1.0+audio.x*0.8+audio.w*0.4)*pixelRatio,1.0,6.0);
  float seam;
  float second=colorShare(projected*0.5+0.5,resolution.x/resolution.y,seam);
  vec3 other=(nextTints[(gl_VertexID/perGalaxy)%8]*(1.0-starCore)+starCore)*starAppearance.a;
  starColor=mix(starAppearance.rgb,other,second)*(1.0+audio.z*0.8+audio.w*0.4+seam);
}`;
const FRAGMENT = `#version 300 es
precision highp float;
in vec3 starColor;
uniform int colorRange;
uniform float brightness;
uniform float contrast;
out vec4 pixelColor;
vec3 hueColor(float hue) {
  vec3 channels=abs(fract(vec3(hue)+vec3(0.0,0.666667,0.333333))*6.0-3.0);
  return clamp(channels-1.0,0.0,1.0);
}
void main() {
  float radius=length(gl_PointCoord-0.5);
  if(radius>0.5) discard;
  vec3 color=starColor;
  float light=clamp(dot(color,vec3(0.2126,0.7152,0.0722))*1.6,0.0,1.0);
  if(colorRange>0) {
    float hue=light;
    if(colorRange==1) hue=0.94+light*0.24;
    if(colorRange==2) hue=0.45+light*0.32;
    color=(colorRange==4?vec3(1.0):hueColor(hue))*(0.35+light*0.65);
  }
  color=clamp(((color-0.5)*contrast+0.5)*brightness,0.0,1.0);
  float alpha=1.0-smoothstep(0.24,0.5,radius);
  pixelColor=vec4(color*alpha,alpha);
}`;

/** GPU point rendering for the classic colliding-galaxies style. */
export function createGalaxyLayer(gl, initial = {}) {
  const shaders=[];
  let program=null, positions=null, appearance=null, cores=null, vao=null;
  const simulation=new GalaxySimulation({density:initial.density,galaxyMin:initial.galaxyMin,galaxyMax:initial.galaxyMax});
  let uploadedGeneration=0;
  let cameraScale=1.15;
  function destroy() {
    if(positions) gl.deleteBuffer(positions);
    if(appearance) gl.deleteBuffer(appearance);
    if(cores) gl.deleteBuffer(cores);
    if(vao) gl.deleteVertexArray(vao);
    if(program) gl.deleteProgram(program);
    positions=appearance=cores=vao=program=null;
  }
  try {
    for(const [type,source] of [[gl.VERTEX_SHADER,VERTEX],[gl.FRAGMENT_SHADER,FRAGMENT]]) {
      const shader=gl.createShader(type); shaders.push(shader);
      gl.shaderSource(shader,source); gl.compileShader(shader);
      if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(shader));
    }
    program=gl.createProgram(); shaders.forEach(shader=>gl.attachShader(program,shader)); gl.linkProgram(program);
    if(!gl.getProgramParameter(program,gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program));
    vao=gl.createVertexArray(); gl.bindVertexArray(vao);
    positions=gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER,positions);
    const position=gl.getAttribLocation(program,'starPosition');
    gl.enableVertexAttribArray(position); gl.vertexAttribPointer(position,3,gl.FLOAT,false,0,0);
    appearance=gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER,appearance);
    const color=gl.getAttribLocation(program,'starAppearance');
    gl.enableVertexAttribArray(color); gl.vertexAttribPointer(color,4,gl.FLOAT,false,0,0);
    cores=gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER,cores);
    const core=gl.getAttribLocation(program,'starCore');
    gl.enableVertexAttribArray(core); gl.vertexAttribPointer(core,1,gl.FLOAT,false,0,0);
    gl.bindVertexArray(null);
  } catch(error) { destroy(); throw error; }
  finally { shaders.forEach(shader=>gl.deleteShader(shader)); }
  const names=['resolution','clock','scale','pixelRatio','pointer','influence','colorRange','colorFront','nextTints','perGalaxy','brightness','contrast','audio'];
  const uniforms=Object.fromEntries(names.map(name=>[name,gl.getUniformLocation(program,name)]));
  return {
    simulation,
    advance(delta, options) {
      simulation.advance(delta,options.distortion);
      // Follow the encounter as tails spread. Use a robust sample rather than
      // letting one fast escaping star zoom the entire scene into invisibility.
      const radii=[];
      const stride=Math.max(1,Math.floor(simulation.count/128));
      for(let i=0;i<simulation.count;i+=stride) {
        const p=i*3;
        radii.push(Math.hypot(simulation.positions[p],simulation.positions[p+1],simulation.positions[p+2]));
      }
      radii.sort((a,b)=>a-b);
      const target=Math.max(1.15,radii[Math.floor(radii.length*0.92)]*1.12);
      cameraScale+=(target-cameraScale)*(1-Math.exp(-Math.max(0,delta)*1.4));
    },
    draw(options,pointer=[0.5,0.5],felt=[0,0,0,0],cycle=null) {
      const tintsOf=({custom,colors})=>custom && Array.isArray(colors) && colors.length?colors.map(hexToRgb):null;
      const [first,second]=cycle?cycle.sides:[{custom:options.palette!=='original',colors:options.colors},null];
      simulation.setTints(tintsOf(first));
      simulation.setGalaxyRange(options.galaxyMin,options.galaxyMax);
      simulation.setDensity(options.density);
      gl.useProgram(program); gl.bindVertexArray(vao);
      gl.bindBuffer(gl.ARRAY_BUFFER,positions);
      if(uploadedGeneration!==simulation.generation) {
        cameraScale=1.15;
        gl.bufferData(gl.ARRAY_BUFFER,simulation.positions,gl.DYNAMIC_DRAW);
        gl.bindBuffer(gl.ARRAY_BUFFER,appearance); gl.bufferData(gl.ARRAY_BUFFER,simulation.appearance,gl.STATIC_DRAW);
        gl.bindBuffer(gl.ARRAY_BUFFER,cores); gl.bufferData(gl.ARRAY_BUFFER,simulation.coreAmount,gl.STATIC_DRAW);
        uploadedGeneration=simulation.generation;
        simulation.appearanceDirty=false;
      } else {
        gl.bufferSubData(gl.ARRAY_BUFFER,0,simulation.positions);
        if(simulation.appearanceDirty) {
          gl.bindBuffer(gl.ARRAY_BUFFER,appearance);
          gl.bufferSubData(gl.ARRAY_BUFFER,0,simulation.appearance);
          simulation.appearanceDirty=false;
        }
      }
      gl.clearColor(0,0,0,options.seeThrough?0:1); gl.clear(gl.COLOR_BUFFER_BIT);
      gl.disable(gl.DEPTH_TEST); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE,gl.ONE);
      gl.uniform2f(uniforms.resolution,gl.canvas.width,gl.canvas.height);
      gl.uniform1f(uniforms.clock,simulation.age);
      gl.uniform1f(uniforms.scale,options.zoom*cameraScale);
      gl.uniform1f(uniforms.pixelRatio,Math.min(devicePixelRatio||1,1.5));
      gl.uniform2f(uniforms.pointer,...pointer); gl.uniform1f(uniforms.influence,options.influence);
      gl.uniform4f(uniforms.audio,...felt);
      gl.uniform1i(uniforms.colorRange,options.range||0);
      const next=second&&tintsOf(second)||BUILTIN_TINTS;
      gl.uniform4f(uniforms.colorFront,...(cycle?cycle.front:[0,0,0,0])); gl.uniform1i(uniforms.perGalaxy,simulation.perGalaxy);
      gl.uniform3fv(uniforms.nextTints,Array.from({length:8},(_,index)=>next[index%next.length]).flat());
      gl.uniform1f(uniforms.brightness,options.brightness); gl.uniform1f(uniforms.contrast,options.contrast);
      gl.drawArrays(gl.POINTS,0,simulation.count);
      gl.disable(gl.BLEND); gl.bindVertexArray(null);
    },
    destroy,
  };
}
