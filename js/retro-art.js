// Stateful screensavers and vector paths. One bounded canvas per active
// picture, uploaded to the usual colour, compositing and transition pipeline.
const tau = 2 * Math.PI;
const { sin, cos, abs, floor, min, max } = Math;
const bounce = u => 1 - abs(1 - ((u % 2) + 2) % 2);
const hue = (h, l = 61) => `hsl(${h} 94% ${l}%)`;
function stroke(ctx, points, color, width = 2) {
  ctx.beginPath();
  for (const [x,y] of points) ctx.lineTo(x,y);
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.stroke();
}

function curves({ ctx,w,h,t,beat,treble }) {
  ctx.globalCompositeOperation = 'lighter';
  for (let n = 0; n < 2; n++) {
    for (let i = 15; i >= 0; i--) {
      const phase = t - i*.06 + n*3;
      const points = [];
      for (let j = 0; j < 4; j++) {
        const x = bounce(phase*(.31+j*.08) + j*1.46 + .04*beat);
        const y = bounce(phase*(.57-j*.06) + j*.33 + .07*beat);
        points.push([w*x,h*y]);
      }
      const [a,b,c,d] = points;
      ctx.beginPath();
      ctx.moveTo(...a);
      ctx.bezierCurveTo(...b,...c,...d);
      ctx.bezierCurveTo(...c,...a,...b);
      ctx.closePath();
      ctx.strokeStyle = hue(173 + 118*n + i*4 + t*18, i ? 13 + (15-i)*1.3 + treble*9 : 74);
      ctx.lineWidth = i ? 1.3 : 3;
      ctx.stroke();
    }
  }
}

// Generate a fresh path for each circuit. Only the growing end moves.
function pipes({ ctx,w,h,t,state,bass,hits,driven }) {
  const side = min(w,h), size = side*.105;
  state.progress ??= 0;
  const delta = max(0,t-(state.time ?? 0));
  state.time = t;
  state.progress += delta*(driven ? 1.2 : 3);
  if (driven && hits && state.beat !== hits) state.progress = Math.ceil(state.progress);
  state.beat = hits;
  const travel = state.progress;
  const round = floor(travel/54);
  if (state.round !== round || state.width !== w || state.height !== h) {
    state.height = h;
    state.width = w;
    state.round = round;
    state.tubes = Array.from({ length: 4 }, (_,k) => {
      const line = [[w*(.2+.2*k),h*(.25+.15*k)]];
      for (let j = 0; j < 60; j++) {
        const [x,y] = line.at(-1);
        const turn = (k*39+j*17+round*71);
        const length = size*(1+Math.floor(3*abs(sin(turn*.97))));
        const move = (v,limit) => v+length < limit-size*.3 && (v < length || sin(turn*5)>0) ? v+length : max(size*.3,v-length);
        line.push((j+k)%2 ? [move(x,w),y] : [x,move(y,h)]);
      }
      return line;
    });
  }
  const r = size*(.178+.035*bass);
  state.tubes.forEach((path,k) => {
    const reach = 6+travel%54;
    for (let j=1; j<=Math.ceil(reach); j++) {
      const a = path[j-1], b = path[j], f = min(1,reach-j+1);
      const end = a.map((v,i)=>v+(b[i]-v)*f);
      const dx = a[0]===b[0] ? r : 0, dy = dx ? 0 : r;
      const metal = ctx.createLinearGradient(a[0]-dx,a[1]-dy,a[0]+dx,a[1]+dy);
      const tint = k*81+22;
      for (const [u,l] of [[0,13],[.24,54],[.37,94],[.48,55],[.84,17],[1,39]]) metal.addColorStop(u,hue(tint,l));
      stroke(ctx,[a,end],metal,r*2);
      const ball = ctx.createRadialGradient(a[0]-r*.38,a[1]-r*.45,0,...a,r*1.24);
      ball.addColorStop(0,'white'); ball.addColorStop(.36,hue(tint)); ball.addColorStop(1,hue(tint,11));
      ctx.fillStyle=ball;
      ctx.beginPath(); ctx.arc(...a,r*1.24,0,tau); ctx.fill();
    }
  });
}

function marquee({ctx,w,h,t,text,bands}) {
  const message = Array.from(text?.trim() || document.title?.trim() || 'Grand Backgrounds').slice(0,128);
  const height = min(h*.38,w*.23);
  ctx.font = `900 ${height}px sans-serif`;
  ctx.textBaseline = 'middle';
  const widths = message.map(c=>ctx.measureText(c).width+height*.035);
  const length = widths.reduce((a,b)=>a+b,0)+height;
  ctx.shadowBlur = 14;
  for(let x=w-(t*height*.92+min(w,length*.45))%(w+length);x<w;x+=length){
    let pen=x;
    message.forEach((c,i)=>{
      const band = Math.max(0,Math.min(63,floor(pen/w*64)));
      ctx.fillStyle = ctx.shadowColor = hue(165+i*9+t*22);
      ctx.fillText(c,pen,h*(.57-.29*bands[band]));
      pen+=widths[i];
    });
  }
}

