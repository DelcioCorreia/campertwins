/* CamperTwins service worker (gerado pelo build.py) */
const VERSION = 'ct-20261228-google';
const CORE = ["./", "familia/", "viagens/", "autocaravana/", "onde-comer/", "trabalhar-na-estrada/", "contacto/", "loja/", "privacidade/", "assets/css/site.css?v=ae17fcf4", "assets/js/site.js?v=20261228", "assets/js/config.js?v=20261228", "assets/fonts/inter-latin.woff2?v=1795f650", "assets/img/logo.webp?v=7f505e16", "assets/img/favicon.png?v=244dc687", "assets/img/icon-192.png", "offline.html"];
const HOME = './';
const OFFLINE = new URL('offline.html', self.registration.scope).href;

// Pedido à rede com nova tentativa quando o servidor responde 5xx ou falha
async function net(req, tries = 2) {
  for (let i = 0; i < tries; i++) {
    try {
      const res = await fetch(req);
      if (res.status < 500) return res;
    } catch (e) {}
    if (i < tries - 1) await new Promise(r => setTimeout(r, 400));
  }
  throw new Error('rede indisponível');
}

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION)
    .then(c => Promise.all(CORE.map(u => net(u, 3).then(res => res.ok && c.put(u, res)).catch(() => {}))))
    .then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    const old = keys.filter(k => k.startsWith('ct-') && k !== VERSION);
    await Promise.all(old.map(k => caches.delete(k)));
    await self.clients.claim();
    // Versão nova: recarrega as janelas abertas para mostrar logo o conteúdo atualizado
    if (old.length) {
      const wins = await self.clients.matchAll({ type: 'window' });
      wins.forEach(w => { try { w.navigate(w.url); } catch (err) {} });
    }
  })());
});

async function cachedPage(c, req) {
  const u = new URL(req.url); u.search = ''; u.hash = '';
  let hit = await c.match(u.href);
  if (!hit && !u.pathname.endsWith('/') && !u.pathname.endsWith('.html')) hit = await c.match(u.href + '/');
  return hit;
}

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return; // login (Supabase) e redes sociais passam direto

  // Páginas: rede primeiro (sempre a versão mais recente); cópia guardada se a rede falhar ou demorar
  if (req.mode === 'navigate') {
    e.respondWith(caches.open(VERSION).then(async c => {
      const fresh = net(req).then(res => { if (res.ok) c.put(req, res.clone()); return res; });
      try { return await Promise.race([fresh, new Promise((_, rej) => setTimeout(() => rej(new Error('lento')), 3500))]); }
      catch (err) {
        const hit = await cachedPage(c, req);
        if (hit) { e.waitUntil(fresh.catch(() => {})); return hit; }
        try { return await fresh; } catch (e2) { return (await c.match(OFFLINE)) || Response.error(); }
      }
    }));
    return;
  }

  // CSS, JS, letra e imagens: cache primeiro, atualiza em segundo plano
  e.respondWith(caches.open(VERSION).then(async c => {
    const hit = await c.match(req);
    const update = net(req).then(res => { if (res.ok) c.put(req, res.clone()); return res; });
    if (hit) { e.waitUntil(update.catch(() => {})); return hit; }
    return update.catch(() => Response.error());
  }));
});
