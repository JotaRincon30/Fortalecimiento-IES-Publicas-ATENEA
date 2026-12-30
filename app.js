// Tablero de fortalecimiento de las IES públicas · ATENEA · corte 29-dic-2026
const ATM = 1e6;
const atNum = (v, d = 1) => v == null || Number.isNaN(v) ? '—' : Number(v).toLocaleString('es-CO', {minimumFractionDigits: d, maximumFractionDigits: d, useGrouping: 'always'});
const atFmt = (field, v) => v == null ? '—' : (/^n_|^n$|^pm$|^rec$|^cum$|^abiertas|^alta|^conf|^acl|^cerradas|^comp$/.test(field) ? atNum(v, 0) : atNum(v, 1));
const atEl = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
const atAdd = (p, ...k) => { p.append(...k.filter((x) => x != null)); return p; };
const atGet = (id) => { const g = dash.data(id); return g.status === 'ok' ? g.data : null; };
const atWait = (e, id) => { const s = dash.data(id).status; e.replaceChildren(atEl('p', 'at-empty', s === 'error' ? 'No se pudieron cargar estos datos.' : s === 'loading' ? 'Cargando…' : 'Sin datos.')); };
const atUnsk = (e, id) => { if (dash.data(id).status !== 'loading') e.classList.remove('dash-skeleton'); };
const AT_GRUPO = {'Cumplida': 'cum', 'Cumplida en periodo posterior': 'cum', 'Avance parcial': 'par', 'En plan de mejora': 'pm', 'Reprogramado': 'pm', 'Liberación propuesta': 'lib', 'Sin avance reportado': 'sin', 'Sin reporte en el Excel': 'sin', 'Reporte inicial (P1)': 'p1', 'Convenio nuevo: sin reporte todavía': 'p1', 'Por iniciar': 'fut'};
const AT_COD = {Distrital: ['460', '545', '560'], UNAL: ['457', '546', '564'], UPN: ['461', '534', '558'], ETITC: ['459', '533', '561'], SENA: ['458', '536', '562']};
const AT_COH = {'457': 'JE2', '458': 'JE2', '459': 'JE2', '460': 'JE2', '461': 'JE2', '533': 'JE3', '534': 'JE3', '536': 'JE3', '545': 'JE3', '546': 'JE3', '558': 'JE4', '560': 'JE4', '561': 'JE4', '562': 'JE4', '564': 'JE4'};
const AT_IES = {Distrital: 'Universidad Distrital', UNAL: 'Universidad Nacional', UPN: 'Universidad Pedagógica', SENA: 'SENA', ETITC: 'ETITC'};
const AT_ORD = ['Distrital', 'UNAL', 'UPN', 'SENA', 'ETITC'];

