// Reemplaza el entorno del visor de Claude para que el tablero funcione como página estática.
(function () {
  const D = window.__D, C = {}, R = {}, P0 = {ies: '', conv: '', coh: '', vig: '', per: '', pago: '', sub: '', est: '', tal: ''};
  let P = Object.assign({}, P0), cache = {};
  const data = (i) => {
    if (cache[i]) return cache[i];
    let out;
    if (C[i]) { const c = C[i]; out = {status: 'ok', data: c.fn(...c.inputs.map((x) => data(x).data))}; }
    else out = D[i] ? {status: 'ok', data: D[i]} : {status: 'missing', data: []};
    return (cache[i] = out);
  };
  const M = new WeakMap();
  const run = (n, e) => { const f = R[n]; if (!f) return; if (typeof f === 'function') return f(e); let m = M.get(e); if (!m) { m = {v: f.mount(e)}; M.set(e, m); } if (f.update) f.update(e, m.v); };
  const redraw = () => { cache = {}; Object.keys(R).forEach((n) => document.querySelectorAll(`[data-draw="${n}"]`).forEach((e) => { if (!e.closest('[hidden]')) run(n, e); })); };
  let t = null; const later = () => { clearTimeout(t); t = setTimeout(redraw, 0); };
  window.dash = {data, calc(i, o) { C[i] = o; }, draw(n, f) { if (f) R[n] = f; later(); }, params() { return Object.assign({}, P); },
    setParams(o) { Object.assign(P, o); later(); }, resetParams() { P = Object.assign({}, P0); later(); },
    setLink(n) { history.replaceState(null, '', '#' + n); later(); }, onData() {}, colors: []};
  window.addEventListener('resize', later);
  window.addEventListener('beforeprint', () => setTimeout(redraw, 0));
})();