function emblem({ ctx,w,h,t,beat,text }) {
  const x=t*.29+.24, y=t*.43+.36;
  const ink = hue(184+floor(x)*97+floor(y)*56);
  const size = min(w,h)*.105*(1+.16*beat);
  ctx.shadowColor=ink; ctx.shadowBlur=10; ctx.lineJoin='round';
  if (text?.trim()) {
    ctx.font = `900 ${size}px sans-serif`;
    ctx.textBaseline='middle'; ctx.textAlign='center'; ctx.fillStyle=ink;
    const width=min(w*.5,ctx.measureText(text).width);
    ctx.fillText(text,width/2+(w-width)*bounce(x),size+(h-size*2)*bounce(y),width);
    return;
  }
  ctx.translate(size+(w-size*2)*bounce(x),size+(h-size*2)*bounce(y));
  for(let i=0;i<3;i++){
    const r=size*(1-.29*i);
    stroke(ctx,[[-r,0],[0,-r*.67],[r,0],[0,r*.67],[-r,0]],ink,size*.086);
  }
}

function mesh({ctx,w,h,t,hits,driven,beat}){
  const u=driven ? hits : t*.45;
  const shape=floor(u)%3;
  function point(a,b,form) {
    const x=cos(a)*sin(b), y=cos(b), z=sin(a)*sin(b);
    if(form===0){const m=max(abs(x),abs(y),abs(z))*1.33;return [x/m,y/m,z/m];}
    if(form===1)return [x,y,z];
    return [cos(a)*(.73+.34*cos(2*b)),.34*sin(2*b),sin(a)*(.73+.34*cos(2*b))];
  }
  const angle=t*.65, size=min(w,h)*.32*(1+beat*.08);
  for(let family=0;family<2;family++)for(let i=0;i<=20;i++){
    const points=[];
    for(let j=0;j<=60;j++){
      const a=tau*(family?j/60:i/20), b=Math.PI*(family?i/20:j/60);
      const first=point(a,b,shape), second=point(a,b,(shape+1)%3);
      const [x,y,z]=first.map((v,k)=>v+(second[k]-v)*(driven?0:Math.max(0,u%1-.5)*2));
      const side=x*cos(angle)+z*sin(angle), depth=z*cos(angle)-x*sin(angle);
      const scale=size/(1+.22*depth);
      points.push([w/2+scale*side,h/2+scale*(y*cos(t*.42)-depth*sin(t*.42))]);
    }
    stroke(ctx,points,hue(163+family*70+i*2),1.3);
  }
}

function loops({ctx,w,h,t,mid,density}){
  const size=min(w,h)*.42;
  const gear=3+floor(density*4)+.44*sin(t*.23)+.32*mid;
  ctx.translate(w/2,h/2);
  ctx.rotate(t*.18);
  for(let pass=0;pass<4;pass++){
    const path=[];
    for(let i=0;i<980;i++){
      const a=t*2.4-i*.018+pass*Math.PI/2;
      path.push([size*(.66*cos(a)+.33*cos(gear*a)),size*(.66*sin(a)-.33*sin(gear*a))]);
    }
    stroke(ctx,path,hue(167+pass*45+t*8),1.45);
    ctx.fillStyle='white';ctx.beginPath();ctx.arc(...path[0],3,0,tau);ctx.fill();
  }
}

