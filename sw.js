// Conta Fácil · uso sem internet (modelo do Projeto Integrador).
// Arquivos do app: busca a versão nova primeiro e usa a guardada se estiver sem internet.
// Bibliotecas (QR code, PDF, fontes, Firebase das avaliações) têm versão fixa: usa a guardada.
// O cache leva a versão do app (package.json); cada app só apaga as próprias cópias antigas,
// porque os apps do projeto dividem o mesmo endereço (github.io).
const CACHE = 'conta-facil-1.14.11';
const APP = ['./', './index.html', './estilo.css', './comanda.css', './app.js', './jogo.js', './telas.js', './casca.js', './comum/kit-facil.js', './comum/kit-facil.css', './comum/kit-jogo.js', './manifest.webmanifest', './icons/apple-touch-icon.png', './icons/icon-192.png'];
const LIBS = ['cdnjs.cloudflare.com', 'fonts.googleapis.com', 'fonts.gstatic.com'];
// 1.14.11: as bibliotecas ficam num cache próprio, que não leva a versão do app. Antes iam no cache da versão e
// sumiam a cada atualização: depois de atualizar, o PDF do cupom e o QR do Pix só voltavam a funcionar sem internet
// quando a pessoa os usasse de novo com internet. As duas que o app usa para compartilhar já vêm na instalação.
const LIBS_CACHE = 'conta-facil-bibliotecas';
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
    e.respondWith(fetch(req, { cache: 'no-cache' }).then(res => { // confere com o servidor: nunca junta arquivo novo com antigo
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      return res;
    }).catch(() => caches.match(req, { ignoreSearch: true, cacheName: CACHE }).then(r => r || caches.match('./index.html', { cacheName: CACHE }))));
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
