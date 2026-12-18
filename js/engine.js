// Stockfish (WASM / asm.js) in a Web Worker + a small built-in fallback bot
window.Engine = (function(){
  let worker=null, mode='loading', cb=null, lastCp=null, lastMate=null, stage=0, watchdog=null, readyFns=[];
  const VAL={p:100,n:320,b:330,r:500,q:900,k:0};
  function setMode(m){ mode=m; readyFns.forEach(f=>f(m)); }

  function init(){
    if(!window.SF_FILE){ setMode('builtin'); return; }
    try{ worker=new Worker('engine/'+window.SF_FILE); }catch(e){ setMode('builtin'); return; }
    worker.onerror=function(){ if(mode==='loading') setMode('builtin'); else if(cb){ const c=cb; cb=null; fallback(c.fen,c.lvl,c.fn); } };
    worker.onmessage=function(e){
      const line=typeof e.data==='string'?e.data:(e.data&&e.data.data)||'';
      if(typeof line!=='string') return;
      if(line.indexOf('uciok')===0 || line==='uciok'){ worker.postMessage('isready'); }
      else if(line==='readyok'){ if(mode==='loading'){ setMode('stockfish'); clearTimeout(watchdog); } }
      else if(line.indexOf('info')===0){
        const m=line.match(/score (cp|mate) (-?\d+)/);
        if(m){ if(m[1]==='cp'){lastCp=+m[2];lastMate=null}else{lastMate=+m[2];lastCp=null} }
      } else if(line.indexOf('bestmove')===0){
        const mv=line.split(' ')[1];
        if(cb){ const c=cb; cb=null; c.fn(mv==='(none)'?null:mv, evalWhite(c.fen)); }
      }
    };
    worker.postMessage('uci');
    watchdog=setTimeout(function(){ if(mode==='loading') setMode('builtin'); },25000);
  }

  // evaluation from White's point of view, centipawns
  function evalWhite(fen){
    const side=fen.split(' ')[1];
    let cp = lastMate!==null ? (lastMate>0?1500:-1500) : (lastCp===null?0:lastCp);
    if(lastMate!==null && lastMate===0) cp=-1500;
    return side==='w'?cp:-cp;
  }

  function ask(fen, lvl, fn){
    if(mode!=='stockfish'){ return fallback(fen,lvl,fn); }
    cb={fen:fen,lvl:lvl,fn:fn}; lastCp=null; lastMate=null;
    worker.postMessage('setoption name Skill Level value '+lvl.skill);
    if(lvl.uci){
      worker.postMessage('setoption name UCI_LimitStrength value true');
      worker.postMessage('setoption name UCI_Elo value '+Math.max(1320,Math.min(3190,lvl.uci)));
    } else {
      worker.postMessage('setoption name UCI_LimitStrength value false');
    }
    worker.postMessage('position fen '+fen);
    worker.postMessage('go '+(lvl.depth?('depth '+lvl.depth+' '):'')+'movetime '+lvl.ms);
    // safety net: if engine freezes
    const mine=cb;
    setTimeout(function(){ if(cb===mine){ worker.postMessage('stop'); setTimeout(function(){ if(cb===mine){ cb=null; fallback(fen,lvl,fn);} },1500); } }, lvl.ms+6000);
  }

  // ---------- built-in fallback ----------
  function material(g){
    let s=0; const b=g.board();
    for(let r=0;r<8;r++)for(let c=0;c<8;c++){
      const p=b[r][c]; if(!p) continue;
      let v=VAL[p.type];
      const cen=3.5-Math.abs(3.5-c)+3.5-Math.abs(3.5-r);
      v+= (p.type==='p'||p.type==='n'||p.type==='b') ? cen*4 : 0;
      if(p.type==='p') v+= (p.color==='w'?(6-r):(r-1))*6;
      s+= p.color==='w'?v:-v;
    }
    return s;
  }
  function search(g,d,a,b){
    if(d===0){ const e=material(g); return g.turn()==='w'?e:-e; }
    const ms=g.moves(); if(!ms.length) return g.in_check()?-99000-d:0;
    ms.sort((x,y)=>(y.indexOf('x')>=0)-(x.indexOf('x')>=0));
    let best=-1e9;
    for(const m of ms){ g.move(m); const s=-search(g,d-1,-b,-a); g.undo(); if(s>best)best=s; if(best>a)a=best; if(a>=b)break; }
    return best;
  }
  function fallback(fen,lvl,fn){
    setTimeout(function(){
      const g=new Chess(fen), ms=g.moves({verbose:true});
      if(!ms.length) return fn(null,0);
      const depth= lvl.elo<=700?1 : lvl.elo<=1500?2 : 3;
      let best=null,bs=-1e9;
      const noise= lvl.elo<=900?80:lvl.elo<=1500?25:0;
      for(const m of ms){
        g.move(m); const s=-search(g,depth-1,-1e9,1e9)+(Math.random()*noise); g.undo();
        if(s>bs){bs=s;best=m;}
      }
      const cp=g.turn()==='w'?bs:-bs;
      fn(best.from+best.to+(best.promotion||''), Math.max(-1500,Math.min(1500,cp)));
    },60);
  }

  return {
    init, ask,
    getMode(){ return mode; },
    onReady(f){ readyFns.push(f); },
    stop(){ if(worker&&cb){ cb=null; worker.postMessage('stop'); } }
  };
})();
