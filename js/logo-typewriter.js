/* assetin design kit — animované logo (typewriter).
   Vkladá písmená do [data-typed] medzi "in" a .logo-dot: assetin. → assetinsight. → assetinformation. → assetintelligence.
   Použitie (plain <script> alebo import kvôli side-effectu):
     <script src="node_modules/@assetinspace/design-kit/js/logo-typewriter.js"></script>
     const stop = assetinLogoTypewriter(document.querySelector('.brand-logo'), { words: ['', 'sight', 'formation', 'telligence'] });
   Pri prefers-reduced-motion sa slová len vymieňajú (bez písania). Vracia funkciu stop(). */
(function (global) {
  function assetinLogoTypewriter(root, opts) {
    opts = opts || {};
    var words = opts.words && opts.words.length ? opts.words : ['', 'sight', 'formation', 'telligence'];
    var speed = opts.speed || 90;          // ms na písmeno
    var hold = opts.hold || 1800;          // pauza na celom slove
    var target = root.querySelector('[data-typed]');
    if (!target) return function () {};
    var reduce = global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var wi = 0, pos = 0, deleting = false, timer;

    function later(ms) { timer = setTimeout(step, ms); }
    function step() {
      var w = words[wi] || '';
      if (reduce) { target.textContent = w; wi = (wi + 1) % words.length; return later(hold + 400); }
      if (!deleting) {
        if (pos < w.length) { target.textContent = w.slice(0, ++pos); return later(speed + Math.random() * speed * 0.5); }
        deleting = true; return later(w ? hold : hold - 400);
      }
      if (pos > 0) { target.textContent = w.slice(0, --pos); return later(speed * 0.55); }
      deleting = false; wi = (wi + 1) % words.length; later(350);
    }

    target.textContent = '';
    later(400);
    return function stop() { clearTimeout(timer); };
  }

  global.assetinLogoTypewriter = assetinLogoTypewriter;
  if (typeof module !== 'undefined' && module.exports) module.exports = assetinLogoTypewriter;
})(typeof window !== 'undefined' ? window : globalThis);
