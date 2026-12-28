{
  // Tipo de ecrã: telemóvel, dobrável, tablet ou computador (atualiza ao dobrar/rodar)
  const root = document.documentElement;
  const detect = () => {
    const w = innerWidth, h = innerHeight, ratio = Math.max(w, h) / Math.min(w, h);
    const touch = matchMedia('(pointer: coarse)').matches;
    let d = 'computador';
    if (touch && w < 600) d = 'telemovel';
    else if (touch && w < 1000 && ratio < 1.35) d = 'dobravel';
    else if (touch) d = 'tablet';
    else if (w < 600) d = 'telemovel';
    root.dataset.device = d;
  };
  detect();
  addEventListener('resize', detect);

  // Gaveta de navegação no telemóvel
  const btn = document.querySelector('.menu-btn');
  const rail = document.querySelector('.rail');
  const scrim = document.querySelector('.scrim');
  if (btn && rail) {
    const set = open => {
      rail.classList.toggle('open', open);
      scrim.classList.toggle('show', open);
      btn.setAttribute('aria-expanded', String(open));
    };
    btn.addEventListener('click', () => set(!rail.classList.contains('open')));
    scrim.addEventListener('click', () => set(false));
    addEventListener('keydown', e => { if (e.key === 'Escape') set(false); });
  }

  // Ecrã de entrada: uma vez por sessão (ou com #intro no endereço), com botão Saltar
  const intro = document.querySelector('.intro');
  if (intro) {
    let seen = false;
    try { seen = sessionStorage.getItem('ct-intro') === '1'; } catch (e) {}
    if (location.hash === '#intro') seen = false;
    if (!seen) {
      intro.classList.add('show');
      document.body.style.overflow = 'hidden';
      let done = false;
      const close = () => {
        if (done) return; done = true;
        intro.classList.add('out');
        try { sessionStorage.setItem('ct-intro', '1'); } catch (e) {}
        setTimeout(() => { intro.classList.add('gone'); document.body.style.overflow = ''; }, 1100);
        setTimeout(() => intro.remove(), 1600);
      };
      const timer = setTimeout(close, 3300);
      intro.querySelector('.intro-skip').addEventListener('click', () => { clearTimeout(timer); close(); });
    } else {
      intro.remove();
    }
  }

  // Animação suave ao deslizar
  const els = document.querySelectorAll('.sec, .card, .tile, .panel, .area, .big-quote, .box');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => {
      for (const en of entries) if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
    }, { rootMargin: '0px 0px -8% 0px' });
    els.forEach(el => { if (!el.closest('.show-hero') && !el.closest('.intro')) { el.classList.add('reveal'); io.observe(el); } });
  }

  // Imagens dos cartões ligadas ao deslizar (--k vai de 0 a 1 à medida que o cartão entra no ecrã)
  const moving = [...document.querySelectorAll('.card, .panel, .area, .split .media, .gallery figure, .tile')];
  if (moving.length && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    let ticking = false;
    const update = () => {
      ticking = false;
      const vh = innerHeight;
      for (const el of moving) {
        const r = el.getBoundingClientRect();
        if (r.bottom < -100 || r.top > vh + 100) continue;
        const k = Math.min(1, Math.max(0, (vh - r.top) / (vh * 0.75)));
        el.style.setProperty('--k', k.toFixed(3));
      }
    };
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', onScroll);
    update();
  }
  // Filtros por categoria (Viagens) e pesquisa (Onde comer)
  const list = document.querySelector('[data-list]');
  if (list) {
    const items = [...list.querySelectorAll('[data-tags]')];
    const chips = [...document.querySelectorAll('.chips button')];
    const q = document.querySelector('#q');
    const sel = document.querySelector('#distrito');
    const count = document.querySelector('.count');
    let tag = 'todos';
    const norm = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
    const apply = () => {
      const text = q ? norm(q.value.trim()) : '';
      const dist = sel ? sel.value : '';
      let n = 0;
      for (const it of items) {
        const okTag = tag === 'todos' || it.dataset.tags.split(' ').includes(tag);
        const okDist = !dist || it.dataset.district === dist;
        const okText = !text || norm(it.textContent).includes(text);
        const show = okTag && okDist && okText;
        it.classList.toggle('hidden', !show);
        if (show) n++;
      }
      if (count) count.textContent = n === 1 ? '1 sugestão' : n + ' sugestões';
      const empty = document.querySelector('.empty');
      if (empty) empty.classList.toggle('hidden', n > 0);
    };
    chips.forEach(c => c.addEventListener('click', () => {
      tag = c.dataset.tag;
      chips.forEach(x => x.setAttribute('aria-pressed', String(x === c)));
      apply();
    }));
    if (q) q.addEventListener('input', apply);
    if (sel) sel.addEventListener('change', apply);
    apply();
  }

  // Formulário de contacto: envia para a tabela public.contactos na Supabase
  const form = document.querySelector('form[name=contacto]');
  if (form) {
    form.addEventListener('submit', async e => {
      e.preventDefault();
      const note = form.querySelector('.preview-note');
      const showNote = txt => { if (note) { note.textContent = txt; note.classList.remove('hidden'); } };
      const bot = form.querySelector('[name="bot-field"]');
      if (bot && bot.value.trim()) { location.href = (window.CT_PRE || '') + 'obrigado.html'; return; }
      const cfg = window.CT_CONFIG || {};
      if (!cfg.supabaseUrl || !cfg.supabaseAnonKey) {
        return showNote('O formulário ainda não está configurado. Tenta mais tarde ou envia-nos mensagem nas redes.');
      }
      const btn = form.querySelector('button[type="submit"]');
      if (btn) btn.disabled = true;
      showNote('A enviar mensagem…');
      try {
        const res = await fetch(cfg.supabaseUrl + '/rest/v1/contactos', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'apikey': cfg.supabaseAnonKey,
            'Authorization': 'Bearer ' + cfg.supabaseAnonKey,
            'Prefer': 'return=minimal'
          },
          body: JSON.stringify({
            nome: form.querySelector('#c-nome').value.trim(),
            email: form.querySelector('#c-email').value.trim(),
            assunto: form.querySelector('#c-assunto').value.trim(),
            mensagem: form.querySelector('#c-msg').value.trim(),
            consentimento: form.querySelector('#c-ok').checked
          })
        });
        if (!res.ok) throw new Error('HTTP ' + res.status);
        location.href = (window.CT_PRE || '') + 'obrigado.html';
      } catch (err) {
        if (btn) btn.disabled = false;
        showNote('Não foi possível enviar a mensagem agora. Tenta outra vez ou contacta-nos nas redes sociais.');
      }
    });
  }
}

