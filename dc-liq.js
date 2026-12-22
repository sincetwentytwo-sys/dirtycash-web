/* DIRTYCASH 유리 버튼 — 테두리 빛이 손·마우스·스크롤을 따라 돈다. 크롬에서는 버튼 가장자리에서 뒤 화면이 실제로 휜다. */
(function(){
  if(window.DCLiq) return; window.DCLiq=1;
  /* 삼성 인터넷 다크모드는 color-scheme 선언을 무시하고 CSS 색·글자색을 바꾸고 <img> 를 68% 밝기로 낮춘다(12/22 실기 확인).
     filter:invert 도 안 통한다. 캔버스만 그대로 두므로 색이 중요한 면·노란 버튼의 글자·작은 기호·화보를 캔버스로 그린다.
     라이트 모드에서도 보이는 모습은 같다. */
  var SAM=/SamsungBrowser/i.test(navigator.userAgent), PB='.cta,.dcglass,.dcglass .on,.dcpanel a.btnSubmit:not(.sizeS),.dcpanel .actionCart,.dcsize .o button,.dcsize .t button,.dcxbtn,.dcqty a,#dcToggle', PH='.look img,.hero img.pic,#dcreel .flat img', INK='#f6f2e8';
  function samsung(){
    var f=document.getElementById('dcfield'), st=document.createElement('style'), solids=[], X=':not(#x#x#x#x#x)';
    st.textContent='.dcsamc{position:absolute!important;inset:0;width:100%!important;height:100%!important;display:block;pointer-events:none;max-width:none!important}'
      +'#dcfield,#dcfield i,#dcfield b,.dcmark{background:none!important}.dcmark{position:relative}.dcsamy{border-radius:inherit;z-index:-1}'
      +'.dcsamb'+X+'{background:none!important;box-shadow:none!important}.dcsamb'+X+'::before,.dcsamb'+X+'::after{content:none!important}'
      +'.dcsamk'+X+' .dcsamt{opacity:0!important}'
      +'.dcnav button i'+X+'{background:none!important;position:relative;overflow:hidden}'
      +'canvas.dcsamp{position:absolute!important;inset:auto;pointer-events:none;max-width:none!important;display:block}.spinning canvas.dcsamp{display:none}';
    document.head.appendChild(st);
    function solid(e,v){ if(!e) return; var c=document.createElement('canvas'); c.className='dcsamc'; c.width=c.height=8; c.setAttribute('aria-hidden','true'); e.insertBefore(c,e.firstChild); solids.push([e,v,c.getContext('2d'),'']); }
    if(f){ solid(f,'--c0'); solid(f.querySelector('i'),'--c1'); solid(f.querySelector('b'),'--c2'); }
    [].forEach.call(document.querySelectorAll('.dcmark'),function(m){ solid(m,'--mark'); });
    [].forEach.call(document.querySelectorAll('.dcnav button i'),function(m){ solid(m,'--samink'); });
    var end=0, on=0;
    function fill(){ on=0; solids.forEach(function(s){ var c=getComputedStyle(s[0]).getPropertyValue(s[1]).trim()||(s[1]==='--mark'?'#F4CE1F':s[1]==='--samink'?INK:'#17130f'); if(c!==s[3]){ s[3]=c; s[2].fillStyle=c; s[2].fillRect(0,0,8,8); } }); if(performance.now()<end) kick(); }
    function kick(){ if(!on) on=requestAnimationFrame(fill); }
    function run(){ end=performance.now()+1100; kick(); }
    if(window.MutationObserver){ var mo=new MutationObserver(run); [f,document.documentElement].forEach(function(n){ if(n) mo.observe(n,{attributes:true,attributeFilter:['style']}); }); }
    run();

    /* 버튼 */
    function words(e,z){ var w=document.createTreeWalker(e,4), n, o=[], b=e.getBoundingClientRect(), r=document.createRange(); while(n=w.nextNode()){ if(!n.nodeValue.trim()) continue; r.selectNodeContents(n); var q=r.getBoundingClientRect(), p=n.parentNode, c=getComputedStyle(p), a=1; for(;p&&p!==e;p=p.parentNode) a*=p.dcO===undefined?1:p.dcO;
      o.push([n.nodeValue.replace(/\s+/g,' ').trim(),(q.left-b.left)/z,(q.top-b.top)/z,q.height/z,'#111',a,c.fontStyle+' '+c.fontWeight+' '+c.fontSize+' '+c.fontFamily,c.letterSpacing==='normal'?'0px':c.letterSpacing]); } return o; }
    function paint(){ [].forEach.call(document.querySelectorAll(PB),function(e){
      var w=e.offsetWidth, h=e.offsetHeight; if(!w||!h) return;
      var z=e.getBoundingClientRect().width/w||1, sz=e.parentNode.classList.contains('o'), kind=e.matches('.dcglass .on')?'w':e.matches('.cta,a.btnSubmit')||sz&&e.getAttribute('aria-pressed')==='true'?'y':'g', c=[].filter.call(e.children,function(n){ return n.classList.contains('dcsamy'); })[0];
      if(kind!=='g'||sz) [].slice.call(e.childNodes).forEach(function(n){ if(n.nodeType===3&&n.nodeValue.trim()){ var s=document.createElement('span'); s.className='dcsamt'; s.dcO=1; e.insertBefore(s,n); s.appendChild(n); }else if(n.nodeType===1&&n.tagName!=='CANVAS'&&!n.classList.contains('dcsamt')){ n.dcO=+getComputedStyle(n).opacity; n.classList.add('dcsamt'); } });
      var ic=e.id==='dcToggle'?(e.closest('.dc-min')?'up':'down'):e.matches('.dcqty a')?(/Up/.test(e.className)?'+':'-'):'', T=kind==='g'?[]:words(e,z), k=[w,h,kind,ic,T.map(function(t){ return t.map(function(v){ return typeof v==='number'?v.toFixed(1):v; }).join(); }).join()].join();
      if(c&&c.dcK===k) return;
      if(!c){ c=document.createElement('canvas'); c.className='dcsamc dcsamy'; c.setAttribute('aria-hidden','true'); e.insertBefore(c,e.firstChild); if(getComputedStyle(e).position==='static') e.style.setProperty('position','relative','important'); e.style.setProperty('isolation','isolate','important'); }
      c.dcK=k; e.classList.add('dcsamb'); e.classList.toggle('dcsamk',kind!=='g');
      if(kind==='y'){ e.style.setProperty('-webkit-backdrop-filter','none','important'); e.style.setProperty('backdrop-filter','none','important'); }
      var d=Math.min(devicePixelRatio||1,3), x=c.getContext('2d'), r=Math.min(h/2,parseFloat(getComputedStyle(e).borderTopLeftRadius)||h/2), g; c.width=Math.round(w*d); c.height=Math.round(h*d); x.scale(d,d);
      function pill(i){ var q=Math.max(0,r-i); x.beginPath(); x.moveTo(i+q,i); x.arcTo(w-i,i,w-i,h-i,q); x.arcTo(w-i,h-i,i,h-i,q); x.arcTo(i,h-i,i,i,q); x.arcTo(i,i,w-i,i,q); x.closePath(); }
      function grad(x1,y1,l){ g=x.createLinearGradient(0,0,x1,y1); l.forEach(function(q){ g.addColorStop(q[0],q[1]); }); return g; }
      x.fillStyle=grad(0,h,kind==='y'?[[0,'#f9da42'],[.46,'#f4ce24'],[1,'#f8d83c']]:kind==='w'?[[0,'#fff'],[1,'rgba(255,255,255,.92)']]:[[0,'rgba(255,255,255,.115)'],[.46,'rgba(255,255,255,.075)'],[1,'rgba(255,255,255,.10)']]); pill(0); x.fill();
      if(kind!=='w'){
        x.save(); pill(0); x.clip(); [.10,.13,.17].forEach(function(o,i){ x.strokeStyle=kind==='y'?'rgba(255,252,214,'+o+')':'rgba(255,255,255,'+o*.22+')'; x.lineWidth=16-i*5; pill(0); x.stroke(); }); x.restore();
        x.strokeStyle=grad(w,h,kind==='y'?[[0,'#fffdf0'],[.32,'rgba(255,240,150,.55)'],[.68,'rgba(255,240,150,.55)'],[1,'#fffdf0']]:[[0,'rgba(255,255,255,.85)'],[.30,'rgba(255,255,255,.14)'],[.70,'rgba(255,255,255,.14)'],[1,'rgba(255,255,255,.75)']]); x.lineWidth=1.1; pill(.55); x.stroke(); }
      T.forEach(function(t){ x.globalAlpha=t[5]; x.font=t[6]; try{ x.letterSpacing=t[7]; }catch(_){} x.fillStyle=t[4]; var m=x.measureText(t[0]), A=m.fontBoundingBoxAscent, B=m.fontBoundingBoxDescent; x.fillText(t[0],t[1],t[2]+(t[3]-A-B)/2+A); }); x.globalAlpha=1;
      if(ic){ var a=w/2, b=h/2; x.strokeStyle=INK; x.lineCap='round'; x.lineJoin='round'; x.beginPath(); if(ic==='up'||ic==='down'){ var u=ic==='up'?1:-1; x.lineWidth=2; x.moveTo(a-6,b+3*u); x.lineTo(a,b-3*u); x.lineTo(a+6,b+3*u); }else{ x.lineWidth=1.3; x.moveTo(a-4.5,b); x.lineTo(a+4.5,b); if(ic==='+'){ x.moveTo(a,b-4.5); x.lineTo(a,b+4.5); } } x.stroke(); } }); }
    paint(); addEventListener('load',paint); addEventListener('resize',paint); [600,1500,3500].forEach(function(t){ setTimeout(paint,t); }); addEventListener('click',function(){ [0,60,500].forEach(function(t){ setTimeout(paint,t); }); },true); if(document.fonts&&document.fonts.ready) document.fonts.ready.then(paint);

    /* 화보: 화면 근처에 온 것만 캔버스로 덮고, 멀어지면 비워 메모리를 돌려준다 */
    function photo(i){ var c=i.dcC, w=i.offsetWidth, h=i.offsetHeight; if(!i.dcN||!i.complete||!i.naturalWidth||!w||!h) return; var s=getComputedStyle(i), k=[w,h,i.currentSrc].join();
      if(!c){ c=i.nextSibling; if(!c||!c.classList||!c.classList.contains('dcsamp')){ c=document.createElement('canvas'); c.className='dcsamp'; c.setAttribute('aria-hidden','true'); if(getComputedStyle(i.parentNode).position==='static') i.parentNode.style.position='relative'; i.parentNode.insertBefore(c,i.nextSibling); } i.dcC=c; if(window.MutationObserver) new MutationObserver(function(){ move(i); }).observe(i,{attributes:true,attributeFilter:['style']}); }
      c.style.left=i.offsetLeft+'px'; c.style.top=i.offsetTop+'px'; c.style.width=w+'px'; c.style.height=h+'px'; c.style.borderRadius=s.borderRadius; c.style.zIndex=s.zIndex; move(i); if(c.dcK===k) return; c.dcK=k;
      var nw=i.naturalWidth, nh=i.naturalHeight, fit=s.objectFit==='cover'?Math.max(w/nw,h/nh):0, d=Math.min(devicePixelRatio||1,2.5,fit?1/fit:nw/w), sw=fit?w/fit:nw, sh=fit?h/fit:nh, p=s.objectPosition.split(' ').map(parseFloat), x=c.getContext('2d'), q=i.closest('.hero')?.88:1;   // 첫 화면 사진만 CSS brightness(.88)
      d=Math.max(d,1); c.width=Math.round(w*d); c.height=Math.round(h*d); x.imageSmoothingQuality='high'; x.drawImage(i,(nw-sw)*(p[0]||0)/100,(nh-sh)*(p[1]||0)/100,sw,sh,0,0,c.width,c.height);
      if(q<1){ x.globalCompositeOperation='source-atop'; x.fillStyle='rgba(0,0,0,'+(1-q)+')'; x.fillRect(0,0,c.width,c.height); } }
    function move(i){ var t=i.style.transform||getComputedStyle(i).transform; i.dcC.style.transform=t==='none'?'':t; }
    if(window.IntersectionObserver){
      var io=new IntersectionObserver(function(l){ l.forEach(function(q){ var i=q.target; i.dcN=q.isIntersecting; if(i.dcN) photo(i); else if(i.dcC&&i.dcC.dcK){ i.dcC.dcK=''; i.dcC.width=i.dcC.height=0; } }); },{rootMargin:'120% 0px'});
      var scan=function(){ [].forEach.call(document.querySelectorAll(PH),function(i){ if(!i.dcS){ i.dcS=1; io.observe(i); }else photo(i); }); };
      scan(); [600,1500,3500].forEach(function(t){ setTimeout(scan,t); }); addEventListener('resize',scan); document.addEventListener('load',function(e){ if(e.target.dcS) photo(e.target); },true); }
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
