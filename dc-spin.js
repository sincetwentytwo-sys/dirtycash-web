/* 제품 돌려보기 — 회전 프레임 묶음(spin_*.bin) 하나를 받아 여러 자리에서 같이 쓴다.
   DCSpin.attach(이미지를 감싼 요소, 'front'|'back') → .set(d): 화면 중앙에서 벗어난 정도(-1..1)만큼 돌아간다.
   가운데 서면 선명한 스틸 컷으로 바뀌고, 옆으로 끌면 손을 따라 돈다. */
(function () {
  var N = 48, frames = null, items = [], raf = 0, base = document.currentScript.src.replace(/[^/]*$/, '');
  var FIT = [[.9888, .0008, -.0561], [1.0263, -.0079, -.0556]];          // 스틸 컷과 겹치는 배율·왼쪽·위 (이미지 폭 기준)
  // 멈춘 자리에는 항상 실제 사진. 삼성 인터넷은 <img> 를 어둡게 만들어서 그때도 캔버스에 그린다
  var SAM = /SamsungBrowser/i.test(navigator.userAgent), css = document.createElement('style');
  css.textContent = 'canvas.spinph{position:absolute;left:0;top:0;z-index:1;opacity:0;pointer-events:none}.faced>img{opacity:0!important;transition:none!important}.faced:not(.spinning)>canvas.spinph{opacity:1}';
  document.head.appendChild(css);
  function pull() {
    var big = Math.min(innerWidth, 900) * Math.min(devicePixelRatio || 1, 2) > 900;
    fetch(base + (big ? 'spin_960.bin' : 'spin_560.bin')).then(function (r) { if (!r.ok) throw 0; return r.arrayBuffer(); }).then(function (b) {
      var v = new DataView(b), n = v.getUint32(0, true), o = 4 + n * 4, jobs = [];
      for (var i = 0; i < n; i++) { var l = v.getUint32(4 + i * 4, true); jobs.push(new Blob([new Uint8Array(b, o, l)], { type: 'image/webp' })); o += l; }
      return Promise.all(jobs.map(function (j) { return window.createImageBitmap ? createImageBitmap(j) : new Promise(function (ok, no) { var m = new Image(); m.onload = function () { ok(m); }; m.onerror = no; m.src = URL.createObjectURL(j); }); }));
    }).then(function (f) { frames = f; N = f.length; items.forEach(function (s) { s.ready(); }); wake(); }).catch(function () {});
  }
  function wake() { if (!raf && frames) raf = requestAnimationFrame(tick); }
  function tick() { raf = 0; var busy = false; items.forEach(function (s) { if (s.step()) busy = true; }); if (busy) wake(); }
  function attach(box, side, opt) {
    opt = opt || {};
    var img = box.querySelector('img'), rest = side === 'back' ? N / 2 : 0, cv = null, g, cur = rest, want = rest, d = 0, turn = 0, vel = 0, hold = false, shown = -1, on = false, half = 0, goal = null, ph = null, alt = null, key = '';
    var own = side === 'back' ? 'Back' : 'Front', other = side === 'back' ? 'Front' : 'Back';
    function face(o) {                                                    // o: 반대쪽 사진인가
      if (!ph) return; var im = o ? alt : img, use = o || SAM; if (use && !(im.complete && im.naturalWidth)) use = false;
      var w = img.offsetWidth, h = img.offsetHeight, k = use ? [o, w, h].join() : ''; if (k === key || (use && !w)) return; key = k; box.classList.toggle('faced', use); if (!use) return;
      var q = Math.min(im.naturalWidth, Math.round(w * Math.min(devicePixelRatio || 1, 3))); ph.width = q; ph.height = Math.round(q * h / w); var x = ph.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(im, 0, 0, ph.width, ph.height);
      ph.style.width = w + 'px'; ph.style.height = h + 'px'; ph.style.transform = 'translate(' + img.offsetLeft + 'px,' + img.offsetTop + 'px)'; }
    var S = {
      ready: function () {
        cv = document.createElement('canvas'); cv.width = frames[0].width; cv.height = frames[0].height; g = cv.getContext('2d');
        cv.className = 'spin'; cv.setAttribute('aria-hidden', 'true'); box.appendChild(cv); box.classList.add('can-spin');
        ph = document.createElement('canvas'); ph.className = 'spinph'; ph.setAttribute('aria-hidden', 'true'); box.appendChild(ph);
        alt = new Image(); alt.onload = function () { key = '?'; wake(); }; alt.src = img.src.replace(side === 'back' ? 'cut_back' : 'cut_front', side === 'back' ? 'cut_front' : 'cut_back');
        if (SAM && !img.complete) img.addEventListener('load', wake); addEventListener('resize', function () { key = '?'; wake(); });
      },
      set: function (x) { d = Math.max(-1, Math.min(1, x)); wake(); },
      step: function () {
        if (!cv) return false;
        var far = Math.abs(d) > .98 && !hold;
        if (!hold && goal !== null) { turn += (goal - turn) * .15; if (Math.abs(goal - turn) < .05) { turn = goal; goal = null; } }
        else if (!hold) { turn += vel; vel *= .93; if (Math.abs(vel) < .02) { vel = 0; var h = N / 2; turn += (Math.round(turn / h) * h - turn) * .13; if (Math.abs(turn - Math.round(turn / h) * h) < .04) turn = Math.round(turn / h) * h; } }
        want = rest + d * N * .5 + turn; cur += (want - cur) * (hold ? .5 : .24); if (Math.abs(want - cur) < .03) cur = want;
        var still = cur === want && Math.abs(d) < .02 && !hold && !vel && goal === null && turn % (N / 2) === 0, back = still && Math.abs(Math.round(turn / (N / 2))) % 2 === 1;
        var flip = Math.abs(Math.round((want - rest - d * N * .5) / (N / 2))) % 2, face_ = flip === 1 ? other : own;
        if (face_ !== S.face) { S.face = face_; var sec = box.closest('.sec'), tag = sec && sec.querySelector('.cap span'); if (opt.turn) opt.turn(face_ !== own); if (tag) tag.textContent = location.hostname.indexOf('dirtycash.kr') < 0 ? face_ : face_ === 'Back' ? '뒷면' : '앞면'; }
        if (still) face(back);
        if (still === on) { on = !still; box.classList.toggle('spinning', on); }
        var f = ((Math.round(cur) % N) + N) % N;
        if (on && f !== shown) { shown = f; g.clearRect(0, 0, cv.width, cv.height); g.drawImage(frames[f], 0, 0);
          var b = (1 - Math.cos(cur / N * Math.PI * 2)) / 2, m = function (i) { return FIT[0][i] + (FIT[1][i] - FIT[0][i]) * b; }, w = img.offsetWidth;
          cv.style.width = m(0) * w + 'px'; cv.style.transform = 'translate(' + (img.offsetLeft + m(1) * w) + 'px,' + (img.offsetTop + m(2) * w) + 'px)'; }
        if (back && opt.flip) { opt.flip(); return false; }
        return !far && (goal !== null || cur !== want || vel !== 0 || hold || turn % (N / 2) !== 0);
      },
      // 바깥(상세 사진 넘기기)에서 부르는 손잡이. dir: 0=마음대로, 1/-1=그쪽으로 반 바퀴만
      live: function () { return !!cv; },
      grab: function (dir) { hold = true; vel = 0; half = dir || 0; goal = null; wake(); },
      drag: function (dx) { var k = dx / Math.max(240, box.offsetWidth) * N * .62; turn -= k; vel = vel * .5 - k * .5; if (half) turn = half > 0 ? Math.max(0, Math.min(N / 2, turn)) : Math.min(0, Math.max(-N / 2, turn)); wake(); },
      drop: function () { if (!hold) return; hold = false; if (half) { goal = Math.abs(turn) > N * .07 || vel * half > .35 ? half * N / 2 : 0; vel = 0; half = 0; } wake(); },
      reset: function () { turn = vel = d = 0; goal = null; hold = false; half = 0; cur = want = rest; on = false; shown = -1; face(false); box.classList.remove('spinning'); S.face = own; if (opt.turn) opt.turn(false); }
    };
    // 옆으로 끌 때만 돌린다. 위아래로 끌면 페이지에 그대로 맡긴다
    var x0 = 0, y0 = 0, lx = 0, axis = 0, moved = false;
    function start(x, y) { x0 = lx = x; y0 = y; axis = 1; moved = false; }
    function move(e, x, y) {
      if (!axis || !cv) return;
      if (axis === 1) { var ax = Math.abs(x - x0), ay = Math.abs(y - y0); if (ax < 7 && ay < 7) return; axis = ax > ay ? 2 : 0; if (!axis) return; moved = true; S.grab(0); }
      e.stopPropagation(); if (e.cancelable) e.preventDefault();
      var q = x - lx; lx = x; S.drag(q);
    }
    function end() { S.drop(); axis = 0; }
    if (opt.ext) { items.push(S); if (frames) S.ready(); return S; }
    box.addEventListener('touchstart', function (e) { if (e.touches.length === 1) start(e.touches[0].clientX, e.touches[0].clientY); }, { passive: true });
    box.addEventListener('touchmove', function (e) { move(e, e.touches[0].clientX, e.touches[0].clientY); }, { passive: false });
    box.addEventListener('touchend', end); box.addEventListener('touchcancel', end);
    box.addEventListener('pointerdown', function (e) { if (e.pointerType === 'mouse' && e.button === 0) start(e.clientX, e.clientY); });
    addEventListener('pointermove', function (e) { if (e.pointerType === 'mouse' && axis) move(e, e.clientX, e.clientY); }, true);
    addEventListener('pointerup', function (e) { if (e.pointerType === 'mouse') end(); }, true);
    box.addEventListener('click', function (e) { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
    items.push(S); if (frames) S.ready(); return S;
  }
  window.DCSpin = { attach: attach };
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) { if (document.readyState === 'complete') setTimeout(pull, 400); else addEventListener('load', function () { setTimeout(pull, 400); }, { once: true }); }
  document.dispatchEvent(new Event('dcspin'));
})();
