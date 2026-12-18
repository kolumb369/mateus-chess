window.Sound = (function(){
  let ctx=null, master=null, musicGain=null, sfxVol=0.8, musicVol=0.4, track=0, timer=null, started=false;
  const TRACKS=[
    {name:'Mateus Theme', sub:{uk:'Основний саундтрек',en:'Main soundtrack'}, chords:[[110,164.8,220,261.6],[87.3,130.8,174.6,220],[98,146.8,196,246.9],[82.4,123.5,164.8,207.7]], step:7},
    {name:'Night Gambit', sub:{uk:'Нічна партія',en:'Night game'}, chords:[[73.4,110,146.8,174.6],[65.4,98,130.8,164.8],[58.3,87.3,116.5,146.8],[55,82.4,110,130.8]], step:9},
    {name:'Quiet Endgame', sub:{uk:'Тихий ендшпіль',en:'Quiet endgame'}, chords:[[130.8,196,261.6,329.6],[123.5,185,246.9,311.1],[116.5,174.6,233.1,293.7],[110,164.8,220,277.2]], step:8}
  ];
  function init(){
    if(ctx) return true;
    try{
      ctx=new (window.AudioContext||window.webkitAudioContext)();
      master=ctx.createGain(); master.gain.value=1; master.connect(ctx.destination);
      musicGain=ctx.createGain(); musicGain.gain.value=musicVol*0.18; musicGain.connect(master);
    }catch(e){ctx=null;return false}
    return true;
  }
  function resume(){ if(init() && ctx.state==='suspended') ctx.resume(); }
  function tone(f,t0,dur,type,vol,dest){
    const o=ctx.createOscillator(), g=ctx.createGain();
    o.type=type; o.frequency.value=f;
    g.gain.setValueAtTime(0.0001,t0);
    g.gain.exponentialRampToValueAtTime(Math.max(vol,0.0002),t0+0.01);
    g.gain.exponentialRampToValueAtTime(0.0001,t0+dur);
    o.connect(g); g.connect(dest||master); o.start(t0); o.stop(t0+dur+0.05);
  }
  function noise(t0,dur,vol,freq){
    const n=Math.floor(ctx.sampleRate*dur), buf=ctx.createBuffer(1,n,ctx.sampleRate), d=buf.getChannelData(0);
    for(let i=0;i<n;i++) d[i]=(Math.random()*2-1)*(1-i/n);
    const s=ctx.createBufferSource(); s.buffer=buf;
    const f=ctx.createBiquadFilter(); f.type='bandpass'; f.frequency.value=freq; f.Q.value=1.2;
    const g=ctx.createGain(); g.gain.value=vol;
    s.connect(f); f.connect(g); g.connect(master); s.start(t0);
  }
  function sfx(kind){
    if(!ctx || sfxVol<=0) return; if(ctx.state==='suspended') ctx.resume();
    const t=ctx.currentTime, v=sfxVol;
    if(kind==='move'){ noise(t,0.06,0.5*v,1200); tone(190,t,0.09,'triangle',0.35*v); }
    else if(kind==='capture'){ noise(t,0.1,0.9*v,900); tone(130,t,0.14,'square',0.18*v); }
    else if(kind==='check'){ tone(660,t,0.12,'sine',0.3*v); tone(880,t+0.1,0.2,'sine',0.3*v); }
    else if(kind==='castle'){ noise(t,0.06,0.5*v,1200); tone(190,t,0.08,'triangle',0.3*v); noise(t+0.12,0.06,0.5*v,1200); tone(210,t+0.12,0.08,'triangle',0.3*v); }
    else if(kind==='win'){ [523,659,784,1047].forEach((f,i)=>tone(f,t+i*0.12,0.3,'sine',0.3*v)); }
    else if(kind==='lose'){ [392,349,311,262].forEach((f,i)=>tone(f,t+i*0.16,0.35,'triangle',0.3*v)); }
    else if(kind==='draw'){ [440,440].forEach((f,i)=>tone(f,t+i*0.2,0.3,'sine',0.25*v)); }
    else if(kind==='click'){ tone(500,t,0.04,'sine',0.15*v); }
  }
  function playChord(){
    if(!ctx || musicVol<=0) return;
    const tr=TRACKS[track], t=ctx.currentTime, ch=tr.chords[Math.floor(t/tr.step)%tr.chords.length];
    const lp=ctx.createBiquadFilter(); lp.type='lowpass'; lp.frequency.value=900; lp.connect(musicGain);
    ch.forEach((f,i)=>{
      const o=ctx.createOscillator(), g=ctx.createGain();
      o.type=i%2?'sine':'triangle'; o.frequency.value=f; o.detune.value=(i-1.5)*4;
      g.gain.setValueAtTime(0.0001,t);
      g.gain.linearRampToValueAtTime(0.5,t+tr.step*0.35);
      g.gain.linearRampToValueAtTime(0.0001,t+tr.step+1.5);
      o.connect(g); g.connect(lp); o.start(t); o.stop(t+tr.step+1.6);
    });
  }
  function startMusic(){
    if(!init()) return; resume();
    if(timer) clearInterval(timer);
    if(musicVol<=0) return;
    started=true; playChord();
    timer=setInterval(playChord, TRACKS[track].step*1000);
  }
  return {
    tracks:TRACKS,
    unlock(){ resume(); if(!started && musicVol>0) startMusic(); },
    sfx,
    setSfx(p){ sfxVol=p/100; },
    setMusic(p){ musicVol=p/100; if(musicGain) musicGain.gain.value=musicVol*0.18; if(musicVol>0 && !timer && ctx) startMusic(); if(musicVol<=0 && timer){clearInterval(timer);timer=null;started=false;} },
    setTrack(i){ track=((i%TRACKS.length)+TRACKS.length)%TRACKS.length; if(timer){ startMusic(); } return track; }
  };
})();
