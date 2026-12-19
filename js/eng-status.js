(function(){
"use strict";
var probed=null;
function probe(){if(probed!==null)return;probed="...";fetch("engine/"+(window.SF_FILE||"stockfish.js")+"?v=22",{method:"HEAD"}).then(function(r){probed=r.ok?"Stockfish ✓ ("+(window.SF_FILE||"stockfish.js")+")":"built-in ✗ HTTP "+r.status;}).catch(function(e){probed="built-in ✗ "+e.message;});}
function label(){if(window.Engine&&typeof Engine.info==="function"){var i=Engine.info();if(i&&i.mode)return i.mode==="stockfish"?"Stockfish ✓ ("+(i.file||window.SF_FILE||"stockfish.js")+")":(i.mode==="builtin"?"built-in ✗ "+(i.file||"no file")+(i.err?" · "+i.err:""):"loading… ("+(i.file||"?")+")");}if(window.Engine&&typeof Engine.getMode==="function"){var m=Engine.getMode();return m==="stockfish"?"Stockfish ✓ ("+(window.SF_FILE||"stockfish.js")+")":(m==="builtin"?"built-in ✗":m+"…");}probe();return probed;}
function upd(){var txt=label();if(!txt||txt==="...")return;document.querySelectorAll("#app .card .row span.muted").forEach(function(el){if(el.children.length===0&&/^(Stockfish|built-in|loading)/.test(el.textContent.trim())&&el.textContent!==txt)el.textContent=txt;});}
setInterval(upd,400);
upd();
})();
