/* DIRTYCASH 유리 버튼 — 테두리 빛이 손·마우스·스크롤을 따라 돈다. 크롬에서는 버튼 가장자리에서 뒤 화면이 실제로 휜다. */
(function(){
  if(window.DCLiq) return; window.DCLiq=1;
  var B='.cta,.dcglass,.dcglass .on,.dcsize .o button,.dcsize .t button,.dcxbtn,.dcpanel a.btnSubmit,.dcpanel .actionCart,.dcqty a,#dcToggle,#dcmodal .x';
  var seen=[], last=999, io=window.IntersectionObserver&&new IntersectionObserver(function(l){ l.forEach(function(x){ var i=seen.indexOf(x.target); if(x.isIntersecting){ if(i<0) seen.push(x.target); }else if(i>=0) seen.splice(i,1); }); last=999; go(); }), calm=matchMedia('(prefers-reduced-motion:reduce)').matches, raf=0, mx=innerWidth*.3, my=0, tgt=null;
  function apply(){ raf=0;
    var a=310+(mx/innerWidth-.5)*80+Math.sin(scrollY/innerHeight*1.4)*38; if(Math.abs(a-last)>1.5){ last=a; for(var i=0;i<seen.length;i++) seen[i].style.setProperty('--la',a.toFixed(0)+'deg'); }
    if(tgt&&tgt.isConnected){ var r=tgt.getBoundingClientRect(); tgt.style.setProperty('--mx',(mx-r.left).toFixed(0)+'px'); tgt.style.setProperty('--my',(my-r.top).toFixed(0)+'px'); } }
  function go(){ if(!raf&&!calm) raf=requestAnimationFrame(apply); }
  function at(e){ mx=e.clientX; my=e.clientY; tgt=e.target.closest?e.target.closest(B):null; go(); }
  addEventListener('pointermove',at,{passive:true}); addEventListener('pointerdown',at,{passive:true}); addEventListener('scroll',go,{passive:true}); go();
  /* 나중에 생기는 버튼(사이즈·수량)도 붙잡는다. 화면에 보이는 것만 계산한다 */
  function track(){ if(io) [].forEach.call(document.querySelectorAll(B),function(e){ if(!e.dcIo){ e.dcIo=1; io.observe(e); } }); }
  track(); addEventListener('load',track); [600,1500,3500].forEach(function(t){ setTimeout(track,t); }); addEventListener('click',function(){ setTimeout(track,500); },true);
  /* 진짜 굴절: backdrop-filter 에 SVG 필터를 받는 건 크로미움뿐. 다른 브라우저는 흐림+빛으로 같은 인상 */
  var u=navigator.userAgentData, ok=u&&u.brands&&u.brands.some(function(b){ return b.brand==='Chromium'; }); if(!ok) return;
  var NS='http://www.w3.org/2000/svg', svg=document.createElementNS(NS,'svg'), made={}; svg.setAttribute('width',0); svg.setAttribute('height',0); svg.style.cssText='position:absolute;width:0;height:0;pointer-events:none'; svg.setAttribute('aria-hidden','true');
  function lens(w,h){
    var k='dcl'+w+'x'+h; if(made[k]) return k; made[k]=1;
    var c=document.createElement('canvas'), x=c.getContext('2d'); c.width=w; c.height=h; var im=x.createImageData(w,h), d=im.data, r=h/2, bw=Math.min(15,h*.36);
    for(var j=0;j<h;j++) for(var i=0;i<w;i++){
      var px=i+.5, py=j+.5, cx=Math.min(Math.max(px,r),w-r), dx=px-cx, dy=py-r, l=Math.hypot(dx,dy)||1, t=Math.min(Math.max((r-l)/bw,0),1), s=1-Math.sqrt(1-(1-t)*(1-t)), o=(j*w+i)*4;
      d[o]=128-dx/l*s*127; d[o+1]=128-dy/l*s*127; d[o+2]=128; d[o+3]=255; }
    x.putImageData(im,0,0);
    var f=document.createElementNS(NS,'filter'); f.id=k; f.setAttribute('filterUnits','userSpaceOnUse'); f.setAttribute('color-interpolation-filters','sRGB'); [['x',0],['y',0],['width',w],['height',h]].forEach(function(a){ f.setAttribute(a[0],a[1]); });
    f.innerHTML='<feImage href="'+c.toDataURL()+'" x="0" y="0" width="'+w+'" height="'+h+'" result="m"/><feGaussianBlur in="SourceGraphic" stdDeviation="1.6" result="b"/><feDisplacementMap in="b" in2="m" scale="'+Math.round(h*.95)+'" xChannelSelector="R" yChannelSelector="G"/>';
    svg.appendChild(f); return k; }
  function bend(){ if(!svg.isConnected) document.body.appendChild(svg);
    [].forEach.call(document.querySelectorAll('.cta,.dcglass'),function(e){ var w=e.offsetWidth, h=e.offsetHeight; if(!w||!h||w>420||e.dcL===w+'x'+h) return; e.dcL=w+'x'+h;
      e.style.setProperty('backdrop-filter','url(#'+lens(w,h)+') '+(e.classList.contains('cta')?'saturate(1.7) brightness(1.7)':'saturate(1.5) brightness(1.12)'),'important'); }); }
  bend(); addEventListener('load',bend); addEventListener('resize',bend); setTimeout(bend,1200); setTimeout(bend,3500); if(document.fonts&&document.fonts.ready) document.fonts.ready.then(bend);
})();
