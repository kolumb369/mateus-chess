(function(){
"use strict";
function upd(){
  if(!window.Engine||!Engine.info) return;
  var i=Engine.info();
  var txt=i.mode==="stockfish"?"Stockfish ✓ ("+i.file+")":(i.mode==="builtin"?"built-in ✗ "+(i.file||"no file")+(i.err?" · "+i.err:""):"loading… ("+(i.file||"?")+")");
  document.querySelectorAll("#app .card .row span.muted").forEach(function(el){
    if(/Stockfish|built-in|loading/.test(el.textContent)) el.textContent=txt;
  });
}
setInterval(upd,800);
var app=document.getElementById("app");
if(app) new MutationObserver(upd).observe(app,{childList:true,subtree:true});
})();
