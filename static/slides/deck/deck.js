// Minimal slide engine: scaling, keyboard/clicker navigation, step builds,
// lazy YouTube embeds, speaker-notes panel with a talk timer.
(function () {
  const deck = document.getElementById('deck');
  const slides = Array.from(deck.querySelectorAll('section.slide'));
  const notes = document.getElementById('notes');
  let idx = 0, t0 = null;

  // footer + page numbers
  slides.forEach((s, i) => {
    if (s.classList.contains('title')) return;
    const f = document.createElement('div'); f.className = 'footer';
    f.textContent = deck.dataset.footer || '';
    const p = document.createElement('div'); p.className = 'pageno'; p.textContent = i + 1;
    s.appendChild(f); s.appendChild(p);
  });

  function fit() {
    const k = Math.min(window.innerWidth / 1280, window.innerHeight / 720);
    deck.style.transform = `translate(-${640 * k}px, -${360 * k}px) scale(${k})`;
  }
  window.addEventListener('resize', fit); fit();

  // Build steps: every .f element is revealed in DOM order. data-o="N" overrides the
  // position (DOM index is the default key); consecutive elements sharing data-g appear together.
  function frags(s) {
    if (s._steps) return s._steps;
    const els = Array.from(s.querySelectorAll('.f')).map((el, i) => ({ el, k: el.dataset.o !== undefined ? +el.dataset.o : i, i }));
    els.sort((a, b) => a.k - b.k || a.i - b.i);
    const steps = [];
    els.forEach(({ el }) => {
      const last = steps[steps.length - 1];
      if (last && el.dataset.g && last[0].dataset.g === el.dataset.g) last.push(el); else steps.push([el]);
    });
    return (s._steps = steps);
  }

  function setStep(s, n) {
    frags(s).forEach((grp, i) => grp.forEach(el => {
      el.classList.toggle('shown', i < n);
      el.classList.toggle('past', i < n - 1);
    }));
    s.dataset.step = n;
    if (s.classList.contains('mcq')) s.classList.toggle('revealed', n > 0);
    s.dispatchEvent(new CustomEvent('step', { detail: n }));
  }

  function videos(s, on) {
    s.querySelectorAll('.video[data-yt]').forEach(v => {
      let fr = v.querySelector('iframe');
      if (on && !fr && !location.search.includes('all')) {
        fr = document.createElement('iframe');
        const st = v.dataset.start ? `&start=${v.dataset.start}` : '';
        fr.src = `https://www.youtube-nocookie.com/embed/${v.dataset.yt}?rel=0&modestbranding=1&playsinline=1${st}`;
        fr.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen';
        fr.allowFullscreen = true;
        fr.referrerPolicy = 'strict-origin-when-cross-origin';
        fr.title = v.dataset.title || 'video';
        v.appendChild(fr);
        if (location.protocol === 'file:') v.classList.add('noframe');
      } else if (!on && fr) { fr.remove(); }
    });
  }

  function show(i, step) {
    i = Math.max(0, Math.min(slides.length - 1, i));
    const prev = slides[idx];
    if (prev && prev !== slides[i]) { prev.classList.remove('active'); videos(prev, false); }
    idx = i;
    const s = slides[idx];
    s.classList.add('active');
    setStep(s, step === 'all' ? frags(s).length : (step || 0));
    videos(s, true);
    history.replaceState(null, '', '#' + (idx + 1));
    renderNotes();
  }

  function next() {
    const s = slides[idx], n = +s.dataset.step || 0;
    if (n < frags(s).length) setStep(s, n + 1); else if (idx < slides.length - 1) show(idx + 1, 0);
    renderNotes();
  }
  function prev() {
    const s = slides[idx], n = +s.dataset.step || 0;
    if (n > 0) setStep(s, n - 1); else if (idx > 0) show(idx - 1, 'all');
    renderNotes();
  }

  function fmt(sec) { const m = Math.floor(sec / 60), s = Math.floor(sec % 60); return `${m}:${String(s).padStart(2, '0')}`; }
  function renderNotes() {
    if (!notes.classList.contains('on')) return;
    const s = slides[idx], a = s.querySelector('aside.notes');
    const el = t0 ? fmt((Date.now() - t0) / 1000) : '0:00 (timer starts on first key press)';
    const tgt = s.dataset.time ? ` · target by ${s.dataset.time}` : '';
    notes.innerHTML = `<div class="meta">Slide ${idx + 1}/${slides.length} · build ${s.dataset.step || 0}/${frags(s).length} · elapsed ${el}${tgt}</div>` + (a ? a.innerHTML : '');
  }
  setInterval(renderNotes, 1000);

  document.addEventListener('keydown', e => {
    if (zoomer.classList.contains('on')) { zoomer.classList.remove('on'); if (e.key === 'Escape') return; }
    if (!t0 && !['n', 'N', 'f', 'F'].includes(e.key)) t0 = Date.now();
    switch (e.key) {
      case 'ArrowRight': case 'ArrowDown': case 'PageDown': case ' ': case 'Enter': e.preventDefault(); next(); break;
      case 'ArrowLeft': case 'ArrowUp': case 'PageUp': case 'Backspace': e.preventDefault(); prev(); break;
      case 'Home': show(0); break;
      case 'End': show(slides.length - 1, 'all'); break;
      case 'n': case 'N': notes.classList.toggle('on'); renderNotes(); break;
      case 'f': case 'F': document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen(); break;
      case 'a': case 'A': setStep(slides[idx], frags(slides[idx]).length); break;
      case 't': case 'T': t0 = Date.now(); renderNotes(); break;
    }
  });
  // click on the slide (not on a video) advances
  const zoomer = document.createElement('div'); zoomer.id = 'zoomer'; document.body.appendChild(zoomer);
  zoomer.addEventListener('click', () => zoomer.classList.remove('on'));
  deck.addEventListener('click', e => {
    const z = e.target.closest('img.zoom');
    if (z && z.closest('.f.shown')) { zoomer.innerHTML = `<img src="${z.dataset.full || z.src}" alt="">`; zoomer.classList.add('on'); return; }
    if (!e.target.closest('.video, a')) next();
  });

  // KaTeX
  if (window.renderMathInElement) {
    renderMathInElement(document.body, {
      delimiters: [{ left: '\\[', right: '\\]', display: true }, { left: '\\(', right: '\\)', display: false }],
      throwOnError: false,
    });
  }

  // MCQ slides: click an option (or press 1-4) to pick; the next click reveals the answer.
  slides.filter(s => s.classList.contains('mcq')).forEach(s => {
    const opts = Array.from(s.querySelectorAll('.opt'));
    const pick = o => { if (s.classList.contains('revealed')) return; opts.forEach(x => x.classList.toggle('pick', x === o)); };
    opts.forEach(o => o.addEventListener('click', e => { e.stopPropagation(); pick(o); }));
    s._pick = i => opts[i] && pick(opts[i]);
  });
  document.addEventListener('keydown', e => {
    const s = slides[idx];
    if (s && s._pick && /^[1-4]$/.test(e.key)) s._pick(+e.key - 1);
  });

  window.deckAPI = { show, next, prev, slides };
  const h = parseInt(location.hash.slice(1), 10);
  const sp = new URLSearchParams(location.search);
  show(isNaN(h) ? 0 : h - 1, sp.has('all') ? 'all' : (+sp.get('step') || 0));
})();