function attractor({ctx,w,h,t,bass}){
  let x=.12,y=.21;
  const a=-1.52+.24*cos(t*.24)+bass*.25,b=1.55+.25*sin(t*.34);
  ctx.translate(w/2,h/2);
  const scale=min(w,h)*.22;
  ctx.globalCompositeOperation='lighter';
  for(let group=0;group<8;group++){
    ctx.fillStyle=hue(168+group*16,12);
    for(let i=0;i<3500;i++){
      [x,y]=[sin(a*y)-.94*cos(a*x),sin(b*x)+.82*cos(b*y)];
      ctx.fillRect(x*scale,y*scale,1.2,1.2);
    }
  }
}
// Conway B3/S23, toroidal edges. A seeded field gives still frames on pause.
function life({ctx,w,h,t,state,density,hits,driven}) {
  const size = Math.max(4,Math.round(h/(74*Math.sqrt(density))));
  const cols=Math.ceil(w/size), rows=Math.ceil(h/size);
  if(state.cols!==cols || state.rows!==rows){
    state.cols=cols;state.rows=rows;
    state.grid=Uint8Array.from({length:cols*rows},(_,i)=>sin(i*17.214+cos(i*2.353)*44)>.59?1:0);
    state.next=new Uint8Array(cols*rows);
    state.generation=0;
  }
  const {grid,next}=state;
  if(driven && state.hit!==hits){
    state.hit=hits;
    const seed=(hits*1399)%grid.length;
    for(let i=0;i<32;i++)grid[(seed+i%8+floor(i/8)*cols)%grid.length]=Number(i%3!==1);
  }
  const generation=floor(t*6);
  if(state.generation!==generation){
    state.generation=generation;
    for(let y=0;y<rows;y++)for(let x=0;x<cols;x++){
      let near=0;
      for(let j=-1;j<=1;j++)for(let k=-1;k<=1;k++){
        if(j||k)near+=Number(grid[((y+j+rows)%rows)*cols+(x+k+cols)%cols]>0);
      }
      const i=y*cols+x;
      next[i]=near===3 || (near===2 && grid[i]) ? min(255,grid[i]+1) : 0;
    }
    grid.set(next);
  }
  const tones=['#ebfcff','#71faff','#06ccbc','#6566ff','#cf72ff'];
  for(let i=0;i<grid.length;i++)if(grid[i]){
    ctx.fillStyle=tones[Math.min(4,grid[i]-1)];
    ctx.fillRect(i%cols*size,floor(i/cols)*size,size-1,size-1);
  }
}

// Each rotation starts at its own top-left corner.
function rotations(pattern) {
  let cells = [];
  pattern.split('/').forEach((row, y) => {
    [...row].forEach((mark, x) => { if (mark === '#') cells.push([x, y]); });
  });
  const shapes = [];
  for (let turn = 0; turn < 4; turn++) {
    const width = 1 + max(...cells.map(([x]) => x));
    const height = 1 + max(...cells.map(([,y]) => y));
    shapes.push({ cells, width, height });
    cells = cells.map(([x,y]) => [height - 1 - y, x]);
  }
  return shapes;
}

const pieces = ['####', '##/##', '###/.#.', '.##/##.', '##./.##', '#../###', '..#/###'].map(rotations);
const blockColors = ['#11dfe9','#ffda55','#9f68ff','#44ea8b','#ff448a','#328aff','#ff9446'];

function fits(board, cells, x, y) {
  return cells.every(([dx,dy]) => y + dy < 0 || board[y + dy]?.[x + dx] === 0);
}

export function clearRows(board) {
  const remaining = board.filter(row => row.includes(0));
  while (remaining.length < board.length) remaining.unshift(new Uint8Array(board[0].length));
  return remaining;
}

// Try legal vertical drops. Prefer complete rows, then flat surfaces without buried gaps.
function nextBlock(game) {
  const { board, cols, rows } = game;
  if (!game.bag.length) {
    game.bag = pieces.map((_,i) => i);
    for (let i = game.bag.length - 1; i > 0; i--) {
      const j = floor(Math.random() * (i + 1));
      [game.bag[i],game.bag[j]] = [game.bag[j],game.bag[i]];
    }
  }
  const type = game.bag.pop();
  let best = -Infinity;
  for (const { cells, width, height } of pieces[type]) {
    for (let x = 0; x <= cols - width; x++) {
      let y = -height;
      while (fits(board,cells,x,y + 1)) y++;
      if (y < 0) continue;
      for (const [dx,dy] of cells) board[y+dy][x+dx] = type + 1;
      let score = 0;
      for (let j = y; j < y + height; j++) {
        if (!board[j].includes(0)) score += 100;
      }
      // Compare the entire skyline so different piece widths score equally.
      let previous;
      for (let i = 0; i < cols; i++) {
        let top = 0;
        while (top < rows && !board[top][i]) top++;
        if (previous !== undefined) score -= abs(previous - top);
        previous = top;
        score += top;
        for (let j = top + 1; j < rows; j++) if (!board[j][i]) score -= 12;
      }
      for (const [dx,dy] of cells) board[y+dy][x+dx] = 0;
      if (score > best) {
        best = score;
        game.active = { cells, x, y: -height, target: y, color: type + 1 };
      }
    }
  }
  if (!game.active) {
    // Top out: restart with a fresh stack.
    for (const row of board) row.fill(0);
    game.bag.push(type);
    nextBlock(game);
  }
}

