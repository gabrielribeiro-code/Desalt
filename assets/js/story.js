/* Narrativa por rolagem: o mesmo perfil muda de uma apresentação pouco profissional para uma profissional.
   Usa apenas CSS e um listener de rolagem (sem bibliotecas). */
(function(){
  var story=document.getElementById('historia');
  if(!story) return;
  document.documentElement.classList.add('js');
  var frases=story.querySelectorAll('.sx');
  var slots=story.querySelectorAll('.sp-slot');
  var posts=story.querySelector('.sp-posts');
  var reduzir=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var KINDS=['reel_produto','foto_produto','reel_como','foto_ambiente','drone_terreno','foto_equipe','corte_1','depo_2','drone_fachada'];

  /* ilustrações próprias (mesmas da simulação), uma por posição */
  slots.forEach(function(s,i){
    var pro=s.querySelector('.sp-pro');
    if(pro && window.tileSVG && KINDS[i]) pro.innerHTML=window.tileSVG(KINDS[i]);
  });

  if(reduzir){
    story.classList.add('estatica');
    return;
  }

  function fixa(x){ return x<0?0:(x>1?1:x); }

  function atualiza(){
    var r=story.getBoundingClientRect();
    var total=story.offsetHeight-window.innerHeight;
    var p=total>0 ? fixa(-r.top/total) : 1;

    /* t: 0 = perfil pouco profissional, 1 = perfil profissional */
    var t=fixa((p-0.44)/0.16);
    story.style.setProperty('--t', t.toFixed(3));
    story.style.setProperty('--intro', fixa(p/0.06).toFixed(3));
    if(posts) posts.textContent = t>0.5 ? '9' : '3';

    frases.forEach(function(el){
      var a=parseFloat(el.getAttribute('data-from')), b=parseFloat(el.getAttribute('data-to'));
      var entra=fixa((p-a)/0.03), sai=fixa((b-p)/0.03);
      var op=Math.min(entra,sai);
      el.style.opacity=op.toFixed(3);
      el.style.transform='translateY(calc(-50% + '+((1-entra)*16).toFixed(1)+'px))';
    });

    /* cada publicação troca em sequência, do topo para a base */
    slots.forEach(function(s,i){
      var k=fixa(t*1.3 - i*0.11);
      s.style.setProperty('--k', k.toFixed(3));
    });
  }

  var pendente=false;
  function agenda(){
    if(pendente) return;
    pendente=true;
    requestAnimationFrame(function(){ pendente=false; atualiza(); });
  }
  window.addEventListener('scroll', agenda, {passive:true});
  window.addEventListener('resize', agenda);
  atualiza();
})();
