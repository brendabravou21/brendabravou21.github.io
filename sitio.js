const d=document,$=s=>[...d.querySelectorAll(s)];
if('IntersectionObserver' in window){
  d.documentElement.classList.add('js');
  const o=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('ya');o.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
  $('main h2,.marcas ul,.ult li,.ruta li,.reels a,.gal button,.charlas li,.temas li,.emb li,.col li,.cifras>div').forEach(e=>{
    e.classList.add('rev');
    if(e.matches('.ruta li,.reels a,.gal button,.temas li,.col li'))e.style.setProperty('--e',([...e.parentNode.children].indexOf(e)%5)*80+'ms');
    o.observe(e);
  });
  // Los videos se mueven al pasar el cursor; en celular, al quedar a la vista
  const v=$('.reels video'),q=matchMedia('(prefers-reduced-motion:reduce)').matches;
  if(!q&&matchMedia('(hover:hover)').matches)v.forEach(x=>{const a=x.closest('a');a.onmouseenter=a.onfocus=()=>x.play().catch(()=>{});a.onmouseleave=a.onblur=()=>x.pause()});
  else if(!q){const w=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting?e.target.play().catch(()=>{}):e.target.pause()),{threshold:.85});v.forEach(x=>w.observe(x))}
}
const g=d.querySelector('dialog.ver');
if(g){
  $('[data-f]').forEach(b=>b.onclick=()=>{const i=g.querySelector('img');i.src=b.dataset.f;i.alt=b.querySelector('img').alt;g.querySelector('p').textContent=b.textContent;g.showModal()});
  g.onclick=e=>{if(e.target===g||e.target.tagName==='BUTTON')g.close()};
}
$('[data-c]').forEach(b=>b.onclick=async()=>{
  const p=d.getElementById(b.dataset.c),t=b.textContent;
  try{await navigator.clipboard.writeText(p.textContent);b.textContent='Copiada'}
  catch{getSelection().selectAllChildren(p);b.textContent='Texto seleccionado, cópialo'}
  setTimeout(()=>b.textContent=t,2200);
});