export function stepBlocks(game) {
  if (game.flash) {
    if (--game.flash) return;
    game.board = clearRows(game.board);
    nextBlock(game);
    return;
  }
  const piece = game.active;
  if (piece.y < piece.target) {
    piece.y++;
    return;
  }
  for (const [dx,dy] of piece.cells) game.board[piece.y+dy][piece.x+dx] = piece.color;
  game.active = null;
  if (game.board.some(row => !row.includes(0))) game.flash = 3;
  else nextBlock(game);
}

export function createBoard(cols, rows) {
  const game = { cols, rows, board: Array.from({length:rows}, () => new Uint8Array(cols)), bag: [], flash: 0 };
  nextBlock(game);
  return game;
}

function blocks({ctx,w,h,t,hits,driven,state,density}) {
  const rows = max(8, Math.round(14*Math.sqrt(density)));
  const cols = max(4, Math.round(w*rows/h));
  const size = min(w/cols,h/rows);
  if (state.game?.cols !== cols || state.game.rows !== rows) {
    state.game = createBoard(cols,rows);
    state.progress = 0;
    // Start with a few legal landings already in view.
    for (let n = 0; n < Math.ceil(cols*.75); n++) {
      do { stepBlocks(state.game); } while (state.game.active?.y >= 0);
    }
  }
  const game = state.game;
  state.progress += min(.25,max(0,t-(state.previous ?? t))) * rows * (driven ? 1.2 : 2);
  state.previous = t;
  if (driven && hits && state.hit !== hits && game.active) {
    state.progress = game.active.target - game.active.y + 1;
  }
  state.hit = hits;
  while (state.progress >= 1) {
    stepBlocks(game);
    state.progress--;
  }
  const tile=(x,y,tint)=>{
    const glass=ctx.createLinearGradient(x,y,x+size*.38,y+size);
    glass.addColorStop(0,'#fff');glass.addColorStop(.15,tint);glass.addColorStop(.75,tint);glass.addColorStop(1,'#14143b');
    ctx.fillStyle=glass;ctx.strokeStyle=tint;ctx.lineWidth=1;
    ctx.beginPath();ctx.roundRect(x+1,y+1,Math.max(.5,size-2),Math.max(.5,size-2),size*.14);
    ctx.fill();ctx.stroke();
    ctx.fillStyle='#07143963';ctx.fillRect(x+.19*size,y+.26*size,size*.62,size*.58);
  };
  ctx.translate((w-cols*size)/2,h-rows*size);
  game.board.forEach((row,y) => {
    const flash = game.flash && !row.includes(0);
    row.forEach((color,x) => {
      if (color) tile(x*size,y*size,flash ? '#efffff' : blockColors[color-1]);
    });
  });
  const piece = game.active;
  if (piece) {
    const y = min(piece.target,piece.y + state.progress);
    for (const [dx,dy] of piece.cells) tile((piece.x+dx)*size,(y+dy)*size,blockColors[piece.color-1]);
  }
}

const drawings = {
  'pipes': pipes, 'bouncing-curves': curves, 'scrolling-text': marquee,
  'wireframe': mesh, 'bouncing-logo': emblem, 'falling-blocks': blocks,
  'game-of-life': life, 'looping-curves': loops, 'strange-attractors': attractor
};

export function createDrawing(gl, slug) {
  const paint = drawings[slug];
  const sheet = document.createElement('canvas'), ctx = sheet.getContext('2d',{ alpha:false });
  const texture = gl.createTexture(), state = {};
  gl.bindTexture(gl.TEXTURE_2D,texture);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
  gl.bindTexture(gl.TEXTURE_2D,null);
  return {
    draw(picture, bands, hits, driven, felt) {
      const { engine,elapsed,flow }=picture;
      const scale = min(1,1024/gl.canvas.width,768/gl.canvas.height);
      const w=max(1,Math.round(gl.canvas.width*scale)),h=max(1,Math.round(gl.canvas.height*scale));
      const resized = sheet.width!==w || sheet.height!==h;
      if(resized){sheet.width=w;sheet.height=h;}
      ctx.save();
      ctx.fillStyle='#040618';ctx.fillRect(0,0,w,h);
      const [bass,mid,treble,beat]=felt;
      const time = (elapsed+flow)/3.5;
      const frame = {ctx,w,h,t:time,state,density:engine.density,text:engine.text,
        bands,hits,driven,bass,mid,treble,beat};
      paint(frame);
      ctx.restore();
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D,texture);
      if (!state.uploaded || resized) {
        gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,sheet);
        state.uploaded = true;
      } else gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,gl.RGBA,gl.UNSIGNED_BYTE,sheet);
    },
    destroy(){
      gl.deleteTexture(texture);
    }
  };
}
