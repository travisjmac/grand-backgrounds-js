/*! Grand Backgrounds JS v1.1.0 | (c) 2026 Travis MacDonald | MIT License
 * Galaxies follows the restricted N-body model of the classic galaxy.c screensaver:
 * Uli Siegmund, Harald Backert, Hubert Feyrer. Notice: THIRD_PARTY_NOTICES.md */
var Xe=Object.freeze({blend:"screen",transparency:0,morph:0,morphType:"none",pulse:"none",speed:50,scale:50,density:50,distortion:50,brightness:50,contrast:50,pointer:0,bass:0,mid:0,treble:0,tint:"none",colorCycle:!1,storm:"steady",lightning:!0,galaxyMin:3,galaxyMax:3,transition:"morph",transitionDuration:1600,effects:null,order:"sequence",vary:!1,hidden:!1}),ga=Object.freeze({bass:60,mid:30,treble:20}),Z=Object.freeze({original:{name:"Original",custom:!1,colors:["#160b27","#b54778","#ffc18a"]},sunset:{name:"Sunset",custom:!0,colors:["#251339","#db4a6b","#ffce8d"]},ocean:{name:"Ocean",custom:!0,colors:["#06182e","#187eaa","#b0f6ef"]},forest:{name:"Emerald",custom:!0,colors:["#071f20","#258e71","#d3f3ad"]},candy:{name:"Candy",custom:!0,colors:["#1a0b2e","#ff4f9a","#7af0ff"]},ember:{name:"Campfire",custom:!0,colors:["#140604","#e23b12","#ffd27a"]}});function Pt(e){if(!/^#[0-9a-f]{6}$/i.test(e))throw new Error("Expected a six-digit hex colour.");return[1,3,5].map(o=>parseInt(e.slice(o,o+2),16)/255)}function Lt(e){let o=Array.isArray(e)?e.filter(n=>/^#[0-9a-f]{6}$/i.test(n)):[],i=n=>o[Math.min(n,Math.max(0,o.length-1))]||"#000000";return[0,1,2].map(n=>Pt(i(n)))}var To=Object.freeze([{zoom:1,density:1,distortion:1},{zoom:1.7,density:2.2,distortion:1.25},{zoom:1.6,density:2.4,distortion:.7},{zoom:1.15,density:1.4,distortion:1.1},{zoom:2.2,density:4,distortion:1.85,brightness:1.55,contrast:1.4},{zoom:1.2,density:1.2,distortion:1.3},{zoom:1.1,density:1,distortion:1.4},{zoom:1.4,density:2.2,distortion:.6},{zoom:1,density:1.1,distortion:.8},{zoom:1.2,density:1.3,distortion:.8},{zoom:1.3,density:1.6,distortion:.4},{zoom:1.2,density:1.4,distortion:.4},{zoom:1.1,density:1.3,distortion:1},{zoom:1,density:1.2,distortion:.6},{zoom:1.2,density:1.4,distortion:.5},{zoom:1.1,density:1.2,distortion:.2},{zoom:1,density:1.5,distortion:.8},{zoom:1,density:1.3,distortion:.6},{zoom:1.2,density:1.5,distortion:.6},{zoom:1.2,density:1.8,distortion:.3},{zoom:1,density:1.5,distortion:.4},{zoom:1,density:1,distortion:.5},{zoom:1,density:1,distortion:.5},{zoom:1,density:1,distortion:.8,storm:"off"},{zoom:1,density:1.2,distortion:.7},{zoom:1,density:1.2,distortion:.7},{zoom:1,density:1.4,distortion:.6},{zoom:1,density:1,distortion:.8},{zoom:1,density:1.2,distortion:.6},{zoom:1,density:1.2,distortion:.6},{zoom:1,density:1.2,distortion:.6}]);var An=[["liquid-silk","Liquid Silk","Slow folds and travelling ribbons of light."],["aurora","Aurora","Luminous curtains layered across a dark sky."],["ripple-glass","Ripple Glass","Concentric ripples through a watery surface."],["ember","Ember","Glowing coals with a slow, warm pulse."],["starfield","Starfield","Stars at many depths, drifting and quietly twinkling."],["oil-slick","Oil Slick","Iridescent bands flowing across a liquid surface."],["ink-drop","Ink Drop","Soft blooms of colour curling into one another."],["caustics","Caustics","Moving webs of light beneath the water."],["lava-lamp","Lava Lamp","Soft pools of colour that drift and merge."],["frost","Frost","Feathers of ice growing across cold glass."],["voronoi","Voronoi","A shifting mosaic of glowing cells."],["circuit","Circuit","Pulses of light running between chips on a board."],["kaleidoscope","Kaleidoscope","Tumbling coloured glass mirrored into a slow mandala."],["rain-glass","Rain Glass","Drops run down a window in front of blurred city lights."],["galaxy","Galaxy","A luminous spiral against a star-filled sky."],["stained-glass","Stained Glass","Coloured panes divided by dark seams."],["magnetic-fields","Magnetic Fields","Luminous field lines bending through space."],["embers-rising","Embers Rising","Sparks lift off a bed of coals into the dark."],["truchet","Truchet","Turning tiles whose arcs keep joining into new paths."],["neon-city","Neon City","A night skyline of lit windows above a glowing street grid."],["galaxies","Galaxies","Thousands of individual stars in tilted disks collide and stretch into tidal tails."],["rainstorm","Rainstorm","Rain leaning in the wind under heavy cloud, with lightning and sound."],["snowstorm","Snowstorm","Flakes blowing over snowy hills and pines, from a flurry to a blizzard."],["lightning","Lightning","Strikes light up mountains and forest under a storm."],["falling-leaves","Falling Leaves","Autumn leaves swinging and turning on their way down."],["cherry-blossoms","Cherry Blossoms","Pink petals riding a breeze past a dusk sky."],["fireflies","Fireflies","Small lamps wandering and glowing over a dark meadow."],["fog","Fog","Banks of mist sliding between rows of pines."],["bubbles","Bubbles","Thin shells with a rainbow rim, wobbling upward."],["confetti","Confetti","Bright paper tumbling down and catching the light."],["hearts","Hearts","Glossy hearts floating up and swelling with the beat."]],de=Object.freeze(An.map(([e,o,i],n)=>Object.freeze({id:n,slug:e,name:o,description:i,defaults:To[n]})));function Ye(e=0){return de.find(o=>o.slug===e||o.id===Number(e))??de[0]}var Nt=Object.freeze(["screen","add","normal","multiply","overlay","lighten","difference"]),Ke=.08,Ot=Object.freeze(["morph","fade","dissolve","ripple","cut"]),Eo={normal:0,screen:1,add:2,multiply:3,overlay:4,lighten:5,difference:6,morph:7,fade:8,dissolve:9,ripple:10,copy:11,map:12,place:13},Ft=`#version 300 es
in vec2 vertexPosition;
out vec2 textureCoordinate;
void main() {
textureCoordinate = vertexPosition * 0.5 + 0.5;
gl_Position = vec4(vertexPosition, 0.0, 1.0);
}`,Pn=`#version 300 es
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
return push / (1.0 + length(push) / ${Ke.toFixed(3)});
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
vec2 push = bendField(uv) / ${Ke.toFixed(3)} * smoothstep(0.0, 0.05, min(inside.x, inside.y));
pixelColor = vec4(0.5, 0.5 - push.y * 0.5, 0.5 + push.x * 0.5, 1.0);
return;
}
if (mode == 13) {
vec2 place = uv * fit.xy + fit.zw;
pixelColor = place == clamp(place, 0.0, 1.0) ? texture(under, place) : vec4(0.0);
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
}`;function Bt(e,o,i){let n=[],a=null;try{for(let[s,d]of[[e.VERTEX_SHADER,o],[e.FRAGMENT_SHADER,i]]){let f=e.createShader(s);if(n.push(f),e.shaderSource(f,d),e.compileShader(f),!e.getShaderParameter(f,e.COMPILE_STATUS))throw new Error(e.getShaderInfoLog(f)||"Shader compilation failed.")}if(a=e.createProgram(),n.forEach(s=>e.attachShader(a,s)),e.bindAttribLocation(a,0,"vertexPosition"),e.linkProgram(a),!e.getProgramParameter(a,e.LINK_STATUS))throw new Error(e.getProgramInfoLog(a)||"Shader linking failed.");return a}catch(s){throw a&&e.deleteProgram(a),s}finally{n.forEach(s=>e.deleteShader(s))}}function ko(e){let o=null,i=null,n=[];function a(){let l=n.find(b=>!b.used);l||(l={texture:e.createTexture(),framebuffer:e.createFramebuffer(),width:0,height:0,used:!1},n.push(l));let{width:y,height:m}=e.canvas;if(l.width!==y||l.height!==m){e.bindTexture(e.TEXTURE_2D,l.texture),e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,y,m,0,e.RGBA,e.UNSIGNED_BYTE,null);for(let[b,k]of[[e.TEXTURE_MIN_FILTER,e.LINEAR],[e.TEXTURE_MAG_FILTER,e.LINEAR],[e.TEXTURE_WRAP_S,e.MIRRORED_REPEAT],[e.TEXTURE_WRAP_T,e.MIRRORED_REPEAT]])e.texParameteri(e.TEXTURE_2D,b,k);e.bindFramebuffer(e.FRAMEBUFFER,l.framebuffer),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,l.texture,0),l.width=y,l.height=m}return l.used=!0,l.blurred=!1,l}function s(l,y,m,b,k,h){o||(o=Bt(e,Ft,Pn),i=Object.fromEntries(["under","over","mode","amount","clock","aspect","blurLevel","bare","clearDark","bending","fit"].map(p=>[p,e.getUniformLocation(o,p)]))),e.bindFramebuffer(e.FRAMEBUFFER,b?b.framebuffer:null),e.viewport(0,0,k,h),e.useProgram(o),[[l||y,m==="morph"],[y||l,!0]].forEach(([p,x],w)=>{e.activeTexture(e.TEXTURE0+w),e.bindTexture(e.TEXTURE_2D,p.texture);let T=x&&p.blurred;e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,T?e.LINEAR_MIPMAP_LINEAR:e.LINEAR)}),e.uniform1i(i.under,0),e.uniform1i(i.over,1),e.uniform1f(i.blurLevel,Math.max(0,Math.log2(e.canvas.height/26))),e.uniform1i(i.mode,Eo[m]??Eo.fade),e.uniform1f(i.aspect,e.canvas.width/e.canvas.height)}function d(){e.drawArrays(e.TRIANGLES,0,3),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,null),e.viewport(0,0,e.canvas.width,e.canvas.height)}function f(l){l.blurred||(e.bindTexture(e.TEXTURE_2D,l.texture),e.generateMipmap(e.TEXTURE_2D),l.blurred=!0)}return{acquire:a,release(l){l&&(l.used=!1)},join(l,y,m,b,k,h,{bend:p=0,clearDark:x=!1}={}){m==="morph"?(f(l),f(y)):p>0&&f(y),s(l,y,m,h,e.canvas.width,e.canvas.height),e.uniform1f(i.amount,b),e.uniform1f(i.clock,k),e.uniform1i(i.bare,l?0:1),e.uniform1i(i.clearDark,x?1:0),e.uniform1f(i.bending,p),d()},copy(l,y){s(l,null,"copy",y,e.canvas.width,e.canvas.height),d()},place(l,y,m){s(l,null,"place",m,e.canvas.width,e.canvas.height),e.uniform4f(i.fit,...y),d()},map(l,y,m,b){f(l),s(null,l,"map",y,m,b),d()},trim(){for(let l=n.length-1;l>=0;l--)n[l].used||(e.deleteFramebuffer(n[l].framebuffer),e.deleteTexture(n[l].texture),n.splice(l,1))},get size(){return n.length},destroy(){for(let l of n)e.deleteFramebuffer(l.framebuffer),e.deleteTexture(l.texture);n.length=0,o&&e.deleteProgram(o),o=null}}}var Qe=.008333333333333333,Ln=Qe*.45,_t=.014,It=.018**2,Nn=48,Ze=[[.4,.72,1],[1,.4,.3],[.82,.4,1],[1,.8,.3],[.3,1,.75]];function Je(e,o){let i=Number(e);return Number.isFinite(i)?Math.max(2,Math.min(8,Math.round(i))):o}var et=class{constructor({density:o=1.5,random:i=Math.random,galaxyCount:n=3,galaxyMin:a=n,galaxyMax:s=n}={}){this.random=i,this.galaxyCount=3,this.generation=0,this.density=0,this.appearanceDirty=!1,this.tints=Ze.map(d=>d.slice()),this.galaxyMin=Je(a,3),this.galaxyMax=Je(s,3),this.galaxyMin>this.galaxyMax&&([this.galaxyMin,this.galaxyMax]=[this.galaxyMax,this.galaxyMin]),this.setDensity(o)}setGalaxyRange(o,i){let n=Je(o,this.galaxyMin),a=Je(i,this.galaxyMax);n>a&&([n,a]=[a,n]),!(n===this.galaxyMin&&a===this.galaxyMax)&&(this.galaxyMin=n,this.galaxyMax=a,this.reset())}setTints(o){let n=(Array.isArray(o)&&o.length?o:Ze).map(s=>[s[0],s[1],s[2]]);n.length===this.tints.length&&n.every((s,d)=>s.every((f,l)=>f===this.tints[d][l]))||(this.tints=n,this.appearance&&this.applyTints())}applyTints(){for(let o=0;o<this.count;o++){let i=this.tints[Math.floor(o/this.perGalaxy)%this.tints.length],n=this.coreAmount[o],a=this.appearance[o*4+3];for(let s=0;s<3;s++)this.appearance[o*4+s]=(i[s]*(1-n)+n)*a}this.appearanceDirty=!0}setDensity(o){let i=Math.max(.4,Math.min(4,Number(o)||1.5));i!==this.density&&(this.density=i,this.reset())}reset(){let o=this.random;this.generation++,this.age=0,this.remainder=0;let i=this.galaxyMax-this.galaxyMin+1;this.galaxyCount=this.galaxyMin+Math.floor(this.random()*i),this.perGalaxy=Math.round(1400*this.density),this.count=this.perGalaxy*this.galaxyCount,this.positions=new Float32Array(this.count*3),this.velocities=new Float32Array(this.count*3),this.accelerations=new Float32Array(this.count*3),this.appearance=new Float32Array(this.count*4),this.coreAmount=new Float32Array(this.count),this.centres=[];let n=o()*Math.PI*2;for(let s=0;s<this.galaxyCount;s++){let d=n+s/this.galaxyCount*Math.PI*2,f=.6+o()*.12;this.centres.push({position:[Math.cos(d)*f,Math.sin(d)*f*.8,(o()-.5)*.3],velocity:[-Math.cos(d)*.028-Math.sin(d)*.025,-Math.sin(d)*.028+Math.cos(d)*.025,(o()-.5)*.012],acceleration:[0,0,0],mass:.8+o()*.55})}let a=this.centres.reduce((s,d)=>s+d.mass,0);for(let s of["position","velocity"]){let d=[0,0,0];for(let f of this.centres)for(let l=0;l<3;l++)d[l]+=f[s][l]*f.mass/a;for(let f of this.centres)for(let l=0;l<3;l++)f[s][l]-=d[l]}for(let s=0;s<this.galaxyCount;s++){let d=this.centres[s],f=.25+o()*1.25,l=o()*Math.PI*2,y=Math.cos(l),m=Math.sin(l),b=Math.cos(f),k=Math.sin(f),h=.19+o()*.055,p=o()<.25?-1:1,x=(w,T,C)=>[y*w-m*(b*T-k*C),m*w+y*(b*T-k*C),k*T+b*C];for(let w=0;w<this.perGalaxy;w++){let T=s*this.perGalaxy+w,C=T*3,R=T*4,S=.016+Math.pow(o(),1.25)*h,M=o()*Math.PI*2,P=(o()-.5)*.025*Math.exp(-S/h*2),L=x(S*Math.cos(M),S*Math.sin(M),P),D=Math.sqrt(_t*d.mass*S*S/Math.pow(S*S+It,1.5)),O=x(-Math.sin(M)*D*p,Math.cos(M)*D*p,0);for(let $=0;$<3;$++)this.positions[C+$]=d.position[$]+L[$],this.velocities[C+$]=d.velocity[$]+O[$];let I=.45+o()*.55,z=Math.exp(-S/.055)*.4;this.coreAmount[T]=z;let W=this.tints[s%this.tints.length];for(let $=0;$<3;$++)this.appearance[R+$]=(W[$]*(1-z)+z)*I;this.appearance[R+3]=I}}this.computeAccelerations(1),this.appearanceDirty=!0}computeAccelerations(o){let i=this.centres;for(let a of i)a.acceleration.fill(0);for(let a=0;a<i.length;a++)for(let s=a+1;s<i.length;s++){let d=i[a],f=i[s],l=f.position[0]-d.position[0],y=f.position[1]-d.position[1],m=f.position[2]-d.position[2],b=l*l+y*y+m*m+It,k=_t/(b*Math.sqrt(b));for(let h=0;h<3;h++){let p=[l,y,m][h]*k;d.acceleration[h]+=p*f.mass,f.acceleration[h]-=p*d.mass}}let n=.65+Math.max(0,Math.min(2.5,o))*.35;for(let a=0;a<this.count;a++){let s=a*3,d=Math.floor(a/this.perGalaxy),f=0,l=0,y=0;for(let m=0;m<i.length;m++){let b=i[m],k=b.position[0]-this.positions[s],h=b.position[1]-this.positions[s+1],p=b.position[2]-this.positions[s+2],x=k*k+h*h+p*p+It,w=_t*b.mass*(m===d?1:n)/(x*Math.sqrt(x));f+=k*w,l+=h*w,y+=p*w}this.accelerations[s]=f,this.accelerations[s+1]=l,this.accelerations[s+2]=y}}advance(o,i=1){if(!(!Number.isFinite(o)||o<=0))for(this.remainder+=Math.min(o,1.5);this.remainder+1e-10>=Qe;){this.remainder-=Qe;let n=Ln;for(let a=0;a<this.positions.length;a++)this.velocities[a]+=this.accelerations[a]*n*.5,this.positions[a]+=this.velocities[a]*n;for(let a of this.centres)for(let s=0;s<3;s++)a.velocity[s]+=a.acceleration[s]*n*.5,a.position[s]+=a.velocity[s]*n;this.computeAccelerations(i);for(let a=0;a<this.velocities.length;a++)this.velocities[a]+=this.accelerations[a]*n*.5;for(let a of this.centres)for(let s=0;s<3;s++)a.velocity[s]+=a.acceleration[s]*n*.5;if(this.age+=Qe,this.age>=Nn){this.reset();break}}}};var Dt=`uniform vec4 colorFront;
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
}`,Mo=`#version 300 es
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
${Dt}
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
}`,On=`void main() {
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
samplePoint += delta * exp(-distanceToPointer * distanceToPointer * 3.0) * sin(distanceToPointer * 12.0 - elapsedSeconds) * pointerInfluence * 0.16;`,Co=`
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
}`,tt=`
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
}`,xe=`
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
}`,Fn={"liquid-silk":{body:`  samplePoint *= sqrt(density);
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
pixelColor = vec4(finishColor(frost), 1.0);`},voronoi:{helpers:Co,body:`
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
pixelColor = vec4(finishColor(spiral), 1.0);`},"stained-glass":{helpers:Co,body:`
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
pixelColor = vec4(finishColor(city), 1.0);`},rainstorm:{helpers:tt,body:`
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
pixelColor = vec4(finishColor(storm), 1.0);`},snowstorm:{helpers:tt,body:`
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
pixelColor = vec4(finishColor(scene), 1.0);`},lightning:{helpers:tt,body:`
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
pixelColor = vec4(finishColor(scene), 1.0);`},"falling-leaves":{helpers:xe,body:`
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
finishPieces(drawn, scene);`},"cherry-blossoms":{helpers:xe,body:`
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
finishPieces(drawn, scene);`},fireflies:{helpers:xe,body:`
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
pixelColor = vec4(clamp(finishColor(scene) + lights, 0.0, 1.0), 1.0);`},fog:{helpers:tt,body:`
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
pixelColor = vec4(finishColor(scene), 1.0);`},bubbles:{helpers:xe,body:`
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
finishPieces(drawn, scene);`},confetti:{helpers:xe,body:`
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
finishPieces(drawn, scene);`},hearts:{helpers:`${xe}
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
finishPieces(drawn, scene);`}};function So(e){let o=Fn[e];return o?`
${o.helpers?`${o.helpers}
`:""}${On}
${o.body}
}`:null}var Bn=`#version 300 es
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
${Dt}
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
}`,_n=`#version 300 es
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
}`;function Ro(e,o={}){let i=[],n=null,a=null,s=null,d=null,f=null,l=new et({density:o.density,galaxyMin:o.galaxyMin,galaxyMax:o.galaxyMax}),y=0,m=1.15;function b(){a&&e.deleteBuffer(a),s&&e.deleteBuffer(s),d&&e.deleteBuffer(d),f&&e.deleteVertexArray(f),n&&e.deleteProgram(n),a=s=d=f=n=null}try{for(let[T,C]of[[e.VERTEX_SHADER,Bn],[e.FRAGMENT_SHADER,_n]]){let R=e.createShader(T);if(i.push(R),e.shaderSource(R,C),e.compileShader(R),!e.getShaderParameter(R,e.COMPILE_STATUS))throw new Error(e.getShaderInfoLog(R))}if(n=e.createProgram(),i.forEach(T=>e.attachShader(n,T)),e.linkProgram(n),!e.getProgramParameter(n,e.LINK_STATUS))throw new Error(e.getProgramInfoLog(n));f=e.createVertexArray(),e.bindVertexArray(f),a=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,a);let p=e.getAttribLocation(n,"starPosition");e.enableVertexAttribArray(p),e.vertexAttribPointer(p,3,e.FLOAT,!1,0,0),s=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,s);let x=e.getAttribLocation(n,"starAppearance");e.enableVertexAttribArray(x),e.vertexAttribPointer(x,4,e.FLOAT,!1,0,0),d=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,d);let w=e.getAttribLocation(n,"starCore");e.enableVertexAttribArray(w),e.vertexAttribPointer(w,1,e.FLOAT,!1,0,0),e.bindVertexArray(null)}catch(p){throw b(),p}finally{i.forEach(p=>e.deleteShader(p))}let h=Object.fromEntries(["resolution","clock","scale","pixelRatio","pointer","influence","colorRange","colorFront","nextTints","perGalaxy","brightness","contrast","audio"].map(p=>[p,e.getUniformLocation(n,p)]));return{simulation:l,advance(p,x){l.advance(p,x.distortion);let w=[],T=Math.max(1,Math.floor(l.count/128));for(let R=0;R<l.count;R+=T){let S=R*3;w.push(Math.hypot(l.positions[S],l.positions[S+1],l.positions[S+2]))}w.sort((R,S)=>R-S);let C=Math.max(1.15,w[Math.floor(w.length*.92)]*1.12);m+=(C-m)*(1-Math.exp(-Math.max(0,p)*1.4))},draw(p,x=[.5,.5],w=[0,0,0,0],T=null){let C=({custom:P,colors:L})=>P&&Array.isArray(L)&&L.length?L.map(Pt):null,[R,S]=T?T.sides:[{custom:p.palette!=="original",colors:p.colors},null];l.setTints(C(R)),l.setGalaxyRange(p.galaxyMin,p.galaxyMax),l.setDensity(p.density),e.useProgram(n),e.bindVertexArray(f),e.bindBuffer(e.ARRAY_BUFFER,a),y!==l.generation?(m=1.15,e.bufferData(e.ARRAY_BUFFER,l.positions,e.DYNAMIC_DRAW),e.bindBuffer(e.ARRAY_BUFFER,s),e.bufferData(e.ARRAY_BUFFER,l.appearance,e.STATIC_DRAW),e.bindBuffer(e.ARRAY_BUFFER,d),e.bufferData(e.ARRAY_BUFFER,l.coreAmount,e.STATIC_DRAW),y=l.generation,l.appearanceDirty=!1):(e.bufferSubData(e.ARRAY_BUFFER,0,l.positions),l.appearanceDirty&&(e.bindBuffer(e.ARRAY_BUFFER,s),e.bufferSubData(e.ARRAY_BUFFER,0,l.appearance),l.appearanceDirty=!1)),e.clearColor(0,0,0,p.seeThrough?0:1),e.clear(e.COLOR_BUFFER_BIT),e.disable(e.DEPTH_TEST),e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE),e.uniform2f(h.resolution,e.canvas.width,e.canvas.height),e.uniform1f(h.clock,l.age),e.uniform1f(h.scale,p.zoom*m),e.uniform1f(h.pixelRatio,Math.min(devicePixelRatio||1,1.5)),e.uniform2f(h.pointer,...x),e.uniform1f(h.influence,p.influence),e.uniform4f(h.audio,...w),e.uniform1i(h.colorRange,p.range||0);let M=S&&C(S)||Ze;e.uniform4f(h.colorFront,...T?T.front:[0,0,0,0]),e.uniform1i(h.perGalaxy,l.perGalaxy),e.uniform3fv(h.nextTints,Array.from({length:8},(P,L)=>M[L%M.length]).flat()),e.uniform1f(h.brightness,p.brightness),e.uniform1f(h.contrast,p.contrast),e.drawArrays(e.POINTS,0,l.count),e.disable(e.BLEND),e.bindVertexArray(null)},destroy:b}}var In={bass:[25,160],mid:[160,2200],treble:[2200,11e3]},Dn=e=>Math.min(1,Math.max(0,Number(e)||0)),Ie=Object.freeze({bass:0,mid:0,treble:0,level:0,beat:0});function Un(){let e=[1,.8,.7],o=[0,0,0],i=[0,0,0],n=0,a=0,s=0,d=0,f=0,l=0,y=0,m=0;return function(k,h){let p=R=>1-Math.exp(-h/R);k.forEach((R,S)=>{o[S]+=(R-o[S])*p(R>o[S]?.05:.7)}),a=o[0]+o[1]+o[2]<.06?a+h:0,a>1.5&&(n=y=f=l=d=0),n+=h,s+=h;let x=0;o.forEach((R,S)=>{x+=e[S]*(R-i[S]),i[S]+=(R-i[S])*p(Math.min(5,Math.max(.1,n/2)))}),f=Math.max(f*Math.exp(-h/240),f+(o[0]-f)*p(3)),n>4&&(y=Math.max(x,y*Math.exp(-h/30)));let w=Math.max(.17,y*.65),T=!1;o[0]<f*.85?(w*=2.2,l=Math.min(4,l+h)):(T=l>1.5,T&&(w*=.6),l=Math.max(0,l-h*2)),d=x>w?d+h*Math.min(3,x/w):Math.max(0,d-h*2);let C=s>8||s>3&&(T||x>m*1.8);return d<=.25||n<=5||!C?!1:(s=d=0,m=x,!0)}}function zn(){let e={bass:.25,mid:.2,treble:.12},o={...Ie},i=0,n=0,a=1,s=0,d=0,f=Un();return{get levels(){return{...o}},get beats(){return s},get moments(){return d},update(l,y,m){let b=Math.min(.1,Math.max(.001,m)),k=[];for(let[p,[x,w]]of Object.entries(In)){let T=Math.max(1,Math.floor(x/y)),C=Math.min(l.length-1,Math.max(T,Math.ceil(w/y))),R=0;for(let P=T;P<=C;P++)R+=l[P];let S=C>=T?R/((C-T+1)*255):0;k.push(S),e[p]=Math.max(S,e[p]*Math.exp(-b/9),.06);let M=S<.02?0:Dn((S/e[p]-.25)/.75)**1.4;o[p]+=(M-o[p])*(1-Math.exp(-b*(M>o[p]?26:7))),o[p]<.002&&(o[p]=0)}o.level=o.bass*.5+o.mid*.3+o.treble*.2;let[h]=k;return f(k,b)&&d++,a+=b,h>.08&&h>n&&h>i*1.22+.015&&a>.22?(o.beat=1,a=0,s++):o.beat=o.beat*Math.exp(-b*7)<.004?0:o.beat*Math.exp(-b*7),n=h,i+=(h-i)*(1-Math.exp(-b*5)),o}}}var Ao=new WeakMap,ot=null;function _e(){let e=globalThis.AudioContext||globalThis.webkitAudioContext;if(!e)throw new Error("Web Audio is unavailable in this browser.");return(!ot||ot.state==="closed")&&(ot=new e),ot}function Po(e){let o=typeof e=="string"?document.querySelector(e):e;if(!o)throw new TypeError("connectAudio() could not find that audio source.");let i=zn(),n,a=()=>{},s=null;if(typeof AnalyserNode<"u"&&o instanceof AnalyserNode)n=o;else{let m=typeof HTMLMediaElement<"u"&&o instanceof HTMLMediaElement,b=typeof MediaStream<"u"&&o instanceof MediaStream,k=typeof AudioNode<"u"&&o instanceof AudioNode;if(!m&&!b&&!k)throw new TypeError("connectAudio() needs an audio or video element, a MediaStream, an AudioNode or an AnalyserNode.");let h=o;m?(s=o,h=Ao.get(o),h||(h=_e().createMediaElementSource(o),h.connect(h.context.destination),Ao.set(o,h))):b&&(h=_e().createMediaStreamSource(o)),n=h.context.createAnalyser(),n.fftSize=2048,n.smoothingTimeConstant=.55,h.connect(n),a=()=>{try{h.disconnect(n)}catch{}}}let f=n.context,l=()=>{f.state==="suspended"&&f.resume?.().catch(()=>{})};s?.addEventListener("play",l),l();let y=new Uint8Array(n.frequencyBinCount);return{read(m){return n.getByteFrequencyData(y),i.update(y,f.sampleRate/n.fftSize,m)},get beats(){return i.beats},get moments(){return i.moments},destroy(){s?.removeEventListener("play",l),a()}}}var Bo=Object.freeze(["tug","center","fade"]),Lo={colors:["random"],every:[3,10],beats:0,moments:!1,style:"tug",order:"sequence",duration:800},De=1/3,No=e=>Array.isArray(e)?e[0]+Math.random()*(e[1]-e[0]):e,nt=(e,o,i)=>Math.min(i,Math.max(o,e)),jn=e=>e*e*(3-2*e),_o=e=>`#${e.map(o=>Math.round(nt(o,0,1)*255).toString(16).padStart(2,"0")).join("")}`,Vn=e=>[1,3,5].map(o=>parseInt(e.slice(o,o+2),16)/255),Oo=(e,o,i)=>_o(Vn(e).map(n=>n+(o-n)*i));function Ut(e,o,i){let n=o*Math.min(i,1-i),a=s=>{let d=(s+e*12)%12;return i-n*Math.max(-1,Math.min(d-3,9-d,1))};return _o([a(0),a(8),a(4)])}function $n(e,o){if(e==="random"){let n=(o.value+.22+Math.random()*.56)%1;return o.value=n,{custom:!0,colors:[Ut(n,.7,.08),Ut((n+Math.random()*.1)%1,.85,.48),Ut((n+.08+Math.random()*.12)%1,.95,.8)]}}if(typeof e=="string"&&!e.startsWith("#"))return{custom:Z[e].custom,colors:[...Z[e].colors]};let i=[e].flat();return{custom:!0,colors:i.length===1?[Oo(i[0],0,.88),i[0],Oo(i[0],1,.65)]:[...i]}}var Fo=(e,o)=>e.custom===o.custom&&(!e.custom||e.colors.join()===o.colors.join());function Io(e,o,i){let n={...Lo,...e===!0?{}:e},a=n.style==="tug",s={value:Math.random()};e.beats&&e.every===void 0&&(n.every=Lo.every);let d=n.colors.length===1&&n.colors[0]!=="random"?[null,...n.colors]:n.colors,f=0,l=B=>d[B]===null?o:$n(d[B],s);function y(B){if(n.order==="shuffle"){let j=d.map((U,ne)=>ne).filter(U=>U!==f);f=j.length?j[Math.floor(Math.random()*j.length)]:f}else f=(f+1)%d.length;for(let j=0;j<d.length;j++){let U=l(f);if(!Fo(U,B))return U;f=(f+1)%d.length}return l(f)}let m=[i||(d[0]==="random"?o:l(0)),null];m[1]=i&&d[0]!==null&&!Fo(l(0),i)?l(0):y(m[0]);let b=-1,k=0,h=0,p=0,x=0,w=0,T=0,C=!1,R=Math.random()*6.28,S=0,M=De,P=0,L=0,D=0,O=null,I=null,z=0,W=!1;function $(){P=0,L=Math.max(De,No(n.every)||1/0),D=Math.round(No(n.beats))}$();function H(B,{beats:j,moments:U,listening:ne}){return(O===null||j<O)&&(O=j),(I===null||U<I)&&(I=U),P+=B,M+=B,!(n.moments&&U>I||(D&&ne?j-O>=D:P>=L))||M<De||C||h?!1:(O=j,I=U,M=0,$(),!0)}function V(B,{bass:j,treble:U,listening:ne}){let Y=Math.max(.15,n.duration/1e3);if(h){if(b=nt(b+h*B*2/Y,-1,1),k=0,b!==h)return;let A=h>0?1:0;if(h=0,x=A===p?x+1:1,p=A,z===2){W=!0;return}m[1-A]=z?o:y(m[A]),R=Math.random()*6.28,z&&(z=2,h=A?-1:1);return}let se;if(ne&&(j||U)){let A=j-U;w+=(A-w)*Math.min(1,B/3),se=nt((A-w)*2.2,-.8,.8)}else se=.34*Math.sin(S*2.3)+.26*Math.sin(S*3.7+1.3)+.16*Math.sin(S*.9+4);k+=((se-b)*34-k*8)*B,b=nt(b+k*B,-.99,.99)}return{get done(){return W},get sides(){return m},get main(){return m[a?b>0?1:0:T>.5?1:0]},get front(){return a?[3,b,S,R]:[n.style==="center"?2:1,n.style==="center"?T:jn(T),S,R]},end(B){o=B,z||(z=1),a&&!h&&(h=b>0?1:-1)},advance(B,j){if(W)return;S+=B;let U=!z&&H(B,j);if(a){U&&(h=b>0?1:-1,x>=2&&(h>0?1:0)===p&&(h=-h)),V(B,j);return}if(U&&(C=!0),z===1&&!C&&(m[1]=o,C=!0,z=2),!!C&&(T=n.duration?Math.min(1,T+B*1e3/n.duration):1,!(T<1))){if(C=!1,T=0,m[0]=m[1],z===2){W=!0;return}m[1]=y(m[0])}}}}var Gn=/^data:video\/|\.(mp4|m4v|webm|ogv|mov)([?#]|$)/i,Uo=["background-color","background-image","background-size","background-position","background-repeat","background-origin","background-clip","background-blend-mode"],Do=["cover","contain","fill"],qn=e=>e instanceof HTMLImageElement||e instanceof HTMLVideoElement||e instanceof HTMLCanvasElement;function Vt(e){if(e==null||e==="")return null;if(e==="target"||e==="none")return{kind:e};if(qn(e))return{kind:"element",source:e,fit:"cover",position:"center"};if(typeof e=="object"){let i=Vt(e.source);if(!i||i.kind==="target"||i.kind==="none")throw new TypeError("A background object needs a source: a file address, a CSS background, or an image, video or canvas element.");if(e.fit!==void 0&&!Do.includes(e.fit))throw new RangeError(`Unknown fit "${e.fit}". Choose ${Do.join(", ")}.`);return i.kind==="css"?i:{...i,fit:e.fit||"cover",position:String(e.position??"center")}}let o=String(e).trim();return CSS.supports("background",o)?{kind:"css",css:o}:{kind:"file",source:o,fit:"cover",position:"center"}}function at(e){let o=n=>{let a=getComputedStyle(n);return Object.fromEntries(Uo.map(s=>[s,a.getPropertyValue(s)]))},i=o(e);return e===document.body&&Ue(i)?o(document.documentElement):i}var Hn=e=>e==="transparent"||/^rgba\(.*, 0\)$/.test(e),Ue=e=>e["background-image"]==="none"&&Hn(e["background-color"]);function Wn(e){let o={left:[0,null],right:[1,null],top:[null,0],bottom:[null,1]},i=[null,null];for(let n of e.toLowerCase().split(/\s+/))if(o[n])o[n].forEach((a,s)=>{a!==null&&(i[s]=a)});else{let a=i[0]===null?0:1;i[a]=n.endsWith("%")?Math.min(1,Math.max(0,parseFloat(n)/100))||0:.5}return i.map(n=>n??.5)}function zt(e,o,i,n,a,s){if(e==="fill")return[0,0,a,s];let d=Math[e==="contain"?"min":"max"](a/i,s/n),[f,l]=Wn(o);return[(a-i*d)*f,(s-n*d)*l,i*d,n*d]}function jt(e){return new Promise((o,i)=>{let n=new Image;n.crossOrigin="anonymous",n.onload=()=>o(n),n.onerror=()=>i(new Error(`${String(e).slice(0,80)} could not be read`)),n.src=e})}async function Xn(e){if(e.startsWith("data:"))return e;let o=await fetch(e);if(!o.ok)throw new Error(`${e} answered ${o.status}`);let i=await o.blob();return new Promise((n,a)=>{let s=new FileReader;s.onload=()=>n(s.result),s.onerror=()=>a(s.error),s.readAsDataURL(i)})}async function Yn(e,o,i,n,a,s){let d=e["background-image"];for(let[x,,w]of d.matchAll(/url\((["']?)(.*?)\1\)/g))s.has(w)||s.set(w,await Xn(w)),d=d.replace(x,`url("${s.get(w)}")`);let f=document.createElement("canvas");f.width=n,f.height=a;let l=f.getContext("2d"),y=document.createElement("div");for(let x of Uo)y.style.setProperty(x,x==="background-image"?d:e[x]);y.style.width=`${o}px`,y.style.height=`${i}px`;let m=new XMLSerializer().serializeToString(y),b=`<svg xmlns="http://www.w3.org/2000/svg" width="${n}" height="${a}" viewBox="0 0 ${o} ${i}"><foreignObject width="100%" height="100%">${m}</foreignObject></svg>`;l.drawImage(await jt(`data:image/svg+xml,${encodeURIComponent(b)}`),0,0,n,a);try{return l.getImageData(0,0,1,1),f}catch{}if(/gradient\(/.test(d))throw new Error("this browser cannot read a CSS gradient");let k=document.createElement("canvas");k.width=n,k.height=a;let h=k.getContext("2d");h.fillStyle=e["background-color"],h.fillRect(0,0,n,a);let[p]=[...d.matchAll(/url\("(.*?)"\)/g)];if(p){let x=await jt(p[1]);h.drawImage(x,...zt(e["background-size"].startsWith("contain")?"contain":"cover",e["background-position"].split(",")[0],x.naturalWidth,x.naturalHeight,n,a))}return k}function zo({gl:e,target:o,warn:i,redraw:n}){let a=null,s=null,d=null,f=null,l=null,y=-1,m=0,b=!1,k=0,h="",p=new Map;function x(M){l??(l=e.createTexture()),e.bindTexture(e.TEXTURE_2D,l),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!0),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);try{e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,M)}finally{e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1)}for(let[P,L]of[[e.TEXTURE_MIN_FILTER,e.LINEAR],[e.TEXTURE_MAG_FILTER,e.LINEAR],[e.TEXTURE_WRAP_S,e.MIRRORED_REPEAT],[e.TEXTURE_WRAP_T,e.MIRRORED_REPEAT]])e.texParameteri(e.TEXTURE_2D,P,L);e.bindTexture(e.TEXTURE_2D,null)}function w(M){b=!0,d=null,T(),i(`the background could not be used: ${M.message}. A file from another website needs that site's permission (CORS). The layers carry on without it`),n()}function T(){f?.ours&&(f.element.pause(),f.element.removeAttribute("src"),f.element.load()),f=null}function C(M,P){let L=document.createElement("video");Object.assign(L,{muted:!0,defaultMuted:!0,loop:!0,playsInline:!0,crossOrigin:"anonymous",preload:"auto"});let D=m;L.addEventListener("loadeddata",()=>{D===m&&n()}),L.addEventListener("error",()=>{D===m&&w(new Error(`${String(M).slice(0,80)} could not be read`))}),L.src=M,f={element:L,ours:!0,...P},R&&L.play().catch(()=>{})}let R=!0;async function S(M){let P=++m,L=s;try{let D=null;if(L.style)D=Ue(L.style)?null:await Yn(L.style,M.cssWidth,M.cssHeight,M.width,M.height,p);else{let O=L.source;if(typeof O=="string")try{O=p.get(O)||await jt(O),p.set(L.source,O)}catch{if(P!==m)return;C(L.source,L);return}else(!O.complete||!O.naturalWidth)&&await O.decode();D=document.createElement("canvas"),D.width=M.width,D.height=M.height;let I=D.getContext("2d");I.drawImage(O,...zt(L.fit,L.position,O.naturalWidth,O.naturalHeight,M.width,M.height)),I.getImageData(0,0,1,1)}if(P!==m)return;d=D,y=-1,n()}catch(D){P===m&&w(D)}}return{get behind(){return b&&!!s?.style},get live(){return!!(f&&!b&&(f.element instanceof HTMLCanvasElement||!f.element.paused))},show(M,P){let L=M&&(M.style?JSON.stringify(M.style):[M.source,M.fit,M.position]),D=M&&a&&(Array.isArray(L)&&Array.isArray(a)?L.every((z,W)=>z===a[W]):L===a),O=`${P.cssWidth} ${P.cssHeight} ${P.width} ${P.height}`;if(D){O!==h&&!f&&!b&&(h=O,clearTimeout(k),k=setTimeout(()=>S(P),120));return}if(m++,clearTimeout(k),T(),d=null,b=!1,y=-1,a=L,s=M,h=O,!M){p.clear();return}let{source:I}=M;I instanceof HTMLVideoElement||I instanceof HTMLCanvasElement?f={element:I,ours:!1,...M}:typeof I=="string"&&Gn.test(I)?C(I,M):S(P)},picture(M){if(b||!e)return null;if(f){let{element:P}=f,L=P instanceof HTMLVideoElement,D=L?P.videoWidth:P.width,O=L?P.videoHeight:P.height;if(!D||!O||L&&P.readyState<2)return null;try{(!L||y!==P.currentTime||!l)&&(x(P),y=L?P.currentTime:0)}catch(j){return queueMicrotask(()=>w(j)),null}let I=M.acquire(),{width:z,height:W}=e.canvas,[$,H,V,B]=zt(f.fit,f.position,D,O,z,W);return M.place({texture:l},[z/V,W/B,-$/V,1-(W-H)/B],I),I}return d?(y!==1&&(x(d),y=1),{texture:l,shared:!0}):null},play(){R=!0,f?.ours&&f.element.play().catch(()=>{})},pause(){R=!1,f?.ours&&f.element.pause()},forget(){l=null,y=-1},destroy(){m++,clearTimeout(k),T(),l&&e.deleteTexture(l),l=d=null,p.clear()}}}var Kn="http://www.w3.org/2000/svg",jo=60,Jn=2,Qn=3,Zn=1,ea=12,Vo=()=>CSS.supports("backdrop-filter","url(#a)")&&!!navigator.userAgentData?.brands?.some(({brand:e})=>/Chromium/.test(e));function ta(e){let o=0,i=null,n=!1,a=0,s=!1,d=0,f=l=>{i=l,a=0};return{get level(){return o},restart(){i=null,n=!1},frame(l){if(o===2)return;if(i===null){f(l);return}let y=(l-i)/1e3;if(!n){y>Zn&&(n=!0,f(l));return}a++;let m=a/y,b=y>=1&&m<ea;if(!(y<Qn&&!b)){if(f(l),m>=jo-Jn){s=!0,d=0;return}s&&!b&&++d<2||(o++,i=null,n=s=!1,d=0,e(o,m))}}}}function oa(e,o,i){let n=new DataView(new ArrayBuffer(54));return n.setUint16(0,16973),n.setUint32(2,54+e.length,!0),n.setUint32(10,54,!0),n.setUint32(14,40,!0),n.setInt32(18,o,!0),n.setInt32(22,i,!0),n.setUint16(26,1,!0),n.setUint16(28,32,!0),n.setUint32(34,e.length,!0),new Blob([n.buffer,e],{type:"image/bmp"})}var na=0;function $o({gl:e,host:o,fixed:i,warn:n}){let a=null,s=null,d=null,f=!1,l=0,y=null,m=ta((w,T)=>{let C=`averaged ${T.toFixed(0)} fps, target ${jo}`;n(w===1?`performance reduced: the map that bends the page dropped from a quarter to an eighth of the window (${C})`:`performance reduced: bending the page is off, because it was still too slow (${C}). Everything else carries on`),w===2&&h()}),b=(w,T)=>{let C=document.createElementNS(Kn,w);for(let[R,S]of Object.entries(T))C.setAttribute(R,S);return C};function k(){let w=`grand-backgrounds-bend-${++na}`,T=b("svg",{width:0,height:0,"aria-hidden":"true"});T.style.cssText="position:absolute;width:0;height:0;pointer-events:none";let C=b("filter",{id:w,x:0,y:0,width:"100%",height:"100%","color-interpolation-filters":"sRGB"}),R=b("feImage",{x:0,y:0,preserveAspectRatio:"none",result:"map"}),S=b("feDisplacementMap",{in:"SourceGraphic",in2:"map",xChannelSelector:"R",yChannelSelector:"G",scale:0});C.append(R,S),T.append(C);let M=document.createElement("div");M.setAttribute("aria-hidden","true"),M.dataset.grandBackgrounds="bend",M.style.cssText=`position:${i?"fixed":"absolute"};inset:0;pointer-events:none;z-index:2147482999;opacity:0;backdrop-filter:url(#${w})`,o.append(T,M),a={svg:T,image:R,move:S,glass:M}}function h(){l++,f=!1,a&&(a.svg.remove(),a.glass.remove(),a=null),y&&URL.revokeObjectURL(y),y=null}function p(w,T){s?.width===w&&s.height===T||(s&&(e.deleteFramebuffer(s.framebuffer),e.deleteTexture(s.texture)),s={texture:e.createTexture(),framebuffer:e.createFramebuffer(),width:w,height:T},e.bindTexture(e.TEXTURE_2D,s.texture),e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,w,T,0,e.RGBA,e.UNSIGNED_BYTE,null),e.bindFramebuffer(e.FRAMEBUFFER,s.framebuffer),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,s.texture,0),e.bindTexture(e.TEXTURE_2D,null))}async function x(w,T,C,R,S){let M=URL.createObjectURL(oa(w,T,C)),P=new Image;P.src=M;try{await P.decode()}catch{}if(R!==l||!a){URL.revokeObjectURL(M);return}a.image.setAttribute("width",S.cssWidth),a.image.setAttribute("height",S.cssHeight),a.image.setAttribute("href",M),a.glass.style.opacity="1";let L=y;y=M,f=!1,L&&setTimeout(()=>URL.revokeObjectURL(L),200)}return{get active(){return m.level<2},get level(){return m.level},guard:m,capture(w,T,C,R){if(m.level===2||(a||k(),a.move.setAttribute("scale",(2*Ke*R.cssHeight*C).toFixed(2)),f))return;f=!0;let S=l,M=m.level?8:4,P=globalThis.devicePixelRatio||1,L=Math.max(8,Math.round(R.cssWidth*P/M)),D=Math.max(8,Math.round(R.cssHeight*P/M));p(L,D),w.map(T,s,L,D),e.bindFramebuffer(e.FRAMEBUFFER,s.framebuffer),d??(d=e.createBuffer()),e.bindBuffer(e.PIXEL_PACK_BUFFER,d),e.bufferData(e.PIXEL_PACK_BUFFER,L*D*4,e.STREAM_READ),e.readPixels(0,0,L,D,e.RGBA,e.UNSIGNED_BYTE,0),e.bindBuffer(e.PIXEL_PACK_BUFFER,null),e.bindFramebuffer(e.FRAMEBUFFER,null);let O=e.fenceSync(e.SYNC_GPU_COMMANDS_COMPLETE,0);e.flush();let I=()=>{if(S!==l||e.isContextLost()){S===l&&(f=!1);return}if(e.clientWaitSync(O,0,0)===e.TIMEOUT_EXPIRED){requestAnimationFrame(I);return}e.deleteSync(O);let z=new Uint8Array(L*D*4);e.bindBuffer(e.PIXEL_PACK_BUFFER,d),e.getBufferSubData(e.PIXEL_PACK_BUFFER,0,z),e.bindBuffer(e.PIXEL_PACK_BUFFER,null),x(z,L,D,S,R)};requestAnimationFrame(I)},forget(){l++,f=!1,s=d=null},destroy(){h(),!e.isContextLost()&&(s&&(e.deleteFramebuffer(s.framebuffer),e.deleteTexture(s.texture)),d&&e.deleteBuffer(d),s=d=null)}}}var aa=Object.freeze({transparency:{label:"Transparency",help:"0 is solid and 100 is invisible."},morph:{label:"Morph",help:"How strongly this layer bends what is beneath it. 0 bends nothing. It works with every blend."},speed:{label:"Speed",help:"0 holds a still frame, 50 is the normal pace and 100 is the fastest."},scale:{label:"Scale",help:"Size of the pattern. 50 is the normal size; bigger numbers make it bigger."},density:{label:"Density",help:"How many ribbons, rings, stars or cells there are. 50 is normal."},distortion:{label:"Distortion",help:"How strongly the pattern itself bends. 0 keeps the clean geometry and 50 is normal."},brightness:{label:"Brightness",help:"0 is black and 50 is normal."},contrast:{label:"Contrast",help:"0 is flat grey and 50 is normal."},pointer:{label:"Pointer",help:"How strongly the pointer disturbs the picture. 0 turns this off, which is the default."}}),ra=Object.freeze({bass:"Bass",mid:"Mids",treble:"Treble"}),rt=e=>typeof e=="string"&&/^#[0-9a-f]{6}$/i.test(e),Go=Object.freeze({min:2,max:8}),Gt=32,Ht=6,qo=Object.freeze(["off","light","steady","heavy"]),Ho=Object.freeze(["none","warm","cool","rainbow","mono"]),Wt=Object.freeze(["none","bass","mid","treble","level","beat"]),Xt=Object.freeze(["auto","none","target","provided","page"]),Yt=Object.freeze(["behind","above"]),st=Object.freeze(["rainstorm","snowstorm","lightning"]),Wo={blend:Nt,transition:[...Ot,"never"],morphType:Xt,pulse:Wt,order:["sequence","shuffle"]},ze=Object.freeze(["every","beats","moments"]),qt={true:!0,1:!0,false:!1,0:!1};var it=(e,o,i)=>Math.min(i,Math.max(o,e)),ue=e=>e!=null&&e!=="",je=(e,o)=>ue(e)&&Number.isFinite(Number(e))?it(Number(e),0,100):o;function ia(e=0){let{slug:o,defaults:i}=Ye(e);return{...Xe,palette:"original",colors:[...Z.original.colors],storm:i.storm||Xe.storm,lightning:o!=="snowstorm"}}function Xo(e,o){let i=(Array.isArray(e)?e:[e]).map(Number);if(!i.length||i.length>2||!i.every(Number.isFinite))return;let n=i.map(a=>Math.max(o,a)).sort((a,s)=>a-s);return n.length===1?n[0]:n}function sa(e,o){if(e==="random"||String(e)in qt)return e==="random"||qt[e];let i=s=>{if(!o)throw new RangeError(`colorCycle: ${s}`)},n=Array.isArray(e)?{colors:e}:e,a={};if(typeof n!="object"){i('use true, a list of colours or an object such as { every: 5, style: "tug" }.');return}if(ue(n.colors)){let s=l=>l==="random"||l!=="custom"&&Object.hasOwn(Z,l)||rt(l)||Array.isArray(l)&&l.length>=1&&l.length<=Gt&&l.every(rt),d=Array.isArray(n.colors)?n.colors:[n.colors],f=d.filter(s).slice(0,Gt);f.length<d.length&&i(`colors holds palette names (${Object.keys(Z).join(", ")}), "random", #RRGGBB colours, or lists of those colours.`),f.length&&(a.colors=f.map(l=>Array.isArray(l)?l.map(y=>y.toLowerCase()):rt(l)?l.toLowerCase():l))}for(let[s,d]of[["every",De],["beats",1]])if(ue(n[s])&&Number(n[s])!==0){let f=Xo(n[s],d);f!==void 0&&(a[s]=f)}ue(n.moments)&&(a.moments=!!n.moments);for(let[s,d]of[["style",Bo],["order",Wo.order]])ue(n[s])&&(d.includes(n[s])?a[s]=n[s]:i(`unknown ${s} "${n[s]}". Choose ${d.join(", ")}.`));return ue(n.duration)&&Number.isFinite(Number(n.duration))&&(a.duration=it(Number(n.duration),0,6e4)),Object.keys(a).length?a:!0}function Te(e={}){let o={};for(let[i,n]of[["every",1],["beats",1]])if(e[i]===null)o[i]=null;else if(e[i]!==void 0){let a=Number(e[i])===0||e[i]===!1?0:Xo(e[i],n);a!==void 0&&(o[i]=a)}return e.moments===null?o.moments=null:e.moments!==void 0&&(o.moments=!!e.moments),o}function Ee(e={},{lenient:o=!1}={}){let i={},n=(a,s)=>{if(e[a]===null)i[a]=null;else if(ue(e[a])){let d=s(e[a]);d!==void 0&&(i[a]=d)}};for(let a of[...Object.keys(aa),...Object.keys(ra)])n(a,s=>je(s,void 0));for(let[a,s]of Object.entries(Wo))n(a,d=>{if(s.includes(d))return d;if(a==="pulse"&&d===!1)return"none";if(!o)throw new RangeError(`Unknown ${a} "${d}". Choose ${s.filter(f=>f!=="auto").join(", ")}.`)});n("transitionDuration",a=>Number.isFinite(Number(a))?it(Number(a),0,6e4):void 0),n("palette",a=>a==="custom"||Object.hasOwn(Z,a)?a:void 0),n("colors",a=>Array.isArray(a)&&a.length>=1&&a.length<=Gt&&a.every(rt)?a.map(s=>s.toLowerCase()):void 0),n("tint",a=>Ho.includes(a)?a:void 0);for(let a of["galaxyMin","galaxyMax"])n(a,s=>Number.isFinite(Number(s))?it(Math.round(Number(s)),Go.min,Go.max):void 0);n("colorCycle",a=>sa(a,o)),n("storm",a=>qo.includes(a)?a:void 0);for(let a of["lightning","vary","hidden"])n(a,s=>qt[String(s)]);return n("effects",a=>{let s=(Array.isArray(a)?a:[a]).filter(d=>{let f=de.some(({slug:l})=>l===d);if(!f&&!o)throw new RangeError(`Unknown effect "${d}" in effects.`);return f});return s.length?s:void 0}),i}var Yo=Object.fromEntries([...Object.keys(Xe),"palette","colors",...ze].filter(e=>e!=="hidden").map(e=>[`default${e[0].toUpperCase()}${e.slice(1)}`,e]));function Ko(e,o){let i={};for(let[n,a]of Object.entries(Yo))e[n]!==void 0&&(i[a]=e[n]);return{settings:Ee(i,o),triggers:Te(i)}}var Jo=e=>Object.fromEntries(Object.entries(Yo).filter(([,o])=>e[o]!==void 0).map(([o,i])=>[o,e[i]])),Qo=e=>typeof e=="string"&&e.trim()&&e.length<=64||Number.isFinite(e)?e:void 0;function lt(e,o){let i={...e};for(let[n,a]of Object.entries(o))a===null?delete i[n]:i[n]=a;return o.colors&&!o.palette&&(i.palette="custom"),o.palette&&o.palette!=="custom"&&delete i.colors,(o.palette||o.colors||o.colorCycle)&&o.tint===void 0&&delete i.tint,i}function Kt(e,o={},i={}){let n=ia(e),a={...n,...o,...i},{morph:s,morphType:d}={...o,...i};a.morphType=d??(s>0?"auto":"none"),a.morph=s??(a.morphType==="none"?0:50);let f=i.palette?i.colors:i.colors||o.colors;return a.colors=[...a.palette==="custom"?f||o.colors||n.colors:Z[a.palette].colors],a.galaxyMin>a.galaxyMax&&([a.galaxyMin,a.galaxyMax]=[a.galaxyMax,a.galaxyMin]),a}function $t(e,o,i,n){let a=(n-i)/(i-o),s=e/100;return Math.abs(a-1)<.001?o+(n-o)*s:o+(i-o)*(a**(2*s)-1)/(a-1)}function Jt(e,o){let i=Ye(e).defaults;return{speed:$t(o.speed,0,3.5,30),zoom:i.zoom*2.5**((50-o.scale)/50),density:$t(o.density,.4,i.density,Math.max(4,i.density*1.6)),distortion:$t(o.distortion,0,i.distortion,Math.max(2.5,i.distortion*1.5)),brightness:o.brightness/50*(i.brightness||1),contrast:o.contrast/50*(i.contrast||1),influence:o.pointer/100*3,felt:[o.bass,o.mid,o.treble,o.bass].map(n=>n/50),reactivity:(o.bass+o.mid+o.treble)/150,range:Ho.indexOf(o.tint),palette:o.palette,colors:o.colors,galaxyMin:o.galaxyMin,galaxyMax:o.galaxyMax,storm:o.storm,lightning:o.lightning}}function Zo(e,o=Math.random){let i=Object.keys(Z),n=(a,s)=>Math.round(a+o()*(s-a));return{palette:i[Math.floor(o()*i.length)],speed:n(48,53),scale:n(38,62),density:n(40,60),distortion:n(35,60),brightness:n(45,55),contrast:n(45,55),pointer:0,...st.includes(Ye(e).slug)?{storm:qo[1+Math.floor(o()*3)]}:{}}}var en="1.1.0",Da=`https://cdn.jsdelivr.net/gh/travisjmac/grand-backgrounds-js@v${en}/`;var Ua=["starfield",...st,"falling-leaves","cherry-blossoms","fireflies","fog","bubbles","confetti","hearts"];var ct={off:0,light:.3,steady:.62,heavy:1},ee=(e,o)=>e+Math.random()*(o-e);function tn(e,o){if(!st.includes(e))return null;let i=ee(0,100),n=ee(1.2,2.6),a=99,s=1,d=.5,f=0,l=ct[o.storm],y=0;return{style:e,get amount(){return l},get uniform(){return[l,y,s,d]},get pace(){return e==="lightning"?1:.62+.62*l},settle(m){l=ct[m.storm]},strike(){return s=Math.floor(ee(1,900)),d=Math.random(),a=0,y=1,d},advance(m,b,k,h){i+=m,a+=m;let p=1+.2*Math.sin(i*.43)+.14*Math.sin(i*1.07+1.3),x=ct[b.storm]*p*(1+.45*k.level*b.reactivity);l+=(Math.min(1.25,x)-l)*(1-Math.exp(-m/1.1)),y=Math.exp(-a*9)+(a>.17?.75*Math.exp(-(a-.17)*4.2):0),y<.004&&(y=0);let w=h!==f;return f=h,!b.lightning||(n-=m*(e==="lightning"?1.6:.5+ct[b.storm]*.7),n>0&&!w||a<1.2)?null:(n=ee(5,15),this.strike())}}}function Qt(e,o,i){let n=Math.round(o*e.sampleRate),a=Math.round(.25*e.sampleRate),s=e.createBuffer(2,n,e.sampleRate);for(let d=0;d<2;d++){let f=new Float32Array(n+a),l=s.getChannelData(d),y=0,m=0;for(let b=0;b<f.length;b++)y=y*i+(Math.random()*2-1)*(1-i),f[b]=y,m=Math.max(m,Math.abs(y));for(let b=0;b<n;b++){let k=Math.min(1,b/a);l[b]=(f[b]*Math.sqrt(k)+(b<a?f[n+b]*Math.sqrt(1-k):0))/m}}return s}function la(e,o,i){let n=e.sampleRate,a=e.createBuffer(2,Math.round(o*n),n);for(let s=0;s<o*i;s++){let d=Math.floor(Math.random()*a.length),f=ee(1400,5200),l=ee(.1,1)**2.4,y=ee(90,420),m=Math.random();for(let b=0;b<2;b++){let k=a.getChannelData(b),h=l*Math.sqrt(b?m:1-m);for(let p=0;p<n*.03;p++){let x=p/n;k[(d+p)%a.length]+=h*Math.exp(-x*y)*(Math.sin(x*f*6.2832)*.6+(Math.random()-.5)*.9)*Math.min(1,p/12)}}}return a}function ca(e,o){let i=e.sampleRate,n=ee(5,8),a=e.createBuffer(2,Math.round(n*i),i),s=Array.from({length:9},(f,l)=>({at:l?ee(.05,n*.55):0,size:l?ee(.25,.8):1,fade:ee(1.1,3.2)})),d=Array.from({length:5},()=>ee(0,.2));for(let f=0;f<2;f++){let l=a.getChannelData(f),y=0,m=0,b=0;for(let k=0;k<l.length;k++){let h=k/i,p=Math.random()*2-1;y+=(p-y)*(.05-.032*o),m+=(y-m)*.03;let x=0,w=0;for(let C of s)h>=C.at&&(x+=C.size*Math.min(1,(h-C.at)*24)*Math.exp(-(h-C.at)*C.fade));if(h<.8)for(let C of d)h>=C&&(w+=Math.exp(-(h-C)*26));let T=Math.min(1,(n-h)*.8);l[k]=(m*9*x+y*1.4*x*(1-o)+p*w*.17*(1-o)**2)*T,b=Math.max(b,Math.abs(l[k]))}for(let k=0;k<l.length;k++)l[k]/=b}return a}function on(e,o=e.destination){let i=e.createGain(),n=e.createDynamicsCompressor();n.threshold.value=-8,n.ratio.value=14,n.attack.value=.001,i.gain.value=0,n.connect(i).connect(o);let a=new Set;function s(p,...x){let w=e.createBufferSource(),T=e.createGain();T.gain.value=0,w.buffer=p,w.loop=!0;let C=w;for(let[R,S,M]of x){let P=e.createBiquadFilter();P.type=R,P.frequency.value=S,P.Q.value=M??.5,C=C.connect(P)}return C.connect(T).connect(n),w.start(),a.add(w),{level:T.gain,tone:C.frequency}}let d=Qt(e,5,.25),f=Qt(e,7,.97),l=s(la(e,6,70),["highpass",700]),y=s(d,["highpass",1100],["lowpass",8500]),m=s(Qt(e,6,.8),["lowpass",1300]),b=s(f,["bandpass",420,1.6]),k=s(f,["bandpass",760,7]),h=(p,x,w=.5)=>p.setTargetAtTime(x,e.currentTime,w);return{update(p,x,w=0){h(l.level,p>0?1.9*Math.sqrt(p)*(1-.35*Math.min(1,p)):0),h(y.level,.7*p**1.2),h(m.level,1.3*p**2.2),h(b.level,3.2*x**1.3*(.75+.35*w)),h(k.level,4*x**2*(.4+.5*w)),h(b.tone,330+260*x+130*w,.9),h(k.tone,560+340*x+240*w,.9)},thunder(p){let x=e.createBufferSource(),w=e.createGain();x.buffer=ca(e,p),w.gain.value=2.6-1.3*p,x.connect(w).connect(n),a.add(x),x.onended=()=>{a.delete(x),w.disconnect()},x.start(e.currentTime+.12+p*2.4)},setVolume(p,x=.4){h(i.gain,p*.5,x)},stop(){for(let p of a){p.onended=null;try{p.stop()}catch{}}a.clear(),i.disconnect(),n.disconnect()}}}var fa=["resolution","elapsedSeconds","pointerPosition","density","bend","patternScale","pointerInfluence","brightness","contrast","colorRange","firstColors","secondColors","recolored","colorFront","audio","audioFlow","weather","seeThrough"],da=["starfield","galaxies","aurora","caustics","circuit","embers-rising","truchet","magnetic-fields","ripple-glass","galaxy","frost","neon-city","rainstorm","snowstorm","falling-leaves","cherry-blossoms","fireflies","fog","bubbles","confetti","hearts"],nn="#070816",ua="2147483000",ma=300,an=e=>e[Math.floor(Math.random()*e.length)],Ve=(e,o,i)=>Math.min(i,Math.max(o,e)),rn=(e,o)=>e==null||e===""||!Number.isFinite(Number(e))?o:Number(e),te=e=>e!=null,pa=e=>e*e*(3-2*e),Zt=(e,o,i)=>e<o?Math.min(o,e+i):Math.max(o,e-i);function ha(e){if(e===void 0&&(e=document.body),typeof e=="string"){let o=document.querySelector(e);if(!o)throw new TypeError(`start() found no element for target "${e}".`);e=o}if(!(e instanceof HTMLElement))throw new TypeError("start() needs a target that exists: an HTML element, a canvas or a selector. Run it after the page body exists.");return e}function sn(e,o){if(e instanceof Element||e===null||typeof e!="object")throw new TypeError("start() takes one object: start({ target, background, groups: [{ backgrounds: [{ effect }] }] }).");let i=ha(e.target);function n(t){if(t===void 0)return o[0];let r=o.find(c=>c.slug===t);if(!r)throw new RangeError(`Unknown effect "${t}". Available here: ${o.map(c=>c.slug).join(", ")}.`);return r}function a(t,r){if(t.position!==void 0&&!Yt.includes(t.position))throw new RangeError(`Unknown position "${t.position}". Choose ${Yt.join(" or ")}.`);let c=Ko(t),u={...r.triggers,...c.triggers};return{background:"background"in t?t.background:r.background,backing:"background"in t?Vt(t.background):r.backing,position:t.position??r.position,clearDark:t.clearDark===void 0?r.clearDark:!!t.clearDark,quality:je(t.quality,r.quality),defaults:lt(r.defaults,c.settings),triggers:Object.fromEntries(Object.entries(u).filter(([,v])=>v!==null))}}let s=a(e,{background:void 0,backing:null,position:"behind",clearDark:!1,quality:100,defaults:{},triggers:{}}),d=new Set,f=t=>{d.has(t)||(d.add(t),console.warn(`Grand Backgrounds: ${t}.`))},l=i instanceof HTMLCanvasElement,y=i===document.body,m=l?i:document.createElement("canvas"),b=l?at(m):null,k=Object.fromEntries(["position","isolation","zIndex","pointerEvents","background","mixBlendMode"].map(t=>[t,i.style[t]]));l||(getComputedStyle(i).position==="static"&&(i.style.position="relative"),Object.assign(m.style,{position:y?"fixed":"absolute",inset:"0",width:"100%",height:"100%"}),m.setAttribute("aria-hidden","true"),i.prepend(m));let h=new AbortController,p=(t,r,c)=>t.addEventListener(r,c,{signal:h.signal}),x=matchMedia("(prefers-reduced-motion: reduce)"),w=x.matches,T=!1,C=!1,R=!1,S=0,M=0,P=0,L=[.5,.5],D=null,O=null,I=null,z=null,W=null,$=new Map,H=[],V=[],B=null,j=null,U={...Ie},ne=0,Y=null,se=.6,A=m.getContext("webgl2",{antialias:!1,alpha:!0,premultipliedAlpha:!0}),ae=()=>V.filter(t=>!t.leaving),me=()=>ae().filter(t=>!pe(t)),pe=t=>t.settings.hidden||t.group.hidden,ft=t=>pe(t)&&t.presence===0&&!t.leaving,le=t=>pe(t)||t.settings.morphType==="none"?0:t.settings.morph/100,ln=t=>le(t)>0||t.bend>0,ke=()=>V.findLast(t=>t.settings.morphType==="page"&&ln(t))||null;function he(){let{backing:t,position:r}=s,c=t&&t.kind!=="target"&&t.kind!=="none",u=me().findLast(v=>le(v)>0&&["target","provided"].includes(v.settings.morphType))?.settings.morphType;return u==="provided"&&!c&&f('morphType "provided" needs a picture, and no background was given. Only the layers beneath are bent'),r==="above"?((u||c||t?.kind==="target")&&f('a background is not drawn while position is "above", because it would cover the page. Only the layers are drawn'),null):t?.kind==="none"?null:u==="target"?"target":c?"provided":t?.kind==="target"||!t&&me().some(v=>le(v)>0&&v.settings.morphType==="auto")?"target":null}function dt(t=he()){let r=me()[0]?.settings.blend;return!r||t?null:s.backing?.kind==="none"||!s.backing&&!["screen","normal"].includes(r)?r:null}let cn=()=>!!(I?.behind&&he()),$e=()=>s.clearDark||s.position==="above"&&!dt()||cn();function Ge(){let t=m.getBoundingClientRect();return{cssWidth:Math.max(1,t.width),cssHeight:Math.max(1,t.height),width:m.width,height:m.height}}function ve(){let t=he(),r=dt(t),c=s.position==="above",{backing:u}=s,v=t==="provided"?u.kind==="css"?u.css:typeof u.source=="string"&&I?.behind?`url(${JSON.stringify(u.source)}) ${u.position} / ${u.fit==="fill"?"100% 100%":u.fit} no-repeat`:nn:null;if(m.style.background=v||(r||t==="target"||$e()||s.backing?.kind==="none"?"transparent":nn),m.style.mixBlendMode=!r||r==="normal"?l?k.mixBlendMode:"normal":r==="add"?"plus-lighter":r,m.style.zIndex=c?ua:l?k.zIndex:"-1",m.style.pointerEvents=c||!l?"none":k.pointerEvents,!l){let E=y&&Ue(fn(document.documentElement));i.style.isolation=r&&E?k.isolation:"isolate"}if(!(!I||!R))if(!t)I.show(null,Ge());else if(t==="target"){let E=b||at(i);Ue(E)&&f("the target has no CSS background of its own, so there is no picture beneath the layers"),I.show({style:E},Ge())}else I.show(u.kind==="css"?{style:dn(u.css)}:u,Ge())}let fn=t=>{let r=getComputedStyle(t);return{"background-image":r.backgroundImage,"background-color":r.backgroundColor}};function dn(t){let r=document.createElement("i");r.style.cssText="position:absolute;width:0;height:0;visibility:hidden",r.style.background=t,(l?document.body:i).append(r);try{return at(r)}finally{r.remove()}}let eo=(t,r)=>{let c=Jt(t.slug,r);return{style:t,engine:c,elapsed:0,flow:0,particles:null,weather:tn(t.slug,c)}},to=({palette:t,colors:r})=>({custom:t!=="original",colors:r});function qe(t){t?.particles&&(C||t.particles.destroy(),t.particles=null)}function ut(t){if(!R||C)return;if(t.style.layer){t.particles??(t.particles=t.style.layer(A,t.engine));return}if($.has(t.style.slug))return;let r=Bt(A,Ft,t.style.shader);$.set(t.style.slug,{program:r,uniforms:Object.fromEntries(fa.map(c=>[c,A.getUniformLocation(r,c)]))})}function mt(t,r,c,u){let{engine:v}=t;A.bindFramebuffer(A.FRAMEBUFFER,r?r.framebuffer:null);let E=[U.bass,U.mid,U.treble,U.beat].map((K,q)=>Math.min(1.5,K*v.felt[q]));if(t.style.layer){t.particles.draw({...v,seeThrough:c},L,E,u);return}let{program:N,uniforms:g}=$.get(t.style.slug);A.useProgram(N),A.uniform2f(g.resolution,m.width,m.height),A.uniform1f(g.elapsedSeconds,t.elapsed),A.uniform2f(g.pointerPosition,...L),A.uniform1f(g.density,v.density),A.uniform1f(g.bend,v.distortion),A.uniform1f(g.patternScale,v.zoom),A.uniform1f(g.pointerInfluence,v.influence),A.uniform1f(g.brightness,v.brightness),A.uniform1f(g.contrast,v.contrast),A.uniform1i(g.colorRange,v.range),A.uniform4f(g.audio,...E),A.uniform1f(g.audioFlow,t.flow),A.uniform4f(g.weather,...t.weather?t.weather.uniform:[0,0,1,0]),A.uniform1i(g.seeThrough,c?1:0);let[F,_=F]=u?u.sides:[to(v)];A.uniform3fv(g.firstColors,Lt(F.colors).flat()),A.uniform3fv(g.secondColors,Lt(_.colors).flat()),A.uniform2f(g.recolored,F.custom?1:0,_.custom?1:0),A.uniform4f(g.colorFront,...u?u.front:[0,0,0,0]),A.drawArrays(A.TRIANGLES,0,3)}function oo(t,r){let c=O.acquire();mt(t.picture,c,r,t.cycle);let{change:u}=t;if(!u)return c;let v=u.still;v||(v=O.acquire(),mt(u.from,v,r,t.cycle));let E=O.acquire();return O.join(v,c,u.type,pa(u.progress),P,E),u.still||O.release(v),O.release(c),E}function pt(t){let{pulse:r}=t.settings,c=r!=="none"&&He()?.15+.85*Math.min(1,U[r]):1;return Ve(t.presence*t.shown*c,0,1)}let no=t=>t.presence*t.bend,ht=(t,r)=>!r||(me()[0]||V[0])!==t,ao=t=>!t&&!$e()&&!dt(t)&&s.backing?.kind!=="none";function un(){let t=he(),r=$e(),c=ao(t),u=ke(),v=V.filter(g=>pt(g)>.002||no(g)>.002),E=t?I.picture(O):null,N=g=>{g&&!g.shared&&O.release(g)};if(v.length===1&&!E&&!r&&!v[0].change&&!u&&pt(v[0])>.998){mt(v[0].picture,null,ht(v[0],c),v[0].cycle);return}if(!v.length){E?O.copy(E,null):(A.bindFramebuffer(A.FRAMEBUFFER,null),A.clearColor(0,0,0,0),A.clear(A.COLOR_BUFFER_BIT)),N(E);return}v.forEach((g,F)=>{let _=oo(g,ht(g,c)),K=no(g);g===u&&z?.active&&(z.capture(O,_,K,Ge()),s.position==="behind"&&(K=0));let q=F<v.length-1?O.acquire():null;O.join(E,_,g.settings.blend,pt(g),P,q,{bend:E?K:0,clearDark:r}),O.release(_),N(E),E=q})}function Ce(){R&&!C&&!T&&un()}let He=()=>!!(B||j);function mn(){let t=({group:r,settings:{pulse:c,bass:u,mid:v,treble:E,colorCycle:N}})=>c!=="none"||u||v||E||Oe(r).beats||Oe(r).moments||N?.beats||N?.moments;ae().length&&!ae().some(t)&&f("music is connected, but no background responds to it yet. Try bass: 60, mid: 30, treble: 20 on one of them, or defaultBass, defaultMid and defaultTreble for all")}let Me=t=>t.leaving||pe(t)?0:1,pn=t=>!t.change&&!t.leaving&&t.presence===Me(t)&&t.shown===1-t.settings.transparency/100&&t.bend===le(t),hn=()=>He()||!!I?.live||V.some(t=>!ft(t)&&(t.settings.speed>0||t.cycle||!pn(t)))||ie().some(go);function ge(){cancelAnimationFrame(S),S=0,M=0,z?.guard.restart()}function re(){!S&&R&&!C&&!T&&!w&&!document.hidden&&hn()&&(S=requestAnimationFrame(bn))}function ro(t,r){let{weather:c,engine:u}=t,v=r*u.speed*(c?c.pace:1),E=c&&u.speed>0?c.advance(r,u,U,B?B.moments:0):null;E!==null&&Y?.thunder(E);let N=r*(U.bass*2.6*u.felt[0]+U.beat*1.8*u.felt[3]+U.level*.8*u.reactivity);t.elapsed+=v,t.flow+=N,t.particles?.advance(v+N*.35,u)}function ce(t){let{change:r}=t;r&&(qe(r.from),r.still&&O?.release(r.still),t.change=null)}function vt(t){ce(t),qe(t.picture);let r=t.group.layers;r.includes(t)&&r.splice(r.indexOf(t),1),be()}function vn(t){t.presence=Me(t),t.shown=1-t.settings.transparency/100,t.bend=le(t),t.picture.weather?.settle(t.picture.engine),t.settings.colorCycle||(t.cycle=null),t.leaving&&vt(t)}function gn(t){P+=t,B?U={...B.read(t)}:j&&(U={...U,...j});let r=t*1e3/ma;for(let c of[...V]){if(ft(c)){ce(c);continue}let{change:u}=c;if(ro(c.picture,t),u&&(u.from&&ro(u.from,t),u.progress+=t*1e3/u.duration,u.progress>=1&&ce(c)),c.cycle){let{bass:v,treble:E}=c.settings;c.cycle.advance(t,{bass:v?U.bass:0,treble:E?U.treble:0,beats:At(),moments:B?B.moments:0,listening:He()}),c.cycle.done&&(c.cycle=null)}c.presence=Zt(c.presence,Me(c),t*1e3/Math.max(1,c.fade)),c.shown=Zt(c.shown,1-c.settings.transparency/100,r),c.bend=Zt(c.bend,le(c),r),c.leaving&&c.presence<=0&&(vt(c),ve())}ke()||gt(),Y&&io(),O.size&&V.length<2&&!V[0]?.change&&!he()&&!$e()&&O.trim(),Rn(t)}function io(){let t=0,r=0;for(let{picture:c,change:u,presence:v}of V)for(let[E,N]of[[c,u&&!u.still?u.progress:1],[u?.from,u?1-u.progress:0]]){if(!E?.weather)continue;let{style:g,amount:F}=E.weather,_=F*N*v;g==="snowstorm"?r=Math.max(r,_):(t=Math.max(t,_),r=Math.max(r,.12*N*v+.3*_))}Y.update(t,r,Math.sin(P*.7)*.6+Math.sin(P*1.9)*.4)}let so=()=>{Y&&_e().resume().catch(()=>{})};function bn(t){S=0;let r=M?Math.min((t-M)/1e3,.05):0;M=t,ke()&&z?.guard.frame(t),gn(r),Ce(),re()}function yn(){if(!(z||!R||!ke())){if(l){f('morphType "page" needs an element as the target, not a canvas. Only the layers beneath are bent');return}if(!Vo()){f('this browser cannot bend the page itself, so morphType "page" bends only the layers beneath. Chrome and Edge can');return}z=$o({gl:A,host:i,fixed:y,warn:f})}}function gt(){z?.destroy(),z=null}function J(){if(w)for(let t of[...V])vn(t);ke()?yn():gt(),ve(),S||Ce(),re()}function Q(){if(T)throw new Error("This scene has been destroyed. Start a new one.")}function Se(t){if(Q(),t.leaving||!V.includes(t))throw new Error("This background has been removed from the scene.")}function We(t){if(t>Ht)throw new RangeError(`A scene can hold ${Ht} backgrounds, and this would make ${t}. Remove some first.`)}let X=t=>t.layers.filter(r=>!r.leaving),ie=()=>H.filter(t=>X(t).length),bt=t=>t.reduce((r,{backgrounds:c})=>r+c.length,0),Re=(t,r)=>te(t)&&te(r)&&String(t)===String(r),Ae=()=>ie().flatMap(t=>[t.name,...X(t).map(r=>r.id)]).filter(te).map(String),yt=0;function wt(){do yt++;while(Ae().includes(String(yt)));return yt}function Pe(t,r,c){if(te(r)){if(Qo(r)===void 0)throw new TypeError(`${t} has to be a short text or a number.`);if(c.has(String(r)))throw new RangeError(`The name "${r}" is used twice. Every group needs its own, and so does every id.`);c.add(String(r))}}function xt(t,r){if(!Array.isArray(t)||!t.length)throw new TypeError('A group needs a backgrounds list with at least one background in it, such as { backgrounds: [{ effect: "aurora" }] }.');for(let c of t){let{effect:u,id:v,...E}=c||{},N=["group","backgrounds",...ze].filter(g=>g in E);if(N.length)throw new TypeError(`${N.join(", ")} belongs to the group, not to a background inside it.`);Pe("id",v,r),n(u),Ee(E)}}function Tt(t,r=new Set){if(!Array.isArray(t))throw new TypeError('groups has to be a list, such as [{ backgrounds: [{ effect: "aurora" }] }].');for(let c of t){let{group:u,hidden:v,backgrounds:E,...N}=c||{},g=Object.keys(N).filter(F=>!ze.includes(F));if(g.length)throw new TypeError(`${g.join(", ")} belongs to a background. Put it inside the group: { backgrounds: [{ ${g[0]}: ... }] }.`);Pe("group",u,r),Te(N),xt(E,r)}}function be(){H=H.filter(t=>t.layers.length),V=H.flatMap(t=>t.layers)}function Et(t,r,c,u){let v=r.filter(u),E=c===void 0?null:v[Ve(Math.round(rn(c,v.length)),0,v.length)];r.splice(E?r.indexOf(E):r.length,0,t)}function ye(t){Q();let r=ie().find(c=>Re(c.name,t))||ae().find(c=>Re(c.id,t));if(!r)throw new RangeError(`There is no group named "${t}". The scene has ${ie().map(c=>`"${c.name}"`).join(", ")||"no groups"}.`);return r}let lo=t=>t.layers?X(t):[t];function co({effect:t,id:r,...c},u,v=!1){let E=n(t),N=lt({},Ee(c)),g=Kt(E.slug,s.defaults,N),F={id:r??void 0,group:u,picture:eo(E,g),own:N,settings:g,change:null,cycle:null,cycling:"",presence:1,shown:1-g.transparency/100,bend:0,fade:St(g)==="cut"?0:g.transitionDuration,leaving:!1};return ut(F.picture),F.presence=v&&!w&&R&&!document.hidden?0:Me(F),kt(F),F.bend=le(F),F.handle=En(F),F}function kt(t){let{colorCycle:r}=t.settings,c=JSON.stringify(r),u=to(t.settings);c!==t.cycling&&(t.cycling=c,r?t.cycle=Io(r,u,t.cycle?.main):t.cycle?.end(u))}let Ct=t=>Object.fromEntries(Object.entries(t).filter(([,r])=>r!==null)),fo=({group:t,hidden:r,...c})=>({name:t??wt(),named:te(t),own:Ct(Te(c)),hidden:!!r,timer:null,layers:[]});function Mt(t,r,c){let u=fo(t);return u.layers=t.backgrounds.map(v=>co(v,u,c)),Et(u,H,r,v=>X(v).length),be(),u}let fe=t=>Array.isArray(t)?t.map(fe):t&&typeof t=="object"?Object.fromEntries(Object.entries(t).map(([r,c])=>[r,fe(c)])):t,St=({transition:t})=>t!=="never"?t:s.defaults.transition&&s.defaults.transition!=="never"?s.defaults.transition:"morph";function we(t,{effect:r,...c},u=t.own){let v=t.picture.style,E=r===void 0?v:n(r),N=lt(u,Ee(c)),g=Kt(E.slug,s.defaults,N),F=St(g),_=g.transitionDuration;if(g.hidden!==t.settings.hidden&&(t.fade=F==="cut"?0:_),E===v)return t.own=N,t.settings=g,t.picture.engine=Jt(E.slug,g),kt(t),!1;let K=eo(E,g);ut(K);let q=F==="cut"||_===0||w||document.hidden||!R||C||ft(t),oe=!q&&t.change?oo(t,ht(t,ao(he()))):null;ce(t);let xo=t.picture;return t.picture=K,t.own=N,t.settings=g,kt(t),(q||oe)&&qe(xo),q||(t.change={from:oe?null:xo,still:oe,type:F,duration:_,progress:0}),!0}let Le=t=>e.onEffectChange?.(t.handle,G),uo=(t,{duration:r}={})=>r===void 0&&St(t.settings)==="cut"?0:Ve(rn(r,t.settings.transitionDuration),0,6e4);function wn(t,{group:r,hidden:c,backgrounds:u,...v}){let E=Te(v),N=Object.fromEntries(Object.entries(v).filter(([_])=>!ze.includes(_))),g=new Set(Ae());if(g.delete(String(t.name)),r!==void 0&&Pe("group",r,g),u!==void 0){for(let{id:_}of X(t))g.delete(String(_));xt(u,g),We(ae().length-X(t).length+u.length)}if(te(N.id))throw new RangeError("An id belongs to one background, so it cannot be set on a whole group.");n(N.effect),Ee(N),r!==void 0&&(t.named=r!==null,t.name=r??wt()),t.own=Ct({...t.own,...E});let F=u===void 0?[]:ho(t,u);if(Object.keys(N).length)for(let _ of X(t))we(_,N)&&!F.includes(_)&&F.push(_);te(c)&&Ne(t,!c),J(),F.forEach(Le)}function mo(t,r){let{id:c,...u}=r;if(c!==void 0){let E=new Set(Ae());E.delete(String(t.id)),Pe("id",c,E)}xt([{effect:t.picture.style.slug,...u}],new Set),c!==void 0&&(t.id=c??void 0);let v=we(t,u);J(),v&&Le(t)}function Ne(t,r,c){t.layers?t.hidden=!r:we(t,{hidden:r?null:!0});for(let u of lo(t))u.fade=uo(u,c);J()}function Rt(t,r){t.leaving=!0,t.fade=uo(t,r),(!R||C||document.hidden||t.presence===0)&&vt(t)}function po(t,r){for(let c of lo(t))Rt(c,r);J()}function ho(t,r){let c=X(t),u=[],v=r.map(({id:g})=>c.find(F=>Re(F.id,g))),E=c.filter(g=>!v.includes(g)),N=r.map((g,F)=>{let _=v[F]||E.shift(),{effect:K=o[0].slug,id:q,...oe}=g;return _?(_.id=q??void 0,we(_,{...oe,effect:K},{})&&u.push(_),_):co(g,t,!0)});t.layers=[...N,...t.layers.filter(g=>!N.includes(g))],be();for(let g of E)Rt(g);return u}function xn(t){Tt(t),We(bt(t));let r=ie(),c=[],u=t.map(({group:g})=>r.find(F=>F.named&&Re(F.name,g))),v=r.filter(g=>!u.includes(g)),E=t.map((g,F)=>{let _=u[F]||v.shift();return _?(_.own=Ct(Te(g)),_.hidden=!!g.hidden,{found:_,request:g}):{made:g}});for(let g of v)for(let F of X(g))Rt(F);for(let{found:g,request:F}of E)if(g){g.named=te(F.group),g.name=F.group??null;for(let _ of X(g))_.id=void 0}let N=E.map(({found:g,request:F,made:_})=>{if(!g)return Mt({..._,group:_.group??void 0},void 0,!0);g.name??(g.name=wt());let K=F.backgrounds;return c.push(...ho(g,K)),g});return H=[...N,...H.filter(g=>!N.includes(g))],be(),c}function Tn(t,r,c){let u=t.group,v=c===void 0?u:c===null?null:ie().find(N=>Re(N.name,c));v===void 0&&Pe("group",c,new Set(Ae()));let E=v||fo({group:c??void 0});v||H.splice(H.indexOf(u)+1,0,E),u.layers.splice(u.layers.indexOf(t),1),t.group=E,Et(t,E.layers,r,N=>!N.leaving),be(),J()}function En(t){let r={get id(){return t.id},get group(){return t.group.name},get effect(){return t.picture.style.slug},get index(){return X(t.group).indexOf(t)},get changing(){return!!t.change},get removed(){return t.leaving||!V.includes(t)},get(){return{effect:t.picture.style.slug,...te(t.id)?{id:t.id}:{},...fe(t.settings)}},set(c={}){return Se(t),mo(t,c),r},hide(c){return Se(t),Ne(t,!1,c),r},show(c){return Se(t),Ne(t,!0,c),r},move(c,{group:u}={}){return Se(t),Tn(t,c,u),r},remove(c){Se(t),po(t,c)}};return r}let Oe=t=>({every:0,beats:0,moments:!1,...s.triggers,...t.own}),kn=t=>({...t.named?{group:t.name}:{},...fe(t.own),...t.hidden?{hidden:!0}:{},backgrounds:X(t).map(r=>({effect:r.picture.style.slug,...te(r.id)?{id:r.id}:{},...fe(r.own)}))}),Fe=t=>Array.isArray(t)?t[0]+Math.random()*(t[1]-t[0]):t,At=()=>B?B.beats:ne,vo=({every:t,beats:r})=>({wait:0,seconds:Fe(t),beats:Math.round(Fe(r)),lastBeat:At(),lastMoment:B?B.moments:0}),go=t=>{let{every:r,beats:c,moments:u}=Oe(t);return!!(Fe(r)||Fe(c)||u)};function Cn(t){let{effects:r,order:c}=t.settings,u=ae().filter(q=>q!==t).map(q=>q.picture.style.slug),v=t.picture.style.slug,E=r?.filter(q=>o.some(oe=>oe.slug===q)),N=E?.length?E:o.map(q=>q.slug),g=q=>q!==v&&!u.includes(q),F=!E?.length&&me()[0]!==t?N.filter(q=>da.includes(q)):[],_=F.some(g)?F:N;if(c==="shuffle")return an(_.filter(g));let K=_.indexOf(v);return _.map((q,oe)=>_[(K+1+oe)%_.length]).find(g)}let Mn=(t,r)=>({...Zo(t),...r?{}:{blend:an(["screen","add","lighten"]),transparency:Math.round(Fe([10,50]))}});function Sn(t,r,c){let u=JSON.stringify(r);t.timer?.plans!==u&&(t.timer={...vo(r),plans:u});let{timer:v}=t,E=B?B.moments:0;v.wait+=c;let N=r.moments&&B&&E!==v.lastMoment;return v.lastMoment=E,!(N||(v.beats&&He()?At()-v.lastBeat>=v.beats:v.seconds>0&&v.wait>=v.seconds))||t.layers.some(F=>F.change)&&!N?!1:(t.timer={...vo(r),plans:u},!0)}function bo(t){return X(t).filter(c=>!pe(c)&&c.settings.transition!=="never").sort((c,u)=>!!u.settings.effects-!!c.settings.effects).filter(c=>{let u=Cn(c);return u&&we(c,{...c.settings.vary?Mn(u,me()[0]===c):{},effect:u})})}function Rn(t){let r=[];for(let c of H)!X(c).some(u=>!pe(u))||!go(c)?c.timer=null:Sn(c,Oe(c),t)&&r.push(...bo(c));r.length&&(ve(),r.forEach(Le))}function Be(){if(T||C||!R)return;let t=m.getBoundingClientRect(),r=Math.max(1,t.width),c=Math.max(1,t.height),u=Math.min(devicePixelRatio||1,1.5,1920/r)*Math.max(25,s.quality)/100,v=Math.max(1,Math.round(r*u)),E=Math.max(1,Math.round(c*u));if(m.width!==v||m.height!==E){m.width=v,m.height=E;for(let N of V)N.change?.still&&ce(N)}A.viewport(0,0,v,E),ve(),Ce()}function yo(){ge();for(let t of V)ce(t),qe(t.picture);if(gt(),A&&!C){I?.destroy(),O?.destroy();for(let{program:t}of $.values())A.deleteProgram(t);D&&A.deleteBuffer(D)}else I?.pause();$.clear(),O=D=I=null,R=!1}function wo(){$.clear(),O=ko(A),C=!1,R=!0,I?I.forget():I=zo({gl:A,warn:f,redraw(){T||(ve(),S||Ce(),re())}}),w&&I.pause(),D=A.createBuffer(),A.bindBuffer(A.ARRAY_BUFFER,D),A.bufferData(A.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),A.STATIC_DRAW),A.enableVertexAttribArray(0),A.vertexAttribPointer(0,2,A.FLOAT,!1,0,0);for(let t of V)ut(t.picture);Be(),J()}let G={get canvas(){return m},get target(){return i},get supported(){return!!A},get paused(){return w},get destroyed(){return T},get effects(){return o.map(t=>t.slug)},get groups(){return ie().map(t=>({group:t.name,...fe(Oe(t)),hidden:t.hidden,backgrounds:X(t).map(r=>r.handle)}))},get backgrounds(){return ae().map(t=>t.handle)},get changing(){return V.some(t=>!!t.change||t.leaving||t.presence!==Me(t))},get sounding(){return!!Y},get audioLevels(){return Object.fromEntries(Object.entries(U).map(([t,r])=>[t,r*100]))},getConfig(){let{background:t,position:r,clearDark:c,quality:u,defaults:v,triggers:E}=s;return{...t===void 0?{}:{background:t},position:r,clearDark:c,quality:u,...fe(Jo({...v,...E})),groups:ie().map(kn)}},add(t={},{index:r}={}){Q(),Tt([t],new Set(Ae())),We(ae().length+bt([t]));let c=Mt(t,r,!0);return J(),c.name},change(t,r={}){let c=ye(t);return c.layers?wn(c,r):mo(c,r),G},next(t){let r=ye(t),c=r.layers?r:r.group;c.timer=null;let u=bo(c);return J(),u.forEach(Le),G},hide(t,r){return Ne(ye(t),!1,r),G},show(t,r){return Ne(ye(t),!0,r),G},remove(t,r){return po(ye(t),r),G},move(t,r){let c=ye(t),u=c.layers?c:c.group;return H.splice(H.indexOf(u),1),Et(u,H,r,v=>X(v).length),be(),J(),G},set(t={}){Q();let r=s;s=a(t,s);let c=[];try{t.groups!==void 0&&(c=xn(t.groups))}catch(v){throw s=r,v}let u=s.quality!==r.quality;for(let v of V)we(v,{});return u&&Be(),J(),c.forEach(Le),G},connectAudio(t){Q();let r=Po(t);B?.destroy(),B=r,j=null;for(let{timer:c}of H)c&&(c.lastBeat=c.lastMoment=0);return setTimeout(()=>{B===r&&mn()},1e3),re(),G},setAudio(t){if(Q(),!t)return G.disconnectAudio();B?.destroy(),B=null;let r={...j||Ie};for(let c of Wt)c!=="none"&&t[c]!==void 0&&(r[c]=je(t[c],0)/100);return t.level===void 0&&(r.level=r.bass*.5+r.mid*.3+r.treble*.2),r.beat>.8&&!(j?.beat>.8)&&ne++,j=r,U={...r},J(),G},disconnectAudio(){return Q(),B?.destroy(),B=j=null,U={...Ie},J(),G},playSound(t={}){return Q(),se=je(t.volume,se*100)/100,Y??(Y=on(_e())),Y.setVolume(se),io(),so(),re(),G},stopSound(){return Q(),Y?.stop(),Y=null,G},strike(){Q();for(let{picture:t}of V)if(t.weather){let r=t.weather.strike();Y?.thunder(r)}return J(),G},pause(){return Q(),w=!0,ge(),I?.pause(),G},resume(){return Q(),w=!1,ge(),I?.play(),re(),G},resize(){return Q(),Be(),G},destroy(){if(!T)if(yo(),B?.destroy(),B=null,Y?.stop(),Y=null,T=!0,h.abort(),W?.disconnect(),!l)m.remove(),i.style.position=k.position,i.style.isolation=k.isolation;else for(let t of["zIndex","pointerEvents","background","mixBlendMode"])m.style[t]=k[t]}};W=typeof ResizeObserver>"u"?null:new ResizeObserver(Be),W?.observe(l?m:i),p(window,"resize",Be),p(window,"pointermove",t=>{let r=m.getBoundingClientRect();L=[Ve((t.clientX-r.left)/Math.max(1,r.width),0,1),Ve(1-(t.clientY-r.top)/Math.max(1,r.height),0,1)],!S&&V.some(c=>c.settings.pointer>0)&&Ce()}),p(document,"visibilitychange",()=>{ge(),re()}),p(x,"change",()=>{x.matches?G.pause():G.resume()}),p(m,"webglcontextlost",t=>{t.preventDefault();for(let r of V)ce(r);C=!0,ge(),I?.forget(),z?.destroy(),z=null;for(let r of V)r.picture.particles=null}),p(m,"webglcontextrestored",()=>{try{wo()}catch(t){yo(),console.error("Grand Backgrounds: unable to restore graphics.",t)}}),p(window,"pagehide",t=>{t.persisted?ge():G.destroy()}),p(window,"pageshow",re);for(let t of["pointerdown","keydown"])p(window,t,so);try{if(e.backgrounds!==void 0||e.effect!==void 0)throw new TypeError('Backgrounds go inside a group: start({ groups: [{ backgrounds: [{ effect: "aurora" }] }] }).');let t=e.groups===void 0?[{backgrounds:[{}]}]:e.groups;Tt(t),We(bt(t));for(let r of t)Mt(r);A?wo():ve(),e.audio&&G.connectAudio(e.audio),e.sound&&G.playSound(e.sound===!0?{}:e.sound)}catch(t){throw G.destroy(),t}return G}var va=de.map(({id:e,slug:o})=>{let i=So(o);return i?{id:e,slug:o,get shader(){return Mo+i}}:{id:e,slug:o,layer:Ro}}),rr=Object.freeze(de.map(({slug:e,name:o,description:i})=>Object.freeze({slug:e,name:o,description:i}))),ir=Object.freeze(Object.keys(Z)),sr=Object.freeze(Xt.filter(e=>e!=="auto"));function lr(e={}){return sn(e,va)}export{Nt as blendModes,rr as effects,sr as morphTypes,ir as palettes,lr as start,Ot as transitions,en as version};
