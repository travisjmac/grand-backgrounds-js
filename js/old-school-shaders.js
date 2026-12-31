// Fragment bodies use the shared palette, controls and audio uniforms.
export const RETRO = {
  'ribbons': {
    body: `  vec2 uv=textureCoordinate, p=samplePoint;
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
  pixelColor=vec4(finishColor(color*(1.+.12*mid+.07*treble)),1.);`,
  },
  'plasma': {
    body: `  vec2 uv=textureCoordinate, p=samplePoint;
  float t=animationTime;
  vec3 color=vec3(0.);
  vec2 q=p*9.*sqrt(density);
  float w=sin(q.x+t)+cos(q.y*1.25-t*.87)+sin(length(q+vec2(sin(t),cos(t))*4.)*1.7-bass)+cos(q.x+q.y+t*.7);
  color=(.47+.45*cos(vec3(0.,2.,4.)+w*1.55+t*.47+treble))*(.54+.46*sin(w*1.13+t));
  pixelColor=vec4(finishColor(color*(1.+.12*mid+.07*treble)),1.);`,
  },
  'fire': {
    body: `  vec2 uv=textureCoordinate, p=samplePoint;
  float t=animationTime;
  vec3 color=vec3(0.);
  vec2 q=vec2(p.x*5.,uv.y*3.);
  q.x+=.5*sin(q.y*2.-t*3.)*uv.y;
  float plume=layeredNoise(q*vec2(1.4,.85)-vec2(0.,t*2.2));
  float heat=clamp(1.12-uv.y*1.76+.22*bass+1.35*(plume-.58),0.,1.);
  color=vec3(1.45*heat,pow(heat,2.7),.36*pow(heat,7.))+.009;
  vec2 ash=uv*vec2(96.,42.)-vec2(0.,t*6.);
  color+=vec3(1.,.48,.05)*step(.986,randomValue(floor(ash)))*(1.-smoothstep(.05,.26,length(fract(ash)-.5)))*(.26+beat);
  pixelColor=vec4(finishColor(color*(1.+.12*mid+.07*treble)),1.);`,
  },
  'metaballs': {
    body: `  vec2 uv=textureCoordinate, p=samplePoint;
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
  pixelColor=vec4(finishColor(color*(1.+.12*mid+.07*treble)),1.);`,
  },
  'rotozoomer': {
    body: `  vec2 uv=textureCoordinate, p=samplePoint;
  float t=animationTime;
  vec3 color=vec3(0.);
  float a=.7*t;
  vec2 q=mat2(cos(a),sin(a),-sin(a),cos(a))*p*(7.+4.*cos(1.3*t))*density/(1.+beat*.35)+t*.23;
  vec2 tile=fract(q)-.5;
  float edge=max(abs(tile.x),abs(tile.y));
  float check=mod(floor(q.x)+floor(q.y),2.);
  color=mix(vec3(.055,.025,.2),vec3(.95,.14,.58),check)*(.55+.45*cos(edge*11.));
  color+=vec3(.3,.91,1.)*(1.-smoothstep(.01,.02,abs(length(tile)-.28)))+.45*smoothstep(.45,.49,edge);
  pixelColor=vec4(finishColor(color*(1.+.12*mid+.07*treble)),1.);`,
  },
  'copper-bars': {
    helpers: 'uniform float bands[64];',
    body: `  vec2 uv=textureCoordinate, p=samplePoint;
  float t=animationTime;
  vec3 color=vec3(.016,.007,.04);
  for(int i=0;i<9;i++){
    float n=float(i);
    float line=.3*sin(t*(.7+.08*n)+n*.76)+.005*sin(t+p.x*3.+n);
    float d=(p.y-line)/(.042+.026*bands[i*7]);
    vec3 metal=hueColor(n/9.+t*.03)*(.28+.61*sqrt(max(0.,1.-d*d)))+.66*exp(-100.*(d-.33)*(d-.33));
    color=mix(color,metal,1.-smoothstep(.92,1.,abs(d)));
  }
  pixelColor=vec4(finishColor(color*(1.+.12*mid+.07*treble)),1.);`,
  },
  'falling-code': {
    helpers: 'uniform float bands[64];',
    body: `  vec2 uv=textureCoordinate, p=samplePoint;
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
  pixelColor=vec4(finishColor(color*(1.+.12*mid+.07*treble)),1.);`,
  },
  'tv-static': {
    helpers: `// An independent signal on each scan line and each field.
float snow(highp uvec3 sampleId) {
  highp uint seed = sampleId.x * 1597334677u ^ sampleId.y * 3812015801u ^ sampleId.z * 2798796415u;
  seed ^= seed >> 16u;
  seed *= 2246822519u;
  seed ^= seed >> 13u;
  seed *= 3266489917u;
  seed ^= seed >> 16u;
  return float(seed >> 8u) / 16777216.;
}`,
    body: `  float seconds = elapsedSeconds + audioFlow;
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
  pixelColor = vec4(finishColor(vec3(clamp(gain,0.,1.))),1.);`,
  },
  'synthwave': {
    helpers: 'uniform float bands[64];',
    body: `  vec2 uv=textureCoordinate, p=samplePoint;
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
  pixelColor=vec4(finishColor(color*(1.+.12*mid+.07*treble)),1.);`,
  },
  'pixel-starfield': {
    body: `  vec2 uv=textureCoordinate, p=samplePoint;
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
  pixelColor=vec4(finishColor(color*(1.+.12*mid+.07*treble)),1.);`,
  },
  'pixel-landscape': {
    body: `  vec2 uv=textureCoordinate, p=samplePoint;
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
  pixelColor=vec4(finishColor(color*(1.+.12*mid+.07*treble)),1.);`,
  },
  'fractal-zoom': {
    body: `  vec2 uv=textureCoordinate, p=samplePoint;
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
  pixelColor=vec4(finishColor(color*(1.+.12*mid+.07*treble)),1.);`,
  },
  'brick-maze': {
    helpers: `// The camera follows the open ring. The next lane has alternating side passages.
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
}`,
    body: `  // Travel at eye level, slowing into each turn without crossing a wall.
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
  pixelColor=vec4(finishColor(color),1.);`,
  },
};
