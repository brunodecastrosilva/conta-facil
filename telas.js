/* Conta Fácil · telas de apoio: Início, Histórico, Cadastros e Mais. A comanda fica em app.js; as tampinhas, em jogo.js. */

/* ---------- ícones: um desenho só (grade de 24, traço de 2, pontas e cantos redondos, sem preenchimento) ---------- */
const ic = d => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
// tampinha vista de cima, com a mesma silhueta das tampinhas da coleção (borda de dentes boleados e o disco no meio)
const IC_TAMPA = (() => { const n = 15, pt = (r, k) => { const a = Math.PI * k / n - Math.PI / 2; return (12 + r * Math.cos(a)).toFixed(2) + ' ' + (12 + r * Math.sin(a)).toFixed(2); };
  let d = 'M' + pt(9.8, 0); for (let k = 1; k <= n * 2; k++) d += 'Q' + pt(k % 2 ? 9.7 : 8.85, k - 0.5) + ' ' + pt(k % 2 ? 8.7 : 9.8, k); return `<path d="${d}Z" stroke-width="1.700"/><circle cx="12" cy="12" r="5.200" stroke-width="1.700"/>`; })();
Object.assign(I, {
  home: ic('<path d="M4 11.500 12 4l8 7.500"/><path d="M6 10v9.500h12V10"/><path d="M10 19.500v-5h4v5"/>'),
  receipt: ic('<path d="M6 3.500h12v17l-3-2-3 2-3-2-3 2z"/><path d="M9.500 8.500h5M9.500 12.500h5"/>'),
  clock: ic('<circle cx="12" cy="12" r="8.500"/><path d="M12 7.500V12l3 2"/>'),
  tampa: ic(IC_TAMPA),
  mais: ic('<circle cx="5.500" cy="12" r="1" fill="currentColor"/><circle cx="12" cy="12" r="1" fill="currentColor"/><circle cx="18.500" cy="12" r="1" fill="currentColor"/>'),
  users: ic('<circle cx="9" cy="8.500" r="3.500"/><path d="M2.500 19.500c.600-3.700 3.200-5.500 6.500-5.500s5.900 1.800 6.500 5.500"/><path d="M16 5.300a3.500 3.500 0 0 1 0 6.400M18.500 14.600c1.700.800 2.700 2.400 3 4.900"/>'),
  user: ic('<circle cx="12" cy="8" r="4"/><path d="M4.500 20c.700-4 3.600-6 7.500-6s6.800 2 7.500 6"/>'),
  plus: ic('<path d="M12 5v14M5 12h14"/>'),
  x: ic('<path d="M6 6l12 12M18 6 6 18"/>'),
  check: ic('<path d="m5 12.500 4.500 4.500L19 7.500"/>'),
  back: ic('<path d="m14.500 6-6 6 6 6"/>'),
  next: ic('<path d="m9.500 6 6 6-6 6"/>'),
  edit: ic('<path d="M4 20l1-4.500L16 4.500a2.100 2.100 0 0 1 3 3L8 18.500z"/><path d="m14 6.500 3 3"/>'),
  trash: ic('<path d="M4.500 6.500h15M9.500 6.500v-2h5v2M6.500 6.500l.800 13h9.400l.800-13"/>'),
  copy: ic('<rect x="8.500" y="8.500" width="11" height="11" rx="2.500"/><path d="M5.500 15.500H5A1.500 1.500 0 0 1 3.500 14V5A1.500 1.500 0 0 1 5 3.500h9A1.500 1.500 0 0 1 15.500 5v.500"/>'),
  save: ic('<path d="M5 4.500h11.500L19 7v12.500H5z"/><path d="M8.500 4.500V9H15V4.500M8.500 19.500v-6h7v6"/>'),
  ok: ic('<circle cx="12" cy="12" r="8.500"/><path d="m8.500 12.200 2.500 2.500 4.500-5"/>'),
  warn: ic('<path d="M12 4 3 19.500h18z"/><path d="M12 10v4.500M12 17h.01"/>'),
  image: ic('<rect x="3.500" y="4.500" width="17" height="15" rx="2.500"/><circle cx="9" cy="10" r="1.800"/><path d="m20.500 15.500-4.500-4.500-8.500 8.500"/>'),
  share: ic('<path d="M12 15V4M7.500 8.500 12 4l4.500 4.500"/><path d="M5 13v6.500h14V13"/>'),
  file: ic('<path d="M13.500 3.500h-7v17h11v-13z"/><path d="M13.500 3.500v4h4M9.500 12.500h5M9.500 16h5"/>'),
  refresh: ic('<path d="M19.500 12a7.500 7.500 0 0 1-13 5.100M4.500 12a7.500 7.500 0 0 1 13-5.100"/><path d="M17.500 3.500V7H14M6.500 20.500V17H10"/>'),
  paste: ic('<rect x="8.500" y="3" width="7" height="4" rx="1.500"/><path d="M15.500 5H17a2 2 0 0 1 2 2v11.500a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h1.500"/>'),
  qr: ic('<rect x="3.500" y="3.500" width="6.500" height="6.500" rx="1.500"/><rect x="14" y="3.500" width="6.500" height="6.500" rx="1.500"/><rect x="3.500" y="14" width="6.500" height="6.500" rx="1.500"/><path d="M14 14h2.500v2.500H14zM20.500 14v.01M14 20.500v.01M17.500 20.500h3v-3"/>'),
  ajustes: ic('<path d="M4 7.500h8M17 7.500h3M4 16.500h3M12 16.500h8"/><circle cx="14.500" cy="7.500" r="2.500"/><circle cx="9.500" cy="16.500" r="2.500"/>'),
  download: ic('<path d="M12 4v11M7.500 10.500 12 15l4.500-4.500M5 19.500h14"/>'),
  upload: ic('<path d="M12 15.500v-11M7.500 9 12 4.500 16.500 9M5 19.500h14"/>'),
  livro: ic('<path d="M4 5.500c2.800-1 5.500-.700 8 .800 2.500-1.500 5.200-1.800 8-.800v13c-2.800-1-5.500-.700-8 .800-2.500-1.500-5.200-1.800-8-.800z"/><path d="M12 6.300v13"/>'),
  estrela: ic('<path d="m12 3.500 2.600 5.400 5.900.800-4.300 4.100 1.100 5.900L12 16.900l-5.300 2.800 1.100-5.900-4.300-4.100 5.900-.800z"/>'),
  presente: ic('<rect x="4.500" y="10.500" width="15" height="9.500" rx="1.500"/><path d="M3.500 7h17v3.500h-17zM12 7v13"/><path d="M12 7c-1.200-3.200-5-3-4.500-.800.300 1.300 2.500 1 4.500.800zm0 0c1.200-3.200 5-3 4.500-.800-.300 1.300-2.500 1-4.500.800z"/>'),
  pino: ic('<path d="M12 20.500s-6.500-5.500-6.500-10.300a6.500 6.500 0 0 1 13 0c0 4.800-6.500 10.300-6.500 10.300z"/><circle cx="12" cy="10" r="2.300"/>'),
  apresentacao: ic('<rect x="3.500" y="4.500" width="17" height="11.500" rx="2"/><path d="M12 16v4M8.500 20h7"/>'),
  exemplo: ic('<path d="M6 3.500h12v17l-3-2-3 2-3-2-3 2z"/><path d="m10.500 8.500 4 2.500-4 2.500z"/>'),
  sorteio: ic('<circle cx="12" cy="12" r="8.500"/><path d="m12 12 3.300-4.800"/><circle cx="12" cy="12" r="1" fill="currentColor"/>'),
  cardapio: ic('<rect x="5" y="3.500" width="14" height="17" rx="2"/><path d="M8.500 8h4M8.500 12h4M8.500 16h4M15.500 8h.01M15.500 12h.01M15.500 16h.01"/>'),
});
/* ---------- ilustrações: cada tela vazia mostra a coisa de que ela trata ---------- */
const ILU = {
  // pessoas: duas fichas de pessoa, uma com a etiqueta da chave Pix
  pessoas: `<svg viewBox="0 0 180 120" aria-hidden="true"><g transform="rotate(-5 62 62)"><rect x="18" y="24" width="88" height="74" rx="12" fill="var(--surface-2)" stroke="var(--line-2)" stroke-width="2"/><circle cx="62" cy="52" r="13" fill="#2E8B5C"/><path d="M38 90c2-13 11-19 24-19s22 6 24 19z" fill="#2E8B5C"/></g>
    <g transform="rotate(4 118 64)"><rect x="76" y="20" width="88" height="80" rx="12" fill="var(--surface)" stroke="var(--line-2)" stroke-width="2"/><circle cx="120" cy="50" r="13" fill="#F2B33D"/><path d="M96 90c2-13 11-19 24-19s22 6 24 19z" fill="#F2B33D"/></g>
    <g transform="translate(118 84)"><rect width="56" height="26" rx="13" fill="#123F2A"/><circle cx="13" cy="13" r="5" fill="none" stroke="#F2B33D" stroke-width="2.400"/><path d="M18 13h14M27 13v5M32 13v4" stroke="#F2B33D" stroke-width="2.400" stroke-linecap="round"/><text x="46" y="17.500" text-anchor="middle" font-family="sans-serif" font-weight="700" font-size="9" fill="#FFFDF5">Pix</text></g></svg>`,
  // turmas: três pessoas em volta da mesma mesa
  turmas: `<svg viewBox="0 0 180 120" aria-hidden="true"><ellipse cx="90" cy="82" rx="56" ry="22" fill="var(--surface-2)" stroke="var(--line-2)" stroke-width="2"/>
    <g><circle cx="46" cy="46" r="12" fill="#2A8C99"/><path d="M26 82c1-14 9-20 20-20s19 6 20 20z" fill="#2A8C99"/></g><g><circle cx="134" cy="46" r="12" fill="#D9483B"/><path d="M114 82c1-14 9-20 20-20s19 6 20 20z" fill="#D9483B"/></g>
    <g><circle cx="90" cy="34" r="13" fill="#2E8B5C"/><path d="M68 74c1-15 10-22 22-22s21 7 22 22z" fill="#2E8B5C"/></g>
    <ellipse cx="90" cy="86" rx="46" ry="15" fill="var(--surface)" stroke="var(--line-2)" stroke-width="2"/><g transform="rotate(-8 90 86)"><rect x="78" y="76" width="24" height="20" rx="2" fill="#FFFDF5" stroke="var(--line-2)" stroke-width="1.500"/><path d="M83 82h14M83 87h14M83 92h8" stroke="#D3931A" stroke-width="2" stroke-linecap="round"/></g></svg>`,
  // produtos: um cardápio com o preço de cada item e o alfinete do lugar
  produtos: `<svg viewBox="0 0 180 120" aria-hidden="true"><g transform="rotate(-4 84 60)"><rect x="40" y="10" width="92" height="102" rx="8" fill="#FFFDF5" stroke="var(--line-2)" stroke-width="2"/><path d="M52 26h40" stroke="#24221C" stroke-width="4" stroke-linecap="round"/>
    <g stroke-linecap="round" stroke-width="3"><path d="M52 46h34M52 64h28M52 82h36" stroke="var(--line-2)"/></g><g font-family="sans-serif" font-weight="700" font-size="9" fill="#FFFDF5"><rect x="96" y="38" width="28" height="15" rx="7.500" fill="#1D5A3B"/><text x="110" y="49" text-anchor="middle">12,00</text><rect x="96" y="56" width="28" height="15" rx="7.500" fill="#1D5A3B"/><text x="110" y="67" text-anchor="middle">8,50</text><rect x="96" y="74" width="28" height="15" rx="7.500" fill="#1D5A3B"/><text x="110" y="85" text-anchor="middle">42,00</text></g></g>
    <g transform="translate(132 18)"><path d="M17 44S1 30 1 17a16 16 0 0 1 32 0c0 13-16 27-16 27z" fill="#F2B33D" stroke="#B97A0E" stroke-width="2"/><circle cx="17" cy="17" r="6" fill="#FFFDF5"/></g></svg>`,
  // histórico: comandas guardadas, uma em cima da outra, com o relógio
  historico: `<svg viewBox="0 0 180 120" aria-hidden="true"><g transform="rotate(-9 70 62)"><path d="M40 14h60v92l-7.500-6-7.500 6-7.500-6-7.500 6-7.500-6-7.500 6-7.500-6-7.500 6z" fill="var(--surface-2)" stroke="var(--line-2)" stroke-width="2"/></g>
    <g transform="rotate(3 92 60)"><path d="M62 12h60v92l-7.500-6-7.500 6-7.500-6-7.500 6-7.500-6-7.500 6-7.500-6-7.500 6z" fill="#FFFDF5" stroke="var(--line-2)" stroke-width="2"/><path d="M72 28h40M72 42h40M72 56h40M72 70h22" stroke="#D3931A" stroke-width="3.400" stroke-linecap="round"/></g>
    <g transform="translate(118 62)"><circle cx="22" cy="22" r="21" fill="#123F2A"/><circle cx="22" cy="22" r="14" fill="none" stroke="#FFFDF5" stroke-width="2.600"/><path d="M22 13v9l6 4" fill="none" stroke="#F2B33D" stroke-width="2.800" stroke-linecap="round" stroke-linejoin="round"/></g></svg>`,
};
const primeiroNome = n => String(n || '').trim().split(/\s+/)[0] || '';
const fmtDia = ts => new Date(ts).toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' }).replace('.', '');
const mesNome = (y, m) => { const s = new Date(y, m, 1).toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' }); return s.charAt(0).toUpperCase() + s.slice(1); };
// quanto a pessoa "eu" gastou numa comanda salva (null se não estava nela)
function meuTotal(b, c) { const eu = catalog.me && b.people.find(p => norm(p.name) === norm(catalog.me)); return eu ? (c || compute(b)).per[eu.id].total : null; }
let cacheBills = new WeakMap();
const calcBill = b => { let c = cacheBills.get(b); if (!c) { c = compute(b); cacheBills.set(b, c); } return c; };

/* ---------- nova comanda ---------- */
function novaComandaSheet() {
  const U = usage(), lugares = recentPlaces(U).slice(0, 5), turmas = [...(catalog.groups || [])].sort(ordemNome);
  let turma = '';
  openSheet({ title: 'Nova comanda', body: `<form id="nc-form" class="pilha" autocomplete="off">
      <div class="field"><label for="nc-local">Onde vai ser?</label><input id="nc-local" type="text" autocapitalize="words" autocomplete="off" placeholder="Nome do restaurante ou do lugar" maxlength="80"></div>
      ${lugares.length ? `<div class="chips" role="group" aria-label="Lugares recentes">${lugares.map(l => `<button type="button" class="chip" data-nc-lugar="${esc(l.name)}">${I.pino}${esc(l.name)}</button>`).join('')}</div>` : ''}
      ${turmas.length ? `<div class="field"><span class="eyebrow" id="nc-t">Já pôr uma turma na mesa</span><div class="chips" role="group" aria-labelledby="nc-t">${turmas.map(g => `<button type="button" class="chip" data-nc-turma="${esc(g.id)}" aria-pressed="false">${I.users}${esc(g.name)} · ${g.members.length}</button>`).join('')}</div></div>` : ''}
    </form>`,
    foot: `<button type="button" class="btn ghost" id="nc-no">Cancelar</button><button type="submit" form="nc-form" class="btn ambar">Abrir comanda</button>`,
    onMount: s => {
      const inp = $('#nc-local', s);
      const abrir = lugar => { const g = (catalog.groups || []).find(x => x.id === turma); closeSheet(true); newBillAt(String(lugar || '').trim().replace(/\s+/g, ' '), g ? g.members : null); };
      attachSuggest(inp, () => recentPlaces(U).map(p => ({ label: p.name, right: plural(p.n, 'vez', 'vezes'), dim: true })));
      $$('[data-nc-lugar]', s).forEach(b => b.onclick = () => abrir(b.dataset.ncLugar));
      $$('[data-nc-turma]', s).forEach(b => b.onclick = () => { turma = turma === b.dataset.ncTurma ? '' : b.dataset.ncTurma; $$('[data-nc-turma]', s).forEach(x => x.setAttribute('aria-pressed', String(x.dataset.ncTurma === turma))); });
      $('#nc-no', s).onclick = () => closeSheet();
      $('#nc-form', s).addEventListener('submit', e => { e.preventDefault(); abrir(inp.value); });
    } });
}
// abrir comanda: na Início, o próprio papel da impressora já pede o lugar; a janela só aparece nas outras telas.
// O campo não ganha foco sozinho (o teclado só abre com o toque da pessoa): a tela sobe e o campo pisca uma vez, como o
// item novo (Anexo IX, Art. 72). Até a 1.14.8 a impressora imprimia o papel de novo: o campo sumia por cerca de 1 s
// (2,6 s de animação) logo depois de a pessoa tocar para escrever nele (decisão do Bruno, 02/12/2026).
function abrirComandaNova() {
  const papel = tab === 'inicio' && !draft.active ? $('#view .imp-papel') : null;
  if (!papel) { novaComandaSheet(); return; }
  closeSheet(true); window.scrollTo({ top: 0, behavior: semMovimento() ? 'auto' : 'smooth' });
  const campo = $('#ini-local', papel);
  if (campo && !semMovimento()) campo.animate([{ backgroundColor: '#fff' }, { backgroundColor: 'rgb(246,226,180)', offset: .25 }, { backgroundColor: '#fff' }], { duration: 1200, easing: 'ease-out' });
}
/* ---------- Início ---------- */
let heroVisto = false, iniTurma = '';
const viewInicio = {
  html() {
    const d = draft, U = usage(), lugares = recentPlaces(U).slice(0, 3), s = jogoEstado();
    const h = new Date().getHours(), oi = h < 5 ? 'Boa noite' : h < 12 ? 'Bom dia' : h < 18 ? 'Boa tarde' : 'Boa noite';
    const n = String(bills.length + 1).padStart(3, '0');
    const anima = heroVisto ? '' : 'sai'; heroVisto = true;
    let papel;
    if (d.active && !d.isExample) {
      const c = compute(d), falta = faltaReceber(d, c), pend = d.items.filter(it => !it.lk).length;
      papel = `<span class="mono ip-n">COMANDA Nº ${n} · ${d.fechada ? 'FECHADA' : 'ABERTA'}</span>
        <h1 class="ip-t">${esc(d.place || 'Comanda sem nome')}</h1>
        <div class="ip-linhas mono"><span><span>Pessoas</span><span>${d.people.length}</span></span><span><span>Pedidos</span><span>${d.items.length}${pend ? ` (${pend} sem divisão)` : ''}</span></span>
          <span class="ip-tot"><span>TOTAL</span><span>${BRL(c.total)}</span></span>${algumPago(d) ? `<span><span>Falta pagar</span><span>${BRL(falta)}</span></span>` : ''}${trocoDevolver(d, c) ? `<span><span>Devolver</span><span>${BRL(trocoDevolver(d, c))}</span></span>` : ''}</div>
        <button type="button" class="btn bloco ip-btn" id="ini-continuar">${I.receipt}Continuar a comanda</button>
        <button type="button" class="btn danger bloco ip-excluir" id="ini-excluir">${I.trash}Excluir esta comanda</button>`;
    } else {
      papel = `<span class="mono ip-n">COMANDA Nº ${n}</span>
        <h1 class="ip-t"><label for="ini-local">Onde vai ser hoje?</label></h1>
        <form id="ini-form" class="pilha" autocomplete="off"><input id="ini-local" type="text" autocapitalize="words" autocomplete="off" placeholder="Nome do lugar" maxlength="80" data-keep>
          <button type="submit" class="btn ambar bloco">Abrir comanda</button></form>
        ${lugares.length ? `<div class="chips ip-chips" role="group" aria-label="Voltar a um lugar">${lugares.map(l => `<button type="button" class="chip" data-ini-lugar="${esc(l.name)}">${I.pino}${esc(l.name)}</button>`).join('')}</div>` : ''}
        ${(catalog.groups || []).length ? `<div class="chips ip-chips" role="group" aria-label="Já pôr uma turma na mesa">${[...catalog.groups].sort(ordemNome).map(g => `<button type="button" class="chip" data-ini-turma="${esc(g.id)}" aria-pressed="${iniTurma === g.id}">${I.users}${esc(g.name)} · ${g.members.length}</button>`).join('')}</div>` : ''}`;
    }
    const proxima = jogoLigado() ? TAMPINHAS.find(t => !s.ganhas.includes(t.id)) : null;
    // este mês
    const agora = new Date(), doMes = bills.filter(b => { const x = new Date(b.closedAt); return x.getFullYear() === agora.getFullYear() && x.getMonth() === agora.getMonth(); });
    const usaEu = !!catalog.me, gastoMes = doMes.reduce((a, b) => { const c = calcBill(b); return a + (usaEu ? (meuTotal(b, c) || 0) : c.total); }, 0);
    return `<p class="saudacao">${oi}${catalog.me ? ', ' + esc(primeiroNome(catalog.me)) : ''}.</p>
      <section class="imp" aria-label="${d.active && !d.isExample ? 'Comanda aberta' : 'Nova comanda'}"><div class="imp-boca" aria-hidden="true"></div><div class="imp-saida"><div class="papel imp-papel ${anima}">${papel}</div></div></section>

      ${jogoLigado() ? `<button type="button" class="card nivel-card" id="ini-nivel"><span class="so-leitor">Nível ${s.nivel}: </span>${bolachaHTML(s)}${nivelHTML(s)}
        ${proxima ? `<span class="nivel-prox"><span class="tampa-mini">${tampaSVG(proxima, { apagada: true })}</span><span><small>Próxima tampinha</small><b>${esc(proxima.nome)}</b></span></span>` : ''}<span class="so-leitor">. ${s.ganhas.length} de ${TAMPINHAS.length} tampinhas. Ver a coleção</span></button>` : ''}

      ${bills.length ? `<div class="sec-cab"><h2 class="sec-t">Últimas comandas</h2><button type="button" class="btn link small" id="ini-hist">Ver histórico</button></div>
        ${doMes.length ? `<p class="mes-linha">${usaEu ? 'Seu gasto' : 'Gasto'} neste mês: <b>${BRL(gastoMes)}</b> em ${plural(doMes.length, 'comanda', 'comandas')}.</p>` : ''}
        <ul class="tiras">${bills.slice(0, 6).map((b, i) => `<li>${tiraHTML(b, i)}</li>`).join('')}</ul>` : ''}

      ${d.isExample ? `<div class="lista card lista-card"><button type="button" class="lin" id="ini-ex-sair"><span class="lin-ic ambar">${I.exemplo}</span><span class="lin-tx"><b>Sair da comanda de exemplo</b><small>Nada do exemplo é salvo.</small></span>${I.next}</button></div>`
        : bills.length ? '' : `<div class="lista card lista-card">
        <button type="button" class="lin" id="ini-guia"><span class="lin-ic">${I.livro}</span><span class="lin-tx"><b>Ver o guia</b><small>O app faz cada passo na tela e explica.</small></span>${I.next}</button>
        <button type="button" class="lin" id="ini-ex"><span class="lin-ic ambar">${I.exemplo}</span><span class="lin-tx"><b>Ver uma comanda de exemplo</b><small>Uma mesa pronta para mexer à vontade.</small></span>${I.next}</button>
      </div>`}`;
  },
  bind(v) {
    $('#ini-excluir', v)?.addEventListener('click', () => deleteCurrent(true));
    $('#ini-continuar', v)?.addEventListener('click', () => irPara('comanda'));
    const inp = $('#ini-local', v);
    if (inp) attachSuggest(inp, () => recentPlaces().map(p => ({ label: p.name, right: plural(p.n, 'vez', 'vezes'), dim: true })));
    const turmaIni = () => { const g = (catalog.groups || []).find(x => x.id === iniTurma); iniTurma = ''; return g ? g.members : null; };
    $('#ini-form', v)?.addEventListener('submit', e => { e.preventDefault(); const nome = inp.value.trim().replace(/\s+/g, ' '); if (!nome) { KitFacil.avisar('Digite o nome do local ou escolha um da lista.'); apontar(inp); return; } newBillAt(nome, turmaIni()); });
    $$('[data-ini-lugar]', v).forEach(b => b.addEventListener('click', () => newBillAt(b.dataset.iniLugar, turmaIni())));
    $$('[data-ini-turma]', v).forEach(b => b.addEventListener('click', () => { iniTurma = iniTurma === b.dataset.iniTurma ? '' : b.dataset.iniTurma; $$('[data-ini-turma]', v).forEach(x => x.setAttribute('aria-pressed', String(x.dataset.iniTurma === iniTurma))); }));
    $('#ini-nivel', v)?.addEventListener('click', () => irPara('tampinhas'));
    $('#ini-hist', v)?.addEventListener('click', () => irPara('historico'));
    $$('[data-bill]', v).forEach(b => b.addEventListener('click', () => openBill(b.dataset.bill)));
    $('#ini-ex', v)?.addEventListener('click', () => enterExample());
    $('#ini-ex-sair', v)?.addEventListener('click', () => { exitExample(); render(); });
    $('#ini-guia', v)?.addEventListener('click', () => guiaIniciar());
  },
};
// comanda salva como tira de papel (Início)
function tiraHTML(b, i = 0) {
  const c = calcBill(b), giro = ((i * 37) % 5 - 2) * .6;
  // o nome que o leitor de tela lê é o próprio texto da tira, na ordem em que aparece (WCAG 2.5.3); as vírgulas só separam
  const sep = '<span class="so-leitor">, </span>';
  return `<button type="button" class="papel tira" data-bill="${esc(b.id)}" style="--giro:${giro}deg">
    <span class="mono tira-d">${esc(fmtDia(b.closedAt))}</span>${sep}<span class="tira-l">${esc(b.place || 'Sem nome')}</span>${sep}<span class="tira-p mono">${plural(b.people.length, 'pessoa', 'pessoas')}</span>${sep}<span class="tira-v mono">${BRL(c.total)}</span></button>`;
}

/* ---------- Histórico ---------- */
let histPod = { lugares: false, gente: false, pedidos: false };
// de quem são os gastos mostrados: só muda a tela; quem você é fica em "Você nas comandas" (null = você)
let histQuem = null;
function retrospectivaHTML() {
  const meName = histQuem === null ? (catalog.me || '') : histQuem, useMine = !!meName, eu = esc(primeiroNome(meName));
  const ehEu = useMine && norm(meName) === norm(catalog.me || '');
  const rows = bills.map(b => { const c = calcBill(b); return { b, c, mine: meuTotal(b, c) }; });
  const mineRows = rows.filter(r => r.mine !== null), base = useMine ? mineRows : rows;
  const val = r => useMine ? (r.mine || 0) : r.c.total;
  const total = base.reduce((a, r) => a + val(r), 0), media = base.length ? Math.round(total / base.length) : 0;
  const now = new Date(), months = [];
  for (let k = 5; k >= 0; k--) { const dt = new Date(now.getFullYear(), now.getMonth() - k, 1); months.push({ y: dt.getFullYear(), m: dt.getMonth(), v: 0, n: 0, label: dt.toLocaleDateString('pt-BR', { month: 'short' }).replace('.', '') }); }
  base.forEach(r => { const dt = new Date(r.b.closedAt), mo = months.find(x => x.y === dt.getFullYear() && x.m === dt.getMonth()); if (mo) { mo.v += val(r); mo.n++; } });
  const max = Math.max(...months.map(m => m.v), 1);
  const places = {}; (useMine ? mineRows.filter(r => r.mine > 0) : rows).forEach(r => { const k = (r.b.place || 'Sem nome').trim(), key = norm(k); places[key] = places[key] || { name: k, n: 0, v: 0 }; places[key].n++; places[key].v += val(r); });
  const friends = {}; base.forEach(r => r.b.people.forEach(p => { if (norm(p.name) === norm(meName)) return; const key = norm(p.name); friends[key] = friends[key] || { name: p.name, n: 0 }; friends[key].n++; }));
  const prods = {}; rows.forEach(r => r.b.items.forEach(it => { const key = norm(it.name); prods[key] = prods[key] || { name: it.name, q: 0 }; prods[key].q += it.qty; }));
  const podio = (id, titulo, lista, valor, fmt) => {
    const L = lista.sort((a, b) => valor(b) - valor(a)).slice(0, 5); if (!L.length) return '';
    const mx = Math.max(...L.map(valor), 1), aberto = histPod[id], ver = aberto ? L : L.slice(0, 3);
    return `<div class="podio" data-kf-morf="podio-${id}"><h3>${titulo}</h3><ol>${ver.map((x, i) => { const pos = L.findIndex(y => valor(y) === valor(x)) + 1; return `<li class="${pos === 1 ? 'pod-1' : ''}"><span class="podio-n">${pos}</span><span class="podio-tx"><b>${esc(x.name)}</b><small>${fmt(x)}</small><span class="podio-barra"><i style="width:${Math.max(6, Math.round(valor(x) / mx * 100))}%"></i></span></span></li>`; }).join('')}</ol>
      ${L.length > 3 ? `<button type="button" class="btn link small" data-podio="${id}" aria-expanded="${aberto}">${aberto ? 'Mostrar menos' : 'Mostrar os 5'}</button>` : ''}</div>`;
  };
  return `<section class="card retro" aria-labelledby="retro-t"><h2 class="so-leitor" id="retro-t">Resumo dos gastos</h2>
    <div class="retro-cab"><div><p class="retro-rot">${ehEu ? 'Seu gasto' : useMine ? 'Gasto de ' + eu : 'Gasto total'}</p><p class="retro-num">${BRL(total)}</p><p class="hint">${plural(base.length, 'comanda', 'comandas')}, ${BRL(media)} em média</p></div>
      <div class="field retro-quem"><label for="me-select">Mostrar gastos de</label><select id="me-select"><option value="">Todas as pessoas</option>${[...catalog.people].sort(ordemNome).map(p => `<option value="${esc(p.name)}" ${norm(p.name) === norm(meName) ? 'selected' : ''}>${esc(p.name)}</option>`).join('')}</select></div></div>
    <div class="graf" role="img" aria-label="Gasto por mês nos últimos 6 meses: ${months.map(m => `${m.label} ${BRL(m.v)}`).join(', ')}">${months.map((m, i) => `<div class="graf-col ${i === 5 ? 'atual' : ''}"><span class="graf-v">${m.v ? BRL(m.v).replace(/,\d\d$/, '').replace('R$', '').trim() : ''}</span><i style="height:${m.v ? Math.max(4, Math.round(m.v / max * 100)) : 2}%"></i><span class="graf-m">${m.label}</span></div>`).join('')}</div>
    <div class="podios">
      ${podio('lugares', ehEu ? 'Onde você mais vai' : useMine ? `Onde ${eu} mais vai` : 'Lugares mais visitados', Object.values(places), x => x.n, x => `${plural(x.n, 'vez', 'vezes')}, ${BRL(x.v)}`)}
      ${podio('gente', ehEu ? 'Com quem você mais sai' : useMine ? 'Com quem ' + eu + ' mais sai' : 'Quem mais aparece', Object.values(friends), x => x.n, x => plural(x.n, 'comanda', 'comandas'))}
      ${podio('pedidos', 'O que mais sai', Object.values(prods), x => x.q, x => plural(x.q, 'unidade', 'unidades'))}
    </div></section>`;
}
const viewHistorico = {
  html() {
    const cab = `<header class="tela-cab"><h1 class="tela-t">Histórico</h1><p class="tela-sub">As comandas que você salvou e para onde foi o dinheiro.</p></header>`;
    if (!bills.length) return `${cab}<div class="card vazio">${ILU.historico}<b>Nenhuma comanda salva</b><p>Quando você fechar e salvar uma comanda, ela aparece aqui.</p><button type="button" class="btn ambar" id="hi-nova">Abrir uma comanda</button></div>`;
    const grupos = []; bills.forEach(b => { const d = new Date(b.closedAt), k = d.getFullYear() * 12 + d.getMonth(); let g = grupos.find(x => x.k === k); if (!g) { g = { k, y: d.getFullYear(), m: d.getMonth(), L: [] }; grupos.push(g); } g.L.push(b); });
    return `${cab}${retrospectivaHTML()}
      <div class="sec-cab"><h2 class="sec-t">Comandas salvas</h2><span class="hint">${bills.length}</span></div>
      ${grupos.map(g => `<section class="papel topo-serrilha hist-mes" aria-label="${esc(mesNome(g.y, g.m))}"><h3 class="mono hm-t"><span>${esc(mesNome(g.y, g.m)).toUpperCase()}</span><span>${BRL(g.L.reduce((a, b) => a + calcBill(b).total, 0))}</span></h3>
        ${g.L.map(b => { const c = calcBill(b), mine = meuTotal(b, c); return `<button type="button" class="hm-lin mono" data-bill="${esc(b.id)}"><span class="hm-d"><span class="so-leitor">Dia </span>${String(new Date(b.closedAt).getDate()).padStart(2, '0')}<span class="so-leitor">, </span></span><span class="hm-n"><b>${esc(b.place || 'Sem nome')}</b><small>${plural(b.people.length, 'pessoa', 'pessoas')}${mine !== null ? ` · você ${BRL(mine).replace('R$', '').trim()}` : ''}</small></span><span class="hm-v"><span class="so-leitor">, total R$ </span>${BRL(c.total).replace('R$', '').trim()}</span></button>`; }).join('')}</section>`).join('')}`;
  },
  bind(v) {
    $('#hi-nova', v)?.addEventListener('click', novaComandaSheet);
    $$('[data-bill]', v).forEach(b => b.addEventListener('click', () => openBill(b.dataset.bill)));
    $('#me-select', v)?.addEventListener('change', e => { histQuem = e.target.value; render({ anchor: false }); });
    $$('[data-podio]', v).forEach(b => b.addEventListener('click', () => { histPod[b.dataset.podio] = !histPod[b.dataset.podio]; render(); }));
  },
};
// quanto cada um paga e para quem (só leitura, na comanda do histórico)
function acertosHTML(c) {
  if (!c.units.length || c.total <= 0) return '';
  const debts = pixDebts(c);
  return `<div class="lista acertos">${c.ids.map(id => { const nm = c.per[id].person.name, plan = planOf(c, id), out = plan.filter(x => x.k !== 'in').reduce((a, x) => a + x.v, 0);
    return `<div class="lin"><span class="lin-tx"><b>${esc(nm)}</b><small>${plan.length ? esc(plan.map(x => x.t).join(', ')) : 'não paga nada'}</small></span>${debts.some(x => x.pid === id) ? `<button type="button" class="btn small ghost" data-pixpay="${id}">Pix</button>` : ''}<span class="lin-v">${out ? BRL(out) : '—'}</span></div>`; }).join('')}</div>`;
}
function openBill(id) {
  const b = bills.find(x => x.id === id); if (!b) return;
  const c = calcBill(b);
  openSheet({ title: b.place || 'Comanda sem nome', sub: `${fmtDateTime(b.closedAt)}, ${plural(b.people.length, 'pessoa', 'pessoas')}, total ${BRL(c.total)}`, tall: true, body: `${acertosHTML(c)}
    <div class="receipts">${c.units.map(u => { const p = contaPaga(b, u, c), pago = p.estado === 'pago'; return `<div class="receipt-wrap">${p.estado !== 'aberto' && !pago ? `<p class="pa-dif">${p.estado === 'parte' ? `Parte deste cupom foi paga (${BRL(p.pago)}). Faltou ${BRL(p.falta)}.` : esc(fraseDiferenca(u, p))}</p>` : ''}<div class="cupom-1 ${pago ? 'cupom-pago' : ''}">${receiptHTML(u, b, c)}${pago ? '<span class="selo-pago" aria-hidden="true">PAGO</span>' : ''}</div><button type="button" class="btn small ghost" data-share="${u.id}">${I.share}Compartilhar</button></div>`; }).join('')}</div>
    <div class="sheet-actions"><button type="button" class="btn ghost" id="sh-pdf">${I.file}Todos em PDF</button><button type="button" class="btn danger" id="sh-del">${I.trash}Excluir</button></div>`,
    foot: `<button type="button" class="btn ghost" id="sh-edit">Abrir para editar</button><button type="button" class="btn" id="sh-reuse">Repetir comanda</button>`, onMount: s => {
    $$('[data-share]', s).forEach(x => x.onclick = () => shareReceipt(c.U[x.dataset.share], b, c, () => openBill(id)));
    $$('[data-pixpay]', s).forEach(x => x.onclick = () => { const dbt = pixDebts(c).find(z => z.pid === x.dataset.pixpay); if (dbt) pixSheet(dbt, () => openBill(id)); });
    $('#sh-pdf', s).onclick = e => shareAllPDF(b, c, e.currentTarget);
    $('#sh-del', s).onclick = () => confirmSheet('Excluir esta comanda?', 'Ela sai do histórico e das estatísticas. Pessoas e produtos cadastrados continuam, e dá para desfazer logo em seguida.', 'Excluir comanda', () => {
      const gone = bills.find(x => x.id === id);
      bills = bills.filter(x => x.id !== id); store.deleteBill(id); closeSheet(true); if (draft.id === id) draft.savedAt = null; saveDraft(); render();
      KitFacil.avisar('Comanda excluída.', { label: 'Desfazer', run: () => { bills = [gone, ...bills].sort((a, b) => b.closedAt - a.closedAt); store.saveBill(gone); render(); } });
    }, true);
    const replace = fn => confirmReplace(() => { pending = {}; itPend = {}; draft = fn(); draft.active = true; tab = 'comanda'; closeSheet(true); commit(); window.scrollTo({ top: 0 }); });
    $('#sh-edit', s).onclick = () => replace(() => migrate({ ...clone(b), savedAt: b.closedAt, isExample: false }));
    $('#sh-reuse', s).onclick = () => replace(() => {
      const d = blankDraft(); d.place = b.place;
      const map = {}; b.people.forEach(p => { const np = { ...newPerson(p.name) }; map[p.id] = np.id; d.people.push(np); });
      d.items = b.items.map(i => ({ ...clone(i), id: newId(), fq: 0, a: Object.fromEntries(Object.entries(i.a).filter(([k]) => map[k]).map(([k, v]) => [map[k], v])) }));
      d.service = { ...b.service }; d.couvert = { ...b.couvert }; d.discount = { ...b.discount, enabled: false };
      return d;
    });
  } });
}

/* ---------- Cadastros ---------- */
let cadAba = 'pessoas';
// mudar um nome nos cadastros muda também nas comandas salvas (o histórico e as contagens seguem a pessoa ou o produto),
// nas turmas e na comanda aberta; tem Desfazer
function renomearCadastro(tipo, antigo, novo) {
  const mesmo = n => norm(n) === norm(antigo);
  if (tipo === 'pessoa') {
    bills.forEach(b => (b.people || []).forEach(x => { if (mesmo(x.name)) x.name = novo; }));
    (catalog.groups || []).forEach(g => { g.members = g.members.map(n => mesmo(n) ? novo : n); });
    if (mesmo(catalog.me)) catalog.me = novo;
    if (!draft.isExample && !draft.people.some(x => norm(x.name) === norm(novo))) draft.people.forEach(x => { if (mesmo(x.name)) x.name = novo; });
  } else {
    bills.forEach(b => (b.items || []).forEach(x => { if (mesmo(x.name)) x.name = novo; }));
    if (!draft.isExample) draft.items.forEach(x => { if (mesmo(x.name)) x.name = novo; });
  }
}
const fotoCadastros = () => { const antes = { bills: clone(bills), catalog: clone(catalog), draft: clone(draft) }; return () => { bills = antes.bills; catalog = antes.catalog; if (!draft.isExample) draft = antes.draft; store.saveBill(); store.saveCatalog(); saveDraft(); render(); }; };
// pessoa dos cadastros: nova ou já cadastrada (nome, chave Pix e "sou eu" numa janela só)
function pessoaSheet(p0) {
  const eraEu = !!p0 && norm(p0.name) === norm(catalog.me);
  openSheet({ title: p0 ? `Alterar ${p0.name}` : 'Nova pessoa', body: `<form id="np-form" class="pilha" autocomplete="off">
      <div class="field"><label for="np-nome">Nome</label><input id="np-nome" type="text" autocapitalize="words" maxlength="40" placeholder="Nome ou apelido" value="${esc(p0 ? p0.name : '')}"></div>
      <div class="field"><label for="np-pix">Chave Pix</label><input id="np-pix" type="text" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="CPF, celular, e-mail ou chave aleatória" value="${esc(p0 ? pixBonita(pixOf(p0.name)) : '')}"></div>
      <label class="aj-chave"><span class="lin-tx"><b>Sou eu</b></span><span class="kf-chave"><input type="checkbox" id="np-eu" ${eraEu ? 'checked' : ''}><span class="kf-chave-trilho"></span></span></label>
    </form>`, foot: `<button type="button" class="btn ghost" id="np-no">Cancelar</button><button type="submit" form="np-form" class="btn">${I.save}${p0 ? 'Salvar alteração' : 'Salvar pessoa'}</button>`, onMount: s => {
    $('#np-no', s).onclick = () => closeSheet();
    $('#np-form', s).addEventListener('submit', e => {
      e.preventDefault();
      const nome = $('#np-nome', s).value.trim().replace(/\s+/g, ' '), pix = $('#np-pix', s).value.trim(), erro = pixErro(pix);
      if (!nome) { KitFacil.avisar('Informe o nome.'); apontar($('#np-nome', s)); return; }
      if (catalog.people.some(p => p !== p0 && norm(p.name) === norm(nome))) { KitFacil.avisar(`${nome} já está nos cadastros.`); apontar($('#np-nome', s)); return; }
      if (erro) { KitFacil.avisar(erro); apontar($('#np-pix', s)); return; }
      if (draft.isExample) { closeSheet(true); KitFacil.avisar('No exemplo, nada é salvo.'); return; }
      const desfazer = p0 ? fotoCadastros() : null, antigo = p0 ? p0.name : '';
      let p = p0;
      if (p) { if (p.name !== nome) { renomearCadastro('pessoa', p.name, nome); p.name = nome; store.saveBill(); saveDraft(); } }
      else { p = { name: nome, pix: '' }; catalog.people.push(p); }
      const eu = $('#np-eu', s).checked; if (eu) definirEu(nome); else if (eraEu) catalog.me = '';
      store.saveCatalog(); closeSheet(true); if (eu && !eraEu) setTimeout(() => jogoConferir(), 400);
      const fim = () => { render(); KitFacil.avisar(!p0 ? `${nome} cadastrado${pix ? ' com a chave Pix' : ''}.` : antigo !== nome ? `${antigo} agora é ${nome}${nome.endsWith('.') ? '' : '.'}` : 'Cadastro atualizado.', desfazer ? { label: 'Desfazer', run: desfazer } : undefined); };
      // a chave só passa pela pergunta "CPF ou celular?" quando foi mexida
      if (pix !== pixBonita(pixOf(nome))) savePixKey(nome, pix, fim); else fim();
    });
  } });
}
// produto dos cadastros: o nome e o preço em cada lugar
function produtoCadSheet(p0) {
  const locais = Object.entries(p0.prices || {}).sort((a, b) => (b[1].last || 0) - (a[1].last || 0)), fora = new Set();
  const campo = (id, rot, v, k) => `<div class="field pc-lin" data-pc-lin="${esc(k)}"><label for="${id}">${rot}</label><div class="row kf-linha"><input id="${id}" class="grow" type="text" inputmode="numeric" data-kf-dinheiro value="${moneyInput(v)}" data-pc-k="${esc(k)}">${k ? `<button type="button" class="ic-btn del" data-pc-del="${esc(k)}" aria-label="Apagar o preço em ${rot}">${I.trash}</button>` : ''}</div></div>`;
  openSheet({ title: `Alterar ${p0.name}`, body: `<form id="pc-form" class="pilha" autocomplete="off">
      <div class="field"><label for="pc-nome">Produto</label><input id="pc-nome" type="text" autocapitalize="words" maxlength="60" value="${esc(p0.name)}"></div>
      ${locais.length ? locais.map(([k, e], i) => campo('pc-v-' + i, esc(e.place), e.price, k)).join('') : campo('pc-v-x', 'Valor unitário', p0.price || 0, '')}
    </form>`, foot: `<button type="button" class="btn ghost" id="pc-no">Cancelar</button><button type="submit" form="pc-form" class="btn">${I.save}Salvar alteração</button>`, onMount: s => {
    $('#pc-no', s).onclick = () => closeSheet();
    $$('[data-pc-del]', s).forEach(b => b.addEventListener('click', () => { fora.add(b.dataset.pcDel); const lin = b.closest('[data-pc-lin]'); KitFacil.janela.ocupada?.(MV().ms); comMovimento(s, () => lin.remove()); }));
    $('#pc-form', s).addEventListener('submit', e => {
      e.preventDefault();
      const nomeEl = $('#pc-nome', s), nome = nomeEl.value.trim().replace(/\s+/g, ' ');
      if (!nome) { KitFacil.avisar('Informe o nome do produto.'); apontar(nomeEl); return; }
      if (catalog.products.some(p => p !== p0 && norm(p.name) === norm(nome))) { KitFacil.avisar(`${nome} já está nos cadastros.`); apontar(nomeEl); return; }
      const vals = $$('[data-pc-k]', s).map(i => ({ i, k: i.dataset.pcK, v: parseMoney(i.value) })), ruim = vals.find(x => !x.v);
      if (ruim) { KitFacil.avisar('Informe o valor (por exemplo, 12,90).'); apontar(ruim.i); return; }
      if (draft.isExample) { closeSheet(true); KitFacil.avisar('No exemplo, nada é salvo.'); return; }
      const desfazer = fotoCadastros(), antigo = p0.name;
      vals.forEach(x => { if (x.k && p0.prices[x.k]) { if (p0.prices[x.k].price !== x.v) Object.assign(p0.prices[x.k], { price: x.v, edited: true }); } else p0.price = x.v; });
      fora.forEach(k => { delete p0.prices[k]; });
      if (antigo !== nome) { renomearCadastro('produto', antigo, nome); p0.name = nome; store.saveBill(); saveDraft(); }
      store.saveCatalog(); closeSheet(true); render();
      KitFacil.avisar(antigo !== nome ? `${antigo} agora é ${nome}${nome.endsWith('.') ? '' : '.'}` : 'Produto atualizado.', { label: 'Desfazer', run: desfazer });
    });
  } });
}
function turmaSheet(g) {
  const nomes = [...catalog.people].sort(ordemNome).map(p => p.name), sel = new Set(g ? g.members : []);
  openSheet({ title: g ? `Turma ${g.name}` : 'Nova turma', body: `<form id="tg-form" class="pilha" autocomplete="off">
      <div class="field"><label for="tg-nome">Nome da turma</label><input id="tg-nome" type="text" maxlength="40" placeholder="Turma do futebol" value="${esc(g ? g.name : '')}"></div>
      <div class="field"><span class="eyebrow">Quem faz parte</span><div class="ck-list" role="group" aria-label="Quem faz parte da turma">${nomes.map(n => ckRow(`data-tg="${esc(n)}"`, n, sel.has(n))).join('')}</div></div>
    </form>`, foot: `<button type="button" class="btn ghost" id="tg-no">Cancelar</button><button type="submit" form="tg-form" class="btn">${I.save}Salvar turma</button>`, onMount: s => {
    $('#tg-no', s).onclick = () => closeSheet();
    $$('[data-tg]', s).forEach(b => b.addEventListener('click', () => { const n = b.dataset.tg; if (sel.has(n)) sel.delete(n); else sel.add(n); b.setAttribute('aria-pressed', sel.has(n)); }));
    $('#tg-form', s).addEventListener('submit', e => {
      e.preventDefault();
      const nome = $('#tg-nome', s).value.trim().replace(/\s+/g, ' ');
      if (!nome) { KitFacil.avisar('Dê um nome para a turma.'); apontar($('#tg-nome', s)); return; }
      if (sel.size < 2) { KitFacil.avisar('Escolha ao menos duas pessoas.'); return; }
      if ((catalog.groups || []).some(x => x !== g && norm(x.name) === norm(nome))) { KitFacil.avisar(`Já existe a turma ${nome}.`); return; }
      const members = nomes.filter(n => sel.has(n));
      if (g) Object.assign(g, { name: nome, members }); else catalog.groups.push({ id: newId(), name: nome, members });
      store.saveCatalog(); closeSheet(true); render(); KitFacil.avisar(g ? 'Turma atualizada.' : `Turma ${nome} criada.`);
    });
  } });
}
const viewCadastros = {
  html() {
    const U = usage(), cnt = p => U.people[norm(p.name)] || 0, pc = p => U.products[norm(p.name)] || 0;
    const used = n => n ? `em ${plural(n, 'comanda salva', 'comandas salvas')}` : 'em nenhuma comanda salva';
    if (backfillPrices()) store.saveCatalog();
    const H = historyCatalog(), nMiss = H.missingProducts.length + H.missingPeople.length;
    const abas = [['pessoas', 'Pessoas', catalog.people.length], ['turmas', 'Turmas', (catalog.groups || []).length], ['produtos', 'Produtos', catalog.products.length]];
    let corpo = '';
    if (cadAba === 'pessoas') {
      const ppl = [...catalog.people].sort((a, b) => cnt(b) - cnt(a) || a.name.localeCompare(b.name, 'pt-BR'));
      corpo = `${ppl.length ? `<div class="lista">${ppl.map(p => `<div class="lin">${avatar(p.name)}<span class="lin-tx"><b>${esc(p.name)}${norm(p.name) === norm(catalog.me) ? ' <span class="tag">você</span>' : ''}</b><small>${used(cnt(p))}${p.pix ? ' · Pix: ' + esc(pixBonita(p.pix)) : ''}</small></span>
          <button type="button" class="ic-btn" data-pes-ed="${esc(p.name)}" aria-label="Alterar ${esc(p.name)}">${I.edit}</button><button type="button" class="ic-btn del" data-del-person="${esc(p.name)}" aria-label="Excluir ${esc(p.name)}">${I.trash}</button></div>`).join('')}</div>`
        : `<div class="vazio">${ILU.pessoas}<b>Nenhuma pessoa cadastrada</b><p>Quem entra numa comanda salva aparece aqui sozinho. Você também pode cadastrar antes, já com a chave Pix.</p></div>`}
        <button type="button" class="btn bloco" id="cad-pessoa">${I.plus}Nova pessoa</button>`;
    } else if (cadAba === 'turmas') {
      const gs = [...(catalog.groups || [])].sort(ordemNome);
      corpo = `${gs.length ? `<div class="lista">${gs.map(g => `<div class="lin"><span class="lin-ic">${I.users}</span><span class="lin-tx"><b>${esc(g.name)}</b><small>${esc(g.members.join(', '))}</small></span><button type="button" class="ic-btn" data-turma-ed="${esc(g.id)}" aria-label="Alterar a turma ${esc(g.name)}">${I.edit}</button><button type="button" class="ic-btn del" data-turma-del="${esc(g.id)}" aria-label="Excluir a turma ${esc(g.name)}">${I.trash}</button></div>`).join('')}</div>`
        : `<div class="vazio">${ILU.turmas}<b>Nenhuma turma</b><p>Turma é quem sai junto: com um toque, todos entram na mesa.</p></div>`}
        <button type="button" class="btn bloco" id="cad-turma" ${catalog.people.length > 1 ? '' : 'disabled'}>${I.plus}Nova turma</button>${catalog.people.length > 1 ? '' : '<p class="hint centro">Cadastre ao menos duas pessoas para criar uma turma.</p>'}`;
    } else {
      const prods = [...catalog.products].sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'));
      corpo = prods.length ? `<div class="lista">${prods.map(p => {
        const entries = Object.entries(p.prices || {}).sort((a, b) => (b[1].last || 0) - (a[1].last || 0));
        return `<div class="lin lin-prod"><span class="lin-tx"><b>${esc(p.name)}</b><small>${used(pc(p))}</small></span>
          <button type="button" class="ic-btn" data-prod-ed="${esc(p.name)}" aria-label="Alterar ${esc(p.name)}">${I.edit}</button><button type="button" class="ic-btn del" data-del-prod="${esc(p.name)}" aria-label="Excluir ${esc(p.name)}">${I.trash}</button>
          <div class="prod-precos">${entries.length ? entries.map(([, e]) => `<span class="prod-preco"><span>${esc(e.place)}</span><span class="num">${BRL(e.price)}</span></span>`).join('') : `<span class="prod-preco"><span>Sem local</span><span class="num">${BRL(p.price || 0)}</span></span>`}</div></div>`; }).join('')}</div>`
        : `<div class="vazio">${ILU.produtos}<b>Nenhum produto cadastrado</b><p>Os produtos e os preços de cada lugar entram aqui quando você salva uma comanda.</p></div>`;
    }
    return `<header class="tela-cab">${voltarMaisHTML()}<h1 class="tela-t">Cadastros</h1><p class="tela-sub">Pessoas, chaves Pix, turmas e o preço de cada produto em cada lugar.</p></header>
      <div class="seg cad-seg" role="group" aria-label="O que mostrar">${abas.map(([k, t, n]) => `<button type="button" data-cad="${k}" aria-pressed="${cadAba === k}">${t}${n ? ` <span class="seg-n">${n}</span>` : ''}</button>`).join('')}</div>
      <div class="card cad-card">${corpo}</div>
      ${bills.length && nMiss ? `<button type="button" class="card lin-card" id="recover"><span class="lin-ic ambar">${I.refresh}</span><span class="lin-tx"><b>Recuperar do histórico</b><small>${[H.missingProducts.length ? plural(H.missingProducts.length, 'produto', 'produtos') : '', H.missingPeople.length ? plural(H.missingPeople.length, 'pessoa', 'pessoas') : ''].filter(Boolean).join(' e ')} das comandas salvas ${nMiss === 1 ? 'está' : 'estão'} fora dos cadastros.</small></span>${I.next}</button>` : ''}`;
  },
  bind(v) {
    $$('[data-cad]', v).forEach(b => b.addEventListener('click', () => { cadAba = b.dataset.cad; render({ anchor: false }); }));
    $('#recover', v)?.addEventListener('click', recoverSheet);
    $('#cad-pessoa', v)?.addEventListener('click', () => pessoaSheet());
    $('#cad-turma', v)?.addEventListener('click', () => turmaSheet());
    $$('[data-turma-ed]', v).forEach(b => b.addEventListener('click', () => turmaSheet((catalog.groups || []).find(g => g.id === b.dataset.turmaEd))));
    $$('[data-turma-del]', v).forEach(b => b.addEventListener('click', () => {
      const idx = catalog.groups.findIndex(g => g.id === b.dataset.turmaDel); if (idx < 0) return;
      const [gone] = catalog.groups.splice(idx, 1); store.saveCatalog(); render();
      KitFacil.avisar(`Turma ${gone.name} excluída.`, { label: 'Desfazer', run: () => { catalog.groups.splice(idx, 0, gone); store.saveCatalog(); render(); } });
    }));
    $$('[data-pes-ed]', v).forEach(b => b.addEventListener('click', () => { const p = catalog.people.find(x => x.name === b.dataset.pesEd); if (p) pessoaSheet(p); }));
    $$('[data-prod-ed]', v).forEach(b => b.addEventListener('click', () => { const p = catalog.products.find(x => x.name === b.dataset.prodEd); if (p) produtoCadSheet(p); }));
    $$('[data-del-person]', v).forEach(b => b.addEventListener('click', () => confirmSheet(`Excluir ${b.dataset.delPerson} do cadastro?`, 'A pessoa deixa de aparecer nas sugestões. As comandas do histórico não mudam.', 'Excluir pessoa', () => {
      const idx = catalog.people.findIndex(p => p.name === b.dataset.delPerson); if (idx < 0) return;
      const [gone] = catalog.people.splice(idx, 1), wasMe = norm(catalog.me) === norm(gone.name);
      if (wasMe) catalog.me = '';
      store.saveCatalog(); render();
      KitFacil.avisar(`Cadastro de ${gone.name} excluído.`, { label: 'Desfazer', run: () => { catalog.people.splice(idx, 0, gone); if (wasMe) catalog.me = gone.name; store.saveCatalog(); render(); } });
    }, true)));
    $$('[data-del-prod]', v).forEach(b => b.addEventListener('click', () => confirmSheet(`Excluir ${b.dataset.delProd} do cadastro?`, 'O produto e os preços guardados por local saem das sugestões. As comandas do histórico não mudam, e dá para recuperar o produto a partir delas.', 'Excluir produto', () => {
      const idx = catalog.products.findIndex(p => p.name === b.dataset.delProd); if (idx < 0) return;
      const [gone] = catalog.products.splice(idx, 1);
      store.saveCatalog(); render();
      KitFacil.avisar(`Cadastro de ${gone.name} excluído.`, { label: 'Desfazer', run: () => { catalog.products.splice(idx, 0, gone); store.saveCatalog(); render(); } });
    }, true)));
  },
};

/* ---------- Mais ---------- */
const voltarMaisHTML = () => `<button type="button" class="voltar" data-ir="mais">${I.back}Mais</button>`;
const viewMais = {
  html() {
    const lin = (attrs, ic, t, sub, cor = '') => `<button type="button" class="lin" ${attrs}><span class="lin-ic ${cor}">${ic}</span><span class="lin-tx"><b>${t}</b><small>${sub}</small></span>${I.next}</button>`;
    return `<header class="tela-cab"><h1 class="tela-t">Mais</h1></header>
      <div class="card lista lista-card">
        ${lin('data-ir="cadastros"', I.users, 'Cadastros', `${plural(catalog.people.length, 'pessoa', 'pessoas')}, ${(catalog.groups || []).length ? plural(catalog.groups.length, 'turma', 'turmas') : 'nenhuma turma'} e ${plural(catalog.products.length, 'produto', 'produtos')}`)}
        ${lin('id="ma-sorteio"', I.sorteio, 'Sortear alguém da mesa', 'Um ponteiro gira e para num nome')}
      </div>
      <div class="card lista lista-card">
        ${lin('id="ma-guia"', I.livro, 'Ver o guia', 'O app faz cada passo na tela e explica', 'ambar')}
        ${lin('id="ma-exemplo"', I.exemplo, 'Abrir a comanda de exemplo', 'Uma mesa pronta para mexer à vontade', 'ambar')}
      </div>
      <div class="card lista lista-card">
        ${lin('data-kf="ajustes"', I.ajustes, 'Ajustes', 'Sincronização, aparência, privacidade e sobre o app')}
      </div>`;
  },
  bind(v) {
    $('#ma-guia', v).addEventListener('click', () => guiaIniciar());
    $('#ma-exemplo', v).addEventListener('click', () => enterExample());
    $('#ma-sorteio', v).addEventListener('click', () => sorteioSheet());
  },
};
