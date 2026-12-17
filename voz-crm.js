/* \u00c1UDIOS DOS ARTISTAS NO SITE (extens\u00e3o Abertura CRM, 2.99.1118 \u00b7 dono, 17/12/2026)
   Bal\u00e3o igual ao \u00e1udio do WhatsApp, sobre o pr\u00f3prio site. Na p\u00e1gina inicial intercala com os depoimentos escritos ("Quem j\u00e1 entrou com abertura");
   nas outras p\u00e1ginas sobe sozinho no rodap\u00e9, 1 vez por visita. L\u00ea /vozes.json (s\u00f3 entra quem autorizou). Nunca toca sem o toque da pessoa. */
/* estado pelo IP: servi\u00e7o que o contador de visitas j\u00e1 usa; guarda s\u00f3 a sigla, por 7 dias, no aparelho. No brinde a sigla vai junto com a escolha (|u:UF). */
(function () {
  if (window.top !== window || !/animacoes/.test(location.pathname) || !/[?&]b=1(&|$)/.test(location.search)) return;
  try { var c = JSON.parse(localStorage.getItem('vozUF') || 'null'); if (c && c.uf && Date.now() - c.em < 6048e5) { window.vozUF = c.uf; return; } } catch (e) {}
  var ok = /^(AC|AL|AP|AM|BA|CE|DF|ES|GO|MA|MT|MS|MG|PA|PB|PR|PE|PI|RJ|RN|RS|RO|RR|SC|SP|SE|TO)$/;
  var geo = function (u) { return fetch(u).then(function (r) { return r.json(); }).then(function (j) { var uf = String(j.region_code || '').toUpperCase(); if (j.country_code && j.country_code !== 'BR') return ''; if (!ok.test(uf)) throw 0; return uf; }); };
  geo('https://ipapi.co/json/').catch(function () { return geo('https://ipwho.is/'); }).then(function (uf) { window.vozUF = uf; try { localStorage.setItem('vozUF', JSON.stringify({ uf: uf, em: Date.now() })); } catch (e) {} }).catch(function () {});
})();
(function () {
  if (window.top !== window || window.vozCRM118) return; window.vozCRM118 = 1;
  if (!new Audio().canPlayType('audio/ogg; codecs=opus')) return;   // aparelho antigo que n\u00e3o toca a voz do WhatsApp: n\u00e3o mostra nada quebrado
  var css = '.vz{font-family:system-ui,"Segoe UI",Roboto,sans-serif;text-align:left}.vz *{box-sizing:border-box}'
    + '.vzT{display:block;text-align:center;color:#fff;font-size:15px;font-weight:700;margin:0 0 3px;line-height:1.3}.vzT em{font-style:normal}.vzT i{font-style:normal;color:#4ade80}.vz .vzBd{display:inline-block;width:25px;height:17px;object-fit:cover;border:1px solid rgba(255,255,255,.45);border-radius:3px;vertical-align:-3px;margin:0 0 0 3px;flex:none}'
    + '.vzS{display:block;text-align:center;color:rgba(255,255,255,.72);font-size:13px;margin:0 0 9px;line-height:1.3}'
    + '.vzB{position:relative;display:flex;align-items:center;gap:10px;background:#fff;border-radius:0 12px 12px 12px;padding:9px 10px 9px 12px;margin-left:9px;box-shadow:0 1px 2px rgba(11,20,26,.35)}'
    + '.vzB:before{content:"";position:absolute;left:-9px;top:0;border:0 solid transparent;border-top:11px solid #fff;border-left:10px solid transparent}'
    + '.vzP{flex:none;width:44px;height:44px;border:0;border-radius:50%;background:transparent;padding:0;margin:0;cursor:pointer;display:flex;align-items:center;justify-content:center}.vzP:focus-visible{outline:3px solid #22c55e}'
    + '.vzP svg{width:26px;height:26px;fill:#111b21}.vz:not(.foi) .vzP{animation:vzPulso 1.6s ease-in-out infinite}@keyframes vzPulso{50%{background:rgba(34,197,94,.28);transform:scale(1.1)}}'
    + '.vzM{flex:1;min-width:0}.vzO{display:block;width:100%;height:34px;cursor:pointer;touch-action:manipulation}.vzH{display:flex;justify-content:space-between;color:#667781;font-size:12px;line-height:1;margin-top:3px}'
    + '.vzF{position:relative;flex:none;width:52px;height:52px}.vzF img,.vzF b{display:flex;align-items:center;justify-content:center;width:52px;height:52px;border-radius:50%;object-fit:cover;background:#142833;color:#fff;font-size:20px;border:0}'
    + '.vzF svg{position:absolute;left:-5px;bottom:-1px;width:19px;height:21px;background:#fff;border-radius:50%;padding:2px;fill:#4fc3f7}'
    + '#dpRot .vz{position:absolute;left:0;right:0;top:0;opacity:0;transform:translateY(70px);transition:opacity .45s,transform .6s cubic-bezier(.2,.9,.25,1);pointer-events:none;visibility:hidden}'
    + '#dpRot.vzOn .vz{opacity:1;transform:none;pointer-events:auto;visibility:visible}#dpRot.vzOn .dpc,#dpRot.vzOn .dpTit{opacity:0!important;pointer-events:none!important}#dpRot .dpTit{transition:opacity .4s}#dpRot{transition:min-height .4s}#dpRot.vzOn{min-height:152px!important}'
    + '.vzSolto{position:fixed;left:50%;bottom:14px;width:min(400px,94vw);z-index:9999;padding:12px 12px 13px;border-radius:18px;background:rgba(6,17,11,.82);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);transform:translate(-50%,130%);transition:transform .6s cubic-bezier(.2,.9,.25,1)}.vzSolto.on{transform:translate(-50%,0)}'
    + '.vzX{position:absolute;right:4px;top:2px;width:36px;height:36px;border:0;background:none;color:#fff;font-size:22px;cursor:pointer}.vzSolto .vzT,.vzSolto .vzS{padding:0 30px}'
    + '@media(prefers-reduced-motion:reduce){.vz,.vzSolto,.vz .vzP{transition:none!important;animation:none!important}}';
  var PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l12.5-7.5z"/></svg>', PAUSA = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg>';
  var UF = {AC:'do Acre',AL:'de Alagoas',AP:'do Amap\u00e1',AM:'do Amazonas',BA:'da Bahia',CE:'do Cear\u00e1',DF:'do Distrito Federal',ES:'do Esp\u00edrito Santo',GO:'de Goi\u00e1s',MA:'do Maranh\u00e3o',MT:'de Mato Grosso',MS:'de Mato Grosso do Sul',MG:'de Minas Gerais',PA:'do Par\u00e1',PB:'da Para\u00edba',PR:'do Paran\u00e1',PE:'de Pernambuco',PI:'do Piau\u00ed',RJ:'do Rio de Janeiro',RN:'do Rio Grande do Norte',RS:'do Rio Grande do Sul',RO:'de Rond\u00f4nia',RR:'de Roraima',SC:'de Santa Catarina',SP:'de S\u00e3o Paulo',SE:'de Sergipe',TO:'do Tocantins'};
  var fmt = function (t) { return Math.floor(t / 60) + ':' + String(Math.floor(t % 60)).padStart(2, '0'); };
  function balao(v, aoFim) {
    var el = document.createElement('div'); el.className = 'vz';
    el.innerHTML = '<span class="vzT"><em></em> <i></i></span><span class="vzS"></span><div class="vzB"><button type="button" class="vzP" aria-label="Ou\u00e7a o depoimento">' + PLAY + '</button><div class="vzM"><canvas class="vzO"></canvas><div class="vzH"><span></span><span></span></div></div><div class="vzF"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15a3.5 3.5 0 0 0 3.5-3.5v-6a3.5 3.5 0 0 0-7 0v6A3.5 3.5 0 0 0 12 15zm6-3.5a6 6 0 0 1-12 0H4a8 8 0 0 0 7 7.9V22h2v-2.6a8 8 0 0 0 7-7.9z"/></svg></div></div>';
    var q = function (s) { return el.querySelector(s); }, a = new Audio(), b = q('.vzP'), cv = q('.vzO'), g = cv.getContext('2d'), N = 46, h = [], dur = 0, i;
    q('.vzT i').textContent = v.nome;
    // artigo s\u00f3 quando o pr\u00f3prio nome diz (Banda \u2192 da, Grupo \u2192 do); no resto, "de"
    var ar = /^(a )?(banda|dupla|orquestra|equipe|cantora|companhia|cia)\b/i.test(v.nome) ? 'da' : /^(o )?(grupo|trio|quarteto|cantor|bloco|projeto)\b/i.test(v.nome) ? 'do' : 'de'; q('.vzT em').textContent = 'Ou\u00e7a o depoimento ' + ar + ':';
    if (UF[v.uf]) { var bd = new Image(); bd.className = 'vzBd'; bd.alt = 'Bandeira ' + UF[v.uf]; bd.title = bd.alt; bd.onerror = function () { bd.replaceWith('(' + v.uf + ')'); }; bd.src = 'https://commons.wikimedia.org/wiki/Special:FilePath/' + encodeURIComponent('Bandeira ' + ({ SP: 'do estado de S\u00e3o Paulo', RJ: 'do estado do Rio de Janeiro' }[v.uf] || UF[v.uf]) + '.svg') + '?width=80'; q('.vzT').append('\u00a0', bd); } q('.vzS').textContent = v.produto ? 'sobre o trabalho entregue: ' + v.produto : '';
    q('.vzH span:last-child').textContent = v.hora || '';
    for (i = 0; i < N; i++) h.push(.1);
    var ini = function () { var f = q('.vzF'); if (f.querySelector('b')) return; var im = f.querySelector('img'); if (im) im.remove(); var x = document.createElement('b'); x.textContent = String(v.nome || '?').charAt(0).toUpperCase(); f.insertBefore(x, f.firstChild); };
    if (v.foto === v.path.replace(/\.ogg$/, '.jpg')) { var im = new Image(); im.alt = v.nome; im.onerror = ini; im.src = '/' + v.foto; q('.vzF').insertBefore(im, q('.vzF').firstChild); } else ini();
    function desenha() {
      var w = cv.clientWidth, d = Math.min(3, window.devicePixelRatio || 1); if (!w) return; if (cv.width !== Math.round(w * d)) { cv.width = Math.round(w * d); cv.height = Math.round(34 * d); }
      g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, w, 34); var p = dur ? Math.min(1, a.currentTime / dur) : 0, passo = (w - 14) / N;
      for (var k = 0; k < N; k++) { var y = 4 + 26 * h[k]; g.fillStyle = k / N < p ? '#667781' : '#c6cbce'; g.fillRect(7 + k * passo, 17 - y / 2, Math.max(2, passo * .5), y); }
      g.fillStyle = '#4fc3f7'; g.beginPath(); g.arc(7 + p * (w - 14), 17, 7, 0, 7); g.fill(); q('.vzH span').textContent = dur ? fmt(a.paused && !a.currentTime ? dur : a.currentTime) : '';
    }
    var quadro = function () { desenha(); if (!a.paused) requestAnimationFrame(quadro); };
    a.preload = 'none';
    a.onplay = function () { el.classList.add('foi'); b.innerHTML = PAUSA; b.setAttribute('aria-label', 'Pausar depoimento'); quadro(); };
    a.onpause = function () { b.innerHTML = PLAY; b.setAttribute('aria-label', 'Ou\u00e7a o depoimento'); desenha(); };
    a.onended = function () { a.currentTime = 0; desenha(); if (aoFim) aoFim(); };
    b.onclick = function () { if (a.paused) a.play().catch(function () { q('.vzH span').textContent = 'toque de novo'; }); else a.pause(); };
    cv.onclick = function (e) { if (dur) { a.currentTime = Math.max(0, Math.min(1, (e.offsetX - 7) / (cv.clientWidth - 14))) * dur; if (a.paused) b.onclick(); } };
    window.addEventListener('resize', desenha);
    // onda e dura\u00e7\u00e3o de verdade; s\u00f3 mostra o bal\u00e3o se o \u00e1udio abriu
    var pronto = fetch('/' + v.path).then(function (r) { if (!r.ok) throw 0; return r.arrayBuffer(); }).then(function (buf) {
      a.src = URL.createObjectURL(new Blob([buf], { type: 'audio/ogg' }));
      var C = window.OfflineAudioContext || window.webkitOfflineAudioContext; return new C(1, 1, 24000).decodeAudioData(buf.slice(0));
    }).then(function (au) {
      var x = au.getChannelData(0), m = 0; dur = au.duration;
      h = h.map(function (_, k) { var s = 0, n = 0; for (var j = Math.floor(x.length * k / N); j < x.length * (k + 1) / N; j += 4) { s += x[j] * x[j]; n++; } var r = Math.sqrt(s / (n || 1)); m = Math.max(m, r); return r; }).map(function (r) { return Math.max(.06, r / (m || 1)); });
      desenha();
    });
    return { el: el, a: a, pronto: pronto, desenha: desenha };
  }
  function intercalar(box, lista) {   // 2 escritos (14 s) \u2192 1 \u00e1udio (12 s, ou at\u00e9 terminar de ouvir) \u2192 2 escritos\u2026
    var n = 0, vez = null;
    function esconder() { if (!vez) return; var o = vez; vez = null; box.classList.remove('vzOn'); setTimeout(function () { o.a.pause(); URL.revokeObjectURL(o.a.src); o.el.remove(); }, 700); setTimeout(mostrar, 14000); }
    function mostrar() {
      if (box.offsetParent === null || document.hidden) return setTimeout(mostrar, 2000);
      var o = balao(lista[n++ % lista.length], function () { setTimeout(esconder, 2500); });
      o.pronto.then(function () {
        box.appendChild(o.el); vez = o; void o.el.offsetWidth; o.desenha(); box.style.minHeight = Math.max(box.offsetHeight, o.el.offsetHeight + 12) + 'px'; box.classList.add('vzOn');
        var t = setInterval(function () { if (vez !== o) return clearInterval(t); if (o.a.paused && (!o.a.currentTime || (o.parou = (o.parou || 0) + 1) > 1)) { clearInterval(t); esconder(); } else if (!o.a.paused) o.parou = 0; }, 12000);
      }, function () { setTimeout(mostrar, lista.length > 1 ? 3000 : 60000); });
    }
    setTimeout(mostrar, 7000);
  }
  function solto(lista) {
    var ja = false;
    function sobe() {
      var box = document.getElementById('dpRot'), vist = null; try { vist = sessionStorage.vozCRM; } catch (e) {}
      if (ja || vist || document.hidden || (box && box.offsetParent !== null)) return; ja = true;
      var o = balao(lista[0], function () { setTimeout(sai, 2500); }), w = document.createElement('div'); w.className = 'vzSolto'; w.setAttribute('role', 'region'); w.setAttribute('aria-label', 'Depoimento de artista');
      function sai() { o.a.pause(); w.classList.remove('on'); setTimeout(function () { w.remove(); }, 700); }
      var x = document.createElement('button'); x.type = 'button'; x.className = 'vzX'; x.textContent = '\u00d7'; x.setAttribute('aria-label', 'Fechar'); x.onclick = sai;
      o.pronto.then(function () { w.appendChild(o.el); w.appendChild(x); document.body.appendChild(w); void w.offsetWidth; o.desenha(); w.classList.add('on'); try { sessionStorage.vozCRM = '1'; } catch (e) {} }, function () { ja = false; });
    }
    document.addEventListener('click', function (e) { if (/dura\u00e7|minuto|segundo/i.test(String(e.target.innerText || '').slice(0, 200))) setTimeout(sobe, 1200); });
    setTimeout(sobe, 25000);
  }
  /* estado do visitante: o mesmo servi\u00e7o (pelo IP) que o contador de visitas do site j\u00e1 usa; guarda s\u00f3 a sigla, por 7 dias, no aparelho dele */
  function meuUF() {
    try { var c = JSON.parse(localStorage.getItem('vozUF') || 'null'); if (c && Date.now() - c.em < 6048e5) return Promise.resolve(c.uf); } catch (e) {}
    var geo = function (u) { return fetch(u).then(function (r) { return r.json(); }).then(function (j) { var pais = j.country_code, uf = String(j.region_code || '').toUpperCase(); if (pais !== 'BR' || !UF[uf]) { if (pais) return ''; throw 0; } return uf; }); };
    var p = geo('https://ipapi.co/json/').catch(function () { return geo('https://ipwho.is/'); }).then(function (uf) { try { localStorage.setItem('vozUF', JSON.stringify({ uf: uf, em: Date.now() })); } catch (e) {} return uf; }).catch(function () { return ''; });
    return Promise.race([p, new Promise(function (ok) { setTimeout(function () { ok(''); }, 5000); })]);
  }
  function ligar() {
    fetch('/vozes.json', { cache: 'no-store' }).then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (l) {
      l = l.filter(function (x) { return x && /^vozes\/[a-f0-9]{64}\.ogg$/.test(x.path) && x.nome; }); if (!l.length) return;
      for (var i = l.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = l[i]; l[i] = l[j]; l[j] = t; }
      return meuUF().then(function (uf) {   // quem \u00e9 do mesmo estado do visitante vem primeiro; depois os outros
        l = l.filter(function (x) { return uf && x.uf === uf; }).concat(l.filter(function (x) { return !uf || x.uf !== uf; }));
        var s = document.createElement('style'); s.textContent = css; document.head.appendChild(s);
        var box = document.getElementById('dpRot'); if (box) intercalar(box, l); solto(l);
      });
    }).catch(function () {});
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ligar); else ligar();
})();