// ---------- Cálculos (todos responden a los filtros)
dash.calc('ind_f', {title: 'Metas filtradas', description: 'Filas del Excel PL_EJE_IND (las cuatro sublíneas) que pasan todos los filtros; dinero en millones de pesos', inputs: ['indicadores'], fn: (indicadores) => {
  const p = dash.params(), G = {'Cumplida': 'cum', 'Cumplida en periodo posterior': 'cum', 'Avance parcial': 'par', 'En plan de mejora': 'pm', 'Reprogramado': 'pm', 'Liberación propuesta': 'lib', 'Sin avance reportado': 'sin', 'Sin reporte en el Excel': 'sin', 'Reporte inicial (P1)': 'p1', 'Convenio nuevo: sin reporte todavía': 'p1', 'Por iniciar': 'fut'};
  const per = (x) => p.per ? x === p.per : p.vig === 'todo' ? true : p.vig ? x.startsWith(p.vig) : x <= '2026-2';
  const m = (v) => Math.round(v / 1e5) / 10;
  return indicadores.filter((r) => (!p.ies || r.ies === p.ies) && (!p.conv || r.conv === p.conv) && (!p.coh || r.coh === p.coh) && (!p.sub || r.sub === p.sub) && per(r.periodo) && (!p.est || (G[r.est_tec] || 'na') === p.est))
    .map((r) => { const l1 = p.pago === 'P2' ? 0 : r.liq_p1, l2 = p.pago === 'P1' ? 0 : r.liq_p2, k = r.frac ? 100 : 1;
      return {id: r.id, conv: r.conv, ies: r.ies, coh: r.coh, periodo: r.periodo, est_per: r.est_per, sub: r.sub, tipo_amb: r.tipo_amb, indicador: r.indicador + (r.nivel ? ' (' + r.nivel + ')' : ''), unidad: r.unidad,
        meta: Math.round(r.meta * k * 100) / 100, res: Math.round(r.res * k * 100) / 100, pct: r.pct, est_tec: r.est_tec, grupo: G[r.est_tec] || 'na', plan: r.plan, obs: r.obs, presup: m(r.presup), l1: m(l1), l2: m(l2), liq: m(l1 + l2), presup_p: r.presup, l1_p: l1, l2_p: l2,
        est_fin: r.est_fin, liberar: r.liberar, v_lib: m(r.v_liberar), fila: r.fila}; });
}});
dash.calc('ind_s', {title: 'Metas filtradas (todas las sublíneas)', description: 'Como las metas filtradas, sin aplicar el filtro de sublínea, para las pestañas de cada sublínea', inputs: ['indicadores'], fn: (indicadores) => {
  const p = dash.params(), G = {'Cumplida': 'cum', 'Cumplida en periodo posterior': 'cum', 'Avance parcial': 'par', 'En plan de mejora': 'pm', 'Reprogramado': 'pm', 'Liberación propuesta': 'lib', 'Sin avance reportado': 'sin', 'Sin reporte en el Excel': 'sin', 'Reporte inicial (P1)': 'p1', 'Convenio nuevo: sin reporte todavía': 'p1', 'Por iniciar': 'fut'};
  const per = (x) => p.per ? x === p.per : p.vig === 'todo' ? true : p.vig ? x.startsWith(p.vig) : x <= '2026-2';
  const m = (v) => Math.round(v / 1e5) / 10;
  return indicadores.filter((r) => (!p.ies || r.ies === p.ies) && (!p.conv || r.conv === p.conv) && (!p.coh || r.coh === p.coh) && per(r.periodo) && (!p.est || (G[r.est_tec] || 'na') === p.est))
    .map((r) => { const l1 = p.pago === 'P2' ? 0 : r.liq_p1, l2 = p.pago === 'P1' ? 0 : r.liq_p2, k = r.frac ? 100 : 1;
      return {id: r.id, conv: r.conv, ies: r.ies, coh: r.coh, periodo: r.periodo, est_per: r.est_per, sub: r.sub, tipo_amb: r.tipo_amb, indicador: r.indicador + (r.nivel ? ' (' + r.nivel + ')' : ''), unidad: r.unidad,
        meta: Math.round(r.meta * k * 100) / 100, res: Math.round(r.res * k * 100) / 100, pct: r.pct, est_tec: r.est_tec, grupo: G[r.est_tec] || 'na', plan: r.plan, obs: r.obs, presup: m(r.presup), l1: m(l1), l2: m(l2), liq: m(l1 + l2), presup_p: r.presup, l1_p: l1, l2_p: l2,
        est_fin: r.est_fin, liberar: r.liberar, v_lib: m(r.v_liberar), fila: r.fila}; });
}});
dash.calc('prod_f', {title: 'Productos', description: 'Cada producto o indicador de cada convenio, con sus metas y resultados por periodo y lo programado y liquidado en millones', inputs: ['ind_s'], fn: (ind_s) => {
  const r1 = (v) => Math.round(v * 10) / 10, out = new Map();
  for (const r of [...ind_s].sort((a, b) => a.conv.localeCompare(b.conv) || a.periodo.localeCompare(b.periodo))) {
    const k = r.sub + '|' + r.conv + '|' + r.indicador;
    if (!out.has(k)) out.set(k, {k, sub: r.sub, conv: r.conv, ies: r.ies, tipo_amb: r.tipo_amb, indicador: r.indicador, unidad: r.unidad, prog_p: 0, liq_p: 0, periodos: [], plan: ''});
    const o = out.get(k); o.prog_p += r.presup_p; o.liq_p += r.l1_p + r.l2_p; if (r.plan) o.plan = r.plan;
    o.periodos.push({periodo: r.periodo, meta: r.meta, res: r.res, pct: r.pct, grupo: r.grupo, est_tec: r.est_tec, presup: r.presup, liq: r.liq, v_lib: r.liberar === 'Sí' ? r.v_lib : 0, plan: r.plan});
  }
  return [...out.values()].map((o) => ({k: o.k, sub: o.sub, conv: o.conv, ies: o.ies, tipo_amb: o.tipo_amb, indicador: o.indicador, unidad: o.unidad, prog: r1(o.prog_p / 1e6), liq: r1(o.liq_p / 1e6),
    pct_fin: o.prog_p ? r1(o.liq_p / o.prog_p * 100) : null, periodos: o.periodos, plan: o.plan}));
}});
dash.calc('kpi', {title: 'Cifras principales', description: 'Totales con los filtros: dinero en millones de pesos y porcentajes', inputs: ['ind_f', 'facturas', 'entregas', 'liberaciones'], fn: (ind_f, facturas, entregas, liberaciones) => {
  const p = dash.params(), r1 = (v) => v == null ? null : Math.round(v * 10) / 10, pc = (a, b) => b ? r1(a / b * 100) : null;
  const base = (r) => (!p.ies || r.ies === p.ies) && (!p.conv || r.conv === p.conv) && (!p.coh || r.coh === p.coh);
  const o = {prog: 0, liq: 0, liq_p1: 0, liq_p2: 0, prog_c: 0, liq_c: 0, prog_26: 0, liq_26: 0, desc: 0, n_cum: 0, n_par: 0, n_pm: 0, n_lib: 0, n_sin: 0, n_p1: 0};
  for (const r of ind_f) {
    const pr = r.presup_p / 1e6, lq = (r.l1_p + r.l2_p) / 1e6; o.prog += pr; o.liq += lq; o.liq_p1 += r.l1_p / 1e6; o.liq_p2 += r.l2_p / 1e6; o.desc += (Math.min(r.l1_p, 0) + Math.min(r.l2_p, 0)) / 1e6;
    if (r.est_per === 'cerrado') { o.prog_c += pr; o.liq_c += lq; if (o['n_' + r.grupo] != null && r.grupo !== 'p1') o['n_' + r.grupo]++; }
    if (r.periodo === '2026-2') { o.prog_26 += pr; o.liq_26 += lq; if (r.grupo === 'p1') o.n_p1++; }
  }
  o.n_med = o.n_cum + o.n_par + o.n_pm + o.n_lib + o.n_sin;
  const en = entregas.filter((r) => base(r) && (!p.sub || p.sub === 'AMB'));
  o.n_comp = en.length; o.n_rec = en.filter((r) => r.paso === 5).length; o.n_curso = en.filter((r) => r.paso >= 2 && r.paso <= 4).length; o.n_ali = en.filter((r) => r.paso === 1).length;
  let fact = null, pag = null;
  if ((!p.sub || p.sub === 'CTEI') && !p.est) {
    const V = (f) => p.sub === 'CTEI' ? f.valor_ctei : f.valor;
    const fs = facturas.filter((f) => base(f) && V(f) && (p.per ? f.periodo === p.per : p.vig && p.vig !== 'todo' ? (f.periodo || f.fecha).startsWith(p.vig) : true) && (!p.pago || f.pago === p.pago));
    fact = fs.reduce((s, f) => s + V(f), 0) / 1e6; pag = fs.filter((f) => f.estado === 'Pagado').reduce((s, f) => s + V(f), 0) / 1e6;
  }
  const lb = liberaciones.filter(base);
  return [{prog: r1(o.prog), liq: r1(o.liq), liq_p1: r1(o.liq_p1), liq_p2: r1(o.liq_p2), desc: r1(-o.desc) || 0, pct_fin: pc(o.liq, o.prog), pct_fin_c: pc(o.liq_c, o.prog_c), pct_fin_26: pc(o.liq_26, o.prog_26),
    n_med: o.n_med, n_cum: o.n_cum, n_par: o.n_par, n_pm: o.n_pm, n_lib: o.n_lib, n_sin: o.n_sin, n_p1: o.n_p1, pct_tec: pc(o.n_cum, o.n_med),
    n_comp: o.n_comp, n_rec: o.n_rec, n_curso: o.n_curso, n_ali: o.n_ali, pct_ent: pc(o.n_rec, o.n_comp),
    fact: r1(fact), pag: r1(pag), xpag: fact == null ? null : r1(fact - pag), pct_fact: fact == null ? null : pc(fact, o.prog), pct_pag: pag == null ? null : pc(pag, o.prog),
    lib_prop: r1(lb.reduce((s, x) => s + Math.max(x.excel, x.comite), 0) / 1e6), lib_form: r1(lb.reduce((s, x) => s + x.formalizada, 0) / 1e6)}];
}});
dash.calc('conv_f', {title: 'Convenios', description: 'Cada convenio con los filtros: programado, liquidado, facturado y pagado en millones de pesos, y avances en porcentaje', inputs: ['convenios', 'ind_f', 'facturas', 'entregas', 'liberaciones'], fn: (convenios, ind_f, facturas, entregas, liberaciones) => {
  const p = dash.params(), r1 = (v) => v == null ? null : Math.round(v * 10) / 10, pc = (a, b) => b ? r1(a / b * 100) : null, M = 1e6;
  return convenios.filter((c) => (!p.ies || c.ies === p.ies) && (!p.conv || c.conv === p.conv) && (!p.coh || c.coh === p.coh)).map((c) => {
    const x = ind_f.filter((r) => r.conv === c.conv), cer = x.filter((r) => r.est_per === 'cerrado' && ['cum', 'par', 'pm', 'lib', 'sin'].includes(r.grupo));
    const s = (k) => x.reduce((a, r) => a + r[k], 0) / M, prog = s('presup_p'), liq = s('l1_p') + s('l2_p');
    let fact = null, pag = null;
    if ((!p.sub || p.sub === 'CTEI') && !p.est && c.ies !== 'SENA') {
      const V = (f) => p.sub === 'CTEI' ? f.valor_ctei : f.valor;
      const fs = facturas.filter((f) => f.conv === c.conv && V(f) && (p.per ? f.periodo === p.per : p.vig && p.vig !== 'todo' ? (f.periodo || f.fecha).startsWith(p.vig) : true) && (!p.pago || f.pago === p.pago));
      fact = fs.reduce((a, f) => a + V(f), 0) / M; pag = fs.filter((f) => f.estado === 'Pagado').reduce((a, f) => a + V(f), 0) / M;
    }
    const lb = liberaciones.find((l) => l.conv === c.conv), en = entregas.filter((e) => e.conv === c.conv && (!p.sub || p.sub === 'AMB'));
    const lf = lb ? lb.formalizada / M : 0;
    return {conv: c.conv, ies: c.ies, coh: c.coh, aporte: r1(c.aporte / M), contra: r1(c.contrapartida / M), total_conv: r1((c.aporte + c.contrapartida) / M), vigente: r1(c.aporte / M - lf), prog: r1(prog), liq_p1: r1(s('l1_p')), liq_p2: r1(s('l2_p')), liq: r1(liq),
      desc: r1(-x.reduce((a, r) => a + Math.min(r.l1_p, 0) + Math.min(r.l2_p, 0), 0) / M) || 0, pct_fin: pc(liq, prog), n_med: cer.length, n_cum: cer.filter((r) => r.grupo === 'cum').length,
      pct_tec: pc(cer.filter((r) => r.grupo === 'cum').length, cer.length), fact: r1(fact), pag: r1(pag), xpag: fact == null ? null : r1(fact - pag), saldo: r1(prog - liq),
      lib_prop: r1(lb ? Math.max(lb.excel, lb.comite) / M : 0), lib_form: r1(lf), comp: en.length, rec: en.filter((e) => e.paso === 5).length, en_excel: c.en_excel};
  });
}});
dash.calc('ies_f', {title: 'Instituciones', description: 'Suma de los convenios de cada institución con los filtros; millones de pesos y porcentajes', inputs: ['conv_f'], fn: (conv_f) => {
  const r1 = (v) => Math.round(v * 10) / 10, pc = (a, b) => b ? r1(a / b * 100) : null;
  return ['Distrital', 'UNAL', 'UPN', 'SENA', 'ETITC'].map((i) => { const x = conv_f.filter((c) => c.ies === i), s = (k) => x.reduce((a, c) => a + (c[k] || 0), 0);
    return {ies: i, n_conv: x.length, prog: r1(s('prog')), liq: r1(s('liq')), pct_fin: pc(s('liq'), s('prog')), n_med: s('n_med'), n_cum: s('n_cum'), pct_tec: pc(s('n_cum'), s('n_med')), comp: s('comp'), rec: s('rec')}; })
    .filter((r) => r.n_conv > 0);
}});
dash.calc('sub_f', {title: 'Sublíneas', description: 'Programado, liquidado y metas por sublínea y por tipo de componente de Ambientes; millones de pesos', inputs: ['ind_s'], fn: (ind_s) => {
  const r1 = (v) => Math.round(v * 10) / 10, pc = (a, b) => b ? r1(a / b * 100) : null;
  const keys = [['BIE', (r) => r.sub === 'BIE'], ['DOC', (r) => r.sub === 'DOC'], ['AMB', (r) => r.sub === 'AMB'], ['CTEI', (r) => r.sub === 'CTEI'], ['AMB-Dotaciones', (r) => r.tipo_amb === 'Dotaciones'], ['AMB-Adecuaciones', (r) => r.tipo_amb === 'Adecuaciones'], ['AMB-Estudios y diseños', (r) => r.tipo_amb === 'Estudios y diseños']];
  return keys.map(([k, f]) => { const x = ind_s.filter(f), cer = x.filter((r) => r.est_per === 'cerrado' && ['cum', 'par', 'pm', 'lib', 'sin'].includes(r.grupo)), prog = x.reduce((a, r) => a + r.presup_p, 0) / 1e6, liq = x.reduce((a, r) => a + r.l1_p + r.l2_p, 0) / 1e6;
    const nc = cer.filter((r) => r.grupo === 'cum').length;
    return {sub: k, prog: r1(prog), liq: r1(liq), pct_fin: pc(liq, prog), n_med: cer.length, n_cum: nc, pct_tec: pc(nc, cer.length)}; });
}});
dash.calc('subconv_f', {title: 'Sublíneas por convenio', description: 'Avance financiero y técnico de cada convenio en cada sublínea', inputs: ['ind_s'], fn: (ind_s) => {
  const r1 = (v) => Math.round(v * 10) / 10, pc = (a, b) => b ? r1(a / b * 100) : null, out = [];
  for (const sub of ['BIE', 'DOC', 'AMB', 'CTEI']) for (const conv of [...new Set(ind_s.filter((r) => r.sub === sub).map((r) => r.conv))].sort()) {
    const x = ind_s.filter((r) => r.sub === sub && r.conv === conv), cer = x.filter((r) => r.est_per === 'cerrado' && ['cum', 'par', 'pm', 'lib', 'sin'].includes(r.grupo)), prog = x.reduce((a, r) => a + r.presup_p, 0) / 1e6, liq = x.reduce((a, r) => a + r.l1_p + r.l2_p, 0) / 1e6;
    out.push({k: sub + '|' + conv, sub, conv, ies: x[0].ies, prog: r1(prog), liq: r1(liq), pct_fin: pc(liq, prog), n_med: cer.length, n_cum: cer.filter((r) => r.grupo === 'cum').length, pct_tec: pc(cer.filter((r) => r.grupo === 'cum').length, cer.length)});
  }
  return out;
}});
dash.calc('per_f', {title: 'Por periodo', description: 'Programado y liquidado (primer y segundo desembolso) por periodo académico; millones de pesos', inputs: ['indicadores'], fn: (indicadores) => {
  const p = dash.params(), G = {'Cumplida': 'cum', 'Cumplida en periodo posterior': 'cum', 'Avance parcial': 'par', 'En plan de mejora': 'pm', 'Reprogramado': 'pm', 'Liberación propuesta': 'lib', 'Sin avance reportado': 'sin', 'Sin reporte en el Excel': 'sin', 'Reporte inicial (P1)': 'p1', 'Convenio nuevo: sin reporte todavía': 'p1', 'Por iniciar': 'fut'};
  const x = indicadores.filter((r) => (!p.ies || r.ies === p.ies) && (!p.conv || r.conv === p.conv) && (!p.coh || r.coh === p.coh) && (!p.sub || r.sub === p.sub) && (!p.est || (G[r.est_tec] || 'na') === p.est) && (p.vig === 'todo' || (p.vig ? r.periodo.startsWith(p.vig) : r.periodo <= '2026-2')));
  const r1 = (v) => Math.round(v / 1e5) / 10;
  return [...new Set(x.map((r) => r.periodo))].sort().map((per) => { const y = x.filter((r) => r.periodo === per);
    return {periodo: per, prog: r1(y.reduce((a, r) => a + r.presup, 0)), l1: r1(p.pago === 'P2' ? 0 : y.reduce((a, r) => a + r.liq_p1, 0)), l2: r1(p.pago === 'P1' ? 0 : y.reduce((a, r) => a + r.liq_p2, 0)), estado: y[0].est_per}; });
}});
dash.calc('ent_f', {title: 'Componentes de Ambientes', description: 'Componentes revisados en los soportes que pasan los filtros de institución, convenio, convocatoria y sublínea', inputs: ['entregas'], fn: (entregas) => {
  const p = dash.params();
  if (p.sub && p.sub !== 'AMB') return [];
  return entregas.filter((r) => (!p.ies || r.ies === p.ies) && (!p.conv || r.conv === p.conv) && (!p.coh || r.coh === p.coh)).sort((a, b) => b.paso - a.paso || a.conv.localeCompare(b.conv));
}});
dash.calc('alert_f', {title: 'Alertas filtradas', description: 'Alertas que tocan la institución, el convenio, la convocatoria, la sublínea y el tipo elegidos; abiertas primero', inputs: ['alertas'], fn: (alertas) => {
  const p = dash.params(), COD = {Distrital: ['460', '545', '560'], UNAL: ['457', '546', '564'], UPN: ['461', '534', '558'], ETITC: ['459', '533', '561'], SENA: ['458', '536', '562']};
  const COH = {'457': 'JE2', '458': 'JE2', '459': 'JE2', '460': 'JE2', '461': 'JE2', '533': 'JE3', '534': 'JE3', '536': 'JE3', '545': 'JE3', '546': 'JE3', '558': 'JE4', '560': 'JE4', '561': 'JE4', '562': 'JE4', '564': 'JE4'};
  const SUB = {BIE: 'Bienestar', DOC: 'Docente', AMB: 'Ambientes', CTEI: 'Ecosistemas'}, PR = {Alta: 0, Media: 1, Baja: 2};
  const toca = (a) => { const all = /Todos|Varios/.test(a.convenios), cods = a.convenios.match(/\b\d{3}\b/g) || [];
    if (p.conv && !all && !cods.includes(p.conv.slice(0, 3))) return false;
    if (p.ies && a.ies !== p.ies && !all && !cods.some((c) => COD[p.ies].includes(c))) return false;
    if (p.coh && !all && !cods.some((c) => COH[c] === p.coh)) return false;
    if (p.sub && a.sublinea !== 'Varias' && !a.sublinea.includes(SUB[p.sub])) return false;
    return !p.tal || a.tipo === p.tal; };
  return alertas.filter(toca).sort((a, b) => (a.estado === 'Cerrada') - (b.estado === 'Cerrada') || PR[a.prioridad] - PR[b.prioridad]);
}});
dash.calc('alert_k', {title: 'Conteo de alertas', description: 'Alertas abiertas, de prioridad alta, confirmadas, por aclarar y cerradas con los filtros', inputs: ['alert_f'], fn: (alert_f) => {
  const ab = alert_f.filter((a) => a.estado !== 'Cerrada');
  return [{abiertas: ab.length, alta: ab.filter((a) => a.prioridad === 'Alta').length, conf: ab.filter((a) => a.certeza === 'Confirmada').length, acl: ab.filter((a) => a.certeza === 'Por aclarar').length, cerradas: alert_f.length - ab.length}];
}});
dash.calc('com_f', {title: 'Comités filtrados', description: 'Actas y oficios que tocan la institución, el convenio, la convocatoria y la sublínea elegidos', inputs: ['comites'], fn: (comites) => {
  const p = dash.params(), COD = {Distrital: ['460', '545', '560'], UNAL: ['457', '546', '564'], UPN: ['461', '534', '558'], ETITC: ['459', '533', '561'], SENA: ['458', '536', '562']};
  const COH = {'457': 'JE2', '458': 'JE2', '459': 'JE2', '460': 'JE2', '461': 'JE2', '533': 'JE3', '534': 'JE3', '536': 'JE3', '545': 'JE3', '546': 'JE3', '558': 'JE4', '560': 'JE4', '561': 'JE4', '562': 'JE4', '564': 'JE4'};
  const SUB = {BIE: 'Bienestar', DOC: 'Docente', AMB: 'Ambientes', CTEI: 'Ecosistemas'};
  return comites.filter((c) => { const cods = c.convenios.match(/\b\d{3}\b/g) || [];
    return (!p.ies || c.ies === p.ies) && (!p.conv || cods.includes(p.conv.slice(0, 3))) && (!p.coh || cods.some((x) => COH[x] === p.coh)) && (!p.sub || c.sublinea === 'Varias' || c.sublinea.includes(SUB[p.sub])) ; })
    .sort((a, b) => b.fecha.localeCompare(a.fecha));
}});
dash.calc('com_k', {title: 'Conteo de comités', description: 'Actas y oficios, planes de mejora, modificaciones recomendadas sin formalizar y compromisos cumplidos', inputs: ['com_f'], fn: (com_f) => [{
  n: com_f.length, pm: com_f.filter((c) => /mejora|cronograma/i.test(c.tema + ' ' + c.decision)).length,
  rec: com_f.filter((c) => /^Recomendada|en trámite/.test(c.modificacion)).length, cum: com_f.filter((c) => /^Cumplido/.test(c.estado)).length}]});
