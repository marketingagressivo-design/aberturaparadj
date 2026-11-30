/* carrossel.js · Abertura para Shows · página de animações
   Troca a grade de miniaturas por um carrossel vertical: a cena do centro grande (toca a prévia), a anterior em cima e a próxima
   embaixo pela metade (paradas). Arrastar, rolar o mouse, setas ou tocar na de cima/baixo troca a cena. No modo escolher, o botão
   "+ QUERO ESTA CENA" marca a cena do centro (o mesmo clique da grade antiga, então o pedido sai igual). */
(function () {
  var REMOVER = ['vglasses'];   // cenas tiradas da página (id da cena)
  /* catálogo: cenas com MP4 480p (m/mg) e o hero novo (BEET com o Igor Bass), renderizados pela fila da extensão */
  var CAT = null, catPronto = fetch('catalogo.json?v=' + Date.now(), { cache: 'no-store' }).then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; })
    .then(function (c) { CAT = c; hero(c); return c; });
  function hero(c) {
    var h = c && c.hero; if (!h || !h.h) return;
    var vid = document.getElementById('palco'), fonte = document.getElementById('fonteVideo'); if (!vid || !fonte) return;
    var u = h.h + '?v=' + (h.g || 1); fonte.dataset.h = u; fonte.dataset.v = h.v2 ? h.v2 + '?v=' + (h.g || 1) : u;
    var vert = !!(document.querySelector('.palcoWrap.vertical'));
    vid.removeAttribute('poster'); fonte.src = vert ? fonte.dataset.v : fonte.dataset.h; vid.load(); var pr = vid.play(); if (pr && pr.catch) pr.catch(function () {});
    var sub = document.getElementById('sub'); if (sub && /animação RED/.test(sub.textContent)) sub.textContent = sub.textContent.replace('animação RED', 'animação BEET');
    var selo = document.querySelector('.selo'); var fixa = function () { if (selo) selo.textContent = selo.textContent.replace(/^RED/, 'BEET'); }; fixa();
    [].forEach.call(document.querySelectorAll('.fmt'), function (b) { b.addEventListener('click', function () { setTimeout(fixa, 0); }); });
  }
  // as cenas são montadas depois que o catalogo.json chega: espera a grade ficar pronta (e parar de crescer)
  var tentativas = 0, ultimo = -1;
  (function esperar() {
    var g = document.getElementById('gMix'), n = g ? g.children.length : 0;
    if (n && n === ultimo) return iniciar();
    ultimo = n; if (++tentativas > 80) { if (n) iniciar(); return; }
    setTimeout(esperar, n ? 250 : 150);
  })();
  function iniciar() { catPronto.then(iniciar2, iniciar2); }
  function iniciar2() {
  var st = document.createElement('style'); st.textContent = "/* CARROSSEL VERTICAL: a cena do centro grande (toca a prévia), a anterior em cima e a próxima embaixo pela metade (paradas) */\n.car{position:relative;height:var(--carH,460px);margin:6px auto 0;max-width:680px;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;outline:0;\n -webkit-mask-image:linear-gradient(transparent,#000 9%,#000 91%,transparent);mask-image:linear-gradient(transparent,#000 9%,#000 91%,transparent)}\n.carTrack{position:absolute;inset:0}\n.car .c{position:absolute;left:50%;top:50%;margin:0;will-change:transform,opacity;transition:transform .38s cubic-bezier(.2,.8,.2,1),opacity .38s,filter .38s;box-shadow:0 14px 40px #000c}\n.car.arrastando .c{transition:none}\n.car .c.lado{filter:brightness(.6) saturate(.75) blur(2.5px)}\n.car .c.lado .n{font-size:9px}\n.car .c.lado .tagFoto,.car .c.lado .tagNovo{transform:scale(.8);transform-origin:left top}\n.car .c canvas{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:none}\n.car .c.still.temQuadro canvas{display:block}.car .c.still.temQuadro img{visibility:hidden}\n.car .c video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:none;background:#000}.car .c.temVid video{display:block}.car .c.temVid img,.car .c.temVid canvas{display:none!important}\n.car .c.centro{border-color:#ff283855}\n.esc .car .c.centro.on,.esc .car .c.on{border-color:var(--acc)}\n.carNum{position:absolute;right:6px;top:6px;z-index:3;background:#000b;border:1px solid #2b3a34;border-radius:999px;padding:3px 9px;font:700 11px Inter;color:#cfdad5}\n.carDica{position:absolute;left:0;right:0;bottom:4px;z-index:3;text-align:center;font:700 10.5px Inter;letter-spacing:.06em;color:#cfdad5;text-transform:uppercase;pointer-events:none;animation:dicaPisca 2.4s infinite}\n.carDica span{display:inline-block;color:var(--acc);animation:dicaSobe 1.2s infinite}\n.carDica span:last-child{animation-name:dicaDesce}\n@keyframes dicaPisca{0%,100%{opacity:.95}50%{opacity:.55}}\n@keyframes dicaSobe{0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}}\n@keyframes dicaDesce{0%,100%{transform:translateY(0)}50%{transform:translateY(3px)}}\n.carEsc{display:none;margin:10px auto 0;max-width:640px}\n.esc .carEsc{display:flex;gap:8px;align-items:center}\n.carEsc button{flex:1;border:2px solid var(--acc);background:#1d1806;color:var(--acc);border-radius:12px;padding:13px 14px;font:800 13.5px Unbounded,system-ui;letter-spacing:.03em;cursor:pointer}\n.carEsc button.on{background:var(--acc);color:#111}\n.carEsc .cont{min-width:74px;text-align:center;font:800 11px Inter;color:var(--mut);line-height:1.2}.carEsc .cont b{display:block;font:800 20px Unbounded,system-ui;color:var(--fg)}\n.passoEsc{display:none;margin:10px 0 0;background:#1d1806;border:1px solid #4a3d0c;border-radius:12px;padding:10px 12px;font-size:13px;line-height:1.4;color:#f1e6bd}\n.esc .passoEsc{display:block}.passoEsc b{color:var(--acc)}\n.carTocar{display:block;text-align:center;color:var(--mut);font-size:12px;margin:8px 0 0}\n"; document.head.appendChild(st);
  var modo = document.body.classList.contains('esc') ? 'escolher' : 'ver';
  var tr = document.getElementById('gMix'); if (!tr) return;
  [].slice.call(tr.children).forEach(function (b) { var im = b.querySelector('img'), src = im ? im.getAttribute('src') || '' : ''; if (REMOVER.some(function (id) { return src.indexOf('_' + id + '.gif') >= 0; })) b.remove(); });
  var info = document.querySelector('.verCenas span'); if (info) info.textContent = 'uma de cada vez · arraste para cima';
  var passo = document.createElement('div'); passo.className = 'passoEsc';
  passo.innerHTML = '<b>Como escolher:</b> arraste para ver as cenas e toque em <b>＋ QUERO ESTA CENA</b> em cada uma que você gostar. Marque quantas quiser e aperte <b>OK</b> no final.';
  var car = document.createElement('div'); car.className = 'car'; car.id = 'car'; car.tabIndex = 0; car.setAttribute('aria-label', 'Cenas: arraste para cima ou para baixo');
  tr.parentNode.insertBefore(passo, tr); tr.parentNode.insertBefore(car, tr);
  tr.className = 'carTrack'; car.appendChild(tr);
  car.insertAdjacentHTML('beforeend', '<div class="carNum" id="carNum"></div><div class="carDica" id="carDica"><span>▲</span> arraste para ver as outras cenas <span>▼</span></div>');
  (function () {
    var car = document.getElementById('car'), tr = document.getElementById('gMix'), num = document.getElementById('carNum'), dica = document.getElementById('carDica');
    if (!car || !tr) return;
    var its = [].slice.call(tr.children), cur = 0, fc = 0, W = 0, BH = 0, SH = 0, GAP = 12, A = 1;
    if (!its.length) return;
    var leg = document.createElement('small'); leg.className = 'carTocar'; leg.textContent = modo === 'escolher' ? 'Também dá para tocar na cena do centro para marcar. Toque na de cima ou na de baixo para trocar.' : 'Toque na de cima ou na de baixo para trocar.';
    car.parentNode.insertBefore(leg, car.nextSibling);
    var esc = document.createElement('div'); esc.className = 'carEsc'; esc.innerHTML = '<button type="button" id="carBtn">＋ QUERO ESTA CENA</button><div class="cont"><b id="carCont">0</b>escolhidas</div>';
    car.parentNode.insertBefore(esc, leg);
    var btn = esc.querySelector('button'), cont = esc.querySelector('#carCont');
    function marcar() { var b = its[cur]; if (b && b._toque) b._toque.call(b); estado(); }
    function estado() { var on = its[cur] && its[cur].classList.contains('on'); btn.classList.toggle('on', !!on); btn.textContent = on ? '✓ ESCOLHIDA (toque para tirar)' : '＋ QUERO ESTA CENA'; cont.textContent = its.filter(function (b) { return b.classList.contains('on'); }).length; }
    btn.onclick = marcar;
    var MP4 = {}; ((CAT && CAT.cenas) || []).forEach(function (c) { if (c && c.m >= 1) MP4[c.t + '_' + c.id] = c.mg || 1; });
    its.forEach(function (b) {
      var img = b.querySelector('img'), cv = document.createElement('canvas'); b.insertBefore(cv, img.nextSibling);
      var k = ((img.getAttribute('src') || '').match(/anim-([a-z]+_[a-z0-9]+)\.gif/) || [])[1];
      if (k && MP4[k]) {   // tem MP4 480p: vídeo no lugar do GIF (só toca o do centro)
        var v = document.createElement('video'); v.muted = true; v.loop = true; v.playsInline = true; v.setAttribute('playsinline', ''); v.setAttribute('muted', ''); v.preload = 'none';
        v.dataset.src = 'anim-' + k + '.mp4?v=' + MP4[k]; b.insertBefore(v, img); b._vid = v;
        v.addEventListener('loadeddata', function () { b.classList.add('temVid'); });
        v.addEventListener('error', function () { b.classList.remove('temVid'); b._vid = null; v.remove(); var im = b.querySelector('img'); if (im && !im.getAttribute('src')) im.setAttribute('src', im.dataset.src); });
      }
      img.dataset.src = img.getAttribute('src'); img.removeAttribute('src'); img.removeAttribute('loading');
      img.addEventListener('load', function () { if (b.classList.contains('temQuadro')) return; try { cv.width = img.naturalWidth || 320; cv.height = img.naturalHeight || 180; cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height); b.classList.add('temQuadro'); } catch (e) {} });
      var toque = b.onclick; b.onclick = null; b._toque = toque;
    });
    function medir() {
      W = Math.min(car.clientWidth || 360, 640); BH = W * 9 / 16; SH = BH / 2;
      var h = Math.round(BH + 2 * SH + 2 * GAP + 34); car.style.setProperty('--carH', h + 'px');
      A = BH / 2 + GAP + SH / 2;
      its.forEach(function (b) { b.style.width = W + 'px'; b.style.height = BH + 'px'; });
      pos(fc);
    }
    function pos(f) {
      its.forEach(function (b, i) {
        var d = i - f, ad = Math.abs(d), sg = d < 0 ? -1 : 1, s = 1 - .5 * Math.min(ad, 1), y;
        if (ad <= 1) y = sg * ad * A; else y = sg * (A + (ad - 1) * (SH + GAP));
        var op = ad <= 1.15 ? 1 : Math.max(0, 1 - (ad - 1.15) / .5);
        b.style.transform = 'translate(-50%,-50%) translateY(' + (y - 12).toFixed(1) + 'px) scale(' + s.toFixed(3) + ')';
        b.style.opacity = op; b.style.zIndex = String(10 - Math.round(ad * 3));
        b.style.pointerEvents = ad > 1.5 ? 'none' : '';
        b.style.visibility = ad > 2.2 ? 'hidden' : '';
      });
    }
    function ir(n) {
      cur = Math.max(0, Math.min(its.length - 1, n)); fc = cur;
      its.forEach(function (b, i) {
        var d = Math.abs(i - cur), img = b.querySelector('img');
        var v = b._vid;
        if (v) {
          if (d <= 1 && !v.getAttribute('src')) { v.preload = 'auto'; v.setAttribute('src', v.dataset.src); }
          if (d === 0) { var pr = v.play(); if (pr && pr.catch) pr.catch(function () {}); } else { try { v.pause(); } catch (x) {} }
          if (d <= 2 && !b.classList.contains('temVid') && !img.getAttribute('src') && d > 1) img.setAttribute('src', img.dataset.src);
        } else if (d <= 2 && !img.getAttribute('src')) img.setAttribute('src', img.dataset.src);   // só carrega as vizinhas
        b.classList.toggle('centro', d === 0); b.classList.toggle('lado', d !== 0); b.classList.toggle('still', d !== 0);
        b.tabIndex = d === 0 ? 0 : -1;
      });
      pos(fc);
      num.textContent = (cur + 1) + ' / ' + its.length;
      if (cur > 0 && dica) dica.style.display = 'none';
      estado();
    }
    // arrastar (dedo ou mouse)
    var y0 = null, mov = 0, alvo = null;
    car.addEventListener('pointerdown', function (e) { y0 = e.clientY; mov = 0; alvo = e.target.closest('.c'); car.classList.add('arrastando'); try { car.setPointerCapture(e.pointerId); } catch (x) {} });
    car.addEventListener('pointermove', function (e) { if (y0 == null) return; var dy = e.clientY - y0; mov = Math.max(mov, Math.abs(dy)); fc = Math.max(-.35, Math.min(its.length - .65, cur - dy / A)); pos(fc); });
    function soltar(e) {
      if (y0 == null) return; var dy = e.clientY - y0; y0 = null; car.classList.remove('arrastando');
      if (mov < 8) {   // toque
        var i = alvo ? its.indexOf(alvo) : -1;
        if (i >= 0 && i !== cur) ir(i);
        else if (i === cur && its[i]._toque) marcar();
        else ir(cur);
        return;
      }
      var passos = Math.round(-dy / A); if (!passos && Math.abs(dy) > 35) passos = dy < 0 ? 1 : -1;
      ir(cur + passos);
    }
    car.addEventListener('pointerup', soltar); car.addEventListener('pointercancel', function () { if (y0 == null) return; y0 = null; car.classList.remove('arrastando'); ir(cur); });
    // roda do mouse: nas pontas deixa a página rolar
    var trava = 0;
    car.addEventListener('wheel', function (e) {
      var dir = e.deltaY > 0 ? 1 : -1; if (Math.abs(e.deltaY) < 4) return;
      if ((dir > 0 && cur >= its.length - 1) || (dir < 0 && cur <= 0)) return;
      e.preventDefault(); var t = Date.now(); if (t - trava < 320) return; trava = t; ir(cur + dir);
    }, { passive: false });
    car.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown') { e.preventDefault(); ir(cur + 1); } else if (e.key === 'ArrowUp') { e.preventDefault(); ir(cur - 1); }
      else if ((e.key === 'Enter' || e.key === ' ') && its[cur]._toque) { e.preventDefault(); marcar(); }
    });
    window.addEventListener('resize', medir);
    medir(); ir(0);
  })();
  }
})();