/* Carrossel */
document.querySelectorAll('[data-carousel]').forEach(function(c){
  var t=c.querySelector('.track'),s=[].slice.call(t.children),d=[].slice.call(c.querySelectorAll('.dots button')),
      pv=c.querySelector('.prev'),nx=c.querySelector('.next'),cur=0,timer;
  function go(i){i=Math.max(0,Math.min(s.length-1,i));t.scrollTo({left:s[i].offsetLeft-t.offsetLeft-parseFloat(getComputedStyle(t).scrollPaddingLeft||0),behavior:'smooth'});}
  function mark(){var x=t.scrollLeft,b=0,bd=1e9;s.forEach(function(e,i){var dd=Math.abs(e.offsetLeft-t.offsetLeft-parseFloat(getComputedStyle(t).scrollPaddingLeft||0)-x);if(dd<bd){bd=dd;b=i;}});
    if(t.scrollLeft+t.clientWidth>=t.scrollWidth-4)b=s.length-1;cur=b;
    s.forEach(function(e,i){e.classList.toggle('on',i===b);});d.forEach(function(e,i){e.setAttribute('aria-current',i===b?'true':'false');});
    pv.disabled=b===0;nx.disabled=b===s.length-1;}
  var raf;t.addEventListener('scroll',function(){cancelAnimationFrame(raf);raf=requestAnimationFrame(mark);},{passive:true});
  pv.onclick=function(){stop();go(cur-1);};nx.onclick=function(){stop();go(cur+1);};
  d.forEach(function(e,i){e.onclick=function(){stop();go(i);};});
  t.addEventListener('keydown',function(e){if(e.key==='ArrowRight'){stop();go(cur+1);}if(e.key==='ArrowLeft'){stop();go(cur-1);}});
  function stop(){clearInterval(timer);timer=null;}
  ['pointerdown','touchstart','wheel'].forEach(function(ev){t.addEventListener(ev,stop,{passive:true});});
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches){timer=setInterval(function(){go(cur>=s.length-1?0:cur+1);},5000);}
  window.addEventListener('resize',mark);mark();
});

/* Instalar como app */
(function(){
  var btn=document.querySelector('.install'),sheet=document.querySelector('.install-sheet');
  if(!btn) return;
  var standalone=matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
  if(standalone) return;
  var deferred=null,ua=navigator.userAgent,ios=/iphone|ipad|ipod/i.test(ua)||(/macintosh/i.test(ua)&&navigator.maxTouchPoints>1);
  btn.hidden=false;
  window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();deferred=e;btn.hidden=false;});
  window.addEventListener('appinstalled',function(){btn.hidden=true;deferred=null;});
  function help(){
    var t=ios?'No Safari, toca no botão Partilhar e escolhe "Adicionar ao ecrã principal".'
      :/samsungbrowser/i.test(ua)?'No Samsung Internet, abre o menu ☰ e escolhe "Adicionar página a" e depois "Ecrã principal".'
      :'No Chrome, abre o menu ⋮ e escolhe "Instalar app" ou "Adicionar ao ecrã principal".';
    sheet.querySelector('.ins-txt').textContent=t;sheet.hidden=false;sheet.querySelector('.ins-ok').focus();
  }
  btn.addEventListener('click',function(){
    if(deferred){deferred.prompt();deferred.userChoice.then(function(r){if(r.outcome==='accepted')btn.hidden=true;deferred=null;});}
    else help();
  });
  sheet.addEventListener('click',function(e){if(e.target===sheet||e.target.classList.contains('ins-ok'))sheet.hidden=true;});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')sheet.hidden=true;});
  if('serviceWorker' in navigator&&window.isSecureContext&&window.self===window.top){
    window.addEventListener('load',function(){navigator.serviceWorker.register((window.CT_PRE||'')+'sw.js',{updateViaCache:'none'}).then(function(reg){
      // Ao voltar à app (estava em segundo plano), procura versão nova
      document.addEventListener('visibilitychange',function(){if(document.visibilityState==='visible')reg.update().catch(function(){});});
    }).catch(function(){});});
  }
})();

/* Contacto: assunto pré-escolhido pelo endereço (?assunto=Loja) */
(function(){var s=document.getElementById('c-assunto');if(!s)return;var a=new URLSearchParams(location.search).get('assunto');if(a)[].forEach.call(s.options,function(o){if(o.text===a)s.value=o.value||o.text;});})();