dash.calc('alcance', {title: 'Alcance y fuentes', description: 'Ecosistemas Científicos (CTeI) y el tamaño de cada fuente; millones de pesos', inputs: ['indicadores', 'facturas', 'comites'], fn: (indicadores, facturas, comites) => {
  const c = indicadores.filter((r) => r.sub === 'CTEI'), r1 = (v) => Math.round(v / 1e5) / 10;
  return [{ctei_total: r1(c.reduce((a, r) => a + r.presup, 0)), ctei_prog: r1(c.filter((r) => r.periodo <= '2026-2').reduce((a, r) => a + r.presup, 0)), ctei_liq: r1(c.reduce((a, r) => a + r.liq_p1 + r.liq_p2, 0)), n_filas: indicadores.length,
    n_fact: facturas.length, n_ctei_solo: facturas.filter((f) => f.ctei).length, n_ctei_parte: facturas.filter((f) => !f.ctei && f.valor_ctei > 0).length, n_actas: comites.length}];
}});
dash.calc('cuadre', {title: 'Cuadre del Excel con SECOP II', description: 'Liquidado en el Excel (las cuatro sublíneas), lo que no pasa por SECOP (SENA), la factura que falta en el Excel y lo facturado en SECOP; millones', inputs: ['indicadores', 'facturas'], fn: (indicadores, facturas) => {
  const r1 = (v) => Math.round(v / 1e5) / 10, x = indicadores, liq = (y) => y.reduce((a, r) => a + r.liq_p1 + r.liq_p2, 0);
  const excel = liq(x), sena = liq(x.filter((r) => r.ies === 'SENA')), f19 = facturas.filter((f) => f.factura === 'FIN 19').reduce((a, f) => a + f.valor, 0), secop = facturas.reduce((a, f) => a + f.valor, 0);
  return [{excel: r1(excel), sena: r1(sena), fin19: r1(f19), secop: r1(secop), otros: r1(excel - sena + f19 - secop)}];
}});
dash.calc('ptotal', {title: 'Presupuesto total de fortalecimiento', description: 'Aporte de ATENEA en el Excel para todas las vigencias, por sublínea, institución, convocatoria y año; millones de pesos. Responde a los filtros de institución, convenio, convocatoria, sublínea y vigencia; no a periodo, pago ni estado', inputs: ['indicadores'], fn: (indicadores) => {
  const p = dash.params(), r1 = (v) => Math.round(v / 1e5) / 10;
  const x = indicadores.filter((r) => (!p.ies || r.ies === p.ies) && (!p.conv || r.conv === p.conv) && (!p.coh || r.coh === p.coh) && (!p.sub || r.sub === p.sub) && (!p.vig || p.vig === 'todo' || String(r.vig) === p.vig));
  const out = [], tot = x.reduce((a, r) => a + r.presup, 0), add = (dim, key, lab, y) => { const v = y.reduce((a, r) => a + r.presup, 0); if (v) out.push({dim, key, lab, valor: r1(v), valor_p: v, pct: tot ? Math.round(v / tot * 1000) / 10 : 0}); };
  out.push({dim: 'total', key: 'total', lab: 'Total', valor: r1(tot), valor_p: tot, pct: 100, hasta: r1(x.filter((r) => r.periodo <= '2026-2').reduce((a, r) => a + r.presup, 0)), liq: r1(x.reduce((a, r) => a + r.liq_p1 + r.liq_p2, 0)), n_conv: new Set(x.map((r) => r.conv)).size});
  const SN = {BIE: 'Bienestar Estudiantil Integral', DOC: 'Fortalecimiento Docente y Curricular', AMB: 'Mejoramiento de Ambientes de Aprendizaje', CTEI: 'Ecosistemas Científicos (CTeI)'};
  for (const s of ['BIE', 'DOC', 'AMB', 'CTEI']) add('sub', s, SN[s], x.filter((r) => r.sub === s));
  for (const i of AT_ORD) add('ies', i, AT_IES[i], x.filter((r) => r.ies === i));
  for (const c of ['JE2', 'JE3', 'JE4', 'JE5', 'JE6']) add('coh', c, 'Jóvenes a la E ' + c.slice(2), x.filter((r) => r.coh === c));
  for (const y of [...new Set(x.map((r) => r.vig))].sort()) add('vig', String(y), String(y), x.filter((r) => r.vig === y));
  return out;
}});
dash.calc('aportes', {title: 'Quién pone la plata', description: 'Aporte de ATENEA y contrapartida de cada institución por convenio, según el convenio firmado; millones de pesos. Responde a los filtros de institución, convenio y convocatoria', inputs: ['convenios'], fn: (convenios) => {
  const p = dash.params(), r1 = (v) => Math.round(v / 1e5) / 10;
  return convenios.filter((c) => (!p.ies || c.ies === p.ies) && (!p.conv || c.conv === p.conv) && (!p.coh || c.coh === p.coh))
    .map((c) => ({conv: c.conv, ies: c.ies, coh: c.coh, atenea_p: c.aporte, inst_p: c.contrapartida, atenea: r1(c.aporte), inst: r1(c.contrapartida), total: r1(c.aporte + c.contrapartida), pct_atenea: c.aporte + c.contrapartida ? Math.round(c.aporte / (c.aporte + c.contrapartida) * 1000) / 10 : null}));
}});

// ---------- Cifras sueltas
const atCifra = (name, src) => dash.draw(name, (e) => { const d = atGet(src); atUnsk(e, src);
  if (!d) { e.textContent = '—'; return; }
  let r = d[0]; if (e.dataset.where) { const [k, v] = e.dataset.where.split('='); r = d.find((x) => String(x[k]) === decodeURIComponent(v)); }
  e.textContent = r ? atFmt(e.dataset.field, r[e.dataset.field]) : '—'; });
atCifra('k', 'kpi'); atCifra('sk', 'sub_f'); atCifra('ck', 'com_k'); atCifra('ak', 'alert_k');
dash.draw('fk', (e) => { const src = e.dataset.source, d = atGet(src); e.textContent = d && d[0] ? atFmt(e.dataset.field, d[0][e.dataset.field]) : '—'; });

// ---------- Anillos
const atRingSvg = (v, col, dark, label) => { const S = 'http://www.w3.org/2000/svg', mk = (t, a) => { const n = document.createElementNS(S, t); for (const k in a) n.setAttribute(k, a[k]); return n; };
  const svg = mk('svg', {viewBox: '0 0 200 200', role: 'img', 'aria-label': (label ? label + ': ' : '') + (v == null ? 'sin dato' : atNum(v) + ' por ciento')});
  const R = 80, C = 2 * Math.PI * R;
  svg.append(mk('circle', {cx: 100, cy: 100, r: R, fill: 'none', stroke: dark ? 'rgba(255,255,255,.16)' : '#E8EEF4', 'stroke-width': 22}));
  if (v != null) { const f = Math.max(0, Math.min(100, v)) / 100;
    svg.append(mk('circle', {cx: 100, cy: 100, r: R, fill: 'none', stroke: col, 'stroke-width': 22, 'stroke-linecap': f > 0 && f < 1 ? 'round' : 'butt', 'stroke-dasharray': `${C * f} ${C}`, transform: 'rotate(-90 100 100)'})); }
  const t = mk('text', {x: 100, y: 108, 'text-anchor': 'middle', 'font-size': v != null && v >= 100 ? 44 : 50, 'font-weight': 800, fill: dark ? '#FFFFFF' : '#141439'}); t.textContent = v == null ? '—' : atNum(v) + '%';
  const t2 = mk('text', {x: 100, y: 136, 'text-anchor': 'middle', 'font-size': 14, fill: dark ? '#CFE0EA' : '#4C5273'}); t2.textContent = v == null ? 'sin dato' : v >= 90 ? 'va bien' : v >= 70 ? 'en riesgo' : 'rezagado';
  svg.append(t, t2); return svg; };
dash.draw('ring', (e) => { const src = e.dataset.source, d = atGet(src); atUnsk(e, src);
  let r = d ? d[0] : null; if (d && e.dataset.where) { const [k, v] = e.dataset.where.split('='); r = d.find((x) => String(x[k]) === decodeURIComponent(v)); }
  e.replaceChildren(atRingSvg(r ? r[e.dataset.field] : null, e.dataset.color, !!e.closest('.at-hero'))); });

