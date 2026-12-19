if("caches" in window){caches.keys().then(function(ks){ks.forEach(function(k){if(k!=="mateus-chess-v47")caches.delete(k);});});}
(function(){
"use strict";
var defEvt=null;
if("serviceWorker" in navigator){window.addEventListener("load",function(){navigator.serviceWorker.register("sw.js?v=48").catch(function(){});});}
function tr(k){var sv={};try{sv=JSON.parse(localStorage.getItem("mateus_chess_v1")||"{}");}catch(e){}var l=(sv.set&&sv.set.lang)||"uk";var d=(window.I18N&&(I18N[l]||I18N.uk))||{};return d[k]||k;}
function mountBtn(){var mb=document.querySelector(".menu-btns");if(!mb||!defEvt||mb.querySelector(".pwa-btn"))return;var b=document.createElement("button");b.type="button";b.className="pwa-btn";b.textContent=tr("installBtn");b.onclick=function(){if(!defEvt)return;defEvt.prompt();defEvt.userChoice.finally(function(){defEvt=null;b.remove();});};mb.after(b);}
window.addEventListener("beforeinstallprompt",function(e){e.preventDefault();defEvt=e;mountBtn();});
setInterval(mountBtn,700);
})();
