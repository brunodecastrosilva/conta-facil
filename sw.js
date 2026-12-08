// Conta Fácil · uso sem internet (modelo do Projeto Integrador).
// Arquivos do app: busca a versão nova primeiro e usa a guardada se estiver sem internet.
// Bibliotecas (QR code, PDF, Firebase das avaliações) têm versão fixa: usa a guardada. As fontes são do app (fonts/).
// O cache leva a versão do app (package.json); cada app só apaga as próprias cópias antigas,
// porque os apps do projeto dividem o mesmo endereço (github.io).
const CACHE = 'conta-facil-1.14.14';
const APP = ['./', './index.html', './estilo.css', './comanda.css', './app.js', './jogo.js', './telas.js', './casca.js', './comum/kit-facil.js', './comum/kit-facil.css', './comum/kit-jogo.js', './manifest.webmanifest', './icons/apple-touch-icon.png', './icons/icon-192.png', './fonts/atkinson-hyperlegible-next.woff2', './fonts/atkinson-hyperlegible-mono.woff2', './fonts/bricolage-grotesque.woff2', './fonts/ibm-plex-mono-400.woff2', './fonts/ibm-plex-mono-600.woff2'];
const LIBS = ['cdnjs.cloudflare.com'];
// 1.14.11: as bibliotecas ficam num cache próprio, que não leva a versão do app. Antes iam no cache da versão e
// sumiam a cada atualização: depois de atualizar, o PDF do cupom e o QR do Pix só voltavam a funcionar sem internet
// quando a pessoa os usasse de novo com internet. As duas que o app usa para compartilhar já vêm na instalação.
const LIBS_CACHE = 'conta-facil-bibliotecas';
const PRAZO_REDE = 4000, JANELA_GUARDADO = 10000;
let soGuardadoAte = 0;
const LIBS_JA = ['https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js', 'https://cdnjs.cloudflare.com/ajax/libs/qrcode-generator/1.4.4/qrcode.min.js'];

self.addEventListener('install', e => {
  // as bibliotecas não seguram a instalação: sem elas o app abre igual, e elas entram no primeiro uso
  const libs = caches.open(LIBS_CACHE).then(c => Promise.all(LIBS_JA.map(u => c.match(u).then(hit => hit || fetch(u, { mode: 'cors' }).then(r => { if (r.ok) return c.put(u, r); }))))).catch(() => {});
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(APP)).then(() => libs).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('conta-facil-') && k !== CACHE && k !== LIBS_CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const isLib = LIBS.includes(url.hostname) || (url.hostname === 'www.gstatic.com' && url.pathname.startsWith('/firebasejs/'));
  if (url.origin === location.origin) {
    // só responde pelo que é deste app (os outros apps do mesmo endereço têm o próprio service worker)
    if (!url.pathname.startsWith(new URL('./', self.registration.scope).pathname)) return;
    const guardado = () => caches.match(req, { ignoreSearch: true, cacheName: CACHE });
    const comoSemRede = () => guardado().then(r => r || caches.match('./index.html', { cacheName: CACHE }));
    // 1.14.13: logo depois de abrir pela cópia guardada (rede lenta), os outros arquivos vêm da mesma cópia, para não
    // juntar a página antiga com um arquivo novo que a rede trouxer depois
    if (Date.now() < soGuardadoAte) { e.respondWith(guardado().then(r => r || fetch(req))); return; }
    e.respondWith(new Promise(resolve => {
      let feito = false;
      const entregar = r => { if (!feito) { feito = true; resolve(r); } };
      // rede que não responde em PRAZO_REDE (sinal fraco, "Wi-Fi sem internet") abre pela cópia guardada, se houver
      const espera = setTimeout(() => guardado().then(r => { if (r && !feito) { soGuardadoAte = Date.now() + JANELA_GUARDADO; entregar(r); } }), PRAZO_REDE);
      fetch(req, { cache: 'no-cache' }).then(res => { // confere com o servidor: nunca junta arquivo novo com antigo
        clearTimeout(espera);
        if (feito) return; // chegou tarde: a página já abriu pela cópia; a versão nova entra na próxima abertura
        if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
        entregar(res);
      }).catch(() => { clearTimeout(espera); comoSemRede().then(r => entregar(r || Response.error())); });
    }));
  } else if (isLib) {
    // cópia "opaca" (guardada sem CORS) não passa na conferência da impressão digital (SRI): busca de novo
    e.respondWith(caches.match(req, { cacheName: LIBS_CACHE }).then(hit => (hit && hit.type !== 'opaque') ? hit : fetch(req).then(res => {
      // só guarda resposta boa: um erro passageiro do CDN não pode ficar preso no aparelho
      if (res.ok) { const copy = res.clone(); caches.open(LIBS_CACHE).then(c => c.put(req, copy)); }
      return res;
    })));
  }
  // o resto (API do GitHub da sincronização, envio de avaliações) passa direto pela rede
});
