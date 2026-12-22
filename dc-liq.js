/* DIRTYCASH 유리 버튼 — 테두리 빛이 손·마우스·스크롤을 따라 돈다. 크롬에서는 버튼 가장자리에서 뒤 화면이 실제로 휜다. */
(function(){
  if(window.DCLiq) return; window.DCLiq=1;
  /* 삼성 인터넷 다크모드는 color-scheme 선언을 무시하고 CSS 색을 제멋대로 바꾼다(노란 조명 → 붉은색, 노란 버튼 → 갈색).
     그림은 안 건드리므로 색이 중요한 면만 캔버스로 칠하고, 작은 글자·기호는 반대색으로 두었다가 invert 로 되돌린다.
     라이트 모드에서도 보이는 모습은 같다. */
  var SAM=/SamsungBrowser/i.test(navigator.userAgent), PB='.cta,.dcglass,.dcglass .on,.dcpanel a.btnSubmit:not(.sizeS),.dcpanel .actionCart,.dcsize .o button,.dcsize .t button,.dcxbtn,.dcqty a,#dcToggle';
  function samsung(){
    var f=document.getElementById('dcfield'), st=document.createElement('style'), solids=[], X=':not(#x#x#x#x#x)';
    st.textContent='.dcsamc{position:absolute!important;inset:0;width:100%!important;height:100%!important;display:block;pointer-events:none;max-width:none!important}'
      +'#dcfield,#dcfield i,#dcfield b,.dcmark{background:none!important}.dcmark{position:relative}.dcsamy{border-radius:inherit;z-index:-1}'
      +'.dcsamb'+X+'{background:none!important;box-shadow:none!important}.dcsamb'+X+':not(.dcsami)::before,.dcsamb'+X+':not(.dcsami)::after{content:none!important}'
      +'.dcsamk'+X+' .dcsamt{color:#eee!important;-webkit-text-fill-color:#eee!important;filter:invert(1)}'
      +'.dcnav button i'+X+',.dcpanel .dcqty a'+X+'::before,.dcpanel .dcqty a'+X+'::after{background-color:#090d17!important;filter:invert(1)}'
      +'#dcToggle'+X+'::before{border-color:#090d17!important;filter:invert(1)}';
    document.head.appendChild(st);
    function solid(e,v){ if(!e) return; var c=document.createElement('canvas'); c.className='dcsamc'; c.width=c.height=8; c.setAttribute('aria-hidden','true'); e.insertBefore(c,e.firstChild); solids.push([e,v,c.getContext('2d'),'']); }
    if(f){ solid(f,'--c0'); solid(f.querySelector('i'),'--c1'); solid(f.querySelector('b'),'--c2'); }
    [].forEach.call(document.querySelectorAll('.dcmark'),function(m){ solid(m,'--mark'); });
    var end=0, on=0;
    function fill(){ on=0; solids.forEach(function(s){ var c=getComputedStyle(s[0]).getPropertyValue(s[1]).trim()||(s[1]==='--mark'?'#F4CE1F':'#17130f'); if(c!==s[3]){ s[3]=c; s[2].fillStyle=c; s[2].fillRect(0,0,8,8); } }); if(performance.now()<end) kick(); }
    function kick(){ if(!on) on=requestAnimationFrame(fill); }
    function run(){ end=performance.now()+1100; kick(); }
    if(window.MutationObserver){ var mo=new MutationObserver(run); [f,document.documentElement].forEach(function(n){ if(n) mo.observe(n,{attributes:true,attributeFilter:['style']}); }); }
    run();
    function paint(){ [].forEach.call(document.querySelectorAll(PB),function(e){
      var w=e.offsetWidth, h=e.offsetHeight; if(!w||!h) return;
      var sz=e.parentNode.classList.contains('o'), kind=e.matches('.dcglass .on')?'w':e.matches('.cta,a.btnSubmit')||sz&&e.getAttribute('aria-pressed')==='true'?'y':'g', c=[].filter.call(e.children,function(n){ return n.classList.contains('dcsamy'); })[0], k=w+'x'+h+kind;
      if(kind!=='g'||sz) [].slice.call(e.childNodes).forEach(function(n){ if(n.nodeType===3&&n.nodeValue.trim()){ var s=document.createElement('span'); s.className='dcsamt'; e.insertBefore(s,n); s.appendChild(n); }else if(n.nodeType===1&&n.tagName!=='CANVAS') n.classList.add('dcsamt'); });
      if(c&&c.dcK===k) return;
      if(!c){ c=document.createElement('canvas'); c.className='dcsamc dcsamy'; c.setAttribute('aria-hidden','true'); e.insertBefore(c,e.firstChild); if(getComputedStyle(e).position==='static') e.style.setProperty('position','relative','important'); e.style.setProperty('isolation','isolate','important'); }
      c.dcK=k; if(e.matches('.dcqty a,#dcToggle')) e.classList.add('dcsami'); e.classList.add('dcsamb'); e.classList.toggle('dcsamk',kind!=='g');
      if(kind==='y'){ e.style.setProperty('-webkit-backdrop-filter','none','important'); e.style.setProperty('backdrop-filter','none','important'); }
      var d=Math.min(devicePixelRatio||1,3), x=c.getContext('2d'), r=Math.min(h/2,parseFloat(getComputedStyle(e).borderTopLeftRadius)||h/2), g; c.width=Math.round(w*d); c.height=Math.round(h*d); x.scale(d,d);
      function pill(i){ var q=Math.max(0,r-i); x.beginPath(); x.moveTo(i+q,i); x.arcTo(w-i,i,w-i,h-i,q); x.arcTo(w-i,h-i,i,h-i,q); x.arcTo(i,h-i,i,i,q); x.arcTo(i,i,w-i,i,q); x.closePath(); }
      function grad(x1,y1,l){ g=x.createLinearGradient(0,0,x1,y1); l.forEach(function(q){ g.addColorStop(q[0],q[1]); }); return g; }
      x.fillStyle=grad(0,h,kind==='y'?[[0,'#f9da42'],[.46,'#f4ce24'],[1,'#f8d83c']]:kind==='w'?[[0,'#fff'],[1,'rgba(255,255,255,.92)']]:[[0,'rgba(255,255,255,.115)'],[.46,'rgba(255,255,255,.075)'],[1,'rgba(255,255,255,.10)']]); pill(0); x.fill();
      if(kind==='w') return;
      x.save(); pill(0); x.clip(); [.10,.13,.17].forEach(function(o,i){ x.strokeStyle=kind==='y'?'rgba(255,252,214,'+o+')':'rgba(255,255,255,'+o*.22+')'; x.lineWidth=16-i*5; pill(0); x.stroke(); }); x.restore();
      x.strokeStyle=grad(w,h,kind==='y'?[[0,'#fffdf0'],[.32,'rgba(255,240,150,.55)'],[.68,'rgba(255,240,150,.55)'],[1,'#fffdf0']]:[[0,'rgba(255,255,255,.85)'],[.30,'rgba(255,255,255,.14)'],[.70,'rgba(255,255,255,.14)'],[1,'rgba(255,255,255,.75)']]); x.lineWidth=1.1; pill(.55); x.stroke(); }); }
    paint(); addEventListener('load',paint); addEventListener('resize',paint); [600,1500,3500].forEach(function(t){ setTimeout(paint,t); }); addEventListener('click',function(){ [0,60,500].forEach(function(t){ setTimeout(paint,t); }); },true); if(document.fonts&&document.fonts.ready) document.fonts.ready.then(paint);
  }
  if(SAM){ if(document.readyState==='loading') addEventListener('DOMContentLoaded',samsung); else samsung(); }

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
    [].forEach.call(document.querySelectorAll(SAM?'.dcglass':'.cta,.dcglass'),function(e){ var w=e.offsetWidth, h=e.offsetHeight; if(!w||!h||w>420||e.dcL===w+'x'+h) return; e.dcL=w+'x'+h;
      e.style.setProperty('backdrop-filter','url(#'+lens(w,h)+') '+(e.classList.contains('cta')?'saturate(1.7) brightness(1.7)':'saturate(1.5) brightness(1.12)'),'important'); }); }
  bend(); addEventListener('load',bend); addEventListener('resize',bend); setTimeout(bend,1200); setTimeout(bend,3500); if(document.fonts&&document.fonts.ready) document.fonts.ready.then(bend);
})();
