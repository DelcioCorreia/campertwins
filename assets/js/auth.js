{
  const $ = id => document.getElementById(id);
  const cfg = window.CT_CONFIG || {};
  const msg = (text, kind) => {
    const m = $('auth-msg');
    m.textContent = text;
    m.className = kind === 'ok' ? 'ok' : 'note';
  };
  const ready = cfg.supabaseUrl && cfg.supabaseAnonKey && window.supabase;
  const sb = ready ? window.supabase.createClient(cfg.supabaseUrl, cfg.supabaseAnonKey) : null;
  let mode = 'entrar';
  // Mensagens genéricas: não mostramos o texto de erro do servidor (pode revelar se um email existe).
  const tooMany = e => e && (e.status === 429 || /rate_limit/.test(e.code || '')) ? 'Demasiadas tentativas. Espera uns minutos e tenta outra vez.' : '';

  const show = session => {
    $('auth-box').classList.toggle('hidden', !!session);
    $('area').classList.toggle('hidden', !session);
    if (session) $('who').textContent = session.user.email || 'a tua conta';
  };

  if (!sb) {
    msg('O login ainda não está ativo nesta pré-visualização. Fica ligado quando o projeto Supabase for criado.');
  } else {
    sb.auth.getSession().then(({ data }) => show(data.session));
    sb.auth.onAuthStateChange((_e, session) => show(session));
  }

  const back = location.origin + location.pathname;
  for (const p of ['google']) {
    const btn = $('btn-' + p);
    if (!btn) continue;
    btn.addEventListener('click', async () => {
      if (!sb) return msg('O login ainda não está ativo nesta pré-visualização.');
      const { error } = await sb.auth.signInWithOAuth({ provider: p, options: { redirectTo: back } });
      if (error) msg(tooMany(error) || 'Não foi possível entrar. Tenta outra vez.');
    });
  }

  $('toggle').addEventListener('click', () => {
    mode = mode === 'entrar' ? 'criar' : 'entrar';
    $('auth-title').textContent = mode === 'entrar' ? 'Entrar' : 'Criar conta';
    $('submit').textContent = mode === 'entrar' ? 'Entrar' : 'Criar conta';
    $('toggle').textContent = mode === 'entrar' ? 'Criar conta' : 'Já tenho conta';
    $('pw').autocomplete = mode === 'entrar' ? 'current-password' : 'new-password';
    $('pw').minLength = mode === 'entrar' ? 8 : 10;
  });

  $('email-form').addEventListener('submit', async e => {
    e.preventDefault();
    if (!sb) return msg('O login ainda não está ativo nesta pré-visualização.');
    const email = $('em').value.trim(), password = $('pw').value;
    if (mode === 'criar') {
      const { error } = await sb.auth.signUp({ email, password, options: { emailRedirectTo: back } });
      if (error) return msg(error.code === 'weak_password'
        ? 'Palavra-passe fraca: usa pelo menos 10 caracteres, com letras e números, e evita palavras comuns.'
        : tooMany(error) || 'Não foi possível criar a conta. Verifica os dados e tenta outra vez.');
      msg('Conta criada. Confirma o teu email através da mensagem que te enviámos.', 'ok');
    } else {
      const { error } = await sb.auth.signInWithPassword({ email, password });
      if (error) msg(tooMany(error) || 'Email ou palavra-passe incorretos.');
    }
  });

  $('forgot').addEventListener('click', async () => {
    if (!sb) return msg('O login ainda não está ativo nesta pré-visualização.');
    const email = $('em').value.trim();
    if (!email) return msg('Escreve o teu email e carrega outra vez em "Esqueci-me da palavra-passe".');
    const { error } = await sb.auth.resetPasswordForEmail(email, { redirectTo: back });
    // A mesma resposta exista ou não a conta, para não revelar que emails estão registados.
    msg(tooMany(error) || 'Se existir uma conta com este email, vais receber uma mensagem para definires uma nova palavra-passe.', tooMany(error) ? '' : 'ok');
  });

  // scope 'global': termina a sessão em todos os dispositivos e invalida os tokens de renovação no servidor.
  $('logout').addEventListener('click', () => sb && sb.auth.signOut({ scope: 'global' }));
}
