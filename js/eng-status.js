(function(){
"use strict";
function upd(){
  if(!window.Engine||!Engine.info) return;
  var i=Engine.info();
  var txt=i.mode==="stockfish"?"Stockfish ✓ ("+i.file+")":(i.mode==="builtin"?"built-in ✗ "+(i.file||"no file")+(i.err?" · "+i.err:""):"loading… ("+(i.file||"?")+")");
  document.querySelectorAll("#app .card .row span.muted").forEach(function(el){
    if(el.textContent!==txt) el.textContent=txt;
  });
}
setInterval(upd,400);
upd();
})();
