(function(){
"use strict";
var MODES=["bot","rated","online","local","puzzle","fen"];
function getMode(){var m=localStorage.getItem("mateus_setup_mode");return MODES.indexOf(m)>=0?m:"bot";}
function setMode(m){localStorage.setItem("mateus_setup_mode",m);}
function tr(k){var sv={};try{sv=JSON.parse(localStorage.getItem("mateus_chess_v1")||"{}");}catch(e){}var l=(sv.set&&sv.set.lang)||"uk";var d=(window.I18N&&(I18N[l]||I18N.uk))||{};var FB={uk:{modeLbl:"Режим гри",m_bot:"З ботом",m_rated:"Рейтингова",m_online:"Онлайн",m_local:"Сам із собою",m_puzzle:"Задачі",m_fen:"З позиції",m_onlineNote:"Підбір суперника з’явиться після підключення сервера.",m_puzzleNote:"Тактичний тренажер у підготовці — обери інший режим для партії.",m_fenPh:"Встав FEN (необов’язково)",m_fenBad:"Некоректний FEN",localOpp:"Другий гравець"},en:{modeLbl:"Game mode",m_bot:"Vs Bot",m_rated:"Rated",m_online:"Online",m_local:"Pass & Play",m_puzzle:"Puzzles",m_fen:"From FEN",m_onlineNote:"Matchmaking will go live once the game server is linked.",m_puzzleNote:"Tactics trainer is in progress — pick another mode to play.",m_fenPh:"Paste FEN (optional)",m_fenBad:"Invalid FEN",localOpp:"Second player"}};return d[k]||(FB[l]||FB.uk)[k]||k;}
function enhance(){
  var scr=document.querySelector("#app .screen");
  if(!scr||!scr.querySelector("[data-act=startGame]")) return;
  scr.classList.remove("narrow");
  scr.classList.add("setup-v2");
  scr.querySelectorAll(".card").forEach(function(c){c.classList.remove("card");c.classList.add("setup-sec");});
  if(scr.querySelector(".mode-grid")) return;
  var mode=getMode();
  var box=document.createElement("div");
  box.className="setup-sec";
  var lbl=document.createElement("div");lbl.className="lbl";lbl.textContent=tr("modeLbl");
  var grid=document.createElement("div");grid.className="mode-grid";
  MODES.forEach(function(m){var b=document.createElement("button");b.type="button";b.className="mode-btn"+(m===mode?" on":"");b.dataset.mode=m;b.textContent=tr("m_"+m);grid.appendChild(b);});
  var ex=document.createElement("div");ex.id="modeExtra";
  box.appendChild(lbl);box.appendChild(grid);box.appendChild(ex);
  var hdr=scr.querySelector("header");
  if(hdr) hdr.after(box); else scr.prepend(box);
  function sync(){
    var cur=getMode();ex.innerHTML="";
    if(cur==="online"||cur==="puzzle"){var n=document.createElement("div");n.className="setup-note";n.textContent=tr(cur==="online"?"m_onlineNote":"m_puzzleNote");ex.appendChild(n);}
    if(cur==="fen"){var inp=document.createElement("input");inp.className="setup-fen";inp.placeholder=tr("m_fenPh");inp.value=localStorage.getItem("mateus_setup_fen")||"";inp.oninput=function(){localStorage.setItem("mateus_setup_fen",inp.value.trim());};ex.appendChild(inp);}
    var rng=scr.querySelector("[data-inp=level]");
    if(rng){var h=rng.closest(".setup-sec");if(h)h.style.display=(cur==="local"||cur==="online"||cur==="puzzle")?"none":"";}
  }
  grid.addEventListener("click",function(e){var b=e.target.closest("[data-mode]");if(!b)return;setMode(b.dataset.mode);grid.querySelectorAll(".mode-btn").forEach(function(x){x.classList.toggle("on",x===b);});sync();});
  sync();
}
document.addEventListener("click",function(e){var st=e.target.closest("[data-act=startGame]");if(!st)return;var m=getMode();if(m==="online"||m==="puzzle"){e.stopImmediatePropagation();e.preventDefault();alert(tr(m==="online"?"m_onlineNote":"m_puzzleNote"));return;}if(m==="fen"){var f=(localStorage.getItem("mateus_setup_fen")||"").trim();if(f){var test=new Chess();if(!test.load(f)){e.stopImmediatePropagation();e.preventDefault();alert(tr("m_fenBad"));return;}}}},true);
var app=document.getElementById("app");
if(app) new MutationObserver(enhance).observe(app,{childList:true,subtree:true});
enhance();
})();
