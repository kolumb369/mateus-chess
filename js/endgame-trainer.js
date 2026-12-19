(function(){
"use strict";
var POS=[{id:"q",t:"Мат ферзем",fen:"4k3/8/8/8/8/8/4Q3/4K3 w - - 0 1"},{id:"r",t:"Мат турою",fen:"4k3/8/8/8/8/8/4R3/4K3 w - - 0 1"},{id:"p",t:"Король і пішак",fen:"8/8/4k3/8/4P3/4K3/8/8 w - - 0 1"},{id:"re",t:"Ладійний ендшпіль",fen:"3r4/5pk1/6p1/8/4P3/5PK1/3R4/8 w - - 0 1"},{id:"bb",t:"Два слони",fen:"4k3/8/8/8/8/8/2BB4/4K3 w - - 0 1"}];
var cur=null;
function startEg(id){cur=POS.find(function(x){return x.id===id;})||POS[0];if(!window.G)return;G.mode="endgame";G.game=new Chess(cur.fen);G.human="w";G.over=false;G.sel=null;G.legal=[];G.last=null;if(typeof render==="function")render();upd();}
function upd(){var bar=document.getElementById("egBar");if(!window.G||G.mode!=="endgame"||!cur){if(bar)bar.remove();return;}var st=document.querySelector(".status");if(!st)return;if(!bar){bar=document.createElement("div");bar.id="egBar";bar.className="pz-bar";st.after(bar);}st.textContent=G.game.in_checkmate()?"✓ "+cur.t:cur.t;bar.innerHTML="<span><b>"+cur.t+"</b></span><div class=\"pz-acts\"><button type=\"button\" class=\"ok\" data-eg=\"next\">&rarr;</button></div>";bar.onclick=function(e){if(e.target.closest("[data-eg=next]"))startEg(POS[(POS.indexOf(cur)+1)%POS.length].id);};}
setInterval(upd,250);
window.MateusEndgame={start:startEg};
})();
