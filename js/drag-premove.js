(function(){
"use strict";
var pm=null,drag=null,lastTurn=null;
function sqAt(x,y){var el=document.elementFromPoint(x,y);return el?el.closest(".board .sq[data-sq]"):null;}
function clearPm(){pm=null;document.querySelectorAll(".sq.premove").forEach(function(s){s.classList.remove("premove");});}
function paintPm(){document.querySelectorAll(".sq.premove").forEach(function(s){s.classList.remove("premove");});if(!pm)return;[pm.from,pm.to].forEach(function(id){var s=document.querySelector(".board .sq[data-sq=\""+id+"\"]");if(s)s.classList.add("premove");});}
function tryExecPm(){if(!pm||!window.G||!G.game||G.over)return;if(G.mode==="local"||G.game.turn()!==G.human)return;var mv=pm;clearPm();var f=document.querySelector(".board .sq[data-sq=\""+mv.from+"\"]");var t=document.querySelector(".board .sq[data-sq=\""+mv.to+"\"]");if(f&&t){f.click();setTimeout(function(){t.click();},25);}}
setInterval(function(){if(!window.G||!G.game)return;var t=G.game.turn();if(t!==lastTurn){lastTurn=t;if(t===G.human&&pm)setTimeout(tryExecPm,70);}paintPm();},120);
document.addEventListener("pointerdown",function(e){if(e.button&&e.button!==0)return;var sq=e.target.closest(".board .sq[data-sq]");if(!sq){if(pm&&e.target.closest(".board"))clearPm();return;}if(!window.G||!G.game||G.over)return;var pc=sq.querySelector(".pc");var id=sq.dataset.sq;var p=G.game.get(id);if(!pc||!p)return;if(G.mode!=="local"&&p.color!==G.human)return;e.preventDefault();var g=pc.cloneNode(true);var r=sq.getBoundingClientRect();g.className="pc drag-ghost";g.style.width=r.width+"px";g.style.height=r.height+"px";g.style.left=e.clientX+"px";g.style.top=e.clientY+"px";document.body.appendChild(g);document.body.classList.add("dragging-piece");pc.style.opacity="0.28";drag={from:id,pc:pc,ghost:g,over:null};},{passive:false});
document.addEventListener("pointermove",function(e){if(!drag)return;e.preventDefault();drag.ghost.style.left=e.clientX+"px";drag.ghost.style.top=e.clientY+"px";var sq=sqAt(e.clientX,e.clientY);if(drag.over&&drag.over!==sq)drag.over.classList.remove("drag-over");drag.over=sq;if(sq&&sq.dataset.sq!==drag.from)sq.classList.add("drag-over");},{passive:false});
function endDrag(e){if(!drag)return;var d=drag;drag=null;document.body.classList.remove("dragging-piece");d.ghost.remove();d.pc.style.opacity="";if(d.over)d.over.classList.remove("drag-over");var toSq=sqAt(e.clientX,e.clientY);if(!toSq)return;var to=toSq.dataset.sq;if(!to||to===d.from){if(pm)clearPm();return;}if(window.G&&G.mode!=="local"&&G.game.turn()!==G.human){pm={from:d.from,to:to};paintPm();return;}clearPm();var f=document.querySelector(".board .sq[data-sq=\""+d.from+"\"]");if(f)f.click();setTimeout(function(){var t=document.querySelector(".board .sq[data-sq=\""+to+"\"]");if(t)t.click();},15);}
document.addEventListener("pointerup",endDrag);
document.addEventListener("pointercancel",endDrag);
document.addEventListener("contextmenu",function(e){if(e.target.closest(".board")&&pm){e.preventDefault();clearPm();}});
})();