dash.draw('stack_tec', (e) => { const d = atGet('kpi'); if (!d) return e.replaceChildren(); const r = d[0], tot = r.n_med || 1;
  e.replaceChildren(...[['n_cum', '#16794C'], ['n_par', '#5B8DEF'], ['n_pm', '#B7791F'], ['n_lib', '#8A94A6'], ['n_sin', '#B3261E']].filter(([k]) => r[k]).map(([k, c]) => { const i = atEl('i'); i.style.width = (r[k] / tot * 100) + '%'; i.style.background = c; return i; })); });

// ---------- El camino de la plata
dash.draw('flujo', (e) => { const d = atGet('kpi'); atUnsk(e, 'kpi'); if (!d) return atWait(e, 'kpi'); const r = d[0];
  const fila = (n, s, v, pct, col, field) => { const tr = atEl('div', 'at-trk'), i = atEl('i'), w = pct == null ? 0 : Math.max(0, Math.min(100, pct));
    i.style.width = w + '%'; i.style.background = col; const sp = atEl('span', w > 34 ? 'in' : 'out', pct == null ? 'No aplica con estos filtros' : `${atNum(pct)} % · $${atNum(v)} M`);
    if (w <= 34) sp.style.left = `calc(${w}% + 10px)`; tr.append(i, sp); tr.setAttribute('role', 'img'); tr.setAttribute('aria-label', `${n}: ${pct == null ? 'no aplica' : atNum(pct) + ' %'}`);
    return atAdd(atEl('div', 'at-fl'), atAdd(atEl('div', 'n', n), atEl('small', 0, s)), tr); };
  e.replaceChildren(fila('Programado', 'lo que debía ir', r.prog, r.prog ? 100 : null, '#B7D9E6', 'prog'), fila('Liquidado', 'reconocido por ATENEA', r.liq, r.pct_fin, '#05247D', 'liq'),
    fila('Facturado', 'en SECOP II', r.fact, r.pct_fact, '#2051A0', 'fact'), fila('Pagado', 'en SECOP II', r.pag, r.pct_pag, '#EF6F18', 'pag')); });

// ---------- Barras por institución y por convenio
const atBar = (pct, col) => { const b = atEl('div', 'at-mini'), i = atEl('i'); i.style.width = (pct == null ? 0 : Math.max(0, Math.min(100, pct))) + '%'; i.style.background = col; b.append(i);
  b.setAttribute('role', 'img'); b.setAttribute('aria-label', pct == null ? 'Sin dato' : atNum(pct) + ' %'); return b; };
const atPct = (v, src, where, field) => { const b = atEl('div', 'p', v == null ? '—' : atNum(v, 0) + '%'); b.dataset.source = src; b.dataset.where = where; b.dataset.field = field; return b; };
dash.draw('ies_bars', (e) => { const d = atGet('ies_f'); atUnsk(e, 'ies_f'); if (!d) return atWait(e, 'ies_f'); if (!d.length) return e.replaceChildren(atEl('p', 'at-empty', 'Ninguna institución con estos filtros.'));
  e.replaceChildren(...d.flatMap((r) => [
    atAdd(atEl('div', 'at-br'), atAdd(atEl('div', 'n', AT_IES[r.ies]), atEl('small', 0, `Financiero · ${r.n_conv} convenio${r.n_conv > 1 ? 's' : ''}`)), atBar(r.pct_fin, '#05247D'), atPct(r.pct_fin, 'ies_f', 'ies=' + r.ies, 'pct_fin')),
    atAdd(atEl('div', 'at-br'), atAdd(atEl('div', 'n', ''), atEl('small', 0, `Metas cumplidas · ${r.n_cum} de ${r.n_med}`)), atBar(r.pct_tec, '#16794C'), atPct(r.pct_tec, 'ies_f', 'ies=' + r.ies, 'pct_tec'))])); });
dash.draw('ies_cards', (e) => { const d = atGet('ies_f'), c = atGet('conv_f'); if (!d || !c) return atWait(e, 'conv_f'); if (!d.length) return e.replaceChildren(atEl('p', 'at-empty', 'Ninguna institución con estos filtros.'));
  e.replaceChildren(...d.map((r) => { const k = atAdd(atEl('div', 'at-iesc'), atEl('h3', 0, AT_IES[r.ies]), atEl('p', 's', `$${atNum(r.liq)} M liquidados de $${atNum(r.prog)} M programados · ${r.rec} de ${r.comp} componentes recibidos`));
    for (const v of c.filter((x) => x.ies === r.ies)) {
      const t = atEl('p', 's', `${v.conv} · Jóvenes a la E ${v.coh.slice(2)}${v.en_excel ? '' : ' · sin filas en el Excel'}`); t.style.margin = '12px 0 0'; t.style.fontWeight = 600; t.style.color = '#141439';
      const a = atAdd(atEl('div', 'at-row2'), atEl('span', 0, 'Financiero'), atBar(v.pct_fin, '#05247D'), atEl('b', 0, v.pct_fin == null ? '—' : atNum(v.pct_fin, 0) + '%'));
      const b = atAdd(atEl('div', 'at-row2'), atEl('span', 0, 'Metas'), atBar(v.pct_tec, '#16794C'), atEl('b', 0, v.pct_tec == null ? '—' : atNum(v.pct_tec, 0) + '%'));
      a.lastChild.dataset.source = 'conv_f'; a.lastChild.dataset.where = 'conv=' + v.conv; a.lastChild.dataset.field = 'pct_fin';
      b.lastChild.dataset.source = 'conv_f'; b.lastChild.dataset.where = 'conv=' + v.conv; b.lastChild.dataset.field = 'pct_tec';
      k.append(t, a, b); }
    return k; })); });
const atTd = (t, c) => atEl('td', c, t);
const atPb = (v, col) => { const td = atEl('td'), w = atEl('div', 'pb'); w.append(atBar(v, col), atEl('b', 0, v == null ? '—' : atNum(v) + ' %')); td.append(w); return td; };
dash.draw('conv_tbody', (e) => { const d = atGet('conv_f'); if (!d) return e.replaceChildren();
  e.replaceChildren(...d.map((r) => atAdd(atEl('tr'), atTd(r.conv), atTd(AT_IES[r.ies]), atTd(r.coh), atTd(atNum(r.aporte), 'r'), atTd(atNum(r.contra), 'r'), atTd(atNum(r.prog), 'r'), atTd(atNum(r.liq), 'r'), atPb(r.pct_fin, '#05247D'), atPb(r.pct_tec, '#16794C'),
    atTd(r.fact == null ? (r.ies === 'SENA' ? 'Pago a terceros' : '—') : atNum(r.fact), 'r'), atTd(r.pag == null ? '—' : atNum(r.pag), 'r'), atTd(atNum(r.comp, 0), 'r'), atTd(atNum(r.rec, 0), 'r'))).map((tr, i) => { tr.dataset.key = d[i].conv; return tr; })); });

// ---------- Sublíneas
dash.draw('sub_conv', (e) => { const d = atGet('subconv_f'), sub = e.dataset.sub; atUnsk(e, 'subconv_f'); if (!d) return atWait(e, 'subconv_f'); const x = d.filter((r) => r.sub === sub);
  if (!x.length) return e.replaceChildren(atEl('p', 'at-empty', 'No hay metas de esta sublínea con los filtros elegidos.'));
  e.replaceChildren(...x.flatMap((r) => [
    atAdd(atEl('div', 'at-br'), atAdd(atEl('div', 'n', r.conv), atEl('small', 0, `${AT_IES[r.ies]} · $${atNum(r.liq)} M de $${atNum(r.prog)} M`)), atBar(r.pct_fin, '#05247D'), atPct(r.pct_fin, 'subconv_f', 'k=' + encodeURIComponent(r.k), 'pct_fin')),
    atAdd(atEl('div', 'at-br'), atAdd(atEl('div', 'n', ''), atEl('small', 0, `Metas cumplidas: ${r.n_cum} de ${r.n_med}`)), atBar(r.pct_tec, '#16794C'), atPct(r.pct_tec, 'subconv_f', 'k=' + encodeURIComponent(r.k), 'pct_tec'))])); });
const AT_PCLASE = {cum: 'cum', par: 'par', pm: 'pm', lib: 'lib', sin: 'sin', p1: 'p1', fut: 'na', na: 'na'};
const atVal = (v, r) => r.unidad === '%' ? atNum(v) + ' %' : atNum(v, Number.isInteger(v) ? 0 : 2) + ' ' + r.unidad;
dash.draw('sub_tbody', (e) => { const d = atGet('ind_s'), sub = e.dataset.sub; if (!d) return e.replaceChildren(); const amb = sub === 'AMB';
  const x = d.filter((r) => r.sub === sub).sort((a, b) => a.conv.localeCompare(b.conv) || a.indicador.localeCompare(b.indicador) || a.periodo.localeCompare(b.periodo));
  if (!x.length) { const tr = atEl('tr'), td = atEl('td', 'at-empty', 'No hay metas con estos filtros.'); td.colSpan = amb ? 11 : 10; tr.append(td); return e.replaceChildren(tr); }
  e.replaceChildren(...x.map((r) => { const tr = atEl('tr'); tr.dataset.key = r.id;
    const est = atEl('td'); est.append(atEl('span', 'at-pill ' + AT_PCLASE[r.grupo], r.est_tec)); if (r.plan) est.append(atEl('br'), atEl('small', 0, r.plan));
    const ind = atEl('td', 'ind', r.indicador); if (r.obs) ind.append(atEl('br'), atEl('small', 0, r.obs));
    const cells = [atTd(r.conv)]; if (amb) cells.push(atTd(r.tipo_amb));
    cells.push(ind, atTd(r.periodo), atTd(atVal(r.meta, r), 'r'), atTd(atVal(r.res, r), 'r'), r.pct == null ? atTd('No aplica') : atPb(r.pct, r.grupo === 'cum' ? '#16794C' : '#2051A0'), est, atTd(atNum(r.presup), 'r'), atTd(atNum(r.liq), 'r'), atTd(r.est_fin));
    return atAdd(tr, ...cells); })); });
const atU = (v, p) => p.unidad === '%' ? atNum(v, v % 1 ? 1 : 0) + ' %' : atNum(v, Number.isInteger(v) ? 0 : 1) + ' ' + p.unidad;
const atFrase = (q, p) => {
  const falta = q.meta > q.res ? atU(Math.round((q.meta - q.res) * 100) / 100, p) : null, lo = `se lograron ${atU(q.res, p)} de ${atU(q.meta, p)}${q.pct == null ? '' : ' (' + atNum(q.pct, 0) + ' %)'}`;
  const plata = q.presup ? ` Plata del periodo: se liquidaron $${atNum(q.liq)} M de $${atNum(q.presup)} M.` : '';
  switch (q.est_tec) {
    case 'Cumplida': return `Meta cumplida: ${lo}.${plata}`;
    case 'Cumplida en periodo posterior': return `No se cumplió en el periodo, pero se completó después (${q.plan.toLowerCase()}): ${lo}.${plata}`;
    case 'Avance parcial': return `Avance parcial: ${lo}; faltaron ${falta}.${plata}`;
    case 'En plan de mejora': return `Quedó en plan de mejora (${q.plan}): ${lo}. El comité acordó nuevas fechas antes de hablar de incumplimiento.${plata}`;
    case 'Reprogramado': return `Se pasó a otro periodo (${q.plan}): ${lo}.${plata}`;
    case 'Liberación propuesta': return `No llegó a la meta: ${lo}. Se propone liberar el dinero que no se usó${q.v_lib ? ' ($' + atNum(q.v_lib) + ' M)' : ''}, es decir, devolverlo al presupuesto de ATENEA.${plata}`;
    case 'Sin avance reportado': return `Sin avance: la meta era ${atU(q.meta, p)} y no se reportó resultado.${plata}`;
    case 'Sin reporte en el Excel': return `Sin reporte: la meta era ${atU(q.meta, p)} y el Excel no trae resultado.${plata}`;
    case 'Convenio nuevo: sin reporte todavía': return `Convenio nuevo (${p.coh || 'JE5 o JE6'}): la meta es ${atU(q.meta, p)} y todavía no hay reporte. No es un incumplimiento: el convenio apenas empieza.${plata}`;
    case 'Reporte inicial (P1)': return `Periodo en curso. Primer reporte: ${lo}. Falta verificarlo con el segundo desembolso.${plata}`;
    case 'Sin meta en el periodo': return `Este periodo no tenía meta, así que no se calcula porcentaje.${plata}`;
    case 'Ejecución sin meta (ajuste)': return `No tenía meta propia: aquí se registró un ajuste de cuentas de un periodo anterior (${atU(q.res, p)}).${plata}`;
    case 'Por iniciar': return `Todavía no empieza: la meta será ${atU(q.meta, p)}.`;
    default: return `${q.est_tec}: ${lo}.${plata}`; } };
