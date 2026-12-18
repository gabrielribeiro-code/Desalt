/* Antes e depois: uma linha arrastável sobre o celular (mouse, toque ou teclado). */
(function(){
  var box=document.getElementById('ad-phone');
  var controle=document.getElementById('ad-range');
  if(!box||!controle) return;
  function define(v){
    v=Math.max(0,Math.min(100,v));
    box.style.setProperty('--x', v+'%');
    controle.value=v;
  }
  controle.addEventListener('input', function(){ define(+controle.value); });
  var arrastando=false;
  function posicao(e){
    var r=box.getBoundingClientRect();
    return (e.clientX-r.left)/r.width*100;
  }
  box.addEventListener('pointerdown', function(e){
    arrastando=true;
    box.setPointerCapture(e.pointerId);
    define(posicao(e));
  });
  box.addEventListener('pointermove', function(e){ if(arrastando) define(posicao(e)); });
  ['pointerup','pointercancel'].forEach(function(ev){
    box.addEventListener(ev, function(){ arrastando=false; });
  });
})();
