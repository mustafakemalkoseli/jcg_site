(function(){
 var h=document.querySelector('.hero2'),rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
 if(h&&!rm&&matchMedia('(pointer:fine)').matches){h.addEventListener('pointermove',function(e){var r=h.getBoundingClientRect();
  h.style.setProperty('--mx',((e.clientX-r.left)/r.width-.5)*2);h.style.setProperty('--my',((e.clientY-r.top)/r.height-.5)*2);});}
 document.querySelectorAll('.show').forEach(function(w){
  var tr=w.querySelector('.track'),tb=w.querySelector('.gtabs'),bs=tb.querySelectorAll('button'),n=bs.length,cur=0,hedef=null,son;
  function adim(){return tr.children[1].offsetLeft-tr.children[0].offsetLeft}
  function isaret(i){cur=i;bs.forEach(function(b,k){b.setAttribute('aria-pressed',k===i?'true':'false')});
   var b=bs[i];tb.scrollTo({left:b.offsetLeft-tb.offsetLeft-(tb.clientWidth-b.offsetWidth)/2,behavior:rm?'auto':'smooth'});}
  function git(i){i=(i+n)%n;hedef=i;isaret(i);tr.scrollTo({left:i*adim(),behavior:rm?'auto':'smooth'});}
  bs.forEach(function(b,k){b.addEventListener('click',function(){git(k)})});
  w.querySelectorAll('.arr').forEach(function(a){a.addEventListener('click',function(){git(cur+ +a.dataset.d)})});
  tr.addEventListener('scroll',function(){clearTimeout(son);son=setTimeout(function(){hedef=null;var i=Math.round(tr.scrollLeft/adim());if(i!==cur)isaret(i);},140);
   if(hedef===null){var i=Math.round(tr.scrollLeft/adim());if(i!==cur)isaret(i);}},{passive:true});
  addEventListener('resize',function(){tr.scrollTo({left:cur*adim(),behavior:'auto'})});
 });
 var ph=document.querySelectorAll('.phones button');
 if(ph.length&&window.HTMLDialogElement){
  var d=document.createElement('dialog'),im=document.createElement('img'),x=document.createElement('button');d.className='lb';x.type='button';x.textContent='\u00d7';
  x.setAttribute('aria-label',document.documentElement.lang==='tr'?'Kapat':'Close');d.appendChild(im);d.appendChild(x);document.body.appendChild(d);
  ph.forEach(function(b){b.addEventListener('click',function(){var k=b.querySelector('img');im.src=k.src;im.alt=k.alt;d.showModal();});});
  d.addEventListener('click',function(){d.close();});
 }
 var els=document.querySelectorAll('.rv');
 if(!('IntersectionObserver' in window)||rm){els.forEach(function(e){e.classList.add('in')});return;}
 var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}})},{threshold:.12,rootMargin:'0px 0px -6% 0px'});
 els.forEach(function(e){io.observe(e)});
})();
