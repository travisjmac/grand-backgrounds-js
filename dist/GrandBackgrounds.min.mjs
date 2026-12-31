/*! Grand Backgrounds JS v1.2.1 | (c) 2026 Travis MacDonald | MIT License
 * Galaxies follows the restricted N-body model of the classic galaxy.c screensaver:
 * Uli Siegmund, Harald Backert, Hubert Feyrer. Notice: THIRD_PARTY_NOTICES.md */
var ve=["spectrum-bars","oscilloscope","copper-bars","falling-code","scrolling-text","synthwave"],jo=e=>Math.max(0,Math.min(1,e));function Xt(e,o,r=!1){if(!e?.length)return null;let a=new Float32Array(o);for(let n=0;n<o;n++){let i=n*(e.length-1)/(o-1),c=Math.floor(i),f=i-c,s=Number(e[c])*(1-f)+Number(e[Math.min(c+1,e.length-1)])*f;a[n]=Number.isFinite(s)?r?Math.max(-1,Math.min(1,s)):jo(s/100):0}return a}function Vo(){let e=new Float32Array(64),o=new Float32Array(256),r=new Float32Array(64),a=new Float32Array(64),n=0,i=1;function c(f,s,m){n+=f;let d=!s||s.paused;i=d?Math.min(1,i+f*1.25):0;let h=!d&&s.sampleScope?s.sampleScope():s,{bins:T,hz:v,spectrum:p,waveform:y}=h||{};for(let g=0;g<e.length;g++){let C=g/63,S;if(d){let k=.145+.065*Math.sin(10*C-n)+.04*Math.cos(19*C+n*.7);S=Math.max(0,e[g]-f*1.8,k*i),i===1&&(S=k)}else if(T){let k=40*400**(g/64)/v,M=40*400**((g+1)/64)/v,A=Math.floor(k),P=(T[A]||0)*(1-k+A)+(T[A+1]||0)*(k-A);for(let O=A+1;O<M&&O<T.length;O++)P=Math.max(P,T[O]);S=P/255}else if(p)S=p[g];else{let k=C<.5?m.bass:m.mid,M=C<.5?m.mid:m.treble;S=k+(M-k)*(C<.5?C*2:C*2-1)}e[g]=jo(S),e[g]>=r[g]?(r[g]=e[g],a[g]=.22):a[g]>0?a[g]-=f:r[g]=Math.max(e[g],r[g]-f*.72)}let b=0;if(y?.length>o.length)for(b=Math.floor((y.length-o.length)/2);b+o.length<y.length&&(y[b]<0||y[b-1]>0);)b++;for(let g=0;g<o.length;g++)o[g]=d?.08*i*Math.sin(g*.05+n):y?.[b+g]??0}return{bands:e,peaks:r,wave:o,update:c}}var lt=Object.freeze({blend:"screen",transparency:0,morph:0,morphType:"none",pulse:"none",speed:50,scale:50,density:50,distortion:50,brightness:50,contrast:50,pointer:0,bass:0,mid:0,treble:0,tint:"none",colorCycle:!1,storm:"steady",lightning:!0,galaxyMin:3,galaxyMax:3,transition:"morph",transitionDuration:1600,effects:null,order:"sequence",vary:!1,hidden:!1}),ir=Object.freeze({bass:60,mid:30,treble:20}),ne=Object.freeze({original:{name:"Original",custom:!1,colors:["#160b27","#b54778","#ffc18a"]},sunset:{name:"Sunset",custom:!0,colors:["#251339","#db4a6b","#ffce8d"]},ocean:{name:"Ocean",custom:!0,colors:["#06182e","#187eaa","#b0f6ef"]},forest:{name:"Emerald",custom:!0,colors:["#071f20","#258e71","#d3f3ad"]},candy:{name:"Candy",custom:!0,colors:["#1a0b2e","#ff4f9a","#7af0ff"]},ember:{name:"Campfire",custom:!0,colors:["#140604","#e23b12","#ffd27a"]}});function Wt(e){if(!/^#[0-9a-f]{6}$/i.test(e))throw new Error("Expected a six-digit hex colour.");return[1,3,5].map(o=>parseInt(e.slice(o,o+2),16)/255)}function Ht(e){let o=Array.isArray(e)?e.filter(a=>/^#[0-9a-f]{6}$/i.test(a)):[],r=a=>o[Math.min(a,Math.max(0,o.length-1))]||"#000000";return[0,1,2].map(a=>Wt(r(a)))}var Go=Object.freeze([{zoom:1,density:1,distortion:1},{zoom:1.7,density:2.2,distortion:1.25},{zoom:1.6,density:2.4,distortion:.7},{zoom:1.15,density:1.4,distortion:1.1},{zoom:2.2,density:4,distortion:1.85,brightness:1.55,contrast:1.4},{zoom:1.2,density:1.2,distortion:1.3},{zoom:1.1,density:1,distortion:1.4},{zoom:1.4,density:2.2,distortion:.6},{zoom:1,density:1.1,distortion:.8},{zoom:1.2,density:1.3,distortion:.8},{zoom:1.3,density:1.6,distortion:.4},{zoom:1.2,density:1.4,distortion:.4},{zoom:1.1,density:1.3,distortion:1},{zoom:1,density:1.2,distortion:.6},{zoom:1.2,density:1.4,distortion:.5},{zoom:1.1,density:1.2,distortion:.2},{zoom:1,density:1.5,distortion:.8},{zoom:1,density:1.3,distortion:.6},{zoom:1.2,density:1.5,distortion:.6},{zoom:1.2,density:1.8,distortion:.3},{zoom:1,density:1.5,distortion:.4},{zoom:1,density:1,distortion:.5},{zoom:1,density:1,distortion:.5},{zoom:1,density:1,distortion:.8,storm:"off"},{zoom:1,density:1.2,distortion:.7},{zoom:1,density:1.2,distortion:.7},{zoom:1,density:1.4,distortion:.6},{zoom:1,density:1,distortion:.8},{zoom:1,density:1.2,distortion:.6},{zoom:1,density:1.2,distortion:.6},{zoom:1,density:1.2,distortion:.6},...Array.from({length:24},()=>({zoom:1,density:1,distortion:1}))]);var oa=[["liquid-silk","Liquid Silk","Slow folds and travelling ribbons of light."],["aurora","Aurora","Luminous curtains layered across a dark sky."],["ripple-glass","Ripple Glass","Concentric ripples through a watery surface."],["ember","Ember","Glowing coals with a slow, warm pulse."],["starfield","Starfield","Stars at many depths, drifting and quietly twinkling."],["oil-slick","Oil Slick","Iridescent bands flowing across a liquid surface."],["ink-drop","Ink Drop","Soft blooms of colour curling into one another."],["caustics","Caustics","Moving webs of light beneath the water."],["lava-lamp","Lava Lamp","Soft pools of colour that drift and merge."],["frost","Frost","Feathers of ice growing across cold glass."],["voronoi","Voronoi","A shifting mosaic of glowing cells."],["circuit","Circuit","Pulses of light running between chips on a board."],["kaleidoscope","Kaleidoscope","Tumbling coloured glass mirrored into a slow mandala."],["rain-glass","Rain Glass","Drops run down a window in front of blurred city lights."],["galaxy","Galaxy","A luminous spiral against a star-filled sky."],["stained-glass","Stained Glass","Coloured panes divided by dark seams."],["magnetic-fields","Magnetic Fields","Luminous field lines bending through space."],["embers-rising","Embers Rising","Sparks lift off a bed of coals into the dark."],["truchet","Truchet","Turning tiles whose arcs keep joining into new paths."],["neon-city","Neon City","A night skyline of lit windows above a glowing street grid."],["galaxies","Galaxies","Thousands of individual stars in tilted disks collide and stretch into tidal tails."],["rainstorm","Rainstorm","Rain leaning in the wind under heavy cloud, with lightning and sound."],["snowstorm","Snowstorm","Flakes blowing over snowy hills and pines, from a flurry to a blizzard."],["lightning","Lightning","Strikes light up mountains and forest under a storm."],["falling-leaves","Falling Leaves","Autumn leaves swinging and turning on their way down."],["cherry-blossoms","Cherry Blossoms","Pink petals riding a breeze past a dusk sky."],["fireflies","Fireflies","Small lamps wandering and glowing over a dark meadow."],["fog","Fog","Banks of mist sliding between rows of pines."],["bubbles","Bubbles","Thin shells with a rainbow rim, wobbling upward."],["confetti","Confetti","Bright paper tumbling down and catching the light."],["hearts","Hearts","Glossy hearts floating up and swelling with the beat."],["spectrum-bars","Spectrum Bars","Low to high bands with falling peak caps."],["oscilloscope","Oscilloscope","A luminous trace of the sound wave."],["pipes","3D Pipes","Polished tubes grow through a dark lattice and turn at bright joints."],["bouncing-curves","Bouncing Curves","Two elastic outlines rebound with fading echoes."],["brick-maze","Brick Maze","An eye-level walk through a maze of warm brick passages."],["ribbons","Floating Ribbons","Broad iridescent ribbons twist in the dark."],["scrolling-text","Scrolling Text","A travelling marquee with letters that ride the spectrum."],["plasma","Plasma","Colour bands swirl through intersecting waves."],["fire","Fire","Orange tongues of flame and rising sparks."],["metaballs","Metaballs","Glossy liquid metal merges and separates."],["rotozoomer","Rotozoomer","A tiled quilt turns and zooms."],["copper-bars","Copper Bars","Horizontal metallic bands weave past one another."],["wireframe","Wireframe Shapes","Turning meshes shift from a cube to a sphere and torus."],["falling-code","Falling Code","Glowing columns of invented symbols."],["tv-static","TV Static","Black-and-white analog snow with flickering scan lines and rolling interference."],["bouncing-logo","Bouncing Logo","A neon emblem changes colour at the edges."],["synthwave","Synthwave Sun and Grid","A slatted sunset, sound-shaped peaks and a neon highway."],["pixel-starfield","Pixel Starfield","Square stars rush out of deep space."],["pixel-landscape","Pixel Landscape","Layered hills, trees and clouds scroll in parallax."],["falling-blocks","Falling Blocks","Pieces stack on contact. Full rows flash and clear, dropping the stack above."],["fractal-zoom","Fractal Zoom","A looping dive into a Mandelbrot coastline."],["game-of-life","Game of Life","Living cells gather and scatter on a glowing grid."],["looping-curves","Looping Curves","Rolling gears trace a luminous rosette."],["strange-attractors","Strange Attractors","A swarm of points follows a changing chaotic orbit."]],xe=Object.freeze(oa.map(([e,o,r],a)=>Object.freeze({id:a,slug:e,name:o,description:r,defaults:Go[a]})));function ct(e=0){return xe.find(o=>o.slug===e||o.id===Number(e))??xe[0]}var na=new Set(["scrolling-text","bouncing-logo","tv-static"]),Yt=e=>!na.has(e);var Kt=Object.freeze(["screen","add","normal","multiply","overlay","lighten","difference"]),ft=.08,Jt=Object.freeze(["morph","fade","dissolve","ripple","cut"]),qo={normal:0,screen:1,add:2,multiply:3,overlay:4,lighten:5,difference:6,morph:7,fade:8,dissolve:9,ripple:10,copy:11,map:12,place:13,crt:14},Qt=`#version 300 es
in vec2 vertexPosition;
out vec2 textureCoordinate;
void main() {
textureCoordinate = vertexPosition * 0.5 + 0.5;
gl_Position = vec4(vertexPosition, 0.0, 1.0);
}`,aa=`#version 300 es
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
uniform int bare;
uniform int clearDark;
uniform float bending;
uniform vec4 fit;
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123); }
float noise(vec2 p) {
vec2 cell = floor(p), f = p - cell;
f = f * f * (3.0 - 2.0 * f);
return mix(mix(hash(cell), hash(cell + vec2(1.0, 0.0)), f.x), mix(hash(cell + vec2(0.0, 1.0)), hash(cell + 1.0), f.x), f.y);
}
float clouds(vec2 p) { return noise(p) * 0.6 + noise(p * 2.1 + 3.7) * 0.28 + noise(p * 4.3 + 9.1) * 0.12; }
float light(vec4 color) { return dot(color.rgb, vec3(0.2126, 0.7152, 0.0722)); }
float soft(sampler2D image, vec2 uv) { return light(textureLod(image, uv, blurLevel)); }
vec2 slope(sampler2D image, vec2 uv) {
vec2 reach = vec2(0.035 / aspect, 0.035);
return vec2(soft(image, uv + vec2(reach.x, 0.0)) - soft(image, uv - vec2(reach.x, 0.0)),
soft(image, uv + vec2(0.0, reach.y)) - soft(image, uv - vec2(0.0, reach.y)));
}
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
float shape(vec2 uv, float level) { vec4 color = textureLod(over, uv, level); return light(color) + 0.35 * color.a; }
vec2 bendField(vec2 uv) {
vec2 wide = vec2(0.035 / aspect, 0.035), fine = vec2(0.009 / aspect, 0.009);
float sharp = max(0.0, blurLevel - 2.0);
vec2 push = 0.30 * vec2(shape(uv + vec2(wide.x, 0.0), blurLevel) - shape(uv - vec2(wide.x, 0.0), blurLevel),
shape(uv + vec2(0.0, wide.y), blurLevel) - shape(uv - vec2(0.0, wide.y), blurLevel))
+ 0.14 * vec2(shape(uv + vec2(fine.x, 0.0), sharp) - shape(uv - vec2(fine.x, 0.0), sharp),
shape(uv + vec2(0.0, fine.y), sharp) - shape(uv - vec2(0.0, fine.y), sharp));
return push / (1.0 + length(push) / ${ft.toFixed(3)});
}
vec4 emptied(vec4 color) {
float peak = max(color.r, max(color.g, color.b));
float kept = peak * smoothstep(0.06, 0.34, peak);
return color.a < 0.998 ? color : vec4(color.rgb / max(peak, 0.001) * kept, kept);
}
void main() {
vec2 uv = textureCoordinate;
if (mode == 7) { pixelColor = morph(uv, amount); return; }
if (mode == 12) {
vec2 inside = min(uv, 1.0 - uv) * vec2(aspect, 1.0);
vec2 push = bendField(uv) / ${ft.toFixed(3)} * smoothstep(0.0, 0.05, min(inside.x, inside.y));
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
}`;function Zt(e,o,r){let a=[],n=null;try{for(let[i,c]of[[e.VERTEX_SHADER,o],[e.FRAGMENT_SHADER,r]]){let f=e.createShader(i);if(a.push(f),e.shaderSource(f,c),e.compileShader(f),!e.getShaderParameter(f,e.COMPILE_STATUS))throw new Error(e.getShaderInfoLog(f)||"Shader compilation failed.")}if(n=e.createProgram(),a.forEach(i=>e.attachShader(n,i)),e.bindAttribLocation(n,0,"vertexPosition"),e.linkProgram(n),!e.getProgramParameter(n,e.LINK_STATUS))throw new Error(e.getProgramInfoLog(n)||"Shader linking failed.");return n}catch(i){throw n&&e.deleteProgram(n),i}finally{a.forEach(i=>e.deleteShader(i))}}function $o(e){let o=null,r=null,a=[];function n(){let s=a.find(h=>!h.used);s||(s={texture:e.createTexture(),framebuffer:e.createFramebuffer(),width:0,height:0,used:!1},a.push(s));let{width:m,height:d}=e.canvas;if(s.width!==m||s.height!==d){e.bindTexture(e.TEXTURE_2D,s.texture),e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,m,d,0,e.RGBA,e.UNSIGNED_BYTE,null);for(let[h,T]of[[e.TEXTURE_MIN_FILTER,e.LINEAR],[e.TEXTURE_MAG_FILTER,e.LINEAR],[e.TEXTURE_WRAP_S,e.MIRRORED_REPEAT],[e.TEXTURE_WRAP_T,e.MIRRORED_REPEAT]])e.texParameteri(e.TEXTURE_2D,h,T);e.bindFramebuffer(e.FRAMEBUFFER,s.framebuffer),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,s.texture,0),s.width=m,s.height=d}return s.used=!0,s.blurred=!1,s}function i(s,m,d,h,T,v){o||(o=Zt(e,Qt,aa),r=Object.fromEntries(["under","over","mode","amount","clock","aspect","blurLevel","bare","clearDark","bending","fit"].map(p=>[p,e.getUniformLocation(o,p)]))),e.bindFramebuffer(e.FRAMEBUFFER,h?h.framebuffer:null),e.viewport(0,0,T,v),e.useProgram(o),[[s||m,d==="morph"],[m||s,!0]].forEach(([p,y],b)=>{e.activeTexture(e.TEXTURE0+b),e.bindTexture(e.TEXTURE_2D,p.texture);let g=y&&p.blurred;e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,g?e.LINEAR_MIPMAP_LINEAR:e.LINEAR)}),e.uniform1i(r.under,0),e.uniform1i(r.over,1),e.uniform1f(r.blurLevel,Math.max(0,Math.log2(e.canvas.height/26))),e.uniform1i(r.mode,qo[d]??qo.fade),e.uniform1f(r.aspect,e.canvas.width/e.canvas.height)}function c(){e.drawArrays(e.TRIANGLES,0,3),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,null),e.viewport(0,0,e.canvas.width,e.canvas.height)}function f(s){s.blurred||(e.bindTexture(e.TEXTURE_2D,s.texture),e.generateMipmap(e.TEXTURE_2D),s.blurred=!0)}return{acquire:n,release(s){s&&(s.used=!1)},join(s,m,d,h,T,v,{bend:p=0,clearDark:y=!1}={}){d==="morph"?(f(s),f(m)):p>0&&f(m),i(s,m,d,v,e.canvas.width,e.canvas.height),e.uniform1f(r.amount,h),e.uniform1f(r.clock,T),e.uniform1i(r.bare,s?0:1),e.uniform1i(r.clearDark,y?1:0),e.uniform1f(r.bending,p),c()},crt(s,m,d,h){i(s,null,"crt",null,e.canvas.width,e.canvas.height),e.uniform1f(r.amount,m),e.uniform1f(r.clock,d),e.uniform1f(r.bending,h),c()},copy(s,m){i(s,null,"copy",m,e.canvas.width,e.canvas.height),c()},place(s,m,d){i(s,null,"place",d,e.canvas.width,e.canvas.height),e.uniform4f(r.fit,...m),c()},map(s,m,d,h){f(s),i(null,s,"map",m,d,h),c()},trim(){for(let s=a.length-1;s>=0;s--)a[s].used||(e.deleteFramebuffer(a[s].framebuffer),e.deleteTexture(a[s].texture),a.splice(s,1))},get size(){return a.length},destroy(){for(let s of a)e.deleteFramebuffer(s.framebuffer),e.deleteTexture(s.texture);a.length=0,o&&e.deleteProgram(o),o=null}}}var ut=.008333333333333333,ra=ut*.45,eo=.014,to=.018**2,ia=48,mt=[[.4,.72,1],[1,.4,.3],[.82,.4,1],[1,.8,.3],[.3,1,.75]];function dt(e,o){let r=Number(e);return Number.isFinite(r)?Math.max(2,Math.min(8,Math.round(r))):o}var pt=class{constructor({density:o=1.5,random:r=Math.random,galaxyCount:a=3,galaxyMin:n=a,galaxyMax:i=a}={}){this.random=r,this.galaxyCount=3,this.generation=0,this.density=0,this.appearanceDirty=!1,this.tints=mt.map(c=>c.slice()),this.galaxyMin=dt(n,3),this.galaxyMax=dt(i,3),this.galaxyMin>this.galaxyMax&&([this.galaxyMin,this.galaxyMax]=[this.galaxyMax,this.galaxyMin]),this.setDensity(o)}setGalaxyRange(o,r){let a=dt(o,this.galaxyMin),n=dt(r,this.galaxyMax);a>n&&([a,n]=[n,a]),!(a===this.galaxyMin&&n===this.galaxyMax)&&(this.galaxyMin=a,this.galaxyMax=n,this.reset())}setTints(o){let a=(Array.isArray(o)&&o.length?o:mt).map(i=>[i[0],i[1],i[2]]);a.length===this.tints.length&&a.every((i,c)=>i.every((f,s)=>f===this.tints[c][s]))||(this.tints=a,this.appearance&&this.applyTints())}applyTints(){for(let o=0;o<this.count;o++){let r=this.tints[Math.floor(o/this.perGalaxy)%this.tints.length],a=this.coreAmount[o],n=this.appearance[o*4+3];for(let i=0;i<3;i++)this.appearance[o*4+i]=(r[i]*(1-a)+a)*n}this.appearanceDirty=!0}setDensity(o){let r=Math.max(.4,Math.min(4,Number(o)||1.5));r!==this.density&&(this.density=r,this.reset())}reset(){let o=this.random;this.generation++,this.age=0,this.remainder=0;let r=this.galaxyMax-this.galaxyMin+1;this.galaxyCount=this.galaxyMin+Math.floor(this.random()*r),this.perGalaxy=Math.round(1400*this.density),this.count=this.perGalaxy*this.galaxyCount,this.positions=new Float32Array(this.count*3),this.velocities=new Float32Array(this.count*3),this.accelerations=new Float32Array(this.count*3),this.appearance=new Float32Array(this.count*4),this.coreAmount=new Float32Array(this.count),this.centres=[];let a=o()*Math.PI*2;for(let i=0;i<this.galaxyCount;i++){let c=a+i/this.galaxyCount*Math.PI*2,f=.6+o()*.12;this.centres.push({position:[Math.cos(c)*f,Math.sin(c)*f*.8,(o()-.5)*.3],velocity:[-Math.cos(c)*.028-Math.sin(c)*.025,-Math.sin(c)*.028+Math.cos(c)*.025,(o()-.5)*.012],acceleration:[0,0,0],mass:.8+o()*.55})}let n=this.centres.reduce((i,c)=>i+c.mass,0);for(let i of["position","velocity"]){let c=[0,0,0];for(let f of this.centres)for(let s=0;s<3;s++)c[s]+=f[i][s]*f.mass/n;for(let f of this.centres)for(let s=0;s<3;s++)f[i][s]-=c[s]}for(let i=0;i<this.galaxyCount;i++){let c=this.centres[i],f=.25+o()*1.25,s=o()*Math.PI*2,m=Math.cos(s),d=Math.sin(s),h=Math.cos(f),T=Math.sin(f),v=.19+o()*.055,p=o()<.25?-1:1,y=(b,g,C)=>[m*b-d*(h*g-T*C),d*b+m*(h*g-T*C),T*g+h*C];for(let b=0;b<this.perGalaxy;b++){let g=i*this.perGalaxy+b,C=g*3,S=g*4,k=.016+Math.pow(o(),1.25)*v,M=o()*Math.PI*2,A=(o()-.5)*.025*Math.exp(-k/v*2),P=y(k*Math.cos(M),k*Math.sin(M),A),O=Math.sqrt(eo*c.mass*k*k/Math.pow(k*k+to,1.5)),L=y(-Math.sin(M)*O*p,Math.cos(M)*O*p,0);for(let G=0;G<3;G++)this.positions[C+G]=c.position[G]+P[G],this.velocities[C+G]=c.velocity[G]+L[G];let _=.45+o()*.55,D=Math.exp(-k/.055)*.4;this.coreAmount[g]=D;let X=this.tints[i%this.tints.length];for(let G=0;G<3;G++)this.appearance[S+G]=(X[G]*(1-D)+D)*_;this.appearance[S+3]=_}}this.computeAccelerations(1),this.appearanceDirty=!0}computeAccelerations(o){let r=this.centres;for(let n of r)n.acceleration.fill(0);for(let n=0;n<r.length;n++)for(let i=n+1;i<r.length;i++){let c=r[n],f=r[i],s=f.position[0]-c.position[0],m=f.position[1]-c.position[1],d=f.position[2]-c.position[2],h=s*s+m*m+d*d+to,T=eo/(h*Math.sqrt(h));for(let v=0;v<3;v++){let p=[s,m,d][v]*T;c.acceleration[v]+=p*f.mass,f.acceleration[v]-=p*c.mass}}let a=.65+Math.max(0,Math.min(2.5,o))*.35;for(let n=0;n<this.count;n++){let i=n*3,c=Math.floor(n/this.perGalaxy),f=0,s=0,m=0;for(let d=0;d<r.length;d++){let h=r[d],T=h.position[0]-this.positions[i],v=h.position[1]-this.positions[i+1],p=h.position[2]-this.positions[i+2],y=T*T+v*v+p*p+to,b=eo*h.mass*(d===c?1:a)/(y*Math.sqrt(y));f+=T*b,s+=v*b,m+=p*b}this.accelerations[i]=f,this.accelerations[i+1]=s,this.accelerations[i+2]=m}}advance(o,r=1){if(!(!Number.isFinite(o)||o<=0))for(this.remainder+=Math.min(o,1.5);this.remainder+1e-10>=ut;){this.remainder-=ut;let a=ra;for(let n=0;n<this.positions.length;n++)this.velocities[n]+=this.accelerations[n]*a*.5,this.positions[n]+=this.velocities[n]*a;for(let n of this.centres)for(let i=0;i<3;i++)n.velocity[i]+=n.acceleration[i]*a*.5,n.position[i]+=n.velocity[i]*a;this.computeAccelerations(r);for(let n=0;n<this.velocities.length;n++)this.velocities[n]+=this.accelerations[n]*a*.5;for(let n of this.centres)for(let i=0;i<3;i++)n.velocity[i]+=n.acceleration[i]*a*.5;if(this.age+=ut,this.age>=ia){this.reset();break}}}};var Xo={ribbons:{body:`  vec2 uv=textureCoordinate, p=samplePoint;
  float t=animationTime;
  vec3 color=vec3(0.);
  vec3 light = vec3(.007,.009,.042);
  for(int i=0;i<6;i++){
    float n=float(i), a=t*(1.+.05*n)+n*1.047;
    float angle=sin(p.x*3.+a)*2.+n+mid;
    float y=p.y-.24*sin(2.6*p.x+a)-.067*sin(6.*p.x-a);
    float w=.01+(.062+.033*bass)*abs(cos(angle));
    float z=min(2.,abs(y)/w);
    vec3 silk=mix(vec3(.13,.38,1.),vec3(1.,.04,.45),.5+.5*sin(a+2.*p.x));
    light+=silk*(.06*exp(-z)+(.21+.67*min(1.,z*z*z))*(1.-smoothstep(.94,1.,z)));
  }
  color=light;
  pixelColor=vec4(finishColor(color*(1.+.12*mid+.07*treble)),1.);`},plasma:{body:`  vec2 uv=textureCoordinate, p=samplePoint;
  float t=animationTime;
  vec3 color=vec3(0.);
  vec2 q=p*9.*sqrt(density);
  float w=sin(q.x+t)+cos(q.y*1.25-t*.87)+sin(length(q+vec2(sin(t),cos(t))*4.)*1.7-bass)+cos(q.x+q.y+t*.7);
  color=(.47+.45*cos(vec3(0.,2.,4.)+w*1.55+t*.47+treble))*(.54+.46*sin(w*1.13+t));
  pixelColor=vec4(finishColor(color*(1.+.12*mid+.07*treble)),1.);`},fire:{body:`  vec2 uv=textureCoordinate, p=samplePoint;
  float t=animationTime;
  vec3 color=vec3(0.);
  vec2 q=vec2(p.x*5.,uv.y*3.);
  q.x+=.5*sin(q.y*2.-t*3.)*uv.y;
  float plume=layeredNoise(q*vec2(1.4,.85)-vec2(0.,t*2.2));
  float heat=clamp(1.12-uv.y*1.76+.22*bass+1.35*(plume-.58),0.,1.);
  color=vec3(1.45*heat,pow(heat,2.7),.36*pow(heat,7.))+.009;
  vec2 ash=uv*vec2(96.,42.)-vec2(0.,t*6.);
  color+=vec3(1.,.48,.05)*step(.986,randomValue(floor(ash)))*(1.-smoothstep(.05,.26,length(fract(ash)-.5)))*(.26+beat);
  pixelColor=vec4(finishColor(color*(1.+.12*mid+.07*treble)),1.);`},metaballs:{body:`  vec2 uv=textureCoordinate, p=samplePoint;
  float t=animationTime;
  vec3 color=vec3(0.);
  float field=0.; vec2 grad=vec2(0.);
  for(int i=0;i<8;i++){
    float n=float(i);
    vec2 r=p-vec2(.42,.29)*sin(vec2(1.+n*.08,.7+n*.13)*t+n*vec2(12.,75.))*(1.+beat*.23);
    float f=.019*(1.+bass*.6)/(dot(r,r)+.0003);
    field+=f;grad+=r*f*f;
  }
  vec3 normal=normalize(vec3(grad*10.,sqrt(max(0.,field-1.))));
  float spec=pow(max(dot(normal,normalize(vec3(-.4,.6,.68))),0.),24.);
  float rim=pow(1.-max(0.,normal.z),3.);
  color=mix(vec3(.01,.006,.04),vec3(.08,.4,.69)*(.35+.6*normal.y)+vec3(.1,.83,1.)*rim+spec,smoothstep(.97,1.02,field));
  pixelColor=vec4(finishColor(color*(1.+.12*mid+.07*treble)),1.);`},rotozoomer:{body:`  vec2 uv=textureCoordinate, p=samplePoint;
  float t=animationTime;
  vec3 color=vec3(0.);
  float a=.7*t;
  vec2 q=mat2(cos(a),sin(a),-sin(a),cos(a))*p*(7.+4.*cos(1.3*t))*density/(1.+beat*.35)+t*.23;
  vec2 tile=fract(q)-.5;
  float edge=max(abs(tile.x),abs(tile.y));
  float check=mod(floor(q.x)+floor(q.y),2.);
  color=mix(vec3(.055,.025,.2),vec3(.95,.14,.58),check)*(.55+.45*cos(edge*11.));
  color+=vec3(.3,.91,1.)*(1.-smoothstep(.01,.02,abs(length(tile)-.28)))+.45*smoothstep(.45,.49,edge);
  pixelColor=vec4(finishColor(color*(1.+.12*mid+.07*treble)),1.);`},"copper-bars":{helpers:"uniform float bands[64];",body:`  vec2 uv=textureCoordinate, p=samplePoint;
  float t=animationTime;
  vec3 color=vec3(.016,.007,.04);
  for(int i=0;i<9;i++){
    float n=float(i);
    float line=.3*sin(t*(.7+.08*n)+n*.76)+.005*sin(t+p.x*3.+n);
    float d=(p.y-line)/(.042+.026*bands[i*7]);
    vec3 metal=hueColor(n/9.+t*.03)*(.28+.61*sqrt(max(0.,1.-d*d)))+.66*exp(-100.*(d-.33)*(d-.33));
    color=mix(color,metal,1.-smoothstep(.92,1.,abs(d)));
  }
  pixelColor=vec4(finishColor(color*(1.+.12*mid+.07*treble)),1.);`},"falling-code":{helpers:"uniform float bands[64];",body:`  vec2 uv=textureCoordinate, p=samplePoint;
  float t=animationTime;
  vec3 color=vec3(0.);
  vec2 grid=vec2(uv.x*aspectRatio.x,1.-uv.y)*32.*density/patternScale;
  float col=floor(grid.x), seed=randomValue(vec2(col,33.));
  float roll=t*(3.+seed*10.)+seed*80.;
  grid.y+=t*.84;
  float trail=mod(roll-floor(grid.y),33.);
  vec2 q=fract(grid);
  vec2 cell=vec2(col,floor(grid.y)+floor(t*2.+seed));
  float hashValue=randomValue(cell);
  vec2 stroke=floor(q*vec2(5.,7.));
  float mark=step(.45,randomValue(stroke+floor(hashValue*45.)))*step(.1,q.x)*step(.1,q.y)*step(q.x,.9)*step(q.y,.91);
  float volume=bands[int(mod(col,64.))];
  color=vec3(.002,.018,.018)+(.2+mark)*exp(-trail*.13)*mix(vec3(.01,.94,.35),vec3(.66,1.,.9),1.-smoothstep(0.,2.,trail))*(.74+volume);
  pixelColor=vec4(finishColor(color*(1.+.12*mid+.07*treble)),1.);`},"tv-static":{helpers:`// An independent signal on each scan line and each field.
float snow(highp uvec3 sampleId) {
  highp uint seed = sampleId.x * 1597334677u ^ sampleId.y * 3812015801u ^ sampleId.z * 2798796415u;
  seed ^= seed >> 16u;
  seed *= 2246822519u;
  seed ^= seed >> 13u;
  seed *= 3266489917u;
  seed ^= seed >> 16u;
  return float(seed >> 8u) / 16777216.;
}`,body:`  float seconds = elapsedSeconds + audioFlow;
  highp uint field = uint(floor(seconds * 60.));
  highp uvec2 pixel = uvec2(gl_FragCoord.xy);
  float fine = snow(uvec3(pixel,field));
  float streak = snow(uvec3(pixel.x / 3u,pixel.y,field + 73u));
  float line = snow(uvec3(0u,pixel.y,field));
  float signal = (fine - .5) * 1.28 + (streak - .5) * .48 + (line - .5) * .21;
  // Horizontal sync drifts independently of the rapidly changing snow.
  float roll = fract(textureCoordinate.y + seconds * .19);
  float band = 1. - smoothstep(.0,.07,abs(roll - .5));
  float gain = .5 + signal * (1. + .16 * treble) - band * .14;
  if (line > .978) gain += .24 * streak;
  gain *= mix(.91,1.,float(pixel.y % 2u));
  pixelColor = vec4(finishColor(vec3(clamp(gain,0.,1.))),1.);`},synthwave:{helpers:"uniform float bands[64];",body:`  vec2 uv=textureCoordinate, p=samplePoint;
  float t=animationTime;
  vec3 color=vec3(0.);
  vec2 q=p+vec2(0.,.085);
  float y=q.y;
  color=mix(vec3(.96,.13,.39),vec3(.043,.004,.128),smoothstep(-.1,.55,y));
  float disk=length(q-vec2(0.,.176));
  color+=vec3(.65,.17,.05)*exp(-disk*7.);
  if(disk<.214 && (y>.2||fract(y*36.)<.42+y*2.5)) color=mix(vec3(1.,.015,.4),vec3(1.,.94,.24),smoothstep(0.,.39,y));
  float h=.024+.076*abs(sin(q.x*13.+.43))+.036*sin(q.x*35.+t*.37)+.16*bands[clamp(int(uv.x*64.),0,63)];
  if(y<h) color=vec3(.057,.013,.114)+vec3(.56,.05,.57)*exp(-abs(h-y)*125.);
  if(y<0.){
    vec2 road=vec2(q.x*.92/(-y+.003),.68/(-y+.003)+t*1.7);
    vec2 edge=abs(fract(road+.5)-.5)/max(fwidth(road),vec2(.00001));
    float neon=exp(-min(edge.x,edge.y)*1.45);
    color=vec3(.024,.006,.083)+vec3(.06,.58,1.)*neon*smoothstep(.02,.24,-y)*(1.+.55*beat);
  }
  pixelColor=vec4(finishColor(color*(1.+.12*mid+.07*treble)),1.);`},"pixel-starfield":{body:`  vec2 uv=textureCoordinate, p=samplePoint;
  float t=animationTime;
  vec3 color=vec3(0.);
  vec2 pixel=floor(gl_FragCoord.xy/max(1.,round(2./patternScale)))-floor(resolution/(2.*max(1.,round(2./patternScale))));
  color=vec3(.008,.005,.043);
  // A star stays in the same angular lane as its depth wraps.

  float lane=floor((atan(pixel.y,pixel.x+.00002)+3.14159)*56.);
  for(int i=0;i<4;i++){
    float seed=randomValue(vec2(lane,float(i)));
    float travel=fract(t*.13+seed+bass*.05);
    float angle=(lane+fract(seed*42.))/56.-3.14159;
    vec2 star=round(vec2(cos(angle),sin(angle))*travel*travel*length(resolution/(2.*max(1.,round(2./patternScale)))));
    vec2 gap=abs(pixel-star);
    float block=step(max(gap.x,gap.y),.4+1.3*travel);
    color+=mix(vec3(.24,.57,1.),vec3(1.,.74,.56),fract(seed*35.))*block*smoothstep(.05,.35,travel);
  }
  pixelColor=vec4(finishColor(color*(1.+.12*mid+.07*treble)),1.);`},"pixel-landscape":{body:`  vec2 uv=textureCoordinate, p=samplePoint;
  float t=animationTime;
  vec3 color=vec3(0.);
  vec2 q=floor(p*160.)/160.;
  color=mix(vec3(1.,.65,.38),vec3(.16,.35,.75),smoothstep(-.23,.45,q.y));
  if(length(q-vec2(.24,.19))<.082) color=vec3(1.,.93,.67);
  if(smoothNoise(q*vec2(6.,20.)+vec2(t*.26,0.))>.69 && q.y>.09) color=vec3(1.,.87,.75);
  for(int i=0;i<4;i++){
    float n=float(i), x=q.x*4.+t*(.36+n*.37);
    float hill=.21*smoothNoise(vec2(x,n))-.14-n*.096+.03*bass;
    vec3 ink=mix(vec3(.43,.32,.57),vec3(.011,.023,.076),n/3.);
    if(q.y<hill) color=ink;
    float treeX=floor(x*4.)+.5;
    float foot=.21*smoothNoise(vec2(treeX/4.,n))-.14-n*.096+.03*bass;
    float treeH=.024+.11*randomValue(vec2(treeX,n));
    if(n>0. && q.y>=foot && q.y-foot<treeH-abs(x*4.-treeX)*.34) color=ink*.8;
  }
  pixelColor=vec4(finishColor(color*(1.+.12*mid+.07*treble)),1.);`},"fractal-zoom":{body:`  vec2 uv=textureCoordinate, p=samplePoint;
  float t=animationTime;
  vec3 color=vec3(0.);
  float cycle=t*.17+beat*.012;
  for(int layer=0;layer<2;layer++){
    float z=fract(cycle+float(layer)*.5);
    vec2 c=vec2(-.743643887,.131825904)+p*3.*exp2(-z*17.);
    vec2 v=vec2(0.);
    float count=0.;
    for(int i=0;i<90;i++){
      v=vec2(v.x*v.x-v.y*v.y,2.*v.x*v.y)+c;
      if(dot(v,v)>64.) break;
      count+=1.;
    }
    float light=clamp(1.-count/90.,0.,1.);
    float smoothCount=count-log2(max(.01,log(max(length(v),1.001))));
    color+=pow(abs(sin(z*3.14159265)),2.)*(.025+step(.001,light)*(.51+.45*cos(vec3(.2,2.1,4.1)+smoothCount*.32+t*.28+mid)));
  }
  pixelColor=vec4(finishColor(color*(1.+.12*mid+.07*treble)),1.);`},"brick-maze":{helpers:`// The camera follows the open ring. The next lane has alternating side passages.
float mazeTexture(vec2 tile){
  vec3 v=fract(tile.xyx*vec3(.113,.127,.097));
  v+=dot(v,v.zxy+27.1);
  return fract((v.x+v.y)*v.z);
}
bool mazeWall(vec2 cell){
  vec2 j=mod(cell,8.);
  if(j.x==0. || j.y==0.)return false;
  if(j.x==1. || j.x==7.)return j.y!=3. && j.y!=6.;
  if(j.y==1. || j.y==7.)return j.x!=2. && j.x!=5.;
  return mod(j.x,2.)==1. && mod(j.y,2.)==1.;
}`,body:`  // Travel at eye level, slowing into each turn without crossing a wall.
  float walk=animationTime*1.74;
  float leg=floor(walk/9.);
  float u=mod(walk,9.);
  float turn=leg*1.570796327+smoothstep(7.08,8.92,u)*1.570796327;
  vec2 heading=vec2(cos(leg*1.570796327),sin(leg*1.570796327));
  vec2 eye=vec2(4.5)+mat2(heading,vec2(-heading.y,heading.x))*vec2(clamp(u,0.,7.)-3.5,-3.5);
  vec2 ray=mat2(cos(turn),sin(turn),-sin(turn),cos(turn))*vec2(.72,samplePoint.x);
  float ry=samplePoint.y+.012*sin(walk*5.4)+beat*.012;
  vec2 cell=floor(eye), stepDir=sign(ray);
  vec2 stride=1./max(vec2(.00001),abs(ray));
  vec2 edges=(.5+stepDir*(cell+.5-eye))*stride;
  float depth=0.;
  bool vertical=false;
  for(int i=0;i<28;i++){
    vertical=edges.x<edges.y;
    if(vertical){depth=edges.x;edges.x+=stride.x;cell.x+=stepDir.x;}
    else{depth=edges.y;edges.y+=stride.y;cell.y+=stepDir.y;}
    if(mazeWall(cell))break;
  }
  float z=.5+ry*depth;
  vec3 color;
  if(z>=0. && z<=1.) {
    vec2 hit=eye+ray*depth;
    vec2 brick=vec2((vertical?hit.y:hit.x)*3.,z*7.);
    brick.x+=floor(brick.y)*.5;
    vec2 f=fract(brick);
    vec2 border=min(f,1.-f);
    float mortar=smoothstep(.02,.073,min(border.x*2.,border.y));
    float variation=mazeTexture(floor(brick));
    vec3 clay=mix(vec3(.34,.087,.044),vec3(.87,.39,.18),variation);
    color=mix(vec3(.145,.111,.105),clay,mortar);
    color*=.8+.24*mazeTexture(floor(brick*vec2(16.,8.)));
    color*=vertical?.82:1.;
    color*=.55+.45*sin(z*3.14159265);
  }else{
    depth=.5/max(.0001,abs(ry));
    vec2 floorPoint=(eye+depth*ray)*2.;
    vec2 f=abs(fract(floorPoint)-.5);
    color=vec3(.39,.33,.30)*(.72+.3*mazeTexture(floor(floorPoint)));
    color*=1.-.64*smoothstep(.451,.484,max(f.x,f.y));
    if(ry>0.)color*=.43;
  }
  color*=exp(-depth*.255)*(1.14+.13*bass+.12*beat);
  pixelColor=vec4(finishColor(color),1.);`}};var oo=`uniform vec4 colorFront;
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
}`,Ho=`#version 300 es
precision highp float;
out vec4 pixelColor;
in vec2 textureCoordinate;
uniform vec2 resolution;
uniform float elapsedSeconds;
uniform vec2 pointerPosition;
uniform float density;
uniform int colorRange;
uniform float bend;
uniform float patternScale;
uniform float pointerInfluence;
uniform vec3 firstColors[3];
uniform vec3 secondColors[3];
uniform vec2 recolored;
uniform float brightness;
uniform float contrast;
uniform vec4 audio;
uniform vec4 weather;
uniform int seeThrough;
uniform float audioFlow;
float bass, mid, treble, beat, distortion;
vec3 backgroundColor, primaryColor, accentColor;
float customColors, colorSeam;
${oo}
const float FULL_CIRCLE = 6.28318530718;
const int NOISE_LAYERS = 6;
float randomValue(vec2 gridPosition) {
return fract(sin(dot(gridPosition, vec2(127.1, 311.7))) * 43758.5453123);
}
float smoothNoise(vec2 samplePoint) {
vec2 cell = floor(samplePoint);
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
vec3 originalPalette(float positionOnPalette) {
vec3 midpoint = vec3(0.24, 0.12, 0.30);
vec3 colorRange = vec3(0.42, 0.36, 0.44);
vec3 channelFrequency = vec3(1.0, 0.72, 0.48);
vec3 channelOffset = vec3(0.02, 0.13, 0.31);
return midpoint + colorRange * cos(
FULL_CIRCLE * (channelFrequency * positionOnPalette + channelOffset)
);
}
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
}`,sa=`void main() {
bass = audio.x; mid = audio.y; treble = audio.z; beat = audio.w;
distortion = bend * (1.0 + 0.35 * mid);
float second = colorShare(textureCoordinate, resolution.x / resolution.y, colorSeam);
backgroundColor = mix(firstColors[0], secondColors[0], second);
primaryColor = mix(firstColors[1], secondColors[1], second);
accentColor = mix(firstColors[2], secondColors[2], second);
customColors = mix(recolored.x, recolored.y, second);
vec2 aspectRatio = vec2(resolution.x / resolution.y, 1.0);
vec2 samplePoint = (textureCoordinate - 0.5) * aspectRatio * patternScale;
float animationTime = (elapsedSeconds + audioFlow) * 0.12;
samplePoint *= 1.0 - 0.06 * bass - 0.04 * beat;
samplePoint += 0.035 * mid * vec2(sin(samplePoint.y * 4.0 + animationTime * 5.0), cos(samplePoint.x * 4.0 - animationTime * 4.0));
vec2 pointer = (pointerPosition - 0.5) * aspectRatio;
vec2 delta = samplePoint - pointer * patternScale;
float distanceToPointer = length(delta);
samplePoint += delta * exp(-distanceToPointer * distanceToPointer * 3.0) * sin(distanceToPointer * 12.0 - elapsedSeconds) * pointerInfluence * 0.16;`,Wo=`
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
}`,ht=`
float wander(float place, float seed) {
return smoothNoise(vec2(place, seed)) * 0.6 + smoothNoise(vec2(place * 2.7 + 5.0, seed + 9.0)) * 0.28 + smoothNoise(vec2(place * 7.0, seed + 3.0)) * 0.12;
}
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
}`,Le=`
vec2 pieceIn(vec2 sheet, float sway, out vec2 cell) {
sheet.y += randomValue(vec2(floor(sheet.x), 41.0)) * 7.0;
cell = floor(sheet);
vec2 spot = 0.36 + 0.28 * vec2(randomValue(cell + 3.1), randomValue(cell + 8.9));
return fract(sheet) - spot - vec2(sway, 0.0);
}
vec2 turned(vec2 place, float angle) { float c = cos(angle), s = sin(angle); return vec2(c * place.x + s * place.y, c * place.y - s * place.x); }
vec3 pieceColor(float own, vec3 original) {
vec3 color = original;
color = mix(color, own < 0.42 ? primaryColor : own < 0.78 ? accentColor : mix(primaryColor, accentColor, 0.5), customColors);
if (colorRange == 1) color = hueColor(0.94 + own * 0.24);
if (colorRange == 2) color = hueColor(0.45 + own * 0.32);
if (colorRange == 3) color = hueColor(own);
if (colorRange == 4) color = vec3(0.55 + 0.45 * own);
return clamp(((color - 0.5) * contrast + 0.5) * brightness * (1.0 + 0.16 * bass + 0.14 * beat), 0.0, 1.0);
}
void lay(inout vec4 drawn, vec3 color, float cover) { drawn = vec4(min(color, 1.0) * cover, cover) + drawn * (1.0 - cover); }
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
}`,de={helpers:"uniform sampler2D studio;",body:`  vec2 q = samplePoint / aspectRatio + .5;
vec3 ink = texture(studio, vec2(q.x,1.-q.y)).rgb;
pixelColor = vec4(finishColor(ink),1.);`},la={pipes:de,"bouncing-curves":de,"scrolling-text":de,wireframe:de,"bouncing-logo":de,"falling-blocks":de,"game-of-life":de,"looping-curves":de,"strange-attractors":de,...Xo,"spectrum-bars":{helpers:"uniform vec3 audioGain; uniform float bands[64], caps[64];",body:`  vec2 uv = textureCoordinate;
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
pixelColor = vec4(finishColor(col),1.);`},oscilloscope:{helpers:"uniform vec3 audioGain; uniform float trace[256];",body:`  float x = textureCoordinate.x*255.;
int k = min(int(x),254);
float height = mix(trace[k],trace[k+1],fract(x)) * .43 * dot(audioGain,vec3(.333333));
float y = textureCoordinate.y-.5;
float d = abs(y-height) / max(.0015,fwidth(y-height));
vec2 mesh = abs(fract(textureCoordinate*vec2(16.,10.)+.5)-.5);
vec3 col = vec3(.002,.017,.026) + vec3(.01,.065,.073)*(1.-smoothstep(.0,.026,min(mesh.x,mesh.y)));
col += vec3(.03,1.,.75)*(.9*exp(-d*.66)+.42*exp(-abs(y-height)*52.)) + .76*exp(-d*d);
pixelColor = vec4(finishColor(col),1.);`},"liquid-silk":{body:`  samplePoint *= sqrt(density);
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
float pointerDistance = length(samplePoint-pointer*0.22);
surfaceColor+=vec3(0.85,0.20,0.62)*exp(-pointerDistance*pointerDistance*5.5)*(0.16+0.16*sin(elapsedSeconds*1.2))*pointerInfluence;
surfaceColor+=0.10*originalPalette(elapsedSeconds*0.035+textureCoordinate.x+liquid)*pow(max(0.0,1.0-abs(liquid-0.56)*5.0),3.0);
float vignette = 1.0-smoothstep(0.30,1.15,length(samplePoint));
surfaceColor*=0.66+0.42*vignette;
surfaceColor = pow(max(surfaceColor,0.0),vec3(0.88));
pixelColor = vec4(finishColor(surfaceColor), 1.0);`},aurora:{body:`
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
pixelColor = vec4(finishColor(aurora), 1.0);`},"ripple-glass":{body:`  float ripple = length(samplePoint)*13.0*density+layeredNoise(samplePoint*2.0+vec2(animationTime*0.3))*distortion*4.0-animationTime*2.0;
float crossingWave = length(samplePoint - vec2(0.45, -0.3)) * 9.0 * density + animationTime * 1.3;
ripple += sin(crossingWave) * 0.6 * distortion;
ripple -= (bass * 2.4 + beat * 1.6) * exp(-length(samplePoint) * 1.4);
float rings = 0.5+0.5*sin(ripple);
vec3 glass = mix(vec3(0.015,0.04,0.10),vec3(0.1,0.4,0.58),rings);
glass+=vec3(0.65,0.32,0.8)*pow(rings,12.0)*(0.55+0.7*treble);
glass+=vec3(0.28,0.75,0.8)*pow(0.5+0.5*cos(ripple+0.4),30.0)*0.5;
pixelColor = vec4(finishColor(glass), 1.0);`},ember:{body:`  float coals = layeredNoise(samplePoint * 1.5 * density + vec2(animationTime * 0.22, -animationTime * 0.16));
float pulse = 0.5 + 0.5 * sin(length(samplePoint) * 7.0 * density - animationTime * 3.2);
float core = exp(-length(samplePoint) * (1.2 + distortion * 0.35));
vec3 ember = mix(vec3(0.04, 0.0, 0.015), vec3(0.72, 0.16, 0.03), coals);
ember += vec3(1.0, 0.42, 0.08) * pow(pulse, 5.0) * core * (1.0 + 1.6 * bass);
ember += vec3(1.0, 0.78, 0.35) * pow(coals, 7.0) * (0.45 + 2.0 * treble);
pixelColor = vec4(finishColor(ember), 1.0);`},starfield:{body:`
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
pixelColor = vec4(finishColor(sky), 1.0);`},"oil-slick":{body:`  float film = layeredNoise(samplePoint * 1.4 * density + vec2(animationTime * 0.2, -animationTime * 0.15 + mid * 0.22));
float warp = layeredNoise(samplePoint * 2.2 + film * distortion);
vec3 oil = hueColor(film * 0.8 + warp * 0.45 + animationTime * 0.15) * (0.25 + 0.75 * film);
pixelColor = vec4(finishColor(oil * (0.35 + 0.65 * smoothstep(0.2 - 0.2 * bass, 0.8 - 0.25 * bass, warp))), 1.0);`},"ink-drop":{body:`  vec2 drop = samplePoint - vec2(sin(animationTime * 0.3), cos(animationTime * 0.22)) * 0.15 * distortion;
float bloom = layeredNoise(drop * 2.0 * density + animationTime * 0.1);
float edge = smoothstep(0.35, 0.75, length(drop) * (1.25 - bloom * 0.45) * (1.0 - 0.32 * bass));
float tendril = layeredNoise(drop * 5.0 + bloom * distortion * 3.0 + treble * 0.8);
vec3 ink = mix(vec3(0.02, 0.03, 0.08), vec3(0.86, 0.9, 0.94), edge);
ink = mix(ink, vec3(0.02, 0.03, 0.08), smoothstep(0.55, 0.9, tendril) * (1.0 - edge));
pixelColor = vec4(finishColor(ink), 1.0);`},caustics:{body:`  vec2 pool = samplePoint * 3.0 * density;
float waveA = sin(pool.x * 2.1 + animationTime) + sin(pool.y * 1.7 - animationTime * 0.8);
float waveB = sin((pool.x + pool.y) * 1.5 + layeredNoise(pool) * distortion * 2.0 + bass * 1.4);
float net = pow(1.0 - abs(sin(waveA * 3.0 + waveB)), 10.0);
vec3 water = vec3(0.02, 0.07, 0.14) + vec3(0.45, 0.85, 1.0) * net * (1.0 + 1.4 * treble);
pixelColor = vec4(finishColor(water), 1.0);`},"lava-lamp":{body:`  float blobs = 0.0;
for (int blob = 0; blob < 5; blob++) {
float index = float(blob);
vec2 centre = vec2(sin(animationTime * 0.35 + index * 1.7), cos(animationTime * 0.28 + index) * 0.75);
centre += distortion * 0.18 * vec2(layeredNoise(samplePoint + index), layeredNoise(samplePoint + index + 4.0));
blobs += exp(-length(samplePoint * density - centre) * (3.4 - 1.1 * bass));
}
float lamp = smoothstep(0.45, 0.9, blobs);
vec3 lava = mix(vec3(0.12, 0.0, 0.04), vec3(1.0, 0.32, 0.04), lamp);
lava += vec3(1.0, 0.8, 0.3) * pow(lamp, 4.0) * (0.45 + 0.6 * beat);
pixelColor = vec4(finishColor(lava), 1.0);`},frost:{helpers:`
float feather(vec2 point, float reach) {
float along = clamp(point.x / reach, 0.0, 1.0);
float side = abs(point.y);
float spine = smoothstep(0.012, 0.0, side - 0.006 * (1.0 - along));
float room = reach * 0.36 * (1.0 - along) * smoothstep(0.0, 0.12, along);
float lean = point.x - side * 0.577;
float comb = abs(fract(lean * 15.0) - 0.5) / 15.0;
float needles = smoothstep(0.011, 0.002, comb) * smoothstep(room, room * 0.55, side);
float fine = abs(fract((point.x + side * 1.7) * 38.0) - 0.5) / 38.0;
float barbs = smoothstep(0.006, 0.001, fine) * smoothstep(0.024, 0.008, comb) * smoothstep(room, room * 0.4, side) * 0.55;
return (max(spine, needles * 0.8) + barbs) * step(0.0, point.x) * step(point.x, reach);
}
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
}`,body:`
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
float sheen = pow(0.5 + 0.5 * sin(dot(samplePoint, vec2(1.8, 2.6)) + layeredNoise(pane) * 3.0 - animationTime * 5.0), 3.0);
float rim = exp(-abs(inward - front - 0.15) * 9.0);
vec3 frost = mix(vec3(0.01, 0.035, 0.08), vec3(0.045, 0.13, 0.23), layeredNoise(samplePoint * 1.2 + animationTime * 0.15));
frost += vec3(0.3, 0.48, 0.62) * covered * (0.1 + 0.32 * grain);
frost += vec3(0.7, 0.88, 1.0) * ice * covered * (0.42 + 0.5 * sheen + 0.7 * treble);
frost += vec3(0.25, 0.55, 0.8) * rim * (0.12 + 0.35 * beat);
pixelColor = vec4(finishColor(frost), 1.0);`},voronoi:{helpers:Wo,body:`
vec4 cell = cellField(samplePoint * 3.4 * density, 0.16 * distortion, animationTime * 2.0);
float seed = randomValue(cell.xy + 3.7);
float glow = 0.5 + 0.5 * sin(animationTime * 3.0 + seed * 12.0);
vec3 cellColor = 0.5 + 0.5 * cos(vec3(0.0, 2.0, 4.0) + seed * 5.0 + mid * 1.2);
vec3 cells = cellColor * (0.16 + 0.55 * smoothstep(0.75, 0.0, cell.z) + 0.2 * glow + 0.7 * bass * step(0.55, seed));
cells += cellColor * exp(-cell.w * 9.0) * 0.5;
cells += vec3(0.85, 0.95, 1.0) * smoothstep(0.035, 0.008, cell.w) * (0.8 + treble);
pixelColor = vec4(finishColor(cells), 1.0);`},circuit:{helpers:`
float wireOn(vec2 pad, float axis) { return step(0.42, randomValue(pad * 1.37 + axis * 41.7)); }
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
}`,body:`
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
pixelColor = vec4(finishColor(circuit), 1.0);`},kaleidoscope:{body:`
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
pixelColor = vec4(finishColor(mandala), 1.0);`},"rain-glass":{body:`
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
pixelColor = vec4(finishColor(glass), 1.0);`},galaxy:{body:`  float radius = length(samplePoint);
float arm = sin(atan(samplePoint.y, samplePoint.x) * 2.0 - log(radius + 0.05) * (4.0 + distortion * 2.0) + animationTime);
float disk = exp(-radius * 1.5 * density);
vec3 spiral = vec3(0.03, 0.01, 0.06) + vec3(0.4, 0.22, 0.8) * disk * 0.55;
spiral += vec3(0.92, 0.94, 1.0) * smoothstep(0.5 - 0.5 * mid, 1.0, arm) * disk * (1.0 + 0.8 * treble);
spiral += vec3(1.0, 0.72, 0.4) * exp(-radius * radius * (16.0 - 10.0 * bass)) * (1.0 + 0.6 * beat);
pixelColor = vec4(finishColor(spiral), 1.0);`},"stained-glass":{helpers:Wo,body:`
vec4 cell = cellField(samplePoint * 3.0 * density, 0.1 + 0.08 * distortion, animationTime * 0.9);
float seed = randomValue(cell.xy + 8.1);
vec3 pane = 0.5 + 0.5 * cos(vec3(0.2, 2.0, 4.0) + seed * 7.0);
pane = mix(pane, pane * pane * 1.25, 0.6);
float glassGrain = layeredNoise(samplePoint * 9.0 + cell.xy * 3.0);
float beam = 0.5 + 0.5 * sin(dot(samplePoint, vec2(2.1, 1.3)) - animationTime * 4.0 + layeredNoise(samplePoint * 1.2) * 2.0 * distortion);
float light = 0.5 + 0.35 * glassGrain + 1.05 * beam * beam + bass * 0.7 * step(0.5, seed);
vec3 window = pane * light + vec3(1.0, 0.9, 0.7) * pow(beam, 6.0) * (0.12 + 0.3 * treble);
float lead = smoothstep(0.075, 0.045, cell.w);
vec3 metal = vec3(0.02) + vec3(0.1, 0.1, 0.12) * smoothstep(0.03, 0.0, abs(cell.w - 0.022));
window *= 0.7 + 0.3 * smoothstep(0.045, 0.2, cell.w);
pixelColor = vec4(finishColor(mix(window, metal, lead)), 1.0);`},"magnetic-fields":{body:`  vec2 north = vec2(-0.42, 0.0);
vec2 south = vec2(0.42, sin(animationTime * 0.6) * 0.25 * distortion + bass * 0.3);
vec2 fromNorth = samplePoint - north;
vec2 fromSouth = samplePoint - south;
float alignment = dot(normalize(fromNorth + vec2(0.0001)), normalize(fromSouth + vec2(0.0001)));
float lines = pow(0.5 + 0.5 * sin(alignment * 16.0 * density + length(fromNorth) - length(fromSouth)), 14.0);
vec3 field = vec3(0.015, 0.02, 0.06) + vec3(0.25, 0.7, 1.0) * lines * (1.0 + 1.4 * treble);
field += vec3(1.0, 0.35, 0.25) * exp(-dot(fromNorth, fromNorth) * 10.0);
field += vec3(0.3, 0.45, 1.0) * exp(-dot(fromSouth, fromSouth) * 10.0);
pixelColor = vec4(finishColor(field), 1.0);`},"embers-rising":{body:`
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
pixelColor = vec4(finishColor(fire), 1.0);`},truchet:{body:`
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
pixelColor = vec4(finishColor(maze), 1.0);`},"neon-city":{body:`
float aspect = resolution.x / resolution.y;
vec2 view = vec2((textureCoordinate.x - 0.5) * aspect, textureCoordinate.y - 0.36) * patternScale / 1.2;
view.x += (pointerPosition.x - 0.5) * pointerInfluence * 0.05;
bool street = view.y < 0.0;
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
pixelColor = vec4(finishColor(city), 1.0);`},rainstorm:{helpers:ht,body:`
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
pixelColor = vec4(finishColor(storm), 1.0);`},snowstorm:{helpers:ht,body:`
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
pixelColor = vec4(finishColor(scene), 1.0);`},lightning:{helpers:ht,body:`
vec2 view = (textureCoordinate - 0.5) * aspectRatio;
float amount = weather.x, flash = weather.y, seed = weather.z;
float middle = (randomValue(vec2(seed, 1.0)) - 0.5) * aspectRatio.x * 0.72;
float bolt = flash > 0.01 ? min(lightningBolt(view, seed, -0.2, mix(0.0032, 0.0015, weather.w)), 2.6) * flash : 0.0;
float drops = amount > 0.01 ? rainfall(samplePoint, amount, animationTime * 1.9, 0.1 + 0.14 * distortion) : 0.0;
if (seeThrough == 1) {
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
float crest = 1.0 - abs(2.0 * wander(view.x * slope * 1.25 + step3 * 7.0, 31.0 + step3) - 1.0);
float line = 0.0 - 0.13 * step3 + crest * (0.2 - 0.05 * step3) + (peak - 0.5) * 0.24 + (rough - 0.5) * 0.08;
float inside = smoothstep(1.8 / resolution.y, 0.0, view.y - line);
if (inside <= 0.0) continue;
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
pixelColor = vec4(finishColor(scene), 1.0);`},"falling-leaves":{helpers:Le,body:`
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
finishPieces(drawn, scene);`},"cherry-blossoms":{helpers:Le,body:`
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
float bough = layeredNoise(view * 4.0 + 3.0) - 0.5 + (view.y + abs(view.x) * 0.36 - 0.34) * 1.5;
for (int sheet = 0; sheet < 3; sheet++) {
vec2 grid = turned(view, 0.5 + 0.9 * float(sheet)) * (17.0 + 5.0 * float(sheet)) + float(sheet) * 3.7;
grid.y += randomValue(vec2(floor(grid.x), 5.0)) * 3.0;
vec2 bloom = floor(grid);
float own = randomValue(bloom + 14.0);
vec2 away = fract(grid) - 0.34 - 0.32 * vec2(own, randomValue(bloom + 31.0));
float flower = smoothstep(0.03, -0.05, length(away) - 0.24 - 0.07 * cos(atan(away.y, away.x) * 5.0 + own * 6.0));
vec3 bloomColor = mix(vec3(0.62, 0.3, 0.43), vec3(0.98, 0.74, 0.82), own) * (0.72 + 0.14 * float(sheet));
bloomColor = mix(vec3(0.78, 0.26, 0.4), bloomColor, smoothstep(0.03, 0.1, length(away)));
scene = mix(scene, bloomColor, flower * smoothstep(0.0, 0.16, bough - 0.16 * own));
}
finishPieces(drawn, scene);`},fireflies:{helpers:Le,body:`
vec2 view = (textureCoordinate - 0.5) * aspectRatio;
vec3 lights = vec3(0.0);
for (int depth = 0; depth < 4; depth++) {
float far = float(depth) / 3.0, scale = mix(2.4, 6.4, far) * sqrt(density);
vec2 sheet = samplePoint * scale + float(depth) * 6.1;
sheet += 0.32 * distortion * vec2(sin(animationTime * 0.9 + sheet.y), cos(animationTime * 0.8 + sheet.x));
vec2 home = floor(sheet);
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
for (int row = 0; row < 2; row++) {
float close = float(row), along = view.x * (62.0 - 22.0 * close) + close * 3.0;
along += (view.y + 0.5) * (3.0 + 2.0 * sin(animationTime * 1.2 + view.x * 3.0)) * (0.5 + distortion);
float blade = floor(along), tall = -0.41 - 0.03 * close + 0.13 * randomValue(vec2(blade, close));
float thin = 0.5 * clamp((tall - view.y) * 9.0, 0.0, 1.0);
scene = mix(scene, vec3(0.012, 0.036, 0.02) * (1.0 - 0.45 * close), smoothstep(0.12, 0.0, abs(fract(along) - 0.5) - thin) * step(view.y, tall));
}
pixelColor = vec4(clamp(finishColor(scene) + lights, 0.0, 1.0), 1.0);`},fog:{helpers:ht,body:`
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
pixelColor = vec4(finishColor(scene), 1.0);`},bubbles:{helpers:Le,body:`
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
finishPieces(drawn, scene);`},confetti:{helpers:Le,body:`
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
finishPieces(drawn, scene);`},hearts:{helpers:`${Le}
float heartEdge(vec2 place) {
place = vec2(abs(place.x), place.y + 0.55);
if (place.x + place.y > 1.0) return length(place - vec2(0.25, 0.75)) - 0.35355;
vec2 low = place - 0.5 * max(place.x + place.y, 0.0), top = place - vec2(0.0, 1.0);
return sqrt(min(dot(top, top), dot(low, low))) * sign(place.x - place.y);
}`,body:`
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
finishPieces(drawn, scene);`}};function Yo(e){let o=la[e];return o?`
${o.helpers?`${o.helpers}
`:""}${sa}
${o.body}
}`:null}var ca=`#version 300 es
precision highp float;
in vec3 starPosition;
in vec4 starAppearance;
in float starCore;
uniform vec3 nextTints[8];
uniform int perGalaxy;
uniform vec2 resolution;
uniform float clock;
uniform float scale;
uniform float pixelRatio;
uniform vec2 pointer;
uniform float influence;
uniform vec4 audio;
out vec3 starColor;
${oo}
void main() {
float yaw=0.35+clock*0.065;
float pitch=0.24+sin(clock*0.035)*0.22;
vec3 p=starPosition;
p=vec3(cos(yaw)*p.x-sin(yaw)*p.z,p.y,sin(yaw)*p.x+cos(yaw)*p.z);
p=vec3(p.x,cos(pitch)*p.y-sin(pitch)*p.z,sin(pitch)*p.y+cos(pitch)*p.z);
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
}`,fa=`#version 300 es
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
}`;function Ko(e,o={}){let r=[],a=null,n=null,i=null,c=null,f=null,s=new pt({density:o.density,galaxyMin:o.galaxyMin,galaxyMax:o.galaxyMax}),m=0,d=1.15;function h(){n&&e.deleteBuffer(n),i&&e.deleteBuffer(i),c&&e.deleteBuffer(c),f&&e.deleteVertexArray(f),a&&e.deleteProgram(a),n=i=c=f=a=null}try{for(let[g,C]of[[e.VERTEX_SHADER,ca],[e.FRAGMENT_SHADER,fa]]){let S=e.createShader(g);if(r.push(S),e.shaderSource(S,C),e.compileShader(S),!e.getShaderParameter(S,e.COMPILE_STATUS))throw new Error(e.getShaderInfoLog(S))}if(a=e.createProgram(),r.forEach(g=>e.attachShader(a,g)),e.linkProgram(a),!e.getProgramParameter(a,e.LINK_STATUS))throw new Error(e.getProgramInfoLog(a));f=e.createVertexArray(),e.bindVertexArray(f),n=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,n);let p=e.getAttribLocation(a,"starPosition");e.enableVertexAttribArray(p),e.vertexAttribPointer(p,3,e.FLOAT,!1,0,0),i=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,i);let y=e.getAttribLocation(a,"starAppearance");e.enableVertexAttribArray(y),e.vertexAttribPointer(y,4,e.FLOAT,!1,0,0),c=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,c);let b=e.getAttribLocation(a,"starCore");e.enableVertexAttribArray(b),e.vertexAttribPointer(b,1,e.FLOAT,!1,0,0),e.bindVertexArray(null)}catch(p){throw h(),p}finally{r.forEach(p=>e.deleteShader(p))}let v=Object.fromEntries(["resolution","clock","scale","pixelRatio","pointer","influence","colorRange","colorFront","nextTints","perGalaxy","brightness","contrast","audio"].map(p=>[p,e.getUniformLocation(a,p)]));return{simulation:s,advance(p,y){s.advance(p,y.distortion);let b=[],g=Math.max(1,Math.floor(s.count/128));for(let S=0;S<s.count;S+=g){let k=S*3;b.push(Math.hypot(s.positions[k],s.positions[k+1],s.positions[k+2]))}b.sort((S,k)=>S-k);let C=Math.max(1.15,b[Math.floor(b.length*.92)]*1.12);d+=(C-d)*(1-Math.exp(-Math.max(0,p)*1.4))},draw(p,y=[.5,.5],b=[0,0,0,0],g=null){let C=({custom:A,colors:P})=>A&&Array.isArray(P)&&P.length?P.map(Wt):null,[S,k]=g?g.sides:[{custom:p.palette!=="original",colors:p.colors},null];s.setTints(C(S)),s.setGalaxyRange(p.galaxyMin,p.galaxyMax),s.setDensity(p.density),e.useProgram(a),e.bindVertexArray(f),e.bindBuffer(e.ARRAY_BUFFER,n),m!==s.generation?(d=1.15,e.bufferData(e.ARRAY_BUFFER,s.positions,e.DYNAMIC_DRAW),e.bindBuffer(e.ARRAY_BUFFER,i),e.bufferData(e.ARRAY_BUFFER,s.appearance,e.STATIC_DRAW),e.bindBuffer(e.ARRAY_BUFFER,c),e.bufferData(e.ARRAY_BUFFER,s.coreAmount,e.STATIC_DRAW),m=s.generation,s.appearanceDirty=!1):(e.bufferSubData(e.ARRAY_BUFFER,0,s.positions),s.appearanceDirty&&(e.bindBuffer(e.ARRAY_BUFFER,i),e.bufferSubData(e.ARRAY_BUFFER,0,s.appearance),s.appearanceDirty=!1)),e.clearColor(0,0,0,p.seeThrough?0:1),e.clear(e.COLOR_BUFFER_BIT),e.disable(e.DEPTH_TEST),e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE),e.uniform2f(v.resolution,e.canvas.width,e.canvas.height),e.uniform1f(v.clock,s.age),e.uniform1f(v.scale,p.zoom*d),e.uniform1f(v.pixelRatio,Math.min(devicePixelRatio||1,1.5)),e.uniform2f(v.pointer,...y),e.uniform1f(v.influence,p.influence),e.uniform4f(v.audio,...b),e.uniform1i(v.colorRange,p.range||0);let M=k&&C(k)||mt;e.uniform4f(v.colorFront,...g?g.front:[0,0,0,0]),e.uniform1i(v.perGalaxy,s.perGalaxy),e.uniform3fv(v.nextTints,Array.from({length:8},(A,P)=>M[P%M.length]).flat()),e.uniform1f(v.brightness,p.brightness),e.uniform1f(v.contrast,p.contrast),e.drawArrays(e.POINTS,0,s.count),e.disable(e.BLEND),e.bindVertexArray(null)},destroy:h}}var no=2*Math.PI,{sin:H,cos:J,abs:Fe,floor:le,min:Q,max:ce}=Math,Ne=e=>1-Fe(1-(e%2+2)%2),ue=(e,o=61)=>`hsl(${e} 94% ${o}%)`;function gt(e,o,r,a=2){e.beginPath();for(let[n,i]of o)e.lineTo(n,i);e.strokeStyle=r,e.lineWidth=a,e.stroke()}function da({ctx:e,w:o,h:r,t:a,beat:n,treble:i}){e.globalCompositeOperation="lighter";for(let c=0;c<2;c++)for(let f=15;f>=0;f--){let s=a-f*.06+c*3,m=[];for(let p=0;p<4;p++){let y=Ne(s*(.31+p*.08)+p*1.46+.04*n),b=Ne(s*(.57-p*.06)+p*.33+.07*n);m.push([o*y,r*b])}let[d,h,T,v]=m;e.beginPath(),e.moveTo(...d),e.bezierCurveTo(...h,...T,...v),e.bezierCurveTo(...T,...d,...h),e.closePath(),e.strokeStyle=ue(173+118*c+f*4+a*18,f?13+(15-f)*1.3+i*9:74),e.lineWidth=f?1.3:3,e.stroke()}}function ua({ctx:e,w:o,h:r,t:a,state:n,bass:i,hits:c,driven:f}){let s=Q(o,r),m=s*.105;n.progress??(n.progress=0);let d=ce(0,a-(n.time??0));n.time=a,n.progress+=d*(f?1.2:3),f&&c&&n.beat!==c&&(n.progress=Math.ceil(n.progress)),n.beat=c;let h=n.progress,T=le(h/54);(n.round!==T||n.width!==o||n.height!==r)&&(n.height=r,n.width=o,n.round=T,n.tubes=Array.from({length:4},(p,y)=>{let b=[[o*(.2+.2*y),r*(.25+.15*y)]];for(let g=0;g<60;g++){let[C,S]=b.at(-1),k=y*39+g*17+T*71,M=m*(1+Math.floor(3*Fe(H(k*.97)))),A=(P,O)=>P+M<O-m*.3&&(P<M||H(k*5)>0)?P+M:ce(m*.3,P-M);b.push((g+y)%2?[A(C,o),S]:[C,A(S,r)])}return b}));let v=m*(.178+.035*i);n.tubes.forEach((p,y)=>{let b=6+h%54;for(let g=1;g<=Math.ceil(b);g++){let C=p[g-1],S=p[g],k=Q(1,b-g+1),M=C.map((D,X)=>D+(S[X]-D)*k),A=C[0]===S[0]?v:0,P=A?0:v,O=e.createLinearGradient(C[0]-A,C[1]-P,C[0]+A,C[1]+P),L=y*81+22;for(let[D,X]of[[0,13],[.24,54],[.37,94],[.48,55],[.84,17],[1,39]])O.addColorStop(D,ue(L,X));gt(e,[C,M],O,v*2);let _=e.createRadialGradient(C[0]-v*.38,C[1]-v*.45,0,...C,v*1.24);_.addColorStop(0,"white"),_.addColorStop(.36,ue(L)),_.addColorStop(1,ue(L,11)),e.fillStyle=_,e.beginPath(),e.arc(...C,v*1.24,0,no),e.fill()}})}function ma({ctx:e,w:o,h:r,t:a,text:n,bands:i}){let c=Array.from(n?.trim()||document.title?.trim()||"Grand Backgrounds").slice(0,128),f=Q(r*.38,o*.23);e.font=`900 ${f}px sans-serif`,e.textBaseline="middle";let s=c.map(d=>e.measureText(d).width+f*.035),m=s.reduce((d,h)=>d+h,0)+f;e.shadowBlur=14;for(let d=o-(a*f*.92+Q(o,m*.45))%(o+m);d<o;d+=m){let h=d;c.forEach((T,v)=>{let p=Math.max(0,Math.min(63,le(h/o*64)));e.fillStyle=e.shadowColor=ue(165+v*9+a*22),e.fillText(T,h,r*(.57-.29*i[p])),h+=s[v]})}}function pa({ctx:e,w:o,h:r,t:a,beat:n,text:i}){let c=a*.29+.24,f=a*.43+.36,s=ue(184+le(c)*97+le(f)*56),m=Q(o,r)*.105*(1+.16*n);if(e.shadowColor=s,e.shadowBlur=10,e.lineJoin="round",i?.trim()){e.font=`900 ${m}px sans-serif`,e.textBaseline="middle",e.textAlign="center",e.fillStyle=s;let d=Q(o*.5,e.measureText(i).width);e.fillText(i,d/2+(o-d)*Ne(c),m+(r-m*2)*Ne(f),d);return}e.translate(m+(o-m*2)*Ne(c),m+(r-m*2)*Ne(f));for(let d=0;d<3;d++){let h=m*(1-.29*d);gt(e,[[-h,0],[0,-h*.67],[h,0],[0,h*.67],[-h,0]],s,m*.086)}}function ha({ctx:e,w:o,h:r,t:a,hits:n,driven:i,beat:c}){let f=i?n:a*.45,s=le(f)%3;function m(T,v,p){let y=J(T)*H(v),b=J(v),g=H(T)*H(v);if(p===0){let C=ce(Fe(y),Fe(b),Fe(g))*1.33;return[y/C,b/C,g/C]}return p===1?[y,b,g]:[J(T)*(.73+.34*J(2*v)),.34*H(2*v),H(T)*(.73+.34*J(2*v))]}let d=a*.65,h=Q(o,r)*.32*(1+c*.08);for(let T=0;T<2;T++)for(let v=0;v<=20;v++){let p=[];for(let y=0;y<=60;y++){let b=no*(T?y/60:v/20),g=Math.PI*(T?v/20:y/60),C=m(b,g,s),S=m(b,g,(s+1)%3),[k,M,A]=C.map((_,D)=>_+(S[D]-_)*(i?0:Math.max(0,f%1-.5)*2)),P=k*J(d)+A*H(d),O=A*J(d)-k*H(d),L=h/(1+.22*O);p.push([o/2+L*P,r/2+L*(M*J(a*.42)-O*H(a*.42))])}gt(e,p,ue(163+T*70+v*2),1.3)}}function va({ctx:e,w:o,h:r,t:a,mid:n,density:i}){let c=Q(o,r)*.42,f=3+le(i*4)+.44*H(a*.23)+.32*n;e.translate(o/2,r/2),e.rotate(a*.18);for(let s=0;s<4;s++){let m=[];for(let d=0;d<980;d++){let h=a*2.4-d*.018+s*Math.PI/2;m.push([c*(.66*J(h)+.33*J(f*h)),c*(.66*H(h)-.33*H(f*h))])}gt(e,m,ue(167+s*45+a*8),1.45),e.fillStyle="white",e.beginPath(),e.arc(...m[0],3,0,no),e.fill()}}function ga({ctx:e,w:o,h:r,t:a,bass:n}){let i=.12,c=.21,f=-1.52+.24*J(a*.24)+n*.25,s=1.55+.25*H(a*.34);e.translate(o/2,r/2);let m=Q(o,r)*.22;e.globalCompositeOperation="lighter";for(let d=0;d<8;d++){e.fillStyle=ue(168+d*16,12);for(let h=0;h<3500;h++)[i,c]=[H(f*c)-.94*J(f*i),H(s*i)+.82*J(s*c)],e.fillRect(i*m,c*m,1.2,1.2)}}function ba({ctx:e,w:o,h:r,t:a,state:n,density:i,hits:c,driven:f}){let s=Math.max(4,Math.round(r/(74*Math.sqrt(i)))),m=Math.ceil(o/s),d=Math.ceil(r/s);(n.cols!==m||n.rows!==d)&&(n.cols=m,n.rows=d,n.grid=Uint8Array.from({length:m*d},(y,b)=>H(b*17.214+J(b*2.353)*44)>.59?1:0),n.next=new Uint8Array(m*d),n.generation=0);let{grid:h,next:T}=n;if(f&&n.hit!==c){n.hit=c;let y=c*1399%h.length;for(let b=0;b<32;b++)h[(y+b%8+le(b/8)*m)%h.length]=+(b%3!==1)}let v=le(a*6);if(n.generation!==v){n.generation=v;for(let y=0;y<d;y++)for(let b=0;b<m;b++){let g=0;for(let S=-1;S<=1;S++)for(let k=-1;k<=1;k++)(S||k)&&(g+=+(h[(y+S+d)%d*m+(b+k+m)%m]>0));let C=y*m+b;T[C]=g===3||g===2&&h[C]?Q(255,h[C]+1):0}h.set(T)}let p=["#ebfcff","#71faff","#06ccbc","#6566ff","#cf72ff"];for(let y=0;y<h.length;y++)h[y]&&(e.fillStyle=p[Math.min(4,h[y]-1)],e.fillRect(y%m*s,le(y/m)*s,s-1,s-1))}function ya(e){let o=[];e.split("/").forEach((a,n)=>{[...a].forEach((i,c)=>{i==="#"&&o.push([c,n])})});let r=[];for(let a=0;a<4;a++){let n=1+ce(...o.map(([c])=>c)),i=1+ce(...o.map(([,c])=>c));r.push({cells:o,width:n,height:i}),o=o.map(([c,f])=>[i-1-f,c])}return r}var Jo=["####","##/##","###/.#.",".##/##.","##./.##","#../###","..#/###"].map(ya),Qo=["#11dfe9","#ffda55","#9f68ff","#44ea8b","#ff448a","#328aff","#ff9446"];function xa(e,o,r,a){return o.every(([n,i])=>a+i<0||e[a+i]?.[r+n]===0)}function wa(e){let o=e.filter(r=>r.includes(0));for(;o.length<e.length;)o.unshift(new Uint8Array(e[0].length));return o}function vt(e){let{board:o,cols:r,rows:a}=e;if(!e.bag.length){e.bag=Jo.map((c,f)=>f);for(let c=e.bag.length-1;c>0;c--){let f=le(Math.random()*(c+1));[e.bag[c],e.bag[f]]=[e.bag[f],e.bag[c]]}}let n=e.bag.pop(),i=-1/0;for(let{cells:c,width:f,height:s}of Jo[n])for(let m=0;m<=r-f;m++){let d=-s;for(;xa(o,c,m,d+1);)d++;if(d<0)continue;for(let[v,p]of c)o[d+p][m+v]=n+1;let h=0;for(let v=d;v<d+s;v++)o[v].includes(0)||(h+=100);let T;for(let v=0;v<r;v++){let p=0;for(;p<a&&!o[p][v];)p++;T!==void 0&&(h-=Fe(T-p)),T=p,h+=p;for(let y=p+1;y<a;y++)o[y][v]||(h-=12)}for(let[v,p]of c)o[d+p][m+v]=0;h>i&&(i=h,e.active={cells:c,x:m,y:-s,target:d,color:n+1})}if(!e.active){for(let c of o)c.fill(0);e.bag.push(n),vt(e)}}function Zo(e){if(e.flash){if(--e.flash)return;e.board=wa(e.board),vt(e);return}let o=e.active;if(o.y<o.target){o.y++;return}for(let[r,a]of o.cells)e.board[o.y+a][o.x+r]=o.color;e.active=null,e.board.some(r=>!r.includes(0))?e.flash=3:vt(e)}function Ta(e,o){let r={cols:e,rows:o,board:Array.from({length:o},()=>new Uint8Array(e)),bag:[],flash:0};return vt(r),r}function Ea({ctx:e,w:o,h:r,t:a,hits:n,driven:i,state:c,density:f}){let s=ce(8,Math.round(14*Math.sqrt(f))),m=ce(4,Math.round(o*s/r)),d=Q(o/m,r/s);if(c.game?.cols!==m||c.game.rows!==s){c.game=Ta(m,s),c.progress=0;for(let p=0;p<Math.ceil(m*.75);p++)do Zo(c.game);while(c.game.active?.y>=0)}let h=c.game;for(c.progress+=Q(.25,ce(0,a-(c.previous??a)))*s*(i?1.2:2),c.previous=a,i&&n&&c.hit!==n&&h.active&&(c.progress=h.active.target-h.active.y+1),c.hit=n;c.progress>=1;)Zo(h),c.progress--;let T=(p,y,b)=>{let g=e.createLinearGradient(p,y,p+d*.38,y+d);g.addColorStop(0,"#fff"),g.addColorStop(.15,b),g.addColorStop(.75,b),g.addColorStop(1,"#14143b"),e.fillStyle=g,e.strokeStyle=b,e.lineWidth=1,e.beginPath(),e.roundRect(p+1,y+1,Math.max(.5,d-2),Math.max(.5,d-2),d*.14),e.fill(),e.stroke(),e.fillStyle="#07143963",e.fillRect(p+.19*d,y+.26*d,d*.62,d*.58)};e.translate((o-m*d)/2,r-s*d),h.board.forEach((p,y)=>{let b=h.flash&&!p.includes(0);p.forEach((g,C)=>{g&&T(C*d,y*d,b?"#efffff":Qo[g-1])})});let v=h.active;if(v){let p=Q(v.target,v.y+c.progress);for(let[y,b]of v.cells)T((v.x+y)*d,(p+b)*d,Qo[v.color-1])}}var Ca={pipes:ua,"bouncing-curves":da,"scrolling-text":ma,wireframe:ha,"bouncing-logo":pa,"falling-blocks":Ea,"game-of-life":ba,"looping-curves":va,"strange-attractors":ga};function en(e,o){let r=Ca[o],a=document.createElement("canvas"),n=a.getContext("2d",{alpha:!1}),i=e.createTexture(),c={};return e.bindTexture(e.TEXTURE_2D,i),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.bindTexture(e.TEXTURE_2D,null),{draw(f,s,m,d,h){let{engine:T,elapsed:v,flow:p}=f,y=Q(1,1024/e.canvas.width,768/e.canvas.height),b=ce(1,Math.round(e.canvas.width*y)),g=ce(1,Math.round(e.canvas.height*y)),C=a.width!==b||a.height!==g;C&&(a.width=b,a.height=g),n.save(),n.fillStyle="#040618",n.fillRect(0,0,b,g);let[S,k,M,A]=h,P=(v+p)/3.5,O={ctx:n,w:b,h:g,t:P,state:c,density:T.density,text:T.text,bands:s,hits:m,driven:d,bass:S,mid:k,treble:M,beat:A};r(O),n.restore(),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,i),!c.uploaded||C?(e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,a),c.uploaded=!0):e.texSubImage2D(e.TEXTURE_2D,0,0,0,e.RGBA,e.UNSIGNED_BYTE,a)},destroy(){e.deleteTexture(i)}}}var ka={bass:[25,160],mid:[160,2200],treble:[2200,11e3]},Sa=e=>Math.min(1,Math.max(0,Number(e)||0)),Qe=Object.freeze({bass:0,mid:0,treble:0,level:0,beat:0});function Ma(){let e=[1,.8,.7],o=[0,0,0],r=[0,0,0],a=0,n=0,i=0,c=0,f=0,s=0,m=0,d=0;return function(T,v){let p=S=>1-Math.exp(-v/S);T.forEach((S,k)=>{o[k]+=(S-o[k])*p(S>o[k]?.05:.7)}),n=o[0]+o[1]+o[2]<.06?n+v:0,n>1.5&&(a=m=f=s=c=0),a+=v,i+=v;let y=0;o.forEach((S,k)=>{y+=e[k]*(S-r[k]),r[k]+=(S-r[k])*p(Math.min(5,Math.max(.1,a/2)))}),f=Math.max(f*Math.exp(-v/240),f+(o[0]-f)*p(3)),a>4&&(m=Math.max(y,m*Math.exp(-v/30)));let b=Math.max(.17,m*.65),g=!1;o[0]<f*.85?(b*=2.2,s=Math.min(4,s+v)):(g=s>1.5,g&&(b*=.6),s=Math.max(0,s-v*2)),c=y>b?c+v*Math.min(3,y/b):Math.max(0,c-v*2);let C=i>8||i>3&&(g||y>d*1.8);return c<=.25||a<=5||!C?!1:(i=c=0,d=y,!0)}}function Ra(){let e={bass:.25,mid:.2,treble:.12},o={...Qe},r=0,a=0,n=1,i=0,c=0,f=Ma();return{get levels(){return{...o}},get beats(){return i},get moments(){return c},update(s,m,d){let h=Math.min(.1,Math.max(.001,d)),T=[];for(let[p,[y,b]]of Object.entries(ka)){let g=Math.max(1,Math.floor(y/m)),C=Math.min(s.length-1,Math.max(g,Math.ceil(b/m))),S=0;for(let A=g;A<=C;A++)S+=s[A];let k=C>=g?S/((C-g+1)*255):0;T.push(k),e[p]=Math.max(k,e[p]*Math.exp(-h/9),.06);let M=k<.02?0:Sa((k/e[p]-.25)/.75)**1.4;o[p]+=(M-o[p])*(1-Math.exp(-h*(M>o[p]?26:7))),o[p]<.002&&(o[p]=0)}o.level=o.bass*.5+o.mid*.3+o.treble*.2;let[v]=T;return f(T,h)&&c++,n+=h,v>.08&&v>a&&v>r*1.22+.015&&n>.22?(o.beat=1,n=0,i++):o.beat=o.beat*Math.exp(-h*7)<.004?0:o.beat*Math.exp(-h*7),a=v,r+=(v-r)*(1-Math.exp(-h*5)),o}}}var tn=new WeakMap,bt=null;function Je(){let e=globalThis.AudioContext||globalThis.webkitAudioContext;if(!e)throw new Error("Web Audio is unavailable in this browser.");return(!bt||bt.state==="closed")&&(bt=new e),bt}function on(e){let o=typeof e=="string"?document.querySelector(e):e;if(!o)throw new TypeError("connectAudio() could not find that audio source.");let r=Ra(),a,n=()=>{},i=null;if(typeof AnalyserNode<"u"&&o instanceof AnalyserNode)a=o;else{let p=typeof HTMLMediaElement<"u"&&o instanceof HTMLMediaElement,y=typeof MediaStream<"u"&&o instanceof MediaStream,b=typeof AudioNode<"u"&&o instanceof AudioNode;if(!p&&!y&&!b)throw new TypeError("connectAudio() needs an audio or video element, a MediaStream, an AudioNode or an AnalyserNode.");let g=o;p?(i=o,g=tn.get(o),g||(g=Je().createMediaElementSource(o),g.connect(g.context.destination),tn.set(o,g))):y&&(g=Je().createMediaStreamSource(o)),a=g.context.createAnalyser(),a.fftSize=2048,a.smoothingTimeConstant=.55,g.connect(a),n=()=>{try{g.disconnect(a)}catch{}}}let f=a.context,s=()=>{f.state==="suspended"&&f.resume?.().catch(()=>{})};i?.addEventListener("play",s),s();let m,d,h,T=new Uint8Array(a.frequencyBinCount);function v(){return m||(m=f.createAnalyser(),m.fftSize=4096,m.smoothingTimeConstant=.35,a.connect(m),h=new Uint8Array(m.frequencyBinCount),d=new Float32Array(m.fftSize)),m.getByteFrequencyData(h),m.getFloatTimeDomainData(d),{bins:h,hz:f.sampleRate/m.fftSize,waveform:d}}return{sampleScope:v,get paused(){return!!i?.paused||f.state!=="running"},read(p){return a.getByteFrequencyData(T),r.update(T,f.sampleRate/a.fftSize,p)},get beats(){return r.beats},get moments(){return r.moments},destroy(){m&&a.disconnect(m),i?.removeEventListener("play",s),n()}}}var ln=Object.freeze(["tug","center","fade"]),nn={colors:["random"],every:[3,10],beats:0,moments:!1,style:"tug",order:"sequence",duration:800},Ze=1/3,an=e=>Array.isArray(e)?e[0]+Math.random()*(e[1]-e[0]):e,yt=(e,o,r)=>Math.min(r,Math.max(o,e)),Aa=e=>e*e*(3-2*e),cn=e=>`#${e.map(o=>Math.round(yt(o,0,1)*255).toString(16).padStart(2,"0")).join("")}`,Pa=e=>[1,3,5].map(o=>parseInt(e.slice(o,o+2),16)/255),rn=(e,o,r)=>cn(Pa(e).map(a=>a+(o-a)*r));function ao(e,o,r){let a=o*Math.min(r,1-r),n=i=>{let c=(i+e*12)%12;return r-a*Math.max(-1,Math.min(c-3,9-c,1))};return cn([n(0),n(8),n(4)])}function La(e,o){if(e==="random"){let a=(o.value+.22+Math.random()*.56)%1;return o.value=a,{custom:!0,colors:[ao(a,.7,.08),ao((a+Math.random()*.1)%1,.85,.48),ao((a+.08+Math.random()*.12)%1,.95,.8)]}}if(typeof e=="string"&&!e.startsWith("#"))return{custom:ne[e].custom,colors:[...ne[e].colors]};let r=[e].flat();return{custom:!0,colors:r.length===1?[rn(r[0],0,.88),r[0],rn(r[0],1,.65)]:[...r]}}var sn=(e,o)=>e.custom===o.custom&&(!e.custom||e.colors.join()===o.colors.join());function fn(e,o,r){let a={...nn,...e===!0?{}:e},n=a.style==="tug",i={value:Math.random()};e.beats&&e.every===void 0&&(a.every=nn.every);let c=a.colors.length===1&&a.colors[0]!=="random"?[null,...a.colors]:a.colors,f=0,s=B=>c[B]===null?o:La(c[B],i);function m(B){if(a.order==="shuffle"){let j=c.map((U,me)=>me).filter(U=>U!==f);f=j.length?j[Math.floor(Math.random()*j.length)]:f}else f=(f+1)%c.length;for(let j=0;j<c.length;j++){let U=s(f);if(!sn(U,B))return U;f=(f+1)%c.length}return s(f)}let d=[r||(c[0]==="random"?o:s(0)),null];d[1]=r&&c[0]!==null&&!sn(s(0),r)?s(0):m(d[0]);let h=-1,T=0,v=0,p=0,y=0,b=0,g=0,C=!1,S=Math.random()*6.28,k=0,M=Ze,A=0,P=0,O=0,L=null,_=null,D=0,X=!1;function G(){A=0,P=Math.max(Ze,an(a.every)||1/0),O=Math.round(an(a.beats))}G();function W(B,{beats:j,moments:U,listening:me}){return(L===null||j<L)&&(L=j),(_===null||U<_)&&(_=U),A+=B,M+=B,!(a.moments&&U>_||(O&&me?j-L>=O:A>=P))||M<Ze||C||v?!1:(L=j,_=U,M=0,G(),!0)}function V(B,{bass:j,treble:U,listening:me}){let re=Math.max(.15,a.duration/1e3);if(v){if(h=yt(h+v*B*2/re,-1,1),T=0,h!==v)return;let ie=v>0?1:0;if(v=0,y=ie===p?y+1:1,p=ie,D===2){X=!0;return}d[1-ie]=D?o:m(d[ie]),S=Math.random()*6.28,D&&(D=2,v=ie?-1:1);return}let Te;if(me&&(j||U)){let ie=j-U;b+=(ie-b)*Math.min(1,B/3),Te=yt((ie-b)*2.2,-.8,.8)}else Te=.34*Math.sin(k*2.3)+.26*Math.sin(k*3.7+1.3)+.16*Math.sin(k*.9+4);T+=((Te-h)*34-T*8)*B,h=yt(h+T*B,-.99,.99)}return{get done(){return X},get sides(){return d},get main(){return d[n?h>0?1:0:g>.5?1:0]},get front(){return n?[3,h,k,S]:[a.style==="center"?2:1,a.style==="center"?g:Aa(g),k,S]},end(B){o=B,D||(D=1),n&&!v&&(v=h>0?1:-1)},advance(B,j){if(X)return;k+=B;let U=!D&&W(B,j);if(n){U&&(v=h>0?1:-1,y>=2&&(v>0?1:0)===p&&(v=-v)),V(B,j);return}if(U&&(C=!0),D===1&&!C&&(d[1]=o,C=!0,D=2),!!C&&(g=a.duration?Math.min(1,g+B*1e3/a.duration):1,!(g<1))){if(C=!1,g=0,d[0]=d[1],D===2){X=!0;return}d[1]=m(d[0])}}}}var Na=/^data:video\/|\.(mp4|m4v|webm|ogv|mov)([?#]|$)/i,un=["background-color","background-image","background-size","background-position","background-repeat","background-origin","background-clip","background-blend-mode"],dn=["cover","contain","fill"],Fa=e=>e instanceof HTMLImageElement||e instanceof HTMLVideoElement||e instanceof HTMLCanvasElement;function so(e){if(e==null||e==="")return null;if(e==="target"||e==="none")return{kind:e};if(Fa(e))return{kind:"element",source:e,fit:"cover",position:"center"};if(typeof e=="object"){let r=so(e.source);if(!r||r.kind==="target"||r.kind==="none")throw new TypeError("A background object needs a source: a file address, a CSS background, or an image, video or canvas element.");if(e.fit!==void 0&&!dn.includes(e.fit))throw new RangeError(`Unknown fit "${e.fit}". Choose ${dn.join(", ")}.`);return r.kind==="css"?r:{...r,fit:e.fit||"cover",position:String(e.position??"center")}}let o=String(e).trim();return CSS.supports("background",o)?{kind:"css",css:o}:{kind:"file",source:o,fit:"cover",position:"center"}}function xt(e){let o=a=>{let n=getComputedStyle(a);return Object.fromEntries(un.map(i=>[i,n.getPropertyValue(i)]))},r=o(e);return e===document.body&&et(r)?o(document.documentElement):r}var Oa=e=>e==="transparent"||/^rgba\(.*, 0\)$/.test(e),et=e=>e["background-image"]==="none"&&Oa(e["background-color"]);function _a(e){let o={left:[0,null],right:[1,null],top:[null,0],bottom:[null,1]},r=[null,null];for(let a of e.toLowerCase().split(/\s+/))if(o[a])o[a].forEach((n,i)=>{n!==null&&(r[i]=n)});else{let n=r[0]===null?0:1;r[n]=a.endsWith("%")?Math.min(1,Math.max(0,parseFloat(a)/100))||0:.5}return r.map(a=>a??.5)}function ro(e,o,r,a,n,i){if(e==="fill")return[0,0,n,i];let c=Math[e==="contain"?"min":"max"](n/r,i/a),[f,s]=_a(o);return[(n-r*c)*f,(i-a*c)*s,r*c,a*c]}function io(e){return new Promise((o,r)=>{let a=new Image;a.crossOrigin="anonymous",a.onload=()=>o(a),a.onerror=()=>r(new Error(`${String(e).slice(0,80)} could not be read`)),a.src=e})}async function Ba(e){if(e.startsWith("data:"))return e;let o=await fetch(e);if(!o.ok)throw new Error(`${e} answered ${o.status}`);let r=await o.blob();return new Promise((a,n)=>{let i=new FileReader;i.onload=()=>a(i.result),i.onerror=()=>n(i.error),i.readAsDataURL(r)})}async function za(e,o,r,a,n,i){let c=e["background-image"];for(let[y,,b]of c.matchAll(/url\((["']?)(.*?)\1\)/g))i.has(b)||i.set(b,await Ba(b)),c=c.replace(y,`url("${i.get(b)}")`);let f=document.createElement("canvas");f.width=a,f.height=n;let s=f.getContext("2d"),m=document.createElement("div");for(let y of un)m.style.setProperty(y,y==="background-image"?c:e[y]);m.style.width=`${o}px`,m.style.height=`${r}px`;let d=new XMLSerializer().serializeToString(m),h=`<svg xmlns="http://www.w3.org/2000/svg" width="${a}" height="${n}" viewBox="0 0 ${o} ${r}"><foreignObject width="100%" height="100%">${d}</foreignObject></svg>`;s.drawImage(await io(`data:image/svg+xml,${encodeURIComponent(h)}`),0,0,a,n);try{return s.getImageData(0,0,1,1),f}catch{}if(/gradient\(/.test(c))throw new Error("this browser cannot read a CSS gradient");let T=document.createElement("canvas");T.width=a,T.height=n;let v=T.getContext("2d");v.fillStyle=e["background-color"],v.fillRect(0,0,a,n);let[p]=[...c.matchAll(/url\("(.*?)"\)/g)];if(p){let y=await io(p[1]);v.drawImage(y,...ro(e["background-size"].startsWith("contain")?"contain":"cover",e["background-position"].split(",")[0],y.naturalWidth,y.naturalHeight,a,n))}return T}function mn({gl:e,target:o,warn:r,redraw:a}){let n=null,i=null,c=null,f=null,s=null,m=-1,d=0,h=!1,T=0,v="",p=new Map;function y(M){s??(s=e.createTexture()),e.bindTexture(e.TEXTURE_2D,s),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!0),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);try{e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,M)}finally{e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1)}for(let[A,P]of[[e.TEXTURE_MIN_FILTER,e.LINEAR],[e.TEXTURE_MAG_FILTER,e.LINEAR],[e.TEXTURE_WRAP_S,e.MIRRORED_REPEAT],[e.TEXTURE_WRAP_T,e.MIRRORED_REPEAT]])e.texParameteri(e.TEXTURE_2D,A,P);e.bindTexture(e.TEXTURE_2D,null)}function b(M){h=!0,c=null,g(),r(`the background could not be used: ${M.message}. A file from another website needs that site's permission (CORS). The layers carry on without it`),a()}function g(){f?.ours&&(f.element.pause(),f.element.removeAttribute("src"),f.element.load()),f=null}function C(M,A){let P=document.createElement("video");Object.assign(P,{muted:!0,defaultMuted:!0,loop:!0,playsInline:!0,crossOrigin:"anonymous",preload:"auto"});let O=d;P.addEventListener("loadeddata",()=>{O===d&&a()}),P.addEventListener("error",()=>{O===d&&b(new Error(`${String(M).slice(0,80)} could not be read`))}),P.src=M,f={element:P,ours:!0,...A},S&&P.play().catch(()=>{})}let S=!0;async function k(M){let A=++d,P=i;try{let O=null;if(P.style)O=et(P.style)?null:await za(P.style,M.cssWidth,M.cssHeight,M.width,M.height,p);else{let L=P.source;if(typeof L=="string")try{L=p.get(L)||await io(L),p.set(P.source,L)}catch{if(A!==d)return;C(P.source,P);return}else(!L.complete||!L.naturalWidth)&&await L.decode();O=document.createElement("canvas"),O.width=M.width,O.height=M.height;let _=O.getContext("2d");_.drawImage(L,...ro(P.fit,P.position,L.naturalWidth,L.naturalHeight,M.width,M.height)),_.getImageData(0,0,1,1)}if(A!==d)return;c=O,m=-1,a()}catch(O){A===d&&b(O)}}return{get behind(){return h&&!!i?.style},get live(){return!!(f&&!h&&(f.element instanceof HTMLCanvasElement||!f.element.paused))},show(M,A){let P=M&&(M.style?JSON.stringify(M.style):[M.source,M.fit,M.position]),O=M&&n&&(Array.isArray(P)&&Array.isArray(n)?P.every((D,X)=>D===n[X]):P===n),L=`${A.cssWidth} ${A.cssHeight} ${A.width} ${A.height}`;if(O){L!==v&&!f&&!h&&(v=L,clearTimeout(T),T=setTimeout(()=>k(A),120));return}if(d++,clearTimeout(T),g(),c=null,h=!1,m=-1,n=P,i=M,v=L,!M){p.clear();return}let{source:_}=M;_ instanceof HTMLVideoElement||_ instanceof HTMLCanvasElement?f={element:_,ours:!1,...M}:typeof _=="string"&&Na.test(_)?C(_,M):k(A)},picture(M){if(h||!e)return null;if(f){let{element:A}=f,P=A instanceof HTMLVideoElement,O=P?A.videoWidth:A.width,L=P?A.videoHeight:A.height;if(!O||!L||P&&A.readyState<2)return null;try{(!P||m!==A.currentTime||!s)&&(y(A),m=P?A.currentTime:0)}catch(j){return queueMicrotask(()=>b(j)),null}let _=M.acquire(),{width:D,height:X}=e.canvas,[G,W,V,B]=ro(f.fit,f.position,O,L,D,X);return M.place({texture:s},[D/V,X/B,-G/V,1-(X-W)/B],_),_}return c?(m!==1&&(y(c),m=1),{texture:s,shared:!0}):null},play(){S=!0,f?.ours&&f.element.play().catch(()=>{})},pause(){S=!1,f?.ours&&f.element.pause()},forget(){s=null,m=-1},destroy(){d++,clearTimeout(T),g(),s&&e.deleteTexture(s),s=c=null,p.clear()}}}var Ia="http://www.w3.org/2000/svg",pn=60,Da=2,Ua=3,ja=1,Va=12,hn=()=>CSS.supports("backdrop-filter","url(#a)")&&!!navigator.userAgentData?.brands?.some(({brand:e})=>/Chromium/.test(e));function Ga(e){let o=0,r=null,a=!1,n=0,i=!1,c=0,f=s=>{r=s,n=0};return{get level(){return o},restart(){r=null,a=!1},frame(s){if(o===2)return;if(r===null){f(s);return}let m=(s-r)/1e3;if(!a){m>ja&&(a=!0,f(s));return}n++;let d=n/m,h=m>=1&&d<Va;if(!(m<Ua&&!h)){if(f(s),d>=pn-Da){i=!0,c=0;return}i&&!h&&++c<2||(o++,r=null,a=i=!1,c=0,e(o,d))}}}}function qa(e,o,r){let a=new DataView(new ArrayBuffer(54));return a.setUint16(0,16973),a.setUint32(2,54+e.length,!0),a.setUint32(10,54,!0),a.setUint32(14,40,!0),a.setInt32(18,o,!0),a.setInt32(22,r,!0),a.setUint16(26,1,!0),a.setUint16(28,32,!0),a.setUint32(34,e.length,!0),new Blob([a.buffer,e],{type:"image/bmp"})}var $a=0;function vn({gl:e,host:o,fixed:r,warn:a}){let n=null,i=null,c=null,f=!1,s=0,m=null,d=Ga((b,g)=>{let C=`averaged ${g.toFixed(0)} fps, target ${pn}`;a(b===1?`performance reduced: the map that bends the page dropped from a quarter to an eighth of the window (${C})`:`performance reduced: bending the page is off, because it was still too slow (${C}). Everything else carries on`),b===2&&v()}),h=(b,g)=>{let C=document.createElementNS(Ia,b);for(let[S,k]of Object.entries(g))C.setAttribute(S,k);return C};function T(){let b=`grand-backgrounds-bend-${++$a}`,g=h("svg",{width:0,height:0,"aria-hidden":"true"});g.style.cssText="position:absolute;width:0;height:0;pointer-events:none";let C=h("filter",{id:b,x:0,y:0,width:"100%",height:"100%","color-interpolation-filters":"sRGB"}),S=h("feImage",{x:0,y:0,preserveAspectRatio:"none",result:"map"}),k=h("feDisplacementMap",{in:"SourceGraphic",in2:"map",xChannelSelector:"R",yChannelSelector:"G",scale:0});C.append(S,k),g.append(C);let M=document.createElement("div");M.setAttribute("aria-hidden","true"),M.dataset.grandBackgrounds="bend",M.style.cssText=`position:${r?"fixed":"absolute"};inset:0;pointer-events:none;z-index:2147482999;opacity:0;backdrop-filter:url(#${b})`,o.append(g,M),n={svg:g,image:S,move:k,glass:M}}function v(){s++,f=!1,n&&(n.svg.remove(),n.glass.remove(),n=null),m&&URL.revokeObjectURL(m),m=null}function p(b,g){i?.width===b&&i.height===g||(i&&(e.deleteFramebuffer(i.framebuffer),e.deleteTexture(i.texture)),i={texture:e.createTexture(),framebuffer:e.createFramebuffer(),width:b,height:g},e.bindTexture(e.TEXTURE_2D,i.texture),e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,b,g,0,e.RGBA,e.UNSIGNED_BYTE,null),e.bindFramebuffer(e.FRAMEBUFFER,i.framebuffer),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,i.texture,0),e.bindTexture(e.TEXTURE_2D,null))}async function y(b,g,C,S,k){let M=URL.createObjectURL(qa(b,g,C)),A=new Image;A.src=M;try{await A.decode()}catch{}if(S!==s||!n){URL.revokeObjectURL(M);return}n.image.setAttribute("width",k.cssWidth),n.image.setAttribute("height",k.cssHeight),n.image.setAttribute("href",M),n.glass.style.opacity="1";let P=m;m=M,f=!1,P&&setTimeout(()=>URL.revokeObjectURL(P),200)}return{get active(){return d.level<2},get level(){return d.level},guard:d,capture(b,g,C,S){if(d.level===2||(n||T(),n.move.setAttribute("scale",(2*ft*S.cssHeight*C).toFixed(2)),f))return;f=!0;let k=s,M=d.level?8:4,A=globalThis.devicePixelRatio||1,P=Math.max(8,Math.round(S.cssWidth*A/M)),O=Math.max(8,Math.round(S.cssHeight*A/M));p(P,O),b.map(g,i,P,O),e.bindFramebuffer(e.FRAMEBUFFER,i.framebuffer),c??(c=e.createBuffer()),e.bindBuffer(e.PIXEL_PACK_BUFFER,c),e.bufferData(e.PIXEL_PACK_BUFFER,P*O*4,e.STREAM_READ),e.readPixels(0,0,P,O,e.RGBA,e.UNSIGNED_BYTE,0),e.bindBuffer(e.PIXEL_PACK_BUFFER,null),e.bindFramebuffer(e.FRAMEBUFFER,null);let L=e.fenceSync(e.SYNC_GPU_COMMANDS_COMPLETE,0);e.flush();let _=()=>{if(k!==s||e.isContextLost()){k===s&&(f=!1);return}if(e.clientWaitSync(L,0,0)===e.TIMEOUT_EXPIRED){requestAnimationFrame(_);return}e.deleteSync(L);let D=new Uint8Array(P*O*4);e.bindBuffer(e.PIXEL_PACK_BUFFER,c),e.getBufferSubData(e.PIXEL_PACK_BUFFER,0,D),e.bindBuffer(e.PIXEL_PACK_BUFFER,null),y(D,P,O,k,S)};requestAnimationFrame(_)},forget(){s++,f=!1,i=c=null},destroy(){v(),!e.isContextLost()&&(i&&(e.deleteFramebuffer(i.framebuffer),e.deleteTexture(i.texture)),c&&e.deleteBuffer(c),i=c=null)}}}var Xa=Object.freeze({transparency:{label:"Transparency",help:"0 is solid and 100 is invisible."},morph:{label:"Morph",help:"How strongly this layer bends what is beneath it. 0 bends nothing. It works with every blend."},speed:{label:"Speed",help:"0 holds a still frame, 50 is the normal pace and 100 is the fastest."},scale:{label:"Scale",help:"Size of the pattern. 50 is the normal size; bigger numbers make it bigger."},density:{label:"Density",help:"How many ribbons, rings, stars or cells there are. 50 is normal."},distortion:{label:"Distortion",help:"How strongly the pattern itself bends. 0 keeps the clean geometry and 50 is normal."},brightness:{label:"Brightness",help:"0 is black and 50 is normal."},contrast:{label:"Contrast",help:"0 is flat grey and 50 is normal."},pointer:{label:"Pointer",help:"How strongly the pointer disturbs the picture. 0 turns this off, which is the default."}}),Wa=Object.freeze({bass:"Bass",mid:"Mids",treble:"Treble"}),wt=e=>typeof e=="string"&&/^#[0-9a-f]{6}$/i.test(e),gn=Object.freeze({min:2,max:8}),co=32,uo=6,bn=Object.freeze(["off","light","steady","heavy"]),yn=Object.freeze(["none","warm","cool","rainbow","mono"]),mo=Object.freeze(["none","bass","mid","treble","level","beat"]),po=Object.freeze(["auto","none","target","provided","page"]),ho=Object.freeze(["behind","above"]),Et=Object.freeze(["rainstorm","snowstorm","lightning"]),xn={blend:Kt,transition:[...Jt,"never"],morphType:po,pulse:mo,order:["sequence","shuffle"]},tt=Object.freeze(["every","beats","moments"]),fo={true:!0,1:!0,false:!1,0:!1};var Tt=(e,o,r)=>Math.min(r,Math.max(o,e)),we=e=>e!=null&&e!=="",Oe=(e,o)=>we(e)&&Number.isFinite(Number(e))?Tt(Number(e),0,100):o;function Ha(e=0){let{slug:o,defaults:r}=ct(e);return{...lt,...o==="spectrum-bars"||o==="oscilloscope"?{bass:50,mid:50,treble:50}:{},palette:"original",colors:[...ne.original.colors],storm:r.storm||lt.storm,lightning:o!=="snowstorm"}}function wn(e,o){let r=(Array.isArray(e)?e:[e]).map(Number);if(!r.length||r.length>2||!r.every(Number.isFinite))return;let a=r.map(n=>Math.max(o,n)).sort((n,i)=>n-i);return a.length===1?a[0]:a}function Ya(e,o){if(e==="random"||String(e)in fo)return e==="random"||fo[e];let r=i=>{if(!o)throw new RangeError(`colorCycle: ${i}`)},a=Array.isArray(e)?{colors:e}:e,n={};if(typeof a!="object"){r('use true, a list of colours or an object such as { every: 5, style: "tug" }.');return}if(we(a.colors)){let i=s=>s==="random"||s!=="custom"&&Object.hasOwn(ne,s)||wt(s)||Array.isArray(s)&&s.length>=1&&s.length<=co&&s.every(wt),c=Array.isArray(a.colors)?a.colors:[a.colors],f=c.filter(i).slice(0,co);f.length<c.length&&r(`colors holds palette names (${Object.keys(ne).join(", ")}), "random", #RRGGBB colours, or lists of those colours.`),f.length&&(n.colors=f.map(s=>Array.isArray(s)?s.map(m=>m.toLowerCase()):wt(s)?s.toLowerCase():s))}for(let[i,c]of[["every",Ze],["beats",1]])if(we(a[i])&&Number(a[i])!==0){let f=wn(a[i],c);f!==void 0&&(n[i]=f)}we(a.moments)&&(n.moments=!!a.moments);for(let[i,c]of[["style",ln],["order",xn.order]])we(a[i])&&(c.includes(a[i])?n[i]=a[i]:r(`unknown ${i} "${a[i]}". Choose ${c.join(", ")}.`));return we(a.duration)&&Number.isFinite(Number(a.duration))&&(n.duration=Tt(Number(a.duration),0,6e4)),Object.keys(n).length?n:!0}function _e(e={}){let o={};for(let[r,a]of[["every",1],["beats",1]])if(e[r]===null)o[r]=null;else if(e[r]!==void 0){let n=Number(e[r])===0||e[r]===!1?0:wn(e[r],a);n!==void 0&&(o[r]=n)}return e.moments===null?o.moments=null:e.moments!==void 0&&(o.moments=!!e.moments),o}function Be(e={},{lenient:o=!1}={}){let r={},a=(n,i)=>{if(e[n]===null)r[n]=null;else if(we(e[n])){let c=i(e[n]);c!==void 0&&(r[n]=c)}};for(let n of[...Object.keys(Xa),...Object.keys(Wa)])a(n,i=>Oe(i,void 0));for(let[n,i]of Object.entries(xn))a(n,c=>{if(i.includes(c))return c;if(n==="pulse"&&c===!1)return"none";if(!o)throw new RangeError(`Unknown ${n} "${c}". Choose ${i.filter(f=>f!=="auto").join(", ")}.`)});a("transitionDuration",n=>Number.isFinite(Number(n))?Tt(Number(n),0,6e4):void 0),a("text",n=>typeof n=="string"?n.slice(0,256):void 0),a("palette",n=>n==="custom"||Object.hasOwn(ne,n)?n:void 0),a("colors",n=>Array.isArray(n)&&n.length>=1&&n.length<=co&&n.every(wt)?n.map(i=>i.toLowerCase()):void 0),a("tint",n=>yn.includes(n)?n:void 0);for(let n of["galaxyMin","galaxyMax"])a(n,i=>Number.isFinite(Number(i))?Tt(Math.round(Number(i)),gn.min,gn.max):void 0);a("colorCycle",n=>Ya(n,o)),a("storm",n=>bn.includes(n)?n:void 0);for(let n of["lightning","vary","hidden"])a(n,i=>fo[String(i)]);return a("effects",n=>{let i=(Array.isArray(n)?n:[n]).filter(c=>{let f=xe.some(({slug:s})=>s===c);if(!f&&!o)throw new RangeError(`Unknown effect "${c}" in effects.`);return f});return i.length?i:void 0}),r}var Tn=Object.fromEntries([...Object.keys(lt),"palette","colors",...tt].filter(e=>e!=="hidden").map(e=>[`default${e[0].toUpperCase()}${e.slice(1)}`,e]));function En(e,o){let r={};for(let[a,n]of Object.entries(Tn))e[a]!==void 0&&(r[n]=e[a]);return{settings:Be(r,o),triggers:_e(r)}}var Cn=e=>Object.fromEntries(Object.entries(Tn).filter(([,o])=>e[o]!==void 0).map(([o,r])=>[o,e[r]])),kn=e=>typeof e=="string"&&e.trim()&&e.length<=64||Number.isFinite(e)?e:void 0;function Ct(e,o){let r={...e};for(let[a,n]of Object.entries(o))n===null?delete r[a]:r[a]=n;return o.colors&&!o.palette&&(r.palette="custom"),o.palette&&o.palette!=="custom"&&delete r.colors,(o.palette||o.colors||o.colorCycle)&&o.tint===void 0&&delete r.tint,r}function vo(e,o={},r={}){let a=Ha(e),n={...a,...o,...r},{morph:i,morphType:c}={...o,...r};n.morphType=c??(i>0?"auto":"none"),n.morph=i??(n.morphType==="none"?0:50);let f=r.palette?r.colors:r.colors||o.colors;return n.colors=[...n.palette==="custom"?f||o.colors||a.colors:ne[n.palette].colors],n.galaxyMin>n.galaxyMax&&([n.galaxyMin,n.galaxyMax]=[n.galaxyMax,n.galaxyMin]),n}function lo(e,o,r,a){let n=(a-r)/(r-o),i=e/100;return Math.abs(n-1)<.001?o+(a-o)*i:o+(r-o)*(n**(2*i)-1)/(n-1)}function go(e,o){let r=ct(e).defaults;return{speed:lo(o.speed,0,3.5,30),zoom:r.zoom*2.5**((50-o.scale)/50),density:lo(o.density,.4,r.density,Math.max(4,r.density*1.6)),distortion:lo(o.distortion,0,r.distortion,Math.max(2.5,r.distortion*1.5)),brightness:o.brightness/50*(r.brightness||1),contrast:o.contrast/50*(r.contrast||1),influence:o.pointer/100*3,felt:[o.bass,o.mid,o.treble,o.bass].map(a=>a/50),reactivity:(o.bass+o.mid+o.treble)/150,range:yn.indexOf(o.tint),text:o.text,palette:o.palette,colors:o.colors,galaxyMin:o.galaxyMin,galaxyMax:o.galaxyMax,storm:o.storm,lightning:o.lightning}}function Sn(e,o=Math.random){let r=Object.keys(ne),a=(n,i)=>Math.round(n+o()*(i-n));return{palette:r[Math.floor(o()*r.length)],speed:a(48,53),scale:a(38,62),density:a(40,60),distortion:a(35,60),brightness:a(45,55),contrast:a(45,55),pointer:0,...Et.includes(ct(e).slug)?{storm:bn[1+Math.floor(o()*3)]}:{}}}var Mn="1.2.1",Pr=`https://cdn.jsdelivr.net/gh/travisjmac/grand-backgrounds-js@v${Mn}/`;var Lr=["spectrum-bars","oscilloscope","falling-blocks","synthwave","falling-code","fire","pixel-landscape","plasma","starfield",...Et,"falling-leaves","cherry-blossoms","fireflies","fog","bubbles","confetti","hearts"];var kt={off:0,light:.3,steady:.62,heavy:1},ae=(e,o)=>e+Math.random()*(o-e);function Rn(e,o){if(!Et.includes(e))return null;let r=ae(0,100),a=ae(1.2,2.6),n=99,i=1,c=.5,f=0,s=kt[o.storm],m=0;return{style:e,get amount(){return s},get uniform(){return[s,m,i,c]},get pace(){return e==="lightning"?1:.62+.62*s},settle(d){s=kt[d.storm]},strike(){return i=Math.floor(ae(1,900)),c=Math.random(),n=0,m=1,c},advance(d,h,T,v){r+=d,n+=d;let p=1+.2*Math.sin(r*.43)+.14*Math.sin(r*1.07+1.3),y=kt[h.storm]*p*(1+.45*T.level*h.reactivity);s+=(Math.min(1.25,y)-s)*(1-Math.exp(-d/1.1)),m=Math.exp(-n*9)+(n>.17?.75*Math.exp(-(n-.17)*4.2):0),m<.004&&(m=0);let b=v!==f;return f=v,!h.lightning||(a-=d*(e==="lightning"?1.6:.5+kt[h.storm]*.7),a>0&&!b||n<1.2)?null:(a=ae(5,15),this.strike())}}}function bo(e,o,r){let a=Math.round(o*e.sampleRate),n=Math.round(.25*e.sampleRate),i=e.createBuffer(2,a,e.sampleRate);for(let c=0;c<2;c++){let f=new Float32Array(a+n),s=i.getChannelData(c),m=0,d=0;for(let h=0;h<f.length;h++)m=m*r+(Math.random()*2-1)*(1-r),f[h]=m,d=Math.max(d,Math.abs(m));for(let h=0;h<a;h++){let T=Math.min(1,h/n);s[h]=(f[h]*Math.sqrt(T)+(h<n?f[a+h]*Math.sqrt(1-T):0))/d}}return i}function Ka(e,o,r){let a=e.sampleRate,n=e.createBuffer(2,Math.round(o*a),a);for(let i=0;i<o*r;i++){let c=Math.floor(Math.random()*n.length),f=ae(1400,5200),s=ae(.1,1)**2.4,m=ae(90,420),d=Math.random();for(let h=0;h<2;h++){let T=n.getChannelData(h),v=s*Math.sqrt(h?d:1-d);for(let p=0;p<a*.03;p++){let y=p/a;T[(c+p)%n.length]+=v*Math.exp(-y*m)*(Math.sin(y*f*6.2832)*.6+(Math.random()-.5)*.9)*Math.min(1,p/12)}}}return n}function Ja(e,o){let r=e.sampleRate,a=ae(5,8),n=e.createBuffer(2,Math.round(a*r),r),i=Array.from({length:9},(f,s)=>({at:s?ae(.05,a*.55):0,size:s?ae(.25,.8):1,fade:ae(1.1,3.2)})),c=Array.from({length:5},()=>ae(0,.2));for(let f=0;f<2;f++){let s=n.getChannelData(f),m=0,d=0,h=0;for(let T=0;T<s.length;T++){let v=T/r,p=Math.random()*2-1;m+=(p-m)*(.05-.032*o),d+=(m-d)*.03;let y=0,b=0;for(let C of i)v>=C.at&&(y+=C.size*Math.min(1,(v-C.at)*24)*Math.exp(-(v-C.at)*C.fade));if(v<.8)for(let C of c)v>=C&&(b+=Math.exp(-(v-C)*26));let g=Math.min(1,(a-v)*.8);s[T]=(d*9*y+m*1.4*y*(1-o)+p*b*.17*(1-o)**2)*g,h=Math.max(h,Math.abs(s[T]))}for(let T=0;T<s.length;T++)s[T]/=h}return n}function An(e,o=e.destination){let r=e.createGain(),a=e.createDynamicsCompressor();a.threshold.value=-8,a.ratio.value=14,a.attack.value=.001,r.gain.value=0,a.connect(r).connect(o);let n=new Set;function i(p,...y){let b=e.createBufferSource(),g=e.createGain();g.gain.value=0,b.buffer=p,b.loop=!0;let C=b;for(let[S,k,M]of y){let A=e.createBiquadFilter();A.type=S,A.frequency.value=k,A.Q.value=M??.5,C=C.connect(A)}return C.connect(g).connect(a),b.start(),n.add(b),{level:g.gain,tone:C.frequency}}let c=bo(e,5,.25),f=bo(e,7,.97),s=i(Ka(e,6,70),["highpass",700]),m=i(c,["highpass",1100],["lowpass",8500]),d=i(bo(e,6,.8),["lowpass",1300]),h=i(f,["bandpass",420,1.6]),T=i(f,["bandpass",760,7]),v=(p,y,b=.5)=>p.setTargetAtTime(y,e.currentTime,b);return{update(p,y,b=0){v(s.level,p>0?1.9*Math.sqrt(p)*(1-.35*Math.min(1,p)):0),v(m.level,.7*p**1.2),v(d.level,1.3*p**2.2),v(h.level,3.2*y**1.3*(.75+.35*b)),v(T.level,4*y**2*(.4+.5*b)),v(h.tone,330+260*y+130*b,.9),v(T.tone,560+340*y+240*b,.9)},thunder(p){let y=e.createBufferSource(),b=e.createGain();y.buffer=Ja(e,p),b.gain.value=2.6-1.3*p,y.connect(b).connect(a),n.add(y),y.onended=()=>{n.delete(y),b.disconnect()},y.start(e.currentTime+.12+p*2.4)},setVolume(p,y=.4){v(r.gain,p*.5,y)},stop(){for(let p of n){p.onended=null;try{p.stop()}catch{}}n.clear(),r.disconnect(),a.disconnect()}}}var Qa=["resolution","elapsedSeconds","pointerPosition","density","bend","patternScale","pointerInfluence","brightness","contrast","colorRange","firstColors","secondColors","recolored","colorFront","audio","audioFlow","weather","seeThrough","bands","caps","trace","studio","audioGain"],Za=["starfield","galaxies","aurora","caustics","circuit","embers-rising","truchet","magnetic-fields","ripple-glass","galaxy","frost","neon-city","rainstorm","snowstorm","falling-leaves","cherry-blossoms","fireflies","fog","bubbles","confetti","hearts"],Pn="#070816",er="2147483000",tr=300,Ln=e=>e[Math.floor(Math.random()*e.length)],ot=(e,o,r)=>Math.min(r,Math.max(o,e)),Nn=(e,o)=>e==null||e===""||!Number.isFinite(Number(e))?o:Number(e),fe=e=>e!=null,or=e=>e*e*(3-2*e),yo=(e,o,r)=>e<o?Math.min(o,e+r):Math.max(o,e-r);function nr(e){if(e===void 0&&(e=document.body),typeof e=="string"){let o=document.querySelector(e);if(!o)throw new TypeError(`start() found no element for target "${e}".`);e=o}if(!(e instanceof HTMLElement))throw new TypeError("start() needs a target that exists: an HTML element, a canvas or a selector. Run it after the page body exists.");return e}function Fn(e,o){if(e instanceof Element||e===null||typeof e!="object")throw new TypeError("start() takes one object: start({ target, background, groups: [{ backgrounds: [{ effect }] }] }).");let r=nr(e.target);function a(t){if(t===void 0)return o[0];let l=o.find(u=>u.slug===t);if(!l)throw new RangeError(`Unknown effect "${t}". Available here: ${o.map(u=>u.slug).join(", ")}.`);return l}function n(t,l){if(t.position!==void 0&&!ho.includes(t.position))throw new RangeError(`Unknown position "${t.position}". Choose ${ho.join(" or ")}.`);let u=En(t),x={...l.triggers,...u.triggers};return{background:"background"in t?t.background:l.background,backing:"background"in t?so(t.background):l.backing,position:t.position??l.position,clearDark:t.clearDark===void 0?l.clearDark:!!t.clearDark,scanlines:Oe(t.scanlines,l.scanlines),quality:Oe(t.quality,l.quality),defaults:Ct(l.defaults,u.settings),triggers:Object.fromEntries(Object.entries(x).filter(([,E])=>E!==null))}}let i=n(e,{background:void 0,backing:null,position:"behind",clearDark:!1,scanlines:0,quality:100,defaults:{},triggers:{}}),c=new Set,f=t=>{c.has(t)||(c.add(t),console.warn(`Grand Backgrounds: ${t}.`))},s=r instanceof HTMLCanvasElement,m=r===document.body,d=s?r:document.createElement("canvas"),h=s?xt(d):null,T=Object.fromEntries(["position","isolation","zIndex","pointerEvents","background","mixBlendMode"].map(t=>[t,r.style[t]]));s||(getComputedStyle(r).position==="static"&&(r.style.position="relative"),Object.assign(d.style,{position:m?"fixed":"absolute",inset:"0",width:"100%",height:"100%"}),d.setAttribute("aria-hidden","true"),r.prepend(d));let v=new AbortController,p=(t,l,u)=>t.addEventListener(l,u,{signal:v.signal}),y=matchMedia("(prefers-reduced-motion: reduce)"),b=y.matches,g=!1,C=!1,S=!1,k=0,M=0,A=0,P=[.5,.5],O=null,L=null,_=null,D=null,X=null,G=new Map,W=[],V=[],B=null,j=null,U={...Qe},me=0,re,Te,ie,On=new Float32Array(64);function xo(t){if(!V.some(({picture:l,change:u})=>ve.includes(l.style.slug)||ve.includes(u?.from?.style.slug))){re=null;return}re??(re=Vo()),re.update(t,B||(j?{spectrum:Te,waveform:ie}:null),U)}let te=null,St=.6,N=d.getContext("webgl2",{antialias:!1,alpha:!0,premultipliedAlpha:!0}),se=()=>V.filter(t=>!t.leaving),Ee=()=>se().filter(t=>!Ce(t)),Ce=t=>t.settings.hidden||t.group.hidden,Mt=t=>Ce(t)&&t.presence===0&&!t.leaving,ge=t=>Ce(t)||t.settings.morphType==="none"?0:t.settings.morph/100,_n=t=>ge(t)>0||t.bend>0,ze=()=>V.findLast(t=>t.settings.morphType==="page"&&_n(t))||null;function ke(){let{backing:t,position:l}=i,u=t&&t.kind!=="target"&&t.kind!=="none",x=Ee().findLast(E=>ge(E)>0&&["target","provided"].includes(E.settings.morphType))?.settings.morphType;return x==="provided"&&!u&&f('morphType "provided" needs a picture, and no background was given. Only the layers beneath are bent'),l==="above"?((x||u||t?.kind==="target")&&f('a background is not drawn while position is "above", because it would cover the page. Only the layers are drawn'),null):t?.kind==="none"?null:x==="target"?"target":u?"provided":t?.kind==="target"||!t&&Ee().some(E=>ge(E)>0&&E.settings.morphType==="auto")?"target":null}function Rt(t=ke()){let l=Ee()[0]?.settings.blend;return!l||t?null:i.backing?.kind==="none"||!i.backing&&!["screen","normal"].includes(l)?l:null}let Bn=()=>!!(_?.behind&&ke()),nt=()=>i.clearDark||i.position==="above"&&!Rt()||Bn();function at(){let t=d.getBoundingClientRect();return{cssWidth:Math.max(1,t.width),cssHeight:Math.max(1,t.height),width:d.width,height:d.height}}function Se(){let t=ke(),l=Rt(t),u=i.position==="above",{backing:x}=i,E=t==="provided"?x.kind==="css"?x.css:typeof x.source=="string"&&_?.behind?`url(${JSON.stringify(x.source)}) ${x.position} / ${x.fit==="fill"?"100% 100%":x.fit} no-repeat`:Pn:null;if(d.style.background=E||(l||t==="target"||nt()||i.backing?.kind==="none"?"transparent":Pn),d.style.mixBlendMode=!l||l==="normal"?s?T.mixBlendMode:"normal":l==="add"?"plus-lighter":l,d.style.zIndex=u?er:s?T.zIndex:"-1",d.style.pointerEvents=u||!s?"none":T.pointerEvents,!s){let R=m&&et(zn(document.documentElement));r.style.isolation=l&&R?T.isolation:"isolate"}if(!(!_||!S))if(!t)_.show(null,at());else if(t==="target"){let R=h||xt(r);et(R)&&f("the target has no CSS background of its own, so there is no picture beneath the layers"),_.show({style:R},at())}else _.show(x.kind==="css"?{style:In(x.css)}:x,at())}let zn=t=>{let l=getComputedStyle(t);return{"background-image":l.backgroundImage,"background-color":l.backgroundColor}};function In(t){let l=document.createElement("i");l.style.cssText="position:absolute;width:0;height:0;visibility:hidden",l.style.background=t,(s?document.body:r).append(l);try{return xt(l)}finally{l.remove()}}let wo=(t,l)=>{let u=go(t.slug,l);return{style:t,engine:u,elapsed:0,flow:0,particles:null,weather:Rn(t.slug,u)}},To=({palette:t,colors:l})=>({custom:t!=="original",colors:l});function Ie(t){t&&(C||(t.particles?.destroy(),t.drawing?.destroy()),t.particles=t.drawing=null)}function At(t){if(!S||C)return;if(t.style.layer){t.particles??(t.particles=t.style.layer(N,t.engine));return}if(G.has(t.style.slug))return;let l=Zt(N,Qt,t.style.shader);G.set(t.style.slug,{program:l,uniforms:Object.fromEntries(Qa.map(u=>[u,N.getUniformLocation(l,u)]))})}function Pt(t,l,u,x){let{engine:E}=t;N.bindFramebuffer(N.FRAMEBUFFER,l?l.framebuffer:null);let R=[U.bass,U.mid,U.treble,U.beat].map((oe,st)=>Math.min(1.5,oe*E.felt[st]));if(t.style.layer){t.particles.draw({...E,seeThrough:u},P,R,x);return}let{program:F,uniforms:w}=G.get(t.style.slug);N.useProgram(F),N.uniform2f(w.resolution,d.width,d.height),N.uniform1f(w.elapsedSeconds,t.elapsed),N.uniform2f(w.pointerPosition,...P),N.uniform1f(w.density,E.density),N.uniform1f(w.bend,E.distortion),N.uniform1f(w.patternScale,E.zoom),N.uniform1f(w.pointerInfluence,E.influence),N.uniform1f(w.brightness,E.brightness),N.uniform1f(w.contrast,E.contrast),N.uniform1i(w.colorRange,E.range);let I=E.reactivity>0?re?.bands:On;w.studio&&(t.drawing??(t.drawing=en(N,t.style.slug)),t.drawing.draw(t,I,it(),Ue()&&E.felt[3]>0,R),N.uniform1i(w.studio,0)),w.audioGain&&N.uniform3f(w.audioGain,E.felt[0],E.felt[1],E.felt[2]),w.bands&&(N.uniform1fv(w.bands,I),w.caps&&N.uniform1fv(w.caps,re.peaks)),w.trace&&N.uniform1fv(w.trace,re.wave),N.uniform4f(w.audio,...R),N.uniform1f(w.audioFlow,t.flow),N.uniform4f(w.weather,...t.weather?t.weather.uniform:[0,0,1,0]),N.uniform1i(w.seeThrough,u?1:0);let[K,$=K]=x?x.sides:[To(E)];N.uniform3fv(w.firstColors,Ht(K.colors).flat()),N.uniform3fv(w.secondColors,Ht($.colors).flat()),N.uniform2f(w.recolored,K.custom?1:0,$.custom?1:0),N.uniform4f(w.colorFront,...x?x.front:[0,0,0,0]),N.drawArrays(N.TRIANGLES,0,3),w.studio&&N.bindTexture(N.TEXTURE_2D,null)}function Eo(t,l){let u=L.acquire();Pt(t.picture,u,l,t.cycle);let{change:x}=t;if(!x)return u;let E=x.still;E||(E=L.acquire(),Pt(x.from,E,l,t.cycle));let R=L.acquire();return L.join(E,u,x.type,or(x.progress),A,R),x.still||L.release(E),L.release(u),R}function Lt(t){let{pulse:l}=t.settings,u=l!=="none"&&Ue()?.15+.85*Math.min(1,U[l]):1;return ot(t.presence*t.shown*u,0,1)}let Co=t=>t.presence*t.bend,Nt=(t,l)=>!l||(Ee()[0]||V[0])!==t,ko=t=>!t&&!nt()&&!Rt(t)&&i.backing?.kind!=="none";function Dn(){let t=ke(),l=nt(),u=ko(t),x=ze(),E=V.filter(w=>Lt(w)>.002||Co(w)>.002),R=t?_.picture(L):null,F=w=>{w&&!w.shared&&L.release(w)};if(!i.scanlines&&E.length===1&&!R&&!l&&!E[0].change&&!x&&Lt(E[0])>.998){Pt(E[0].picture,null,Nt(E[0],u),E[0].cycle);return}if(!E.length){R&&i.scanlines?L.crt(R,i.scanlines/100,A,U.bass):R?L.copy(R,null):(N.bindFramebuffer(N.FRAMEBUFFER,null),N.clearColor(0,0,0,0),N.clear(N.COLOR_BUFFER_BIT)),F(R);return}E.forEach((w,z)=>{let I=Eo(w,Nt(w,u)),K=Co(w);w===x&&D?.active&&(D.capture(L,I,K,at()),i.position==="behind"&&(K=0));let $=z<E.length-1||i.scanlines?L.acquire():null;L.join(R,I,w.settings.blend,Lt(w),A,$,{bend:R?K:0,clearDark:l}),L.release(I),F(R),R=$}),i.scanlines&&(L.crt(R,i.scanlines/100,A,U.bass),F(R))}function De(t=0){!S||C||g||(xo(t),Dn())}let Ue=()=>!!(B||j);function Un(){if(se().some(l=>ve.includes(l.picture.style.slug)))return;let t=({group:l,settings:{pulse:u,bass:x,mid:E,treble:R,colorCycle:F}})=>u!=="none"||x||E||R||He(l).beats||He(l).moments||F?.beats||F?.moments;se().length&&!se().some(t)&&f("music is connected, but no background responds to it yet. Try bass: 60, mid: 30, treble: 20 on one of them, or defaultBass, defaultMid and defaultTreble for all")}let je=t=>t.leaving||Ce(t)?0:1,jn=t=>!t.change&&!t.leaving&&t.presence===je(t)&&t.shown===1-t.settings.transparency/100&&t.bend===ge(t),Vn=()=>Ue()||!!_?.live||V.some(t=>!Mt(t)&&(t.settings.speed>0||t.cycle||!jn(t)))||he().some(zo);function Me(){cancelAnimationFrame(k),k=0,M=0,D?.guard.restart()}function pe(){!k&&S&&!C&&!g&&!b&&!document.hidden&&Vn()&&(k=requestAnimationFrame($n))}function So(t,l){let{weather:u,engine:x}=t,E=l*x.speed*(u?u.pace:1),R=u&&x.speed>0?u.advance(l,x,U,B?B.moments:0):null;R!==null&&te?.thunder(R);let F=l*(U.bass*2.6*x.felt[0]+U.beat*1.8*x.felt[3]+U.level*.8*x.reactivity);t.elapsed+=E,t.flow+=F,t.particles?.advance(E+F*.35,x)}function be(t){let{change:l}=t;l&&(Ie(l.from),l.still&&L?.release(l.still),t.change=null)}function Ft(t){be(t),Ie(t.picture);let l=t.group.layers;l.includes(t)&&l.splice(l.indexOf(t),1),Re()}function Gn(t){t.presence=je(t),t.shown=1-t.settings.transparency/100,t.bend=ge(t),t.picture.weather?.settle(t.picture.engine),t.settings.colorCycle||(t.cycle=null),t.leaving&&Ft(t)}function qn(t){A+=t,B?U={...B.read(t)}:j&&(U={...U,...j});let l=t*1e3/tr;for(let u of[...V]){if(Mt(u)){be(u);continue}let{change:x}=u;if(So(u.picture,t),x&&(x.from&&So(x.from,t),x.progress+=t*1e3/x.duration,x.progress>=1&&be(u)),u.cycle){let{bass:E,treble:R}=u.settings;u.cycle.advance(t,{bass:E?U.bass:0,treble:R?U.treble:0,beats:it(),moments:B?B.moments:0,listening:Ue()}),u.cycle.done&&(u.cycle=null)}u.presence=yo(u.presence,je(u),t*1e3/Math.max(1,u.fade)),u.shown=yo(u.shown,1-u.settings.transparency/100,l),u.bend=yo(u.bend,ge(u),l),u.leaving&&u.presence<=0&&(Ft(u),Se())}ze()||Ot(),te&&Mo(),!i.scanlines&&L.size&&V.length<2&&!V[0]?.change&&!ke()&&!nt()&&L.trim(),ta(t)}function Mo(){let t=0,l=0;for(let{picture:u,change:x,presence:E}of V)for(let[R,F]of[[u,x&&!x.still?x.progress:1],[x?.from,x?1-x.progress:0]]){if(!R?.weather)continue;let{style:w,amount:z}=R.weather,I=z*F*E;w==="snowstorm"?l=Math.max(l,I):(t=Math.max(t,I),l=Math.max(l,.12*F*E+.3*I))}te.update(t,l,Math.sin(A*.7)*.6+Math.sin(A*1.9)*.4)}let Ro=()=>{te&&Je().resume().catch(()=>{})};function $n(t){k=0;let l=M?Math.min((t-M)/1e3,.05):0;M=t,ze()&&D?.guard.frame(t),qn(l),De(l),pe()}function Xn(){if(!(D||!S||!ze())){if(s){f('morphType "page" needs an element as the target, not a canvas. Only the layers beneath are bent');return}if(!hn()){f('this browser cannot bend the page itself, so morphType "page" bends only the layers beneath. Chrome and Edge can');return}D=vn({gl:N,host:r,fixed:m,warn:f})}}function Ot(){D?.destroy(),D=null}function Z(){if(b)for(let t of[...V])Gn(t);ze()?Xn():Ot(),Se(),k||De(),pe()}function ee(){if(g)throw new Error("This scene has been destroyed. Start a new one.")}function Ve(t){if(ee(),t.leaving||!V.includes(t))throw new Error("This background has been removed from the scene.")}function rt(t){if(t>uo)throw new RangeError(`A scene can hold ${uo} backgrounds, and this would make ${t}. Remove some first.`)}let Y=t=>t.layers.filter(l=>!l.leaving),he=()=>W.filter(t=>Y(t).length),_t=t=>t.reduce((l,{backgrounds:u})=>l+u.length,0),Ge=(t,l)=>fe(t)&&fe(l)&&String(t)===String(l),qe=()=>he().flatMap(t=>[t.name,...Y(t).map(l=>l.id)]).filter(fe).map(String),Bt=0;function zt(){do Bt++;while(qe().includes(String(Bt)));return Bt}function $e(t,l,u){if(fe(l)){if(kn(l)===void 0)throw new TypeError(`${t} has to be a short text or a number.`);if(u.has(String(l)))throw new RangeError(`The name "${l}" is used twice. Every group needs its own, and so does every id.`);u.add(String(l))}}function It(t,l){if(!Array.isArray(t)||!t.length)throw new TypeError('A group needs a backgrounds list with at least one background in it, such as { backgrounds: [{ effect: "aurora" }] }.');for(let u of t){let{effect:x,id:E,...R}=u||{},F=["group","backgrounds",...tt].filter(w=>w in R);if(F.length)throw new TypeError(`${F.join(", ")} belongs to the group, not to a background inside it.`);$e("id",E,l),a(x),Be(R)}}function Dt(t,l=new Set){if(!Array.isArray(t))throw new TypeError('groups has to be a list, such as [{ backgrounds: [{ effect: "aurora" }] }].');for(let u of t){let{group:x,hidden:E,backgrounds:R,...F}=u||{},w=Object.keys(F).filter(z=>!tt.includes(z));if(w.length)throw new TypeError(`${w.join(", ")} belongs to a background. Put it inside the group: { backgrounds: [{ ${w[0]}: ... }] }.`);$e("group",x,l),_e(F),It(R,l)}}function Re(){W=W.filter(t=>t.layers.length),V=W.flatMap(t=>t.layers)}function Ut(t,l,u,x){let E=l.filter(x),R=u===void 0?null:E[ot(Math.round(Nn(u,E.length)),0,E.length)];l.splice(R?l.indexOf(R):l.length,0,t)}function Ae(t){ee();let l=he().find(u=>Ge(u.name,t))||se().find(u=>Ge(u.id,t));if(!l)throw new RangeError(`There is no group named "${t}". The scene has ${he().map(u=>`"${u.name}"`).join(", ")||"no groups"}.`);return l}let Ao=t=>t.layers?Y(t):[t];function Po({effect:t,id:l,...u},x,E=!1){let R=a(t),F=Ct({},Be(u)),w=vo(R.slug,i.defaults,F),z={id:l??void 0,group:x,picture:wo(R,w),own:F,settings:w,change:null,cycle:null,cycling:"",presence:1,shown:1-w.transparency/100,bend:0,fade:qt(w)==="cut"?0:w.transitionDuration,leaving:!1};return At(z.picture),z.presence=E&&!b&&S&&!document.hidden?0:je(z),jt(z),z.bend=ge(z),z.handle=Kn(z),z}function jt(t){let{colorCycle:l}=t.settings,u=JSON.stringify(l),x=To(t.settings);u!==t.cycling&&(t.cycling=u,l?t.cycle=fn(l,x,t.cycle?.main):t.cycle?.end(x))}let Vt=t=>Object.fromEntries(Object.entries(t).filter(([,l])=>l!==null)),Lo=({group:t,hidden:l,...u})=>({name:t??zt(),named:fe(t),own:Vt(_e(u)),hidden:!!l,timer:null,layers:[]});function Gt(t,l,u){let x=Lo(t);return x.layers=t.backgrounds.map(E=>Po(E,x,u)),Ut(x,W,l,E=>Y(E).length),Re(),x}let ye=t=>Array.isArray(t)?t.map(ye):t&&typeof t=="object"?Object.fromEntries(Object.entries(t).map(([l,u])=>[l,ye(u)])):t,qt=({transition:t})=>t!=="never"?t:i.defaults.transition&&i.defaults.transition!=="never"?i.defaults.transition:"morph";function Pe(t,{effect:l,...u},x=t.own){let E=t.picture.style,R=l===void 0?E:a(l),F=Ct(x,Be(u)),w=vo(R.slug,i.defaults,F),z=qt(w),I=w.transitionDuration;if(w.hidden!==t.settings.hidden&&(t.fade=z==="cut"?0:I),R===E)return t.own=F,t.settings=w,t.picture.engine=go(R.slug,w),jt(t),!1;let K=wo(R,w);At(K);let $=z==="cut"||I===0||b||document.hidden||!S||C||Mt(t),oe=null;!$&&t.change&&(xo(0),oe=Eo(t,Nt(t,ko(ke())))),be(t);let st=t.picture;return t.picture=K,t.own=F,t.settings=w,jt(t),($||oe)&&Ie(st),$||(t.change={from:oe?null:st,still:oe,type:z,duration:I,progress:0}),!0}let Xe=t=>e.onEffectChange?.(t.handle,q),No=(t,{duration:l}={})=>l===void 0&&qt(t.settings)==="cut"?0:ot(Nn(l,t.settings.transitionDuration),0,6e4);function Wn(t,{group:l,hidden:u,backgrounds:x,...E}){let R=_e(E),F=Object.fromEntries(Object.entries(E).filter(([I])=>!tt.includes(I))),w=new Set(qe());if(w.delete(String(t.name)),l!==void 0&&$e("group",l,w),x!==void 0){for(let{id:I}of Y(t))w.delete(String(I));It(x,w),rt(se().length-Y(t).length+x.length)}if(fe(F.id))throw new RangeError("An id belongs to one background, so it cannot be set on a whole group.");a(F.effect),Be(F),l!==void 0&&(t.named=l!==null,t.name=l??zt()),t.own=Vt({...t.own,...R});let z=x===void 0?[]:_o(t,x);if(Object.keys(F).length)for(let I of Y(t))Pe(I,F)&&!z.includes(I)&&z.push(I);fe(u)&&We(t,!u),Z(),z.forEach(Xe)}function Fo(t,l){let{id:u,...x}=l;if(u!==void 0){let R=new Set(qe());R.delete(String(t.id)),$e("id",u,R)}It([{effect:t.picture.style.slug,...x}],new Set),u!==void 0&&(t.id=u??void 0);let E=Pe(t,x);Z(),E&&Xe(t)}function We(t,l,u){t.layers?t.hidden=!l:Pe(t,{hidden:l?null:!0});for(let x of Ao(t))x.fade=No(x,u);Z()}function $t(t,l){t.leaving=!0,t.fade=No(t,l),(!S||C||document.hidden||t.presence===0)&&Ft(t)}function Oo(t,l){for(let u of Ao(t))$t(u,l);Z()}function _o(t,l){let u=Y(t),x=[],E=l.map(({id:w})=>u.find(z=>Ge(z.id,w))),R=u.filter(w=>!E.includes(w)),F=l.map((w,z)=>{let I=E[z]||R.shift(),{effect:K=o[0].slug,id:$,...oe}=w;return I?(I.id=$??void 0,Pe(I,{...oe,effect:K},{})&&x.push(I),I):Po(w,t,!0)});t.layers=[...F,...t.layers.filter(w=>!F.includes(w))],Re();for(let w of R)$t(w);return x}function Hn(t){Dt(t),rt(_t(t));let l=he(),u=[],x=t.map(({group:w})=>l.find(z=>z.named&&Ge(z.name,w))),E=l.filter(w=>!x.includes(w)),R=t.map((w,z)=>{let I=x[z]||E.shift();return I?(I.own=Vt(_e(w)),I.hidden=!!w.hidden,{found:I,request:w}):{made:w}});for(let w of E)for(let z of Y(w))$t(z);for(let{found:w,request:z}of R)if(w){w.named=fe(z.group),w.name=z.group??null;for(let I of Y(w))I.id=void 0}let F=R.map(({found:w,request:z,made:I})=>{if(!w)return Gt({...I,group:I.group??void 0},void 0,!0);w.name??(w.name=zt());let K=z.backgrounds;return u.push(..._o(w,K)),w});return W=[...F,...W.filter(w=>!F.includes(w))],Re(),u}function Yn(t,l,u){let x=t.group,E=u===void 0?x:u===null?null:he().find(F=>Ge(F.name,u));E===void 0&&$e("group",u,new Set(qe()));let R=E||Lo({group:u??void 0});E||W.splice(W.indexOf(x)+1,0,R),x.layers.splice(x.layers.indexOf(t),1),t.group=R,Ut(t,R.layers,l,F=>!F.leaving),Re(),Z()}function Kn(t){let l={get id(){return t.id},get group(){return t.group.name},get effect(){return t.picture.style.slug},get index(){return Y(t.group).indexOf(t)},get changing(){return!!t.change},get removed(){return t.leaving||!V.includes(t)},get(){return{effect:t.picture.style.slug,...fe(t.id)?{id:t.id}:{},...ye(t.settings)}},set(u={}){return Ve(t),Fo(t,u),l},hide(u){return Ve(t),We(t,!1,u),l},show(u){return Ve(t),We(t,!0,u),l},move(u,{group:x}={}){return Ve(t),Yn(t,u,x),l},remove(u){Ve(t),Oo(t,u)}};return l}let He=t=>({every:0,beats:0,moments:!1,...i.triggers,...t.own}),Jn=t=>({...t.named?{group:t.name}:{},...ye(t.own),...t.hidden?{hidden:!0}:{},backgrounds:Y(t).map(l=>({effect:l.picture.style.slug,...fe(l.id)?{id:l.id}:{},...ye(l.own)}))}),Ye=t=>Array.isArray(t)?t[0]+Math.random()*(t[1]-t[0]):t,it=()=>B?B.beats:me,Bo=({every:t,beats:l})=>({wait:0,seconds:Ye(t),beats:Math.round(Ye(l)),lastBeat:it(),lastMoment:B?B.moments:0}),zo=t=>{let{every:l,beats:u,moments:x}=He(t);return!!(Ye(l)||Ye(u)||x)};function Qn(t){let{effects:l,order:u}=t.settings,x=se().filter($=>$!==t).map($=>$.picture.style.slug),E=t.picture.style.slug,R=l?.filter($=>o.some(oe=>oe.slug===$)),F=R?.length?R:o.map($=>$.slug).filter(Yt),w=$=>$!==E&&!x.includes($),z=!R?.length&&Ee()[0]!==t?F.filter($=>Za.includes($)):[],I=z.some(w)?z:F;if(u==="shuffle")return Ln(I.filter(w));let K=I.indexOf(E);return I.map(($,oe)=>I[(K+1+oe)%I.length]).find(w)}let Zn=(t,l)=>({...Sn(t),...l?{}:{blend:Ln(["screen","add","lighten"]),transparency:Math.round(Ye([10,50]))}});function ea(t,l,u){let x=JSON.stringify(l);t.timer?.plans!==x&&(t.timer={...Bo(l),plans:x});let{timer:E}=t,R=B?B.moments:0;E.wait+=u;let F=l.moments&&B&&R!==E.lastMoment;return E.lastMoment=R,!(F||(E.beats&&Ue()?it()-E.lastBeat>=E.beats:E.seconds>0&&E.wait>=E.seconds))||t.layers.some(z=>z.change)&&!F?!1:(t.timer={...Bo(l),plans:x},!0)}function Io(t){return Y(t).filter(u=>!Ce(u)&&u.settings.transition!=="never").sort((u,x)=>!!x.settings.effects-!!u.settings.effects).filter(u=>{let x=Qn(u);return x&&Pe(u,{...u.settings.vary?Zn(x,Ee()[0]===u):{},effect:x})})}function ta(t){let l=[];for(let u of W)!Y(u).some(x=>!Ce(x))||!zo(u)?u.timer=null:ea(u,He(u),t)&&l.push(...Io(u));l.length&&(Se(),l.forEach(Xe))}function Ke(){if(g||C||!S)return;let t=d.getBoundingClientRect(),l=Math.max(1,t.width),u=Math.max(1,t.height),x=Math.min(devicePixelRatio||1,1.5,1920/l)*Math.max(25,i.quality)/100,E=Math.max(1,Math.round(l*x)),R=Math.max(1,Math.round(u*x));if(d.width!==E||d.height!==R){d.width=E,d.height=R;for(let F of V)F.change?.still&&be(F)}N.viewport(0,0,E,R),Se(),De()}function Do(){Me();for(let t of V)be(t),Ie(t.picture);if(Ot(),N&&!C){_?.destroy(),L?.destroy();for(let{program:t}of G.values())N.deleteProgram(t);O&&N.deleteBuffer(O)}else _?.pause();G.clear(),L=O=_=null,S=!1}function Uo(){G.clear(),L=$o(N),C=!1,S=!0,_?_.forget():_=mn({gl:N,warn:f,redraw(){g||(Se(),k||De(),pe())}}),b&&_.pause(),O=N.createBuffer(),N.bindBuffer(N.ARRAY_BUFFER,O),N.bufferData(N.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),N.STATIC_DRAW),N.enableVertexAttribArray(0),N.vertexAttribPointer(0,2,N.FLOAT,!1,0,0);for(let t of V)At(t.picture);Ke(),Z()}let q={get canvas(){return d},get target(){return r},get supported(){return!!N},get paused(){return b},get destroyed(){return g},get effects(){return o.map(t=>t.slug)},get groups(){return he().map(t=>({group:t.name,...ye(He(t)),hidden:t.hidden,backgrounds:Y(t).map(l=>l.handle)}))},get backgrounds(){return se().map(t=>t.handle)},get needsDetailedAudio(){return se().some(({picture:t,settings:l})=>ve.includes(t.style.slug)||l.effects?.some(u=>ve.includes(u)))},get changing(){return V.some(t=>!!t.change||t.leaving||t.presence!==je(t))},get sounding(){return!!te},get audioLevels(){return Object.fromEntries(Object.entries(U).map(([t,l])=>[t,l*100]))},getConfig(){let{background:t,position:l,clearDark:u,scanlines:x,quality:E,defaults:R,triggers:F}=i;return{...t===void 0?{}:{background:t},position:l,clearDark:u,scanlines:x,quality:E,...ye(Cn({...R,...F})),groups:he().map(Jn)}},add(t={},{index:l}={}){ee(),Dt([t],new Set(qe())),rt(se().length+_t([t]));let u=Gt(t,l,!0);return Z(),u.name},change(t,l={}){let u=Ae(t);return u.layers?Wn(u,l):Fo(u,l),q},next(t){let l=Ae(t),u=l.layers?l:l.group;u.timer=null;let x=Io(u);return Z(),x.forEach(Xe),q},hide(t,l){return We(Ae(t),!1,l),q},show(t,l){return We(Ae(t),!0,l),q},remove(t,l){return Oo(Ae(t),l),q},move(t,l){let u=Ae(t),x=u.layers?u:u.group;return W.splice(W.indexOf(x),1),Ut(x,W,l,E=>Y(E).length),Re(),Z(),q},set(t={}){ee();let l=i;i=n(t,i);let u=[];try{t.groups!==void 0&&(u=Hn(t.groups))}catch(E){throw i=l,E}let x=i.quality!==l.quality;for(let E of V)Pe(E,{});return x&&Ke(),Z(),u.forEach(Xe),q},connectAudio(t){ee();let l=on(t);B?.destroy(),B=l,j=null,re=null;for(let{timer:u}of W)u&&(u.lastBeat=u.lastMoment=0);return setTimeout(()=>{B===l&&Un()},1e3),pe(),q},setAudio(t){if(ee(),!t)return q.disconnectAudio();B?.destroy(),B=null;let l={...j||Qe};for(let u of mo)u!=="none"&&t[u]!==void 0&&(l[u]=Oe(t[u],0)/100);return t.level===void 0&&(l.level=l.bass*.5+l.mid*.3+l.treble*.2),l.beat>.8&&!(j?.beat>.8)&&me++,(t.spectrum!==void 0||!j)&&(Te=Xt(t.spectrum,64)),(t.waveform!==void 0||!j)&&(ie=Xt(t.waveform,256,!0)),j=l,U={...l},Z(),q},disconnectAudio(){return ee(),B?.destroy(),B=j=null,re=null,U={...Qe},Z(),q},playSound(t={}){return ee(),St=Oe(t.volume,St*100)/100,te??(te=An(Je())),te.setVolume(St),Mo(),Ro(),pe(),q},stopSound(){return ee(),te?.stop(),te=null,q},strike(){ee();for(let{picture:t}of V)if(t.weather){let l=t.weather.strike();te?.thunder(l)}return Z(),q},pause(){return ee(),b=!0,Me(),_?.pause(),q},resume(){return ee(),b=!1,Me(),_?.play(),pe(),q},resize(){return ee(),Ke(),q},destroy(){if(!g)if(Do(),B?.destroy(),B=null,te?.stop(),te=null,g=!0,v.abort(),X?.disconnect(),!s)d.remove(),r.style.position=T.position,r.style.isolation=T.isolation;else for(let t of["zIndex","pointerEvents","background","mixBlendMode"])d.style[t]=T[t]}};X=typeof ResizeObserver>"u"?null:new ResizeObserver(Ke),X?.observe(s?d:r),p(window,"resize",Ke),p(window,"pointermove",t=>{let l=d.getBoundingClientRect();P=[ot((t.clientX-l.left)/Math.max(1,l.width),0,1),ot(1-(t.clientY-l.top)/Math.max(1,l.height),0,1)],!k&&V.some(u=>u.settings.pointer>0)&&De()}),p(document,"visibilitychange",()=>{Me(),pe()}),p(y,"change",()=>{y.matches?q.pause():q.resume()}),p(d,"webglcontextlost",t=>{t.preventDefault();for(let l of V)be(l);C=!0,Me(),_?.forget(),D?.destroy(),D=null;for(let l of V)Ie(l.picture)}),p(d,"webglcontextrestored",()=>{try{Uo()}catch(t){Do(),console.error("Grand Backgrounds: unable to restore graphics.",t)}}),p(window,"pagehide",t=>{t.persisted?Me():q.destroy()}),p(window,"pageshow",pe);for(let t of["pointerdown","keydown"])p(window,t,Ro);try{if(e.backgrounds!==void 0||e.effect!==void 0)throw new TypeError('Backgrounds go inside a group: start({ groups: [{ backgrounds: [{ effect: "aurora" }] }] }).');let t=e.groups===void 0?[{backgrounds:[{}]}]:e.groups;Dt(t),rt(_t(t));for(let l of t)Gt(l);N?Uo():Se(),e.audio&&q.connectAudio(e.audio),e.sound&&q.playSound(e.sound===!0?{}:e.sound)}catch(t){throw q.destroy(),t}return q}var ar=xe.map(({id:e,slug:o})=>{let r=Yo(o);return r?{id:e,slug:o,get shader(){return Ho+r}}:{id:e,slug:o,layer:Ko}}),ti=Object.freeze(xe.map(({slug:e,name:o,description:r})=>Object.freeze({slug:e,name:o,description:r,needsDetailedAudio:ve.includes(e)}))),oi=Object.freeze(Object.keys(ne)),ni=Object.freeze(po.filter(e=>e!=="auto"));function ai(e={}){return Fn(e,ar)}export{Kt as blendModes,ti as effects,ni as morphTypes,oi as palettes,ai as start,Jt as transitions,Mn as version};
