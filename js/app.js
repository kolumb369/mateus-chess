(function(){
'use strict';
const KEY='mateus_chess_v1';
const DEF={name:'Mateus',id:0,elo:1200,xp:0,lvl:1,w:0,d:0,l:0,games:[],opens:{},cfg:{color:'w',level:4,tc:'none'},
  set:{theme:'dark',lang:'uk',showMoves:true,autoFlip:false,anim:true,music:40,sfx:80,track:0}};
let S=loadSave();
function loadSave(){
  let o=null; try{o=JSON.parse(localStorage.getItem(KEY))}catch(e){}
  const s=Object.assign(JSON.parse(JSON.stringify(DEF)),o||{});
  s.set=Object.assign({},DEF.set,(o&&o.set)||{});
  s.cfg=Object.assign({},DEF.cfg,(o&&o.cfg)||{});
  s.games=s.games||[]; s.opens=s.opens||{};
  if(!s.id) s.id=Math.floor(10000+Math.random()*89999);
  return s;
}
function save(){ try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){} }

const app=document.getElementById('app');
const $=(s,r)=> (r||document).querySelector(s);
const lang=()=>S.set.lang;
const t=k=>{const d=I18N[lang()]||I18N.en; return d[k]!==undefined?d[k]:(I18N.en[k]!==undefined?I18N.en[k]:k)};
const L=o=>o?(o[lang()]||o.en):'';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const img=(c,p,cls)=>`<img class="pc ${cls||''}" src="assets/pieces/${c}${p}.png" alt="" draggable="false">`;
const FILES='abcdefgh';
const NAMES={p:'pawn',n:'knight',b:'bishop',r:'rook',q:'queen',k:'king'};

function applyTheme(){ document.body.dataset.theme=S.set.theme; document.documentElement.lang=lang(); const m=document.querySelector('meta[name=theme-color]'); if(m) m.content=S.set.theme==='dark'?'#0e0f12':'#f3ede1'; }
function toast(msg){ const d=document.createElement('div'); d.className='toast'; d.textContent=msg; document.body.appendChild(d); setTimeout(()=>d.classList.add('show'),10); setTimeout(()=>{d.classList.remove('show');setTimeout(()=>d.remove(),300)},1800); }
function modal(html,onClose){
  const m=document.createElement('div'); m.className='modal'; m.innerHTML=`<div class="mbox">${html}</div>`;
  document.body.appendChild(m);
  m.close=()=>{m.remove(); if(onClose) onClose();};
  m.addEventListener('click',e=>{ if(e.target===m && !m.dataset.lock) m.close(); });
  return m;
}
function copyText(s){
  if(navigator.clipboard&&navigator.clipboard.writeText){ navigator.clipboard.writeText(s).then(()=>toast(t('copied')),()=>fb()); } else fb();
  function fb(){ const a=document.createElement('textarea'); a.value=s; document.body.appendChild(a); a.select(); try{document.execCommand('copy');toast(t('copied'))}catch(e){} a.remove(); }
}
const levelOf=i=>LEVELS[Math.max(0,Math.min(LEVELS.length-1,i))];
const need=l=>500*l;

/* ================= Router ================= */
let cur='menu', G=null, clockTimer=null, opTimer=null;
function go(s,p){
  stopClock(); if(opTimer){clearInterval(opTimer);opTimer=null;}
  if(cur==='game'&&s!=='game'&&G){ Engine.stop(); }
  cur=s; window.scrollTo(0,0);
  ({menu:vMenu,setup:vSetup,game:vGame,profile:vProfile,theory:vTheory,settings:vSettings})[s](p||{});
}

/* ================= Menu ================= */
function vMenu(){
  app.innerHTML=`<div class="screen menu"><div class="bgking">${img('b','k')}</div><div class="menu-in">
  <h1>MATEUS CHESS</h1><div class="subline"><i></i><span>${t('sub')}</span><i></i></div>
  <div class="menu-btns">
  <button class="btn primary big" data-act="go" data-s="setup">${t('play')}</button>
  <button class="btn big" data-act="go" data-s="profile">${t('profile')}</button>
  <button class="btn big" data-act="go" data-s="theory">${t('theory')}</button>
  <button class="btn big" data-act="go" data-s="settings">${t('settings')}</button></div></div></div>`;
}

/* ================= Setup ================= */
function vSetup(){
  const c=S.cfg, lv=levelOf(c.level);
  const seg=(name,opts)=>`<div class="seg">${opts.map(o=>`<button class="${String(c[name])===String(o[0])?'on':''}" data-act="cfg" data-k="${name}" data-v="${o[0]}">${o[1]}</button>`).join('')}</div>`;
  app.innerHTML=`<div class="screen narrow">${header(t('newGame'),'menu')}
  <div class="card"><div class="lbl">${t('color')}</div>
   ${seg('color',[['w',img('w','k','sm')+' '+t('white')],['r','🎲 '+t('random')],['b',img('b','k','sm')+' '+t('black')]])}</div>
  <div class="card"><div class="lbl">${t('level')}</div>
   <div class="lvbig">Stockfish <b>~${lv.elo}</b> ${t('elo')}</div>
   <input type="range" min="0" max="${LEVELS.length-1}" value="${c.level}" data-inp="level" class="rng">
   <div class="lvscale"><span>${LEVELS[0].elo}</span><span>${LEVELS[LEVELS.length-1].elo}</span></div></div>
  <div class="card"><div class="lbl">${t('time')}</div>
   <div class="seg wrap">${Object.keys(TCS).map(k=>`<button class="${c.tc===k?'on':''}" data-act="cfg" data-k="tc" data-v="${k}">${k==='none'?t('noTime'):k}</button>`).join('')}</div></div>
  <button class="btn primary big" data-act="startGame">${t('start')}</button>
  <div class="eng" id="engstat"></div></div>`;
  engStat();
}
function engStat(){ const e=$('#engstat'); if(!e) return; const m=Engine.getMode(); e.textContent=m==='stockfish'?t('engSF'):m==='builtin'?t('engBI'):t('engLoad'); }

/* ================= Header ================= */
function header(title,back,right){
  return `<header class="top"><button class="icon" data-act="go" data-s="${back}" aria-label="back">‹</button><div class="ttl">${title}</div><div class="r">${right||''}</div></header>`;
}

/* ================= Game ================= */
function startGame(){
  const c=S.cfg; let col=c.color; if(col==='r') col=Math.random()<.5?'w':'b';
  const tc=TCS[c.tc];
  const _m=localStorage.getItem("mateus_setup_mode")||"bot",_f=(localStorage.getItem("mateus_setup_fen")||"").trim(),_cg=new Chess();if(_m==="fen"&&_f)_cg.load(_f);window.G=G={mode:_m,game:_cg, human:col, lvl:levelOf(c.level), tcKey:c.tc, tc:tc, clocks:tc?{w:tc.b*1000,b:tc.b*1000}:null,
     flipped:col==='b', sel:null, targets:[], last:null, over:false, thinking:false, ev:0, evKnown:false, drawBlocked:0, lastTick:0};
  go('game');
}
function vGame(){
  if(!G) return go('menu');
  app.innerHTML=`<div class="screen gamescr">${header('Mateus Chess','menu','<button class="icon" data-act="pgn" title="PGN">⎘</button>')}
  <div class="pstrip" id="stripT"></div>
  <div class="boardwrap"><div class="evalbar"><div class="evalfill" id="evf"></div></div><div class="board" id="board"></div></div>
  <div class="pstrip" id="stripB"></div>
  <div class="status" id="status"></div>
  <div class="moves" id="moves"></div>
  <div class="ctrl">
   <button data-act="undo">↶<span>${t('undo')}</span></button>
   <button data-act="flip">⇅<span>${t('flip')}</span></button>
   <button data-act="offerDraw">½<span>${t('draw')}</span></button>
   <button data-act="resign">⚑<span>${t('resign')}</span></button>
  </div></div>`;
  renderAll(false);
  startClock();
  if(((G.mode==="bot"||G.mode==="rated"||G.mode==="endgame")&&G.game.turn()!==G.human) && !G.over) botTurn();
}
const botColor=()=>G.human==='w'?'b':'w';
function renderAll(anim,move){ renderBoard(anim,move); renderStrips(); renderMoves(); renderStatus(); renderEval(); }

function squares(){
  const out=[]; for(let r=0;r<8;r++)for(let c=0;c<8;c++){
    const f=G.flipped?7-c:c, rk=G.flipped?r:7-r; out.push({sq:FILES[f]+(rk+1),r:r,c:c,f:f,rk:rk});
  } return out;
}
function renderBoard(anim,move){
  const b=$('#board'); if(!b) return;
  const g=G.game, chk=g.in_check()?findKing(g.turn()):null;
  let h='';
  for(const s of squares()){
    const p=g.get(s.sq), dark=(s.f+s.rk)%2===0;
    let cls='sq '+(dark?'d':'l');
    if(G.last&&(G.last.from===s.sq||G.last.to===s.sq)) cls+=' last';
    if(G.sel===s.sq) cls+=' sel';
    if(chk===s.sq) cls+=' chk';
    const tgt=G.targets.find(m=>m.to===s.sq);
    let inner='';
    if(s.c===0) inner+=`<b class="co rk">${s.rk+1}</b>`;
    if(s.r===7) inner+=`<b class="co fl">${FILES[s.f]}</b>`;
    if(p) inner+=img(p.color,p.type);
    if(tgt&&S.set.showMoves) inner+=`<i class="${p?'ring':'dot'}"></i>`;
    h+=`<div class="${cls}" data-act="sq" data-sq="${s.sq}">${inner}</div>`;
  }
  b.innerHTML=h;
  if(anim&&move&&S.set.anim){
    const to=b.querySelector(`[data-sq="${move.to}"] .pc`), fromS=squares().find(x=>x.sq===move.from), toS=squares().find(x=>x.sq===move.to);
    if(to&&fromS&&toS&&to.animate){
      const sz=b.clientWidth/8, dx=(fromS.c-toS.c)*sz, dy=(fromS.r-toS.r)*sz;
      to.style.zIndex=6;
      const a=to.animate([{transform:`translate(${dx}px,${dy}px)`},{transform:'translate(0,0)'}],{duration:190,easing:'ease-out'});
      a.onfinish=()=>{to.style.zIndex='';};
    }
  }
}
function findKing(color){
  const bd=G.game.board();
  for(let r=0;r<8;r++)for(let c=0;c<8;c++){ const p=bd[r][c]; if(p&&p.type==='k'&&p.color===color) return FILES[c]+(8-r); }
  return null;
}
const START={p:8,n:2,b:2,r:2,q:1};
const PV={p:1,n:3,b:3,r:5,q:9};
function captured(){
  const cnt={w:{p:0,n:0,b:0,r:0,q:0},b:{p:0,n:0,b:0,r:0,q:0}};
  G.game.board().forEach(row=>row.forEach(p=>{ if(p&&p.type!=='k') cnt[p.color][p.type]++; }));
  const res={w:[],b:[]}; let mat={w:0,b:0};
  for(const col of ['w','b']){
    for(const k of 'qrbnp'){
      const lost=Math.max(0,START[k]-cnt[col][k]); // pieces of color col that were lost
      for(let i=0;i<lost;i++) res[col==='w'?'b':'w'].push(k);   // captured BY the other side
      mat[col]+=cnt[col][k]*PV[k];
    }
  }
  return {res:res,diff:mat.w-mat.b};
}
function renderStrips(){
  const cap=captured();
  const one=(col)=>{
    const isLoc=G.mode==="local", isBot=!isLoc&&col!==G.human, name=isLoc?(col===G.human?esc(S.name):t('localOpp')):(isBot?`${t('botName')} · ${G.lvl.elo}`:esc(S.name));
    const av=isBot?img(col,'n','av'):img(col,'k','av');
    const items=cap.res[col].map(k=>img(col==='w'?'b':'w',k,'cap')).join('');
    const adv=(col==='w'?cap.diff:-cap.diff); const advT=adv>0?`<em>+${adv}</em>`:'';
    const clock=G.clocks?`<div class="clock ${G.game.turn()===col&&!G.over?'run':''}" data-clk="${col}">${fmt(G.clocks[col])}</div>`:'';
    return `<div class="avatar">${av}</div><div class="pinfo"><div class="pname">${name}</div><div class="caps">${items}${advT}</div></div>${clock}`;
  };
  const bottomCol=G.flipped?'b':'w';
  $('#stripT').innerHTML=one(bottomCol==='w'?'b':'w');
  $('#stripB').innerHTML=one(bottomCol);
}
function fmt(ms){ ms=Math.max(0,ms); const s=Math.ceil(ms/1000), m=Math.floor(s/60); return m+':'+String(s%60).padStart(2,'0'); }
function renderMoves(){
  const h=G.game.history(), el=$('#moves'); if(!el) return; let s='';
  for(let i=0;i<h.length;i+=2) s+=`<span class="mn">${i/2+1}.</span><span class="mv">${h[i]}</span><span class="mv">${h[i+1]||''}</span>`;
  el.innerHTML=s||'&nbsp;'; el.scrollLeft=el.scrollWidth;
}
function renderStatus(){
  const el=$('#status'); if(!el) return; const g=G.game;
  if(G.over){ el.textContent=''; return; }
  let s=G.thinking?t('thinking'):(g.turn()===G.human?t('yourMove'):t('botMove'));
  if(g.in_check()) s=t('check')+' '+s;
  el.textContent=s; el.classList.toggle('chk',g.in_check());
}
function renderEval(){
  const f=$('#evf'); if(!f) return;
  const cp=Math.max(-1500,Math.min(1500,G.ev)), pct=50+50*Math.tanh(cp/450);
  // fill = white share; white at bottom unless flipped
  f.style.height=pct+'%'; f.parentElement.classList.toggle('flip',G.flipped);
}

/* clocks */
function startClock(){
  stopClock(); if(!G||!G.clocks) return; G.lastTick=Date.now();
  clockTimer=setInterval(()=>{
    if(!G||G.over){stopClock();return;}
    const now=Date.now(), dt=now-G.lastTick; G.lastTick=now;
    const side=G.game.turn(); G.clocks[side]-=dt;
    const el=document.querySelector(`[data-clk="${side}"]`); if(el) el.textContent=fmt(G.clocks[side]);
    if(G.clocks[side]<=0){ finish(side==='w'?'b':'w','r_time'); }
  },200);
}
function stopClock(){ if(clockTimer){clearInterval(clockTimer);clockTimer=null;} }

/* interaction */
function onSquare(sq){
  if(!G||G.over||G.thinking||((G.mode==="bot"||G.mode==="rated"||G.mode==="endgame")&&G.game.turn()!==G.human)) return;
  const g=G.game, p=g.get(sq);
  if(G.sel){
    const cands=G.targets.filter(m=>m.to===sq);
    if(cands.length){
      if(cands[0].flags.indexOf('p')>=0){ askPromo(G.sel,sq); return; }
      return humanMove(G.sel,sq);
    }
  }
  if(p&&(G.mode==="local"||p.color===G.human)){ G.sel=sq; G.targets=g.moves({square:sq,verbose:true}); Sound.sfx('click'); }
  else { G.sel=null; G.targets=[]; }
  renderBoard(false);
}
function askPromo(from,to){
  const col=G.mode==="local"?G.game.turn():G.human;
  const m=modal(`<div class="mt">${t('promo')}</div><div class="promo">${'qrbn'.split('').map(k=>`<button data-pr="${k}">${img(col,k)}</button>`).join('')}</div>`);
  m.addEventListener('click',e=>{ const b=e.target.closest('[data-pr]'); if(b){ m.close(); humanMove(from,to,b.dataset.pr); } });
}
function humanMove(from,to,promo){
  const mv=G.game.move({from:from,to:to,promotion:promo||'q'});
  if(!mv){ G.sel=null; G.targets=[]; return renderBoard(false); }
  G.sel=null; G.targets=[]; afterMove(mv,true);
}
function afterMove(mv,byHuman){
  G.last={from:mv.from,to:mv.to};
  if(G.clocks&&G.tc&&!G.over){ const mover=mv.color; G.clocks[mover]+=G.tc.i*1000; }
  if(G.game.in_check()) Sound.sfx('check'); else if(mv.flags.indexOf('c')>=0||mv.flags.indexOf('e')>=0) Sound.sfx('capture'); else if(mv.flags.indexOf('k')>=0||mv.flags.indexOf('q')>=0) Sound.sfx('castle'); else Sound.sfx('move');
  if(S.set.autoFlip){ G.flipped=G.game.turn()==='b'; }
  const over=checkOver();
  renderAll(true,mv);
  if(over) return;
  if(((G.mode==="bot"||G.mode==="rated"||G.mode==="endgame")&&G.game.turn()!==G.human)) botTurn();
}
function checkOver(){
  const g=G.game; if(!g.game_over()) return false;
  if(g.in_checkmate()) finish(g.turn()==='w'?'b':'w','r_mate');
  else if(g.in_stalemate()) finish('d','r_stale');
  else if(g.insufficient_material()) finish('d','r_ins');
  else if(g.in_threefold_repetition()) finish('d','r_rep');
  else finish('d','r_50');
  return true;
}
function botTurn(){
  if(G.over) return; G.thinking=true; renderStatus();
  const fen=G.game.fen(), game=G, t0=Date.now();
  Engine.ask(fen,G.lvl,function(uci,ev){
    if(G!==game||game.over) return;
    const wait=Math.max(0,450-(Date.now()-t0));
    setTimeout(function(){
      if(G!==game||game.over) return;
      game.thinking=false; game.ev=ev||0; game.evKnown=true;
      let mv=null;
      if(uci){ mv=game.game.move({from:uci.slice(0,2),to:uci.slice(2,4),promotion:uci[4]||undefined}); }
      if(!mv){ const all=game.game.moves({verbose:true}); if(all.length){ const r=all[Math.floor(Math.random()*all.length)]; mv=game.game.move({from:r.from,to:r.to,promotion:r.promotion}); } }
      if(mv) afterMove(mv,false);
    },wait);
  });
}

/* finish & stats */
function openingOf(san){
  let best=null,len=0;
  OPENINGS.forEach(o=>{ [{n:o.n,m:o.m}].concat(o.v||[]).forEach(v=>{ const mv=v.m.split(' '); if(mv.length>len&&mv.length<=san.length&&mv.every((x,i)=>x===san[i])){ best=o.n; len=mv.length; } }); });
  return best;
}
function finish(winner,reason){
  if(G.over) return; G.over=true; G.thinking=false; stopClock(); Engine.stop();
  const res= winner==='d'?'d':(winner===G.human?'w':'l');
  const k=28, exp=1/(1+Math.pow(10,(G.lvl.elo-S.elo)/400)), sc=res==='w'?1:res==='d'?.5:0;
  let de=Math.round(k*(sc-exp)); if(G.game.history().length<4&&res==='l'&&reason==='r_res') de=Math.min(de,-2);
  S.elo=Math.max(100,S.elo+de);
  const xp=res==='w'?120:res==='d'?60:25; S.xp+=xp; while(S.xp>=need(S.lvl)){S.xp-=need(S.lvl);S.lvl++;}
  if(res==='w')S.w++; else if(res==='d')S.d++; else S.l++;
  const san=G.game.history(), op=openingOf(san);
  if(op){ const key=op.en; S.opens[key]=(S.opens[key]||0)+1; }
  S.games.unshift({opp:'Stockfish',oppElo:G.lvl.elo,res:res,tc:G.tcKey==='none'?'∞':G.tcKey,date:Date.now(),open:op?op.en:'',pgn:G.game.pgn(),color:G.human});
  if(S.games.length>200) S.games.length=200;
  save();
  Sound.sfx(res==='w'?'win':res==='l'?'lose':'draw');
  renderAll(false); renderStatus();
  setTimeout(()=>{
    const title=res==='w'?t('win'):res==='d'?t('drw'):t('loss');
    const m=modal(`<div class="mt big ${res}">${title}</div><div class="mr">${t(reason)}</div>
     <div class="mstats"><div><span>${t('eloChange')}</span><b>${S.elo} <em class="${de>=0?'up':'dn'}">${de>=0?'+':''}${de}</em></b></div><div><span>${t('xpGain')}</span><b>+${xp}</b></div></div>
     <div class="mbtns"><button class="btn primary" data-m="again">${t('again')}</button><button class="btn" data-m="pgn">PGN</button><button class="btn" data-m="menu">${t('menu')}</button></div>`);
    m.addEventListener('click',e=>{ const b=e.target.closest('[data-m]'); if(!b) return; const a=b.dataset.m;
      if(a==='pgn') copyText(G?G.game.pgn():''); else { m.close(); if(a==='again') go('setup'); else go('menu'); } });
  },700);
}

/* ================= Profile ================= */
function vProfile(p){
  const tot=S.w+S.d+S.l, pc=n=>tot?Math.round(n*100/tot):0;
  const favE=Object.entries(S.opens).sort((a,b)=>b[1]-a[1])[0];
  let fav='—', favN='';
  if(favE){ const o=OPENINGS.find(x=>x.n.en===favE[0]); fav=o?L(o.n):favE[0]; favN=`${favE[1]} ${t('games')} (${pc(favE[1])}%)`; }
  const wp=pc(S.w), dp=pc(S.d), lp=pc(S.l), a=wp*3.6, b=a+dp*3.6;
  const donut=tot?`conic-gradient(#4cc15a 0 ${a}deg,#9a9a9a ${a}deg ${b}deg,#d6483c ${b}deg 360deg)`:'conic-gradient(#333 0 360deg)';
  const all=p.all, rows=(all?S.games:S.games.slice(0,6));
  const dtf=d=>new Date(d).toLocaleDateString(lang()==='uk'?'uk-UA':'en-GB',{day:'numeric',month:'short'});
  app.innerHTML=`<div class="screen wide">${header(t('profile'),'menu','<button class="icon" data-act="editName">✎</button>')}
  <div class="phero"><div class="pav">${img('w','n')}<span class="crown">♛</span></div>
   <div class="pmeta"><h2>${esc(S.name)}</h2><div class="muted">ID: #${S.id}</div><div class="flagrow"><i class="flag"></i> ${t('country')}</div></div>
   <div class="eloBadge"><span>${t('elo')}</span><b>${S.elo}</b></div></div>
  <div class="card xp"><div class="xph"><b>${t('lvl')} ${S.lvl}</b><span>${S.xp} / ${need(S.lvl)} XP</span></div><div class="bar"><div style="width:${Math.min(100,S.xp*100/need(S.lvl))}%"></div></div></div>
  <div class="tiles"><div class="tile"><span>🏆</span><small>${t('wins')}</small><b>${S.w}</b></div><div class="tile"><span>🤝</span><small>${t('draws')}</small><b>${S.d}</b></div><div class="tile"><span>⚔</span><small>${t('losses')}</small><b>${S.l}</b></div><div class="tile"><span>◎</span><small>${t('winrate')}</small><b>${wp}%</b></div></div>
  <div class="two"><div class="card"><div class="lbl">${t('favOpen')}</div><div class="fav"><b>${esc(fav)}</b><small>${favN}</small></div></div>
   <div class="card"><div class="lbl">${t('gameStats')}</div><div class="stat"><div class="donut" style="background:${donut}"><div><b>${tot}</b><small>${t('games')}</small></div></div>
   <ul class="leg"><li><i style="background:#4cc15a"></i>${t('wins')} — ${S.w} (${wp}%)</li><li><i style="background:#9a9a9a"></i>${t('draws')} — ${S.d} (${dp}%)</li><li><i style="background:#d6483c"></i>${t('losses')} — ${S.l} (${lp}%)</li></ul></div></div></div>
  <div class="hh"><h3>${t('history')}</h3>${S.games.length>6?`<button class="lnk" data-act="allGames" data-v="${all?0:1}">${all?t('less'):t('all')+' ›'}</button>`:''}</div>
  <div class="card hist">${rows.length?rows.map((g,i)=>`<div class="hrow" data-act="game" data-i="${i}"><span class="hp">${img(g.color==='w'?'w':'b','p','xs')}</span><b>${t('botName')}</b><span class="muted">(${g.oppElo})</span><span class="chip ${g.res}">${g.res==='w'?t('win'):g.res==='d'?t('drw'):t('loss')}</span><span class="muted tc">${g.tc}</span><span class="muted dt">${dtf(g.date)}</span><span class="chev">›</span></div>`).join(''):`<div class="empty">${t('noGames')}</div>`}</div></div>`;
}

/* ================= Theory ================= */
const TH={sec:'basics',tab:'pieces',piece:'n',cat:'all',q:'',op:'sicilian',vi:-1,step:99};
function miniBoard(map,dots,id){
  let h=`<div class="mini" ${id?`id="${id}"`:''}>`;
  for(let r=7;r>=0;r--)for(let f=0;f<8;f++){
    const sq=FILES[f]+(r+1), p=map[sq];
    h+=`<div class="${(f+r)%2===0?'d':'l'}">${p?img(p[0],p[1]):''}${dots&&dots.indexOf(sq)>=0?'<i class="dot"></i>':''}</div>`;
  } return h+'</div>';
}
function mapFromGame(g){ const m={}; g.board().forEach((row,r)=>row.forEach((p,c)=>{ if(p) m[FILES[c]+(8-r)]=p.color+p.type; })); return m; }
function opLine(){
  const o=OPENINGS.find(x=>x.id===TH.op); const m=(TH.vi<0?o.m:o.v[TH.vi].m).split(' '); return {o:o,moves:m};
}
function opGame(){ const {moves}=opLine(); const g=new Chess(); for(let i=0;i<TH.step&&i<moves.length;i++) g.move(moves[i]); return g; }
function vTheory(){
  const side=`<nav class="tside"><button class="${TH.sec==='basics'?'on':''}" data-act="thsec" data-v="basics">🎓 ${t('basics')}</button><button class="${TH.sec==='open'?'on':''}" data-act="thsec" data-v="open">📖 ${t('openings')}</button></nav>`;
  app.innerHTML=`<div class="screen wide">${header(t('theory'),'menu')}<div class="tlayout">${side}<div class="tmain" id="tmain"></div></div></div>`;
  TH.sec==='basics'?renderBasics():renderOpenings();
}
function renderBasics(){
  const tabs=[['pieces','t_pieces'],['rules','t_rules'],['stages','t_stages'],['princ','t_princ']];
  let body='';
  if(TH.tab==='pieces'){
    const P=PIECES.find(x=>x.k===TH.piece);
    const map={}; map[P.at]=P.col+P.k;
    body=`<div class="pcsplit"><div class="plist">${PIECES.map(x=>`<button class="${x.k===TH.piece?'on':''}" data-act="thpiece" data-v="${x.k}">${img('w',x.k,'xs')} ${t(NAMES[x.k])}</button>`).join('')}</div>
     <div class="card pdemo">${miniBoard(map,P.dots)}<div class="ptxt"><h3>${img('w',P.k,'xs')} ${t(NAMES[P.k])}</h3><div class="lbl">${t('howMoves')}</div><p>${L(P.mv)}</p><div class="lbl">${t('features')}</div><ul>${L(P.ft).map(x=>`<li>${x}</li>`).join('')}</ul></div></div></div>`;
  } else {
    const arr=TH.tab==='rules'?RULES:TH.tab==='stages'?STAGES:PRINCIPLES;
    body=`<div class="cards">${arr.map((x,i)=>`<div class="card info"><div class="num">${i+1}</div><div><h4>${L(x.t)}</h4><p>${L(x.d)}</p></div></div>`).join('')}</div>`;
  }
  $('#tmain').innerHTML=`<div class="thead"><h2>📖 ${t('basics')}</h2><p class="muted">${t('basicsSub')}</p></div>
   <div class="tabs">${tabs.map(x=>`<button class="${TH.tab===x[0]?'on':''}" data-act="thtab" data-v="${x[0]}">${t(x[1])}</button>`).join('')}</div>${body}`;
}
const CATS=[['all','allOp'],['open','c_open'],['semi','c_semi'],['closed','c_closed'],['flank','c_flank'],['indian','c_indian'],['gambit','c_gambit']];
function renderOpenings(){
  const q=TH.q.trim().toLowerCase();
  const list=OPENINGS.filter(o=>(TH.cat==='all'||o.cat===TH.cat)&&(!q||L(o.n).toLowerCase().indexOf(q)>=0||o.n.en.toLowerCase().indexOf(q)>=0));
  if(!list.find(o=>o.id===TH.op)&&list.length){ TH.op=list[0].id; TH.vi=-1; TH.step=opLine().moves.length; }
  const {o,moves}=opLine();
  const nm=m=>{ const g=new Chess(); const out=[]; m.forEach((x,i)=>{ out.push((i%2===0?(i/2+1)+'. ':'')+x); }); return out.join(' ')};
  $('#tmain').innerHTML=`<div class="thead"><h2>📖 ${t('openings')}</h2><p class="muted">${t('openSub')}</p></div>
   <input class="search" id="opq" placeholder="${t('search')}" value="${esc(TH.q)}">
   <div class="chips">${CATS.map(c=>`<button class="${TH.cat===c[0]?'on':''}" data-act="thcat" data-v="${c[0]}">${t(c[1])}</button>`).join('')}</div>
   <div class="opsplit"><div class="oplist">${list.map(x=>`<button class="${x.id===TH.op?'on':''}" data-act="thop" data-v="${x.id}"><b>${L(x.n)}</b><small>${nm(x.m.split(' ').slice(0,4))}</small></button>`).join('')||'<div class="empty">—</div>'}</div>
   <div class="card opdet"><h3>${L(o.n)}</h3><div class="mvline">${nm(moves)}</div><p>${L(o.d)}</p>
   <div class="opboard">${miniBoard(mapFromGame(opGame()),null,'opb')}
   <div class="ctl"><button data-act="opstep" data-v="-1">‹</button><button data-act="opplay" id="opplay">▶</button><button data-act="opstep" data-v="1">›</button></div></div>
   <div class="lbl">${t('mainVars')}</div><div class="vars"><button class="${TH.vi<0?'on':''}" data-act="opvar" data-v="-1">${t('mainLine')} <small>${nm(o.m.split(' '))}</small></button>${o.v.map((v,i)=>`<button class="${TH.vi===i?'on':''}" data-act="opvar" data-v="${i}">${L(v.n)} <small>${nm(v.m.split(' '))}</small></button>`).join('')}</div></div></div>`;
  const inp=$('#opq'); if(inp){ inp.oninput=function(){ TH.q=inp.value; const pos=inp.selectionStart; renderOpenings(); const n=$('#opq'); n.focus(); n.setSelectionRange(pos,pos); }; }
}
function refreshOpBoard(){
  const b=$('#opb'); if(!b) return; const tmp=document.createElement('div'); tmp.innerHTML=miniBoard(mapFromGame(opGame()),null,'opb'); b.innerHTML=tmp.firstChild.innerHTML;
}

/* ================= Settings ================= */
const ST={tab:'general'};
function vSettings(){
  const tabs=[['general','general','⚙'],['graphics','graphics','🖼'],['audio','audio','🔊'],['language','language','🌐']];
  const tog=(k)=>`<button class="tog ${S.set[k]?'on':''}" data-act="tog" data-k="${k}"><i></i></button>`;
  const tr=Sound.tracks[S.set.track]||Sound.tracks[0];
  let body='';
  if(ST.tab==='general') body=`<div class="card"><h3>⚙ ${t('general')}</h3><div class="row"><span>${t('showMoves')}</span>${tog('showMoves')}</div><div class="row"><span>${t('autoFlip')}</span>${tog('autoFlip')}</div><div class="row"><span>${t('engSF').replace('Stockfish','')}</span><span class="muted">${Engine.getMode()==='stockfish'?'Stockfish':Engine.getMode()==='builtin'?'built-in':'…'}</span></div><button class="btn danger" data-act="clear">${t('clearData')}</button></div>`;
  if(ST.tab==='graphics') body=`<div class="card"><h3>🖼 ${t('graphics')}</h3><div class="row"><span>${t('themeLbl')}</span><div class="seg"><button class="${S.set.theme==='light'?'on':''}" data-act="theme" data-v="light">☀ ${t('light')}</button><button class="${S.set.theme==='dark'?'on':''}" data-act="theme" data-v="dark">☾ ${t('dark')}</button></div></div><div class="row"><span>${t('anim')}</span>${tog('anim')}</div></div>`;
  if(ST.tab==='audio') body=`<div class="card"><h3>♫ ${t('soundtrack')}</h3><div class="track"><button class="icon" data-act="trk" data-v="-1">‹</button><div class="tbox"><b>${tr.name}</b><small>${L(tr.sub)}</small></div><button class="icon" data-act="trk" data-v="1">›</button></div></div>
   <div class="card"><h3>🔊 ${t('audio')}</h3><div class="row sl"><span>${t('music')}</span><input type="range" min="0" max="100" value="${S.set.music}" data-inp="music" class="rng"><b id="v_music">${S.set.music}%</b></div><div class="row sl"><span>${t('sfx')}</span><input type="range" min="0" max="100" value="${S.set.sfx}" data-inp="sfx" class="rng"><b id="v_sfx">${S.set.sfx}%</b></div></div>`;
  if(ST.tab==='language') body=`<div class="card"><h3>🌐 ${t('language')}</h3><div class="langs"><button class="${lang()==='uk'?'on':''}" data-act="lang" data-v="uk"><i class="flag"></i> Українська ${lang()==='uk'?'✓':''}</button><button class="${lang()==='en'?'on':''}" data-act="lang" data-v="en">🇬🇧 English ${lang()==='en'?'✓':''}</button></div></div>`;
  app.innerHTML=`<div class="screen wide">${header(t('settings'),'menu')}<div class="tlayout"><nav class="tside">${tabs.map(x=>`<button class="${ST.tab===x[0]?'on':''}" data-act="sttab" data-v="${x[0]}">${x[2]} ${t(x[1])}</button>`).join('')}</nav><div class="tmain">${body}</div></div></div>`;
}

/* ================= Events ================= */
const acts={
  go(d){ Sound.sfx('click'); go(d.s); },
  cfg(d){ S.cfg[d.k]=d.v; save(); vSetup(); },
  startGame(){ save(); startGame(); },
  sq(d){ onSquare(d.sq); },
  flip(){ if(!G) return; G.flipped=!G.flipped; renderAll(false); },
  undo(){
    if(!G||G.thinking||G.over) return; const g=G.game, n=g.history().length;
    if(g.turn()!==G.human||n<2) return;
    g.undo(); g.undo(); G.sel=null; G.targets=[]; const h=g.history({verbose:true}); G.last=h.length?{from:h[h.length-1].from,to:h[h.length-1].to}:null; renderAll(false); Sound.sfx('click');
    if(g.turn()!==G.human) botTurn();
  },
  resign(){ if(!G||G.over) return;
    const m=modal(`<div class="mt">${t('confirmResign')}</div><div class="mbtns"><button class="btn danger" data-m="y">${t('yes')}</button><button class="btn" data-m="n">${t('no')}</button></div>`);
    m.addEventListener('click',e=>{ const b=e.target.closest('[data-m]'); if(!b) return; m.close(); if(b.dataset.m==='y') finish(botColor(),'r_res'); }); },
  offerDraw(){ if(!G||G.over||G.thinking) return;
    const n=G.game.history().length; const botEvalForBot=G.human==='w'?-G.ev:G.ev;
    if(n>=20 && botEvalForBot<=40 && G.evKnown){ finish('d','r_agree'); } else toast(t('drawDecl')); },
  pgn(){ if(G) copyText(G.game.pgn()); },
  exitGame(){ go('menu'); },
  editName(){
    const m=modal(`<div class="mt">${t('editName')}</div><input class="search" id="nm" maxlength="18" value="${esc(S.name)}"><div class="mbtns"><button class="btn primary" data-m="s">${t('save')}</button><button class="btn" data-m="c">${t('cancel')}</button></div>`);
    m.addEventListener('click',e=>{ const b=e.target.closest('[data-m]'); if(!b) return; if(b.dataset.m==='s'){ const v=$('#nm').value.trim(); if(v){S.name=v;save();} } m.close(); vProfile({}); }); },
  allGames(d){ vProfile({all:d.v==='1'}); },
  game(d){ const g=S.games[+d.i]; if(!g) return;
    const m=modal(`<div class="mt">${t('botName')} ${g.oppElo} · ${g.res==='w'?t('win'):g.res==='d'?t('drw'):t('loss')}</div><textarea class="pgn" readonly>${esc(g.pgn)}</textarea><div class="mbtns"><button class="btn primary" data-m="c">PGN</button><button class="btn" data-m="x">${t('close')}</button></div>`);
    m.addEventListener('click',e=>{ const b=e.target.closest('[data-m]'); if(!b) return; if(b.dataset.m==='c') copyText(g.pgn); else m.close(); }); },
  thsec(d){ TH.sec=d.v; vTheory(); },
  thtab(d){ TH.tab=d.v; renderBasics(); },
  thpiece(d){ TH.piece=d.v; renderBasics(); },
  thcat(d){ TH.cat=d.v; renderOpenings(); },
  thop(d){ TH.op=d.v; TH.vi=-1; TH.step=opLine().moves.length; renderOpenings(); },
  opvar(d){ TH.vi=+d.v; TH.step=opLine().moves.length; renderOpenings(); },
  opstep(d){ const n=opLine().moves.length; TH.step=Math.max(0,Math.min(n,Math.min(TH.step,n)+ +d.v)); refreshOpBoard(); Sound.sfx('move'); },
  opplay(){
    if(opTimer){ clearInterval(opTimer); opTimer=null; const b=$('#opplay'); if(b) b.textContent='▶'; return; }
    const n=opLine().moves.length; if(TH.step>=n) TH.step=0; refreshOpBoard();
    const b=$('#opplay'); if(b) b.textContent='❚❚';
    opTimer=setInterval(()=>{ TH.step++; refreshOpBoard(); Sound.sfx('move'); if(TH.step>=opLine().moves.length){ clearInterval(opTimer); opTimer=null; const bb=$('#opplay'); if(bb) bb.textContent='▶'; } },900); },
  sttab(d){ ST.tab=d.v; vSettings(); },
  tog(d){ S.set[d.k]=!S.set[d.k]; save(); vSettings(); },
  theme(d){ S.set.theme=d.v; save(); applyTheme(); vSettings(); },
  lang(d){ S.set.lang=d.v; save(); applyTheme(); vSettings(); },
  trk(d){ S.set.track=Sound.setTrack(S.set.track+ +d.v); save(); vSettings(); },
  clear(){ const m=modal(`<div class="mt">${t('confirmClear')}</div><div class="mbtns"><button class="btn danger" data-m="y">${t('yes')}</button><button class="btn" data-m="n">${t('no')}</button></div>`);
    m.addEventListener('click',e=>{ const b=e.target.closest('[data-m]'); if(!b) return; m.close(); if(b.dataset.m==='y'){ const set=S.set; S=Object.assign({},JSON.parse(JSON.stringify(DEF)),{set:set,id:S.id,name:S.name}); save(); vSettings(); } }); }
};
app.addEventListener('click',e=>{ const el=e.target.closest('[data-act]'); if(!el) return; Sound.unlock(); const f=acts[el.dataset.act]; if(f) f(el.dataset,el); });
app.addEventListener('input',e=>{
  const k=e.target.dataset.inp; if(!k) return; const v=+e.target.value;
  if(k==='level'){ S.cfg.level=v; save(); const lv=levelOf(v); const b=$('.lvbig'); if(b) b.innerHTML=`Stockfish <b>~${lv.elo}</b> ${t('elo')}`; }
  if(k==='music'){ S.set.music=v; Sound.setMusic(v); save(); $('#v_music').textContent=v+'%'; }
  if(k==='sfx'){ S.set.sfx=v; Sound.setSfx(v); save(); $('#v_sfx').textContent=v+'%'; Sound.sfx('move'); }
});
document.addEventListener('pointerdown',()=>Sound.unlock(),{once:true});
window.addEventListener('resize',()=>{});

/* ================= Boot ================= */
applyTheme();
Sound.setMusic(S.set.music); Sound.setSfx(S.set.sfx); Sound.setTrack(S.set.track);
Engine.onReady(()=>{ engStat(); if(cur==='game'&&G){ G.sfPlayed=Engine.getMode()==='stockfish'; renderStrips(); engWarn(); } });
Engine.init();
save();
vMenu();
})();