const AT_GCOL = {cum: '#16794C', par: '#5B8DEF', pm: '#B7791F', lib: '#8A94A6', sin: '#B3261E', p1: '#8FC3D6', fut: '#D3DBE5', na: '#D3DBE5'};
const AT_ABIERTOS = new Set();
const atCorto = (v, r) => r.unidad === '%' ? atNum(v, 0) + '%' : atNum(v, v >= 100 || Number.isInteger(v) ? 0 : 1);
dash.draw('prod_cards', (e) => { const d = atGet('prod_f'), sub = e.dataset.sub; atUnsk(e, 'prod_f'); if (!d) return atWait(e, 'prod_f');
  const x = d.filter((r) => r.sub === sub); if (!x.length) return e.replaceChildren(atEl('p', 'at-empty', 'No hay metas de esta sublínea con los filtros elegidos.'));
  const convs = [...new Set(x.map((r) => r.conv))], first = AT_ABIERTOS.size === 0;
  e.replaceChildren(...convs.map((cv, ci) => { const ps = x.filter((r) => r.conv === cv), det = atEl('details', 'at-pg'), key = sub + cv;
    if (AT_ABIERTOS.has(key) || (first && ci === 0)) { det.open = true; AT_ABIERTOS.add(key); }
    det.addEventListener('toggle', () => { if (det.open) AT_ABIERTOS.add(key); else AT_ABIERTOS.delete(key); });
    const all = ps.flatMap((p) => p.periodos.filter((q) => ['cum', 'par', 'pm', 'lib', 'sin'].includes(q.grupo))), nc = all.filter((q) => q.grupo === 'cum').length;
    const sm = atEl('summary'), seg = atEl('div', 'at-stack at-stack-s');
    for (const g of ['cum', 'par', 'pm', 'lib', 'sin']) { const n = all.filter((q) => q.grupo === g).length; if (n) { const i = atEl('i'); i.style.width = n / all.length * 100 + '%'; i.style.background = AT_GCOL[g]; seg.append(i); } }
    atAdd(sm, atAdd(atEl('div', 'at-pgt'), atEl('b', 0, cv), atEl('span', 0, AT_IES[ps[0].ies] + ' · ' + ps.length + ' producto' + (ps.length > 1 ? 's' : ''))), atAdd(atEl('div', 'at-pgs'), seg, atEl('span', 0, all.length ? `${nc} de ${all.length} metas cumplidas` : 'Sin metas cerradas')));
    const grid = atEl('div', 'at-pcards');
    for (const p of ps) { const c = atEl('article', 'at-pc'); c.dataset.source = 'prod_f'; c.dataset.where = 'k=' + encodeURIComponent(p.k);
      const rev = [...p.periodos].reverse(), last = rev.find((q) => ['cum', 'par', 'pm', 'lib', 'sin'].includes(q.grupo)) || rev.find((q) => q.grupo === 'p1') || rev[0];
      const head = atAdd(atEl('div', 'at-pch'), atEl('span', 'at-pill ' + (AT_PCLASE[last.grupo] || 'na'), 'Último periodo: ' + last.est_tec.toLowerCase()), atEl('span', 'at-tag', p.unidad === '%' ? 'porcentaje' : p.unidad), p.tipo_amb ? atEl('span', 'at-tag', p.tipo_amb) : null);
      const strip = atEl('div', 'at-strip');
      for (const q of p.periodos) { const col = atEl('div', 'at-sc'), tr = atEl('div', 'at-st'), f = atEl('i'), h = q.pct == null ? (q.res > 0 ? 100 : 0) : Math.max(4, Math.min(100, q.pct));
        f.style.height = h + '%'; f.style.background = AT_GCOL[q.grupo] || '#D3DBE5'; tr.append(f);
        tr.setAttribute('role', 'img'); tr.setAttribute('aria-label', `${q.periodo}: ${q.est_tec}${q.pct == null ? '' : ', ' + atNum(q.pct) + ' %'}`);
        atAdd(col, atEl('b', 0, q.pct == null ? (q.meta === 0 ? 'sin meta' : '—') : atNum(q.pct, 0) + '%'), tr, atEl('span', 'pp', q.periodo), atEl('span', 'mr', `${atCorto(q.res, p)} de ${atCorto(q.meta, p)}`));
        strip.append(col); }
      const pf = atEl('b', 0, p.pct_fin == null ? '—' : atNum(p.pct_fin, 0) + '%'); pf.dataset.source = 'prod_f'; pf.dataset.where = 'k=' + encodeURIComponent(p.k); pf.dataset.field = 'pct_fin';
      const money = atAdd(atEl('div', 'at-pm'), atAdd(atEl('div', 'l'), atEl('span', 0, `Liquidado $${atNum(p.liq)} M de $${atNum(p.prog)} M`), pf), atBar(p.pct_fin, '#05247D'));
      const metas = p.periodos.filter((q) => q.meta > 0), mide = atEl('p', 'at-mide', metas.length ? `Qué se pidió: ${metas.map((q) => q.periodo + ', ' + atU(q.meta, p)).join(' · ')}.` : 'Este producto no tiene metas en los periodos elegidos.');
      const ul = atEl('ul', 'at-pp'); for (const q of p.periodos) { const li = atEl('li'); li.style.setProperty('--c', AT_GCOL[q.grupo] || '#D3DBE5'); li.append(atEl('b', 0, q.periodo + ': '), document.createTextNode(atFrase(q, p))); ul.append(li); }
      const queda = Math.round((p.prog - p.liq) * 10) / 10, plata = atEl('p', 'at-plata', p.prog ? `En plata: ATENEA ha reconocido $${atNum(p.liq)} M de los $${atNum(p.prog)} M programados para este producto${p.pct_fin == null ? '' : ' (' + atNum(p.pct_fin, 0) + ' %)'}${queda > 0 ? '; quedan $' + atNum(queda) + ' M por liquidar' : ''}.` : 'Este producto no tiene plata programada en los periodos elegidos.');
      const pd = atEl('details', 'at-ppd'); pd.open = true; pd.append(atEl('summary', 0, 'Periodo por periodo, en palabras'), ul);
      atAdd(c, head, atEl('h4', 0, p.indicador), mide, strip, money, plata, pd); grid.append(c); }
    return atAdd(det, sm, grid); })); });
dash.draw('tipo_bars', (e) => { const d = atGet('sub_f'); atUnsk(e, 'sub_f'); if (!d) return atWait(e, 'sub_f'); const r = d.find((x) => x.sub === 'AMB-' + e.dataset.tipo);
  if (!r || !r.prog) return e.replaceChildren(atEl('p', 'at-empty', 'Sin recursos con estos filtros.'));
  const fila = (n, s, pct, col, f) => { const t = atEl('div', 'at-trk'), i = atEl('i'), w = pct == null ? 0 : Math.max(0, Math.min(100, pct)); i.style.width = w + '%'; i.style.background = col;
    const sp = atEl('span', w > 34 ? 'in' : 'out', pct == null ? 'Sin metas medibles' : atNum(pct) + ' %'); if (w <= 34) sp.style.left = `calc(${w}% + 10px)`;
    sp.dataset.source = 'sub_f'; sp.dataset.where = 'sub=AMB-' + e.dataset.tipo; sp.dataset.field = f; t.append(i, sp); t.setAttribute('role', 'img'); t.setAttribute('aria-label', n + ': ' + (pct == null ? 'sin dato' : atNum(pct) + ' %'));
    return atAdd(atEl('div', 'at-fl'), atAdd(atEl('div', 'n', n), atEl('small', 0, s)), t); };
  e.replaceChildren(fila('Financiero', `$${atNum(r.liq)} M de $${atNum(r.prog)} M`, r.pct_fin, '#05247D', 'pct_fin'), fila('Metas cumplidas', `${r.n_cum} de ${r.n_med} en periodos cerrados`, r.pct_tec, '#16794C', 'pct_tec')); });
const AT_PASOS = ['Alistamiento', 'Contratación', 'En ejecución', 'Entrega parcial', 'Recibido'];
dash.draw('comp', (e) => { const d = atGet('ent_f'); atUnsk(e, 'ent_f'); if (!d) return atWait(e, 'ent_f'); if (!d.length) return e.replaceChildren(atEl('p', 'at-empty', 'No hay componentes de Ambientes con estos filtros.'));
  e.replaceChildren(...d.map((r) => { const st = atEl('div', 'at-steps' + (r.paso === 5 ? ' done' : r.paso === 0 ? ' off' : ''));
    for (let k = 1; k <= 5; k++) st.append(atEl('i', k <= r.paso ? 'on' : ''));
    st.setAttribute('role', 'img'); st.setAttribute('aria-label', r.paso ? `Paso ${r.paso} de 5: ${r.estado}` : r.estado);
    const lb = atEl('div', 'at-stl'); AT_PASOS.forEach((n) => lb.append(atEl('span', 0, n)));
    const cls = r.paso === 5 ? 'cum' : r.paso === 0 ? (r.estado === 'Liberación propuesta' ? 'lib' : 'pm') : r.paso === 1 ? 'na' : 'par';
    const c = atAdd(atEl('div', 'at-cc'), atAdd(atEl('div', 'at-tags'), atEl('span', 'at-pill ' + cls, r.estado), atEl('span', 'at-tag', r.tipo), atEl('span', 'at-tag', r.conv + ' · ' + r.ies)),
      atEl('h4', 0, r.componente), st, lb, atEl('p', 0, r.detalle), atEl('p', 'm', 'Soporte: ' + r.soporte + ' · ' + r.fecha));
    if (r.nota) c.append(atEl('p', 'nt', r.nota)); return c; })); });

