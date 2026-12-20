/* Flor & Mati — interacciones de la web */
(function () {
  'use strict';

  var reduceMotion = false;
  try { reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}

  /* ---------- Cuenta regresiva ---------- */
  // Fecha del casamiento (hora de Argentina, UTC-3)
  var WEDDING = new Date('2027-02-14T18:00:00-03:00');
  var cd = {
    dias: document.querySelector('[data-cd="dias"]'),
    horas: document.querySelector('[data-cd="horas"]'),
    min: document.querySelector('[data-cd="min"]'),
    seg: document.querySelector('[data-cd="seg"]'),
    frase: document.querySelector('[data-cd="frase"]')
  };
  function pad(n) { return String(n).padStart(2, '0'); }
  function tick() {
    var diff = WEDDING.getTime() - Date.now();
    var done = diff <= 0;
    var restante = Math.max(0, diff);
    var dias = Math.floor(restante / 86400000);
    var horas = Math.floor((restante % 86400000) / 3600000);
    var min = Math.floor((restante % 3600000) / 60000);
    var seg = Math.floor((restante % 60000) / 1000);
    if (cd.dias) cd.dias.textContent = String(dias);
    if (cd.horas) cd.horas.textContent = pad(horas);
    if (cd.min) cd.min.textContent = pad(min);
    if (cd.seg) cd.seg.textContent = pad(seg);
    if (cd.frase) {
      var frase;
      if (done || (dias === 0 && horas === 0 && min === 0)) {
        frase = '¡Llegó nuestro casamiento!';
      } else if (dias === 0 && horas === 0) {
        frase = '¡Faltan solo minutos!';
      } else if (dias === 0) {
        frase = '¡Hoy es el gran día! Faltan solo horas.';
      } else if (dias < 30) {
        frase = 'ya casi, ¡preparate!';
      } else {
        frase = 'y contando…';
      }
      cd.frase.textContent = frase;
    }
  }
  tick();
  setInterval(tick, 1000);

  /* ---------- Rosa que se abre al entrar en cada sección ---------- */
  var sections = document.querySelectorAll('.sec');
  if ('IntersectionObserver' in window) {
    sections.forEach(function (el) { el.classList.add('pre'); });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.remove('pre');
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.15 });
    sections.forEach(function (el) { io.observe(el); });
  }

  /* ---------- Fotos que se dan vuelta ---------- */
  document.querySelectorAll('[data-flip]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var inner = btn.querySelector('.flip-inner');
      var on = inner.classList.toggle('flipped');
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  });

  /* ---------- Copiar datos bancarios ---------- */
  document.querySelectorAll('[data-copy]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var text = btn.getAttribute('data-copy');
      var status = btn.querySelector('.copy-status');
      function done() {
        document.querySelectorAll('.copy-status').forEach(function (s) { s.textContent = 'Copiar'; });
        if (status) status.textContent = '¡Copiado!';
        clearTimeout(btn._t);
        btn._t = setTimeout(function () { if (status) status.textContent = 'Copiar'; }, 1600);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, done);
      } else {
        var ta = document.createElement('textarea');
        ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
        document.body.appendChild(ta); ta.select();
        try { document.execCommand('copy'); } catch (e) {}
        document.body.removeChild(ta); done();
      }
    });
  });

  /* ---------- Juego: 5 rosas escondidas ---------- */
  var found = [0, 0, 0, 0, 0];
  var dots = document.querySelectorAll('[data-rose-dot]');
  var msg = document.querySelector('[data-secret-msg]');
  var label = document.querySelector('[data-rose-label]');
  var openBtn = document.querySelector('[data-open-surprise]');
  var modal = document.querySelector('[data-surprise]');
  var lastFocus = null;

  function countFound() { return found.filter(Boolean).length; }
  function updateCounter() {
    var n = countFound();
    dots.forEach(function (d, i) { d.classList.toggle('on', !!found[i]); });
    if (label) label.setAttribute('aria-label', n + ' de 5 rosas encontradas');
    if (msg) {
      msg.textContent = n === 5
        ? '¡Encontraste las 5 rosas! Ahora podés ver nuestra sorpresa.'
        : (n === 0 ? 'Hay 5 rosas escondidas en la web. Tocalas para que florezcan.' : 'Llevás ' + n + ' de 5 rosas. ¡Seguí buscando!');
    }
    if (openBtn) openBtn.hidden = n !== 5;
  }

  document.querySelectorAll('[data-rose]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var i = Number(btn.getAttribute('data-rose'));
      if (found[i]) return;
      var n = countFound() + 1;
      found[i] = n;
      btn.classList.add('found');
      btn.setAttribute('aria-label', 'Rosa encontrada');
      var txt = btn.querySelector('.hr-txt');
      if (txt) txt.textContent = n === 5 ? '¡5 de 5!' : n + ' de 5';
      updateCounter();
      if (n === 5) setTimeout(openSurprise, 1300);
    });
  });

  function openSurprise() {
    if (!modal) return;
    lastFocus = document.activeElement;
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    var card = modal.querySelector('.surprise-card');
    if (card) card.scrollTop = 0;
    var video = modal.querySelector('[data-surprise-video]');
    if (video) {
      video.currentTime = 0;
      var playPromise = video.play();
      if (playPromise && playPromise.catch) playPromise.catch(function () {});
    }
    var c = modal.querySelector('[data-close-surprise]');
    if (c) c.focus();
  }
  function closeSurprise() {
    if (!modal) return;
    var video = modal.querySelector('[data-surprise-video]');
    if (video) video.pause();
    modal.hidden = true;
    document.body.style.overflow = '';
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  if (openBtn) openBtn.addEventListener('click', openSurprise);
  document.querySelectorAll('[data-close-surprise]').forEach(function (b) { b.addEventListener('click', closeSurprise); });
  if (modal) modal.addEventListener('click', function (e) { if (e.target === modal) closeSurprise(); });
  document.addEventListener('keydown', function (e) {
    if (!modal || modal.hidden) return;
    if (e.key === 'Escape') { closeSurprise(); return; }
    // mantener el foco dentro del modal mientras está abierto
    if (e.key === 'Tab') {
      var focusables = modal.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])');
      if (!focusables.length) return;
      var first = focusables[0];
      var last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  /* ---------- Carrusel de fotos (coverflow) ---------- */
  var region = document.querySelector('[data-carousel]');
  if (region) {
    var cards = Array.prototype.slice.call(region.querySelectorAll('[data-slide]'));
    var bars = Array.prototype.slice.call(region.querySelectorAll('[data-dot]'));
    var stage = region.querySelector('.cf-stage');
    var N = cards.length, idx = 0, paused = false, timer = null;

    function render() {
      cards.forEach(function (card, i) {
        var d = i - idx;
        if (d > N / 2) d -= N;
        if (d < -N / 2) d += N;
        var ad = Math.abs(d);
        card.style.width = 'clamp(230px, 30vw, 340px)';
        card.style.aspectRatio = '3 / 4';
        card.style.zIndex = String(10 - ad);
        card.style.opacity = String(ad > 2 ? 0 : (ad === 2 ? 0.45 : (ad === 1 ? 0.85 : 1)));
        card.style.filter = ad === 0 ? 'none' : 'saturate(0.8) brightness(0.92)';
        card.style.boxShadow = ad === 0 ? '0 30px 60px rgba(46,58,44,0.28)' : '0 14px 30px rgba(46,58,44,0.16)';
        card.style.pointerEvents = ad > 2 ? 'none' : 'auto';
        card.style.transform = 'translate(-50%, -50%) translateX(' + (d * 62) + '%) scale(' + (1 - ad * 0.17) + ') rotateY(' + (-d * 18) + 'deg)';
        card.classList.toggle('active', ad === 0);
        card.tabIndex = ad <= 1 ? 0 : -1;
        if (ad === 0) card.setAttribute('aria-current', 'true'); else card.removeAttribute('aria-current');
      });
      bars.forEach(function (b, i) {
        var bar = b.querySelector('.cf-bar');
        bar.className = 'cf-bar';
        void bar.offsetWidth; // reinicia la animación
        if (i < idx) bar.classList.add('done');
        if (i === idx) { bar.classList.add('run'); if (paused) bar.classList.add('paused'); }
        if (i === idx) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current');
      });
    }
    function go(i) { idx = ((i % N) + N) % N; render(); restart(); }
    function restart() {
      clearInterval(timer);
      if (reduceMotion) return;
      timer = setInterval(function () { if (!paused) { idx = (idx + 1) % N; render(); } }, 5000);
    }
    function setPaused(p) {
      paused = p;
      var run = region.querySelector('.cf-bar.run');
      if (run) run.classList.toggle('paused', p);
    }

    cards.forEach(function (c, i) { c.addEventListener('click', function () { if (i !== idx) go(i); }); });
    bars.forEach(function (b, i) { b.addEventListener('click', function () { go(i); }); });
    region.querySelector('[data-car-prev]').addEventListener('click', function () { go(idx - 1); });
    region.querySelector('[data-car-next]').addEventListener('click', function () { go(idx + 1); });
    region.addEventListener('mouseenter', function () { setPaused(true); });
    region.addEventListener('mouseleave', function () { setPaused(false); });
    region.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(idx - 1); }
      if (e.key === 'ArrowRight') { e.preventDefault(); go(idx + 1); }
    });
    var startX = null;
    stage.addEventListener('pointerdown', function (e) { startX = e.clientX; });
    stage.addEventListener('pointerup', function (e) {
      if (startX === null) return;
      var dx = e.clientX - startX; startX = null;
      if (Math.abs(dx) > 40) go(idx + (dx < 0 ? 1 : -1));
    });

    render();
    restart();
  }

  /* ---------- Música ---------- */
  var audio = document.querySelector('[data-audio]');
  var musicBtn = document.querySelector('[data-music]');
  if (audio && musicBtn) {
    var VOLUME = 0.38;
    var fadeTimer = null;
    var wantPlay = false;

    function setPlaying(on) {
      musicBtn.classList.toggle('playing', on);
      musicBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
      var label = on ? 'Pausar música' : 'Poner música';
      musicBtn.setAttribute('aria-label', label);
      musicBtn.title = label;
    }

    function fadeTo(target, after) {
      clearInterval(fadeTimer);
      var start = audio.volume;
      var steps = 18;
      var i = 0;
      fadeTimer = setInterval(function () {
        i++;
        try { audio.volume = start + (target - start) * (i / steps); } catch (e) {}
        if (i >= steps) {
          clearInterval(fadeTimer);
          try { audio.volume = target; } catch (e) {}
          if (after) after();
        }
      }, 45);
    }

    function removeAutoplayFallback() {
      document.removeEventListener('pointerdown', retryAutoplay);
      document.removeEventListener('keydown', retryAutoplay);
    }

    function retryAutoplay(event) {
      if (event.target === musicBtn || musicBtn.contains(event.target)) return;
      removeAutoplayFallback();
      startMusic();
    }

    function startMusic() {
      wantPlay = true;
      try { audio.volume = 0; } catch (e) {}
      var p = audio.play();
      if (p && p.then) {
        p.then(function () {
          musicBtn.classList.remove('hint');
          setPlaying(true);
          fadeTo(VOLUME);
        }, function () {
          wantPlay = false;
          setPlaying(false);
          musicBtn.classList.add('hint');
          document.addEventListener('pointerdown', retryAutoplay);
          document.addEventListener('keydown', retryAutoplay);
        });
      } else {
        musicBtn.classList.remove('hint');
        setPlaying(true);
        fadeTo(VOLUME);
      }
    }

    musicBtn.addEventListener('click', function () {
      musicBtn.classList.remove('hint');
      if (!wantPlay) {
        removeAutoplayFallback();
        startMusic();
      } else {
        wantPlay = false;
        setPlaying(false);
        fadeTo(0, function () { audio.pause(); });
      }
    });

    startMusic();

    // si el audio se pausa o reanuda desde los controles del sistema
    audio.addEventListener('pause', function () {
      if (wantPlay) { wantPlay = false; setPlaying(false); }
    });
    audio.addEventListener('play', function () {
      if (!wantPlay) {
        wantPlay = true;
        setPlaying(true);
        try { audio.volume = VOLUME; } catch (e) {}
      }
    });

    // si el archivo no está o el navegador no puede reproducirlo, no mostramos el botón
    audio.addEventListener('error', function () { musicBtn.hidden = true; });
  }
})();
