/* Local picture viewer. Photo links also open directly without JavaScript. */
(() => {
  if (!window.HTMLDialogElement) return;
  const dialog = document.createElement('dialog');
  dialog.className = 'avv-view';
  dialog.setAttribute('aria-label','Photo viewer');
  dialog.innerHTML = '<div class="toolbar"><span aria-live="polite" class="count"></span><span class="spacer"></span><a target="_blank" rel="noopener">Open full image</a><button type="button" class="close" autofocus>Close</button></div><img alt=""><div class="legend" aria-live="polite"></div><div class="toolbar"><button type="button" class="prev">Previous</button><span class="spacer"></span><button type="button" class="next">Next</button></div>';
  const q = selector => dialog.querySelector(selector);
  let photos=[], index=0, x=null;
  function show(position){
    index=(position+photos.length)%photos.length;
    const a=photos[index], photo=a.querySelector('img');
    const caption=a.parentNode.querySelector('figcaption')?.textContent || '';
    q('img').src=photo.src;
    q('img').alt=photo.alt||caption;
    q('a').href=photo.src;
    q('.count').textContent=(index+1)+' / '+photos.length;
    q('.legend').textContent=caption;
    q('.prev').hidden=q('.next').hidden=photos.length<2;
  }
  document.querySelectorAll('.media-grid').forEach(grid=>{
    const anchors=Array.from(grid.querySelectorAll('a.image-link'));
    anchors.forEach((a,i)=>a.addEventListener('click',e=>{
      if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
      e.preventDefault();photos=anchors;show(i);dialog.showModal();
    }));
  });
  q('.close').onclick=()=>dialog.close();
  q('.prev').onclick=()=>show(index-1);
  q('.next').onclick=()=>show(index+1);
  dialog.addEventListener('keydown',e=>{
    if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();show(index+(e.key==='ArrowRight'?1:-1))}
  });
  dialog.addEventListener('click',e=>{
    if(e.target!==dialog)return;
    const r=dialog.getBoundingClientRect();
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();
  });
  q('img').addEventListener('touchstart',e=>{x=e.touches.length===1?e.touches[0].clientX:null},{passive:true});
  q('img').addEventListener('touchend',e=>{if(x===null)return;const dx=e.changedTouches[0].clientX-x;if(Math.abs(dx)>55)show(index+(dx<0?1:-1));x=null},{passive:true});
  document.body.append(dialog);
})();