// ---------- Por periodo
dash.draw('per_chart', {mount: (e) => { e.classList.remove('dash-skeleton'); const tip = atEl('div', 'at-tip'); tip.hidden = true; const box = atEl('div'); e.replaceChildren(box, tip); return {box, tip}; },
 update: (e, m) => { const d = atGet('per_f'); if (!d) { m.box.replaceChildren(atEl('p', 'at-empty', dash.data('per_f').status === 'error' ? 'No se pudieron cargar los datos.' : 'Cargando…')); return; }
  if (!d.length) { m.box.replaceChildren(atEl('p', 'at-empty', 'Sin periodos con estos filtros.')); return; }
  const W = Math.max(300, e.clientWidth), H = 300, mg = {t: 26, r: 10, b: 34, l: 58};
  const x = d3.scaleBand().domain(d.map((r) => r.periodo)).range([mg.l, W - mg.r]).padding(0.25), y = d3.scaleLinear().domain([0, d3.max(d, (r) => Math.max(r.prog, r.l1 + r.l2)) || 1]).nice().range([H - mg.b, mg.t]);
  const svg = d3.create('svg').attr('viewBox', `0 0 ${W} ${H}`).attr('role', 'img').attr('aria-label', 'Programado y liquidado por periodo académico, en millones de pesos');
  svg.append('g').attr('transform', `translate(${mg.l},0)`).call(d3.axisLeft(y).ticks(5).tickFormat((v) => atNum(v / 1000, 0) + ' mil M')).call((g) => g.selectAll('.tick line').clone().attr('x2', W - mg.l - mg.r).attr('stroke', '#EEF2F6'));
  svg.append('g').attr('transform', `translate(0,${H - mg.b})`).call(d3.axisBottom(x).tickSizeOuter(0));
  const g = svg.append('g').selectAll('g').data(d).join('g').attr('transform', (r) => `translate(${x(r.periodo)},0)`), bw = x.bandwidth();
  g.append('rect').attr('y', (r) => y(r.prog)).attr('height', (r) => y(0) - y(r.prog)).attr('width', bw).attr('fill', '#D6E7EF').attr('rx', 4);
  g.append('rect').attr('x', bw * 0.18).attr('width', bw * 0.64).attr('y', (r) => y(Math.max(0, r.l1))).attr('height', (r) => y(0) - y(Math.max(0, r.l1))).attr('fill', '#05247D');
  g.append('rect').attr('x', bw * 0.18).attr('width', bw * 0.64).attr('y', (r) => y(Math.max(0, r.l1) + Math.max(0, r.l2))).attr('height', (r) => y(0) - y(Math.max(0, r.l2))).attr('fill', '#EF6F18');
  g.append('text').attr('class', 'lbl').attr('x', bw / 2).attr('y', (r) => y(Math.max(r.prog, r.l1 + r.l2)) - 6).attr('text-anchor', 'middle').text((r) => r.prog ? atNum((r.l1 + r.l2) / r.prog * 100, 0) + ' %' : '');
  g.filter((r) => r.estado === 'curso').append('text').attr('class', 'lbl').attr('x', bw / 2).attr('y', H - 4).attr('text-anchor', 'middle').text('en curso');
  g.append('rect').attr('width', bw).attr('y', mg.t).attr('height', H - mg.t - mg.b).attr('fill', 'transparent')
   .on('pointerenter pointermove', (ev, r) => { m.tip.hidden = false; m.tip.replaceChildren(atEl('b', 0, r.periodo + (r.estado === 'curso' ? ' (en curso)' : '')), atEl('div', 0, `Programado: $${atNum(r.prog)} M`), atEl('div', 0, `Liquidado P1: $${atNum(r.l1)} M`), atEl('div', 0, `Liquidado P2: $${atNum(r.l2)} M`), atEl('div', 0, `Avance: ${r.prog ? atNum((r.l1 + r.l2) / r.prog * 100) + ' %' : 'no aplica'}`));
     const [px, py] = d3.pointer(ev, e); m.tip.style.left = Math.min(px + 12, e.clientWidth - 230) + 'px'; m.tip.style.top = Math.max(0, py - 60) + 'px'; })
   .on('pointerleave', () => { m.tip.hidden = true; });
  m.box.replaceChildren(svg.node()); }});

// ---------- Tablas financieras
dash.draw('mom_tbody', (e) => { const d = atGet('conv_f'); if (!d) return e.replaceChildren(); const v = (x, sena) => x == null ? (sena ? 'Pago a terceros' : '—') : atNum(x);
  e.replaceChildren(...d.map((r) => atAdd(atEl('tr'), atTd(r.conv + ' · ' + r.ies), atTd(atNum(r.aporte), 'r'), atTd(atNum(r.vigente), 'r'), atTd(atNum(r.prog), 'r'), atTd(atNum(r.liq_p1), 'r'), atTd(atNum(r.liq_p2), 'r'), atTd(atNum(r.desc), 'r'),
    atTd(v(r.fact, r.ies === 'SENA'), 'r'), atTd(v(r.pag, r.ies === 'SENA'), 'r'), atTd(v(r.xpag, r.ies === 'SENA'), 'r'), atTd(atNum(r.saldo), 'r'), atTd(atNum(r.lib_prop), 'r'), atTd(atNum(r.lib_form), 'r'))).map((tr, i) => { tr.dataset.key = d[i].conv; return tr; })); });
dash.draw('sena_tbody', (e) => { const d = atGet('sena'); if (!d) return e.replaceChildren(); const p = dash.params();
  const x = d.filter((r) => (!p.ies || r.ies === p.ies) && (!p.conv || r.conv === p.conv) && (!p.coh || r.coh === p.coh));
  if (!x.length) { const tr = atEl('tr'), td = atEl('td', 'at-empty', 'El SENA no está en los filtros elegidos.'); td.colSpan = 6; tr.append(td); return e.replaceChildren(tr); }
  e.replaceChildren(...x.map((r) => { const tr = atAdd(atEl('tr'), atTd(r.conv), atTd(String(r.vigencia)), atTd(atNum(r.presup / ATM), 'r'), atTd(atNum(r.cdp / ATM), 'r'), atTd(atNum(r.crp / ATM), 'r'), atTd(atNum(r.facturado / ATM), 'r')); tr.dataset.key = r.conv + ',' + r.vigencia; return tr; })); });
dash.draw('lib_tbody', (e) => { const d = atGet('liberaciones'); if (!d) return e.replaceChildren(); const p = dash.params();
  const x = d.filter((r) => (!p.ies || r.ies === p.ies) && (!p.conv || r.conv === p.conv) && (!p.coh || r.coh === p.coh));
  if (!x.length) { const tr = atEl('tr'), td = atEl('td', 'at-empty', 'Sin liberaciones con estos filtros.'); td.colSpan = 5; tr.append(td); return e.replaceChildren(tr); }
  e.replaceChildren(...x.map((r) => { const st = atEl('td'); st.append(atEl('span', 'at-pill ' + (r.comite ? 'pm' : 'lib'), r.estado), atEl('br'), atEl('small', 0, r.fuente));
    const tr = atEl('tr'); tr.dataset.key = r.conv; return atAdd(tr, atTd(r.conv + ' · ' + r.ies), atTd(atNum(r.excel / ATM), 'r'), atTd(r.comite ? atNum(r.comite / ATM) : '—', 'r'), atTd(atNum(r.formalizada / ATM), 'r'), st); })); });

