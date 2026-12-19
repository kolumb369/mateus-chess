(function(){
"use strict";
var LINES=[
  {id:"it_g",uk:"Італійська партія",en:"Italian Game",side:"w",m:["e2e4","e7e5","g1f3","b8c6","f1c4","f8c5","c2c3","g8f6","d2d4","e5d4","c3d4"]},
  {id:"sic_n",uk:"Сицилійський захист",en:"Sicilian Defense",side:"b",m:["e2e4","c7c5","g1f3","d7d6","d2d4","c5d4","f3d4","g8f6","b1c3","a7a6"]},
  {id:"qg_d",uk:"Ферзевий гамбіт",en:"Queen's Gambit",side:"w",m:["d2d4","d7d5","c2c4","e7e6","b1c3","g8f6","c1g5","f8e7","e2e3"]},
  {id:"ruy_m",uk:"Іспанська партія",en:"Ruy Lopez",side:"w",m:["e2e4","e7e5","g1f3","b8c6","f1b5","a7a6","b5a4","g8f6","e1g1","f8e7"]},
  {id:"fr_a",uk:"Французький захист",en:"French Defense",side:"b",m:["e2e4","e7e6","d2d4","d7d5","e4e5","c7c5","c2c3","b8c6","g1f3"]},
  {id:"ck_c",uk:"Захист Каро-Канн",en:"Caro-Kann",side:"b",m:["e2e4","c7c6","d2d4","d7d5","b1c3","d5e4","c3e4","c8f5"]}
];
var cur=null,ply=0,done=false;
function startLine(id){cur=LINES.find(function(x){return x.id===id;})||LINES[0];ply=0;done=false;if(!window.G)return;G.mode="opening";G.game=new Chess();G.human=cur.side;G.over=false;G.sel=null;G.legal=[];G.last=null;if(typeof render==="function")render();if(cur.side==="b")setTimeout(reply,240);upd();}
function reply(){if(!cur||ply>=cur.m.length||done)return;var s=cur.m[ply];G.game.move({from:s.slice(0,2),to:s.slice(2,4),promotion:s[4]||"q"});ply++;if(typeof render==="function")render();if(ply>=cur.m.length){done=true;G.over=true;}upd();}
function upd(){var bar=document.getElementById("opBar");if(!window.G||G.mode!=="opening"||!cur){if(bar)bar.remove();return;}var st=document.querySelector(".status");if(!st)return;if(!bar){bar=document.createElement("div");bar.id="opBar";bar.className="pz-bar";st.after(bar);}st.textContent=done?"✓ "+cur.uk:cur.uk+" ("+ply+"/"+cur.m.length+")";bar.innerHTML="<span><b>"+cur.uk+"</b></span><div class=\"pz-acts\"><button type=\"button\" data-op=\"hint\">?</button><button type=\"button\" class=\"ok\" data-op=\"next\">&rarr;</button></div>";bar.onclick=function(e){var b=e.target.closest("[data-op]");if(!b)return;if(b.dataset.op==="next")startLine(LINES[(LINES.indexOf(cur)+1)%LINES.length].id);else if(cur.m[ply]){var mv=cur.m[ply];[mv.slice(0,2),mv.slice(2,4)].forEach(function(q){var el=document.querySelector(".board .sq[data-sq=\""+q+"\"]");if(el)el.classList.add("pz-hint");});}};}
setInterval(function(){if(!window.G||G.mode!=="opening"||!cur||done)return;var h=G.game.history({verbose:true});if(h.length<=ply)return;var l=h[h.length-1];if(l.from+l.to+(l.promotion||"")!==cur.m[ply]){G.game.undo();if(typeof render==="function")render();return;}ply++;document.querySelectorAll(".sq.pz-hint").forEach(function(s){s.classList.remove("pz-hint");});if(ply>=cur.m.length){done=true;G.over=true;upd();return;}setTimeout(reply,240);},200);
window.MateusOpening={start:startLine};
})();