// ---------- Comités
dash.draw('com_tbody', (e) => { const d = atGet('com_f'); if (!d) return e.replaceChildren();
  if (!d.length) { const tr = atEl('tr'), td = atEl('td', 'at-empty', 'No hay actas con estos filtros.'); td.colSpan = 11; tr.append(td); return e.replaceChildren(tr); }
  e.replaceChildren(...d.map((r) => { const tr = atEl('tr'); tr.dataset.key = r.id; const f = new Date(r.fecha + 'T12:00:00Z');
    const est = atEl('td'); est.append(atEl('span', 'at-pill ' + (/^Cumplido|^Cerrado/.test(r.estado) ? 'cum' : /curso|seguimiento|verificación|Parcial|trámite/i.test(r.estado) ? 'pm' : 'na'), r.estado));
    const mod = atEl('td'); mod.append(atEl('span', 'at-pill ' + (/^Recomendada|trámite/.test(r.modificacion) ? 'pm' : 'na'), r.modificacion));
    const lk = atEl('td'); if (/^https:\/\//.test(r.enlace)) { const a = atEl('a', 0, 'Abrir'); a.href = r.enlace; a.target = '_blank'; a.rel = 'noopener'; lk.append(a); } else lk.textContent = '—';
    return atAdd(tr, atTd(f.toLocaleDateString('es-CO', {day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC'})), atTd(r.convenios + ' · ' + r.ies), atTd(r.sublinea), atTd(r.documento + ': ' + r.tema), atTd(r.decision, 'ind'), atTd(r.compromiso, 'ind'), atTd(r.responsable), atTd(r.plazo), est, mod, lk); })); });

// ---------- Alertas
const atAlerta = (a) => { const c = atEl('article', 'at-al ' + a.prioridad + (a.estado === 'Cerrada' ? ' cerr' : '')); c.id = 'alerta-' + a.id; c.dataset.source = 'alert_f'; c.dataset.where = 'id=' + a.id;
  const tg = atAdd(atEl('div', 'at-tags'), atEl('span', 'at-tag t-' + a.tipo, a.tipo), atEl('span', 'at-tag' + (a.certeza === 'Por aclarar' ? ' c-Por' : ''), a.certeza), atEl('span', 'at-tag', 'Prioridad ' + a.prioridad.toLowerCase()), atEl('span', 'at-tag', a.estado));
  const dl = atEl('dl'); for (const [k, v] of [['Convenios', a.convenios + ' · ' + a.ies], ['Fecha', a.fecha], ['Responsable', a.responsable], ['Qué hacer', a.accion], ['Plazo', a.plazo], ['Resultado', a.resultado]]) dl.append(atEl('dt', 0, k), atEl('dd', 0, v));
  return atAdd(c, tg, atEl('h4', 0, a.titulo), atEl('p', 0, a.evidencia), dl); };
dash.draw('alertas', (e) => { const d = atGet('alert_f'); atUnsk(e, 'alert_f'); if (!d) return atWait(e, 'alert_f'); e.replaceChildren(...(d.length ? d.map(atAlerta) : [atEl('p', 'at-empty', 'No hay alertas con estos filtros.')])); });
dash.draw('alertas_sub', (e) => { const d = atGet('alert_f'); atUnsk(e, 'alert_f'); if (!d) return atWait(e, 'alert_f'); const x = d.filter((a) => a.sublinea === e.dataset.sub);
  e.replaceChildren(...(x.length ? x.map(atAlerta) : [atEl('p', 'at-empty', 'No hay alertas de esta sublínea con estos filtros.')])); });
dash.draw('top_alertas', (e) => { const d = atGet('alert_f'); atUnsk(e, 'alert_f'); if (!d) return atWait(e, 'alert_f'); const x = d.filter((a) => a.estado !== 'Cerrada' && a.prioridad === 'Alta').slice(0, 4);
  e.replaceChildren(...(x.length ? x.map(atAlerta) : [atEl('p', 'at-empty', 'No hay alertas abiertas de prioridad alta con estos filtros.')])); });

// ---------- Lo que está filtrado
const AT_FTXT = {ies: (v) => AT_IES[v], conv: (v) => 'Convenio ' + v, coh: (v) => 'Jóvenes a la E ' + v.slice(2), vig: (v) => v === 'todo' ? 'Todo el convenio' : 'Vigencia ' + v, per: (v) => 'Periodo ' + v,
  pago: (v) => v === 'P1' ? 'Solo primer desembolso' : 'Solo segundo desembolso', sub: (v) => ({BIE: 'Bienestar', DOC: 'Docente y Curricular', AMB: 'Ambientes de Aprendizaje', CTEI: 'Ecosistemas Científicos (CTeI)'})[v],
  est: (v) => ({cum: 'Metas cumplidas', par: 'Avance parcial', pm: 'Plan de mejora', lib: 'Liberación propuesta', sin: 'Sin avance', p1: 'Reporte inicial 2026-2', fut: 'Por iniciar'})[v], tal: (v) => 'Alertas: ' + v.toLowerCase()};
dash.draw('chips', (e) => { const p = dash.params(), act = Object.keys(AT_FTXT).filter((k) => p[k]);
  const base = []; if (!p.ies && !p.conv) base.push('Las 5 instituciones'); if (!p.vig && !p.per) base.push('Hasta 2026-2'); if (!p.sub) base.push('Las 4 sublíneas');
  e.replaceChildren(...base.map((t) => atEl('span', 'at-chip', t)), ...act.map((k) => { const b = atEl('button', 'at-chip on', AT_FTXT[k](p[k]) + '  ×'); b.type = 'button'; b.setAttribute('aria-label', 'Quitar filtro: ' + AT_FTXT[k](p[k]));
    b.onclick = () => { dash.setParams(k === 'ies' ? {ies: '', conv: ''} : {[k]: ''}); document.querySelectorAll(`.at-fbar select[data-p="${k}"]`).forEach((s) => { s.value = ''; }); }; return b; })); });

// ---------- Instituciones en grande
dash.draw('ies_hero', (e) => { const d = atGet('ies_f'); atUnsk(e, 'ies_f'); if (!d) return atWait(e, 'ies_f'); if (!d.length) return e.replaceChildren(atEl('p', 'at-empty', 'Ninguna institución con estos filtros.'));
  e.replaceChildren(...d.map((r) => { const c = atEl('div', 'at-ih'); const g = atEl('div', 'g'); g.append(atRingSvg(r.pct_fin, '#8FC3D6', true, AT_IES[r.ies]));
    g.dataset.source = 'ies_f'; g.dataset.where = 'ies=' + r.ies; g.dataset.field = 'pct_fin';
    const b = atEl('div', 'at-mini'), i = atEl('i'); i.style.width = (r.pct_tec == null ? 0 : Math.min(100, r.pct_tec)) + '%'; i.style.background = '#7CC49A'; b.append(i);
    const pt = atEl('b', 0, r.pct_tec == null ? '—' : atNum(r.pct_tec, 0) + '%'); pt.dataset.source = 'ies_f'; pt.dataset.where = 'ies=' + r.ies; pt.dataset.field = 'pct_tec';
    return atAdd(c, atEl('h3', 0, AT_IES[r.ies]), atEl('p', 's', `$${atNum(r.liq, 0)} M de $${atNum(r.prog, 0)} M`), g, atAdd(atEl('div', 'm'), atEl('span', 0, 'Metas cumplidas'), pt), b,
      atEl('p', 's', `${r.rec} de ${r.comp} componentes recibidos · ${r.n_conv} convenio${r.n_conv > 1 ? 's' : ''}`)); })); });

// ---------- Línea de tiempo de comités
dash.draw('com_time', {mount: (e) => { e.classList.remove('dash-skeleton'); const tip = atEl('div', 'at-tip'); tip.hidden = true; const box = atEl('div'); e.replaceChildren(box, tip); return {box, tip}; },
 update: (e, m) => { const d = atGet('com_f'); if (!d) { m.box.replaceChildren(atEl('p', 'at-empty', 'Cargando…')); return; } if (!d.length) { m.box.replaceChildren(atEl('p', 'at-empty', 'No hay actas con estos filtros.')); return; }
  const kind = (c) => /Liberación|liberación/.test(c.tema) ? '#EF6F18' : /mejora|Seguimiento|seguimiento|Metas pendientes|Bienestar 2025|robótica|Monitorías|Reemplazos/.test(c.tema) ? '#F2C14E' : /Formalización/.test(c.tema) ? '#8FC3D6' : '#FFFFFF';
  const W = Math.max(320, e.clientWidth), mg = {l: 20, r: 34, t: 10, b: 30}, t0 = new Date('2025-10-01T00:00:00Z'), t1 = new Date('2027-01-01T00:00:00Z');
  const x = d3.scaleUtc().domain([t0, t1]).range([mg.l, W - mg.r]), byM = {}, pts = d.map((c) => { const t = new Date(c.fecha + 'T12:00:00Z'), k = c.fecha.slice(0, 7); byM[k] = (byM[k] || 0) + 1; return {c, t, n: byM[k]}; });
  const mx = d3.max(pts, (p) => p.n), H = mg.t + mg.b + mx * 26 + 10, svg = d3.create('svg').attr('viewBox', `0 0 ${W} ${H}`).attr('role', 'img').attr('aria-label', 'Actas y oficios de comité en el tiempo');
  svg.append('line').attr('x1', mg.l).attr('x2', W - mg.r).attr('y1', H - mg.b).attr('y2', H - mg.b).attr('stroke', 'rgba(255,255,255,.35)');
  svg.append('g').attr('transform', `translate(0,${H - mg.b})`).call(d3.axisBottom(x).ticks(d3.utcMonth.every(W < 600 ? 3 : 1)).tickFormat((t) => t.toLocaleDateString('es-CO', {month: 'short', timeZone: 'UTC'}) + (t.getUTCMonth() === 0 ? ' ' + t.getUTCFullYear() : '')).tickSize(4))
   .call((g) => { g.select('.domain').remove(); g.selectAll('text').attr('fill', '#CFE0EA').style('font-size', '11px'); g.selectAll('line').attr('stroke', 'rgba(255,255,255,.35)'); });
  svg.append('g').selectAll('circle').data(pts).join('circle').attr('cx', (p) => x(new Date(Date.UTC(p.t.getUTCFullYear(), p.t.getUTCMonth(), 15)))).attr('cy', (p) => H - mg.b - 4 - p.n * 26 + 10).attr('r', 10)
   .attr('fill', (p) => kind(p.c)).attr('stroke', '#141439').attr('stroke-width', 2).style('cursor', 'pointer')
   .on('pointerenter pointermove', (ev, p) => { m.tip.hidden = false; m.tip.replaceChildren(atEl('b', 0, p.c.fecha + ' · ' + p.c.convenios), atEl('div', 0, p.c.documento + ': ' + p.c.tema), atEl('div', 0, p.c.estado));
     const [px, py] = d3.pointer(ev, e); m.tip.style.left = Math.min(px + 12, e.clientWidth - 250) + 'px'; m.tip.style.top = Math.max(0, py - 70) + 'px'; })
   .on('pointerleave', () => { m.tip.hidden = true; });
  m.box.replaceChildren(svg.node()); }});

// ---------- Mapa de alertas
dash.draw('al_matrix', (e) => { const d = atGet('alert_f'); atUnsk(e, 'alert_f'); if (!d) return atWait(e, 'alert_f'); const ab = d.filter((a) => a.estado !== 'Cerrada');
  const T = ['Contractual', 'Técnica', 'Financiera', 'Documental', 'Preventiva'], P = [['Alta', '#E5484D'], ['Media', '#EF6F18'], ['Baja', '#5B8DEF']], mx = Math.max(1, ...T.flatMap((t) => P.map(([p]) => ab.filter((a) => a.tipo === t && a.prioridad === p).length)));
  const g = atEl('div', 'at-mg'); g.append(atEl('span'), ...P.map(([p]) => atEl('span', 'h', p)));
  for (const t of T) { g.append(atEl('span', 'r', t)); for (const [p, c] of P) { const n = ab.filter((a) => a.tipo === t && a.prioridad === p).length, cell = atEl('span', 'c');
    if (n) { const dot = atEl('i', 0, String(n)), s = 26 + 30 * n / mx; dot.style.width = dot.style.height = s + 'px'; dot.style.background = c; cell.append(dot); } else cell.append(atEl('em', 0, '·'));
    g.append(cell); } }
  e.replaceChildren(g); });

// ---------- Cascada del cuadre
dash.draw('cuadre_wf', (e) => { const d = atGet('cuadre'); atUnsk(e, 'cuadre'); if (!d) return atWait(e, 'cuadre'); const r = d[0];
  const steps = [['Liquidado en el Excel', r.excel, 'total'], ['SENA: pago a terceros', -r.sena, 'd'], ['Factura FIN 19 (545)', r.fin19, 'd'], ['Descuento 461', -r.otros, 'd'], ['Facturado en SECOP II', r.secop, 'total']];
  const W = Math.max(320, e.clientWidth), H = 310, mg = {t: 30, b: 66, l: 10, r: 10}; let acc = 0; const bars = steps.map(([n, v, k]) => { const b = k === 'total' ? {n, v, y0: 0, y1: v, k} : {n, v, y0: acc, y1: acc + v, k}; acc = k === 'total' ? v : acc + v; return b; });
  const ends = bars.flatMap((b) => b.k === 'total' ? [b.y1] : [b.y0, b.y1]), mn = d3.min(ends), mxe = d3.max(ends), lo = mn - (mxe - mn) * 0.6, hi = mxe + (mxe - mn) * 0.12;
  const x = d3.scaleBand().domain(bars.map((b) => b.n)).range([mg.l, W - mg.r]).padding(0.28), y = d3.scaleLinear().domain([lo, hi]).range([H - mg.b, mg.t]);
  const svg = d3.create('svg').attr('viewBox', `0 0 ${W} ${H}`).attr('role', 'img').attr('aria-label', 'Cuadre del liquidado en el Excel con lo facturado en SECOP II');
  const g = svg.append('g').selectAll('g').data(bars).join('g').attr('transform', (b) => `translate(${x(b.n)},0)`);
  g.append('rect').attr('y', (b) => y(Math.max(b.y0, b.y1))).attr('height', (b) => Math.max(3, Math.abs(y(Math.max(lo, b.y0)) - y(b.y1)))).attr('width', x.bandwidth()).attr('rx', 5)
   .attr('fill', (b) => b.k === 'total' ? '#8FC3D6' : b.v < 0 ? '#E5484D' : '#7CC49A');
  g.append('text').attr('x', x.bandwidth() / 2).attr('y', (b) => y(Math.max(b.y0, b.y1)) - 8).attr('text-anchor', 'middle').attr('fill', '#fff').style('font', '800 15px AtC, sans-serif')
   .text((b) => (b.k === 'total' ? '' : b.v < 0 ? '− ' : '+ ') + atNum(Math.abs(b.v)));
  g.append('foreignObject').attr('y', H - mg.b + 6).attr('width', x.bandwidth()).attr('height', 40).append('xhtml:div').attr('class', 'at-wfl').text((b) => b.n);
  svg.append('text').attr('x', mg.l).attr('y', H - 4).attr('fill', '#CFE0EA').style('font-size', '11px').text('El eje empieza en $' + atNum(lo / 1000, 1) + ' mil millones para que se vean las diferencias.');
  e.replaceChildren(svg.node()); });

// ---------- Selector de convenio
dash.draw('sel_conv', (s) => { const d = atGet('convenios'), p = dash.params();
  s.replaceChildren(new Option('Todos', ''), ...(d || []).filter((c) => !p.ies || c.ies === p.ies).map((c) => new Option(`${c.conv} · ${c.ies}`, c.conv)));
  s.value = p.conv || ''; s.onchange = () => dash.setParams({conv: s.value}); });

// ---------- Filtros, pestañas e impresión (fuera de los dibujos solo se escuchan eventos y se cambian atributos)
(() => {
  const p = dash.params();
  document.querySelectorAll('.at-fbar select[data-p]').forEach((s) => { if (s.dataset.p === 'conv') return; s.value = p[s.dataset.p] || '';
    s.addEventListener('change', () => dash.setParams(s.dataset.p === 'ies' ? {ies: s.value, conv: ''} : {[s.dataset.p]: s.value})); });
  document.querySelectorAll('#limpiar').forEach((b) => b.addEventListener('click', () => { dash.resetParams(); document.querySelectorAll('.at-fbar select[data-p]').forEach((s) => { s.value = ''; }); }));
  document.querySelectorAll('#abrir-filtros').forEach((b) => b.addEventListener('click', () => { const open = b.getAttribute('aria-expanded') !== 'true'; b.setAttribute('aria-expanded', String(open));
    document.querySelectorAll('#panel-filtros').forEach((p) => { p.hidden = !open; }); }));
  document.querySelectorAll('.at-pgbtns button').forEach((b) => b.addEventListener('click', () => { const card = b.closest('.at-card'); if (!card) return;
    card.querySelectorAll('details.at-pg').forEach((d) => { d.open = b.dataset.abrir === '1'; }); }));
  const tabs = [...document.querySelectorAll('.at-tabs [role=tab]')], secs = () => [...document.querySelectorAll('.at-main > section')];
  const ir = (id, link) => { if (!secs().some((s) => s.id === id)) return; tabs.forEach((t) => t.setAttribute('aria-selected', String(t.dataset.tab === id))); secs().forEach((s) => { s.hidden = s.id !== id; }); if (link) dash.setLink(id); };
  tabs.forEach((t) => t.addEventListener('click', () => ir(t.dataset.tab, true)));
  const h = decodeURIComponent((location.hash || '').slice(1)); if (h) ir(h, false);
  let actual = null;
  window.addEventListener('beforeprint', () => { if (actual == null) actual = (tabs.find((t) => t.getAttribute('aria-selected') === 'true') || {}).dataset?.tab; secs().forEach((s) => { s.hidden = false; }); });
  window.addEventListener('afterprint', () => { if (actual) ir(actual, false); actual = null; });
})();

// ---------- Quién pone la plata
const AT_CA = '#05247D', AT_CI = '#EF6F18';
const atSplit = (a, b) => { const t = a + b, bar = atEl('div', 'at-split'); if (!t) { bar.append(atEl('span', 'at-split-na', 'Sin valor en las fuentes')); return bar; }
  const s1 = atEl('span', 'a'), s2 = atEl('span', 'i'); s1.style.width = (a / t * 100) + '%'; s2.style.width = (b / t * 100) + '%';
  s1.title = 'ATENEA: $' + atNum(a) + ' M'; s2.title = 'Institución: $' + atNum(b) + ' M'; bar.append(s1, s2); return bar; };
dash.draw('aportes', (e) => { const d = atGet('aportes'); atUnsk(e, 'aportes'); if (!d) return atWait(e, 'aportes'); if (!d.length) return e.replaceChildren(atEl('p', 'at-empty', 'Ningún convenio con estos filtros.'));
  const corto = e.dataset.mode === 'corto', s = (x, k) => x.reduce((a, r) => a + (r[k + '_p'] || 0), 0) / 1e6, A = s(d, 'atenea'), I = s(d, 'inst'), T = A + I, pc = (v) => T ? atNum(v / T * 100, 1) + ' %' : '—';
  const top = atAdd(atEl('div', 'at-ap-top'),
    atAdd(atEl('div', 'at-ap-k a'), atEl('span', 'l', 'Pone ATENEA'), atEl('b', 0, '$' + atNum(A) + ' M'), atEl('span', 's', pc(A) + ' del valor de los convenios')),
    atAdd(atEl('div', 'at-ap-k i'), atEl('span', 'l', 'Ponen las instituciones (contrapartida)'), atEl('b', 0, '$' + atNum(I) + ' M'), atEl('span', 's', pc(I) + ' del valor de los convenios')),
    atAdd(atEl('div', 'at-ap-k t'), atEl('span', 'l', 'Valor total de los convenios'), atEl('b', 0, '$' + atNum(T) + ' M'), atEl('span', 's', d.length + (d.length === 1 ? ' convenio' : ' convenios'))));
  const big = atSplit(A, I); big.classList.add('big');
  const frase = atEl('p', 'at-ap-frase', T ? `De cada $100 de estos convenios, ATENEA pone $${atNum(A / T * 100, 0)} y las instituciones $${atNum(I / T * 100, 0)}.` : '');
  const out = [top, big, frase, atAdd(atEl('div', 'at-leg'), atEl('span', 0, 'ATENEA'), atEl('span', 0, 'Institución (contrapartida)'))];
  out[3].children[0].style.setProperty('--c', AT_CA); out[3].children[1].style.setProperty('--c', AT_CI);
  const list = atEl('div', 'at-ap-list');
  for (const i of AT_ORD) { const x = d.filter((r) => r.ies === i); if (!x.length) continue; const a = s(x, 'atenea'), b = s(x, 'inst');
    const row = atEl(corto ? 'div' : 'details', 'at-ap-ies'), head = atEl(corto ? 'div' : 'summary', 'at-ap-h');
    atAdd(head, atAdd(atEl('div', 'n'), atEl('b', 0, AT_IES[i]), atEl('span', 0, x.length + (x.length === 1 ? ' convenio' : ' convenios'))), atSplit(a, b),
      atAdd(atEl('div', 'v'), atEl('span', 'a', 'ATENEA $' + atNum(a) + ' M'), atEl('span', 'i', 'Institución $' + atNum(b) + ' M' + (a + b ? ' (' + atNum(b / (a + b) * 100, 1) + ' %)' : ''))));
    row.append(head);
    if (!corto) { const t = atEl('table', 'at-t at-ap-t'), tb = atEl('tbody'); t.dataset.source = 'aportes'; t.dataset.rowKey = 'conv';
      t.append(atAdd(atEl('thead'), atAdd(atEl('tr'), atEl('th', 0, 'Convenio'), atEl('th', 'r', 'ATENEA ($ M)'), atEl('th', 'r', 'Institución ($ M)'), atEl('th', 'r', 'Total ($ M)'), atEl('th', 0, 'Quién pone cuánto'))));
      for (const r of x) { const tr = atEl('tr'); tr.dataset.key = r.conv;
        tr.append(atEl('td', 0, r.conv + ' · ' + r.coh.replace('JE', 'Jóvenes a la E ')), atEl('td', 'r', r.total ? atNum(r.atenea) : '—'), atEl('td', 'r', r.total ? atNum(r.inst) : '—'), atEl('td', 'r', r.total ? atNum(r.total) : '—'));
        const td = atEl('td'); td.append(atSplit(r.atenea, r.inst)); tr.append(td); tb.append(tr); }
      t.append(tb); const w = atEl('div', 'at-tw'); w.append(t); row.append(w); }
    list.append(row); }
  out.push(list);
  if (d.some((r) => !r.total)) out.push(atEl('p', 'at-src', 'El convenio 458-2024 (SENA, Jóvenes a la E 2) no trae valores en las fuentes revisadas.'));
  e.replaceChildren(...out); });

// ---------- Presupuesto total
const AT_PCOL = {BIE: '#05247D', DOC: '#2E7DBA', AMB: '#EF6F18', CTEI: '#16794C', Distrital: '#05247D', UNAL: '#2E7DBA', UPN: '#5FA8D3', SENA: '#EF6F18', ETITC: '#F2A65A', JE2: '#B9D3E8', JE3: '#7FB0D8', JE4: '#2E7DBA', JE5: '#05247D', JE6: '#141439'};
dash.draw('ptotal', (e) => { const d = atGet('ptotal'); atUnsk(e, 'ptotal'); if (!d) return atWait(e, 'ptotal'); const t = d.find((r) => r.dim === 'total');
  if (!t || !t.valor) return e.replaceChildren(atEl('p', 'at-empty', 'Sin presupuesto con estos filtros.'));
  const big = atAdd(atEl('div', 'at-pt-big one'),
    (() => { const L = t.liq, P = Math.max(0, Math.round((t.hasta - t.liq) * 10) / 10), F = Math.max(0, Math.round((t.valor - t.hasta) * 10) / 10), T = t.valor || 1;
      const parts = [['liq', 'Ya liquidado', L, '#05247D', 'Lo que ATENEA ya reconoció a las instituciones.'],
        ['pend', 'Pendiente de 2025-1 a 2026-2', P, '#8FC3D6', 'Incluye el 2.º pago de 2026-2, que se paga en 2027, y saldos por liberar o por liquidar.'],
        ['fut', 'De 2027 en adelante', F, '#D3DBE5', 'Vigencias futuras de los convenios, hasta 2032.']];
      const bar = atEl('div', 'at-pt3-bar'); for (const [k, l, v, c] of parts) { const s = atEl('span', k); s.style.width = (v / T * 100) + '%'; s.style.background = c; s.title = l + ': $' + atNum(v) + ' M'; bar.append(s); }
      const eq = atEl('div', 'at-pt3-eq'); parts.forEach(([k, l, v, c, d], n) => { if (n) eq.append(atEl('span', 'op', '+')); const b = atAdd(atEl('div', 'it'), atEl('i', 0, ''), atEl('span', 'l', l), atEl('b', 0, '$' + atNum(v) + ' M'), atEl('span', 'p', atNum(v / T * 100, 1) + ' % del total'), atEl('span', 'd', d)); b.querySelector('i').style.background = c; eq.append(b); });
      eq.append(atEl('span', 'op', '='), atAdd(atEl('div', 'it tot'), atEl('span', 'l', 'Presupuesto total de ATENEA'), atEl('b', 0, '$' + atNum(t.valor) + ' M'), atEl('span', 'p', 'Todas las vigencias · ' + t.n_conv + (t.n_conv === 1 ? ' convenio' : ' convenios')), atEl('span', 'd', 'Sin la contrapartida de las instituciones.')));
      const nota = atEl('p', 'at-pt3-n', `Los periodos 2025-1 a 2026-2 suman $${atNum(t.hasta)} M: lo ya liquidado más lo pendiente de esos periodos.`);
      return atAdd(atEl('div', 'at-pt3'), bar, eq, nota); })());
  const out = [big];
  for (const [dim, tit] of [['sub', 'Por sublínea, de mayor a menor'], ['ies', 'Por institución, de mayor a menor'], ['coh', 'Por convocatoria, de mayor a menor']]) {
    const x = d.filter((r) => r.dim === dim).sort((p, q) => q.valor_p - p.valor_p); if (!x.length) continue;
    const RK = ['#05247D', '#2E7DBA', '#5FA8D3', '#EF6F18', '#F2A65A'], col = (r, n) => dim === 'sub' ? AT_PCOL[r.key] : RK[n] || '#8A94A6';
    const bar = atEl('div', 'at-pt-bar'); for (const [n, r] of x.entries()) { const s = atEl('span'); s.style.width = r.pct + '%'; s.style.background = col(r, n); s.title = r.lab + ': $' + atNum(r.valor) + ' M (' + atNum(r.pct, 1) + ' %)'; bar.append(s); }
    const ul = atEl('ul', 'at-pt-list'); for (const [n, r] of x.entries()) { const li = atEl('li'); li.style.setProperty('--c', col(r, n)); li.append(atEl('span', 'k', (n + 1) + '. ' + r.lab), atEl('b', 0, '$' + atNum(r.valor) + ' M'), atEl('span', 'p', atNum(r.pct, 1) + ' %')); ul.append(li); }
    out.push(atAdd(atEl('div', 'at-pt-g'), atEl('h3', 0, tit), bar, ul)); }
  e.replaceChildren(...out); });
dash.draw('pt_total', (e) => { const d = atGet('ptotal'); atUnsk(e, 'ptotal'); if (!d) return; const t = d.find((r) => r.dim === 'total'); e.textContent = t ? atNum(t.valor) : '—'; });
