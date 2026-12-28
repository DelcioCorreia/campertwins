# CamperTwins — Memória e Guia do Projeto

> Última atualização: 2026-12-27  
> Língua obrigatória: **Português de Portugal (pt-PT)** (inglês apenas quando pedido para SEO internacional ou legendas).

---

## 1. Objetivo e Identidade

Coordenar, estruturar e alimentar todo o ecossistema **CamperTwins**:
- **Site:** `www.campertwins.pt` (peça principal de conteúdo)
- **Redes sociais (por esta ordem, uma vez por página, sem TikTok):**
  1. Instagram: `@campertwins.pt`
  2. YouTube: `@campertwinspt`
  3. Facebook: página CamperTwins
- **Quem somos:** Uma **família de quatro** que viaja de autocaravana a partir de Óbidos (voz autêntica, prática e coerente entre canais).
- **Foco do site:** Apresentar a família e o projeto em 5 grandes áreas:
  1. A nossa família
  2. Viagens em família
  3. Transformação da autocaravana (Hymer)
  4. Onde comer
  5. Trabalhar na estrada (livros, desenvolvimento de IA para PMEs, etc.)
  - Mais **Loja** no menu principal (livros, roupa e acessórios para autocaravanas).
  - *Fora de âmbito por agora:* aluguer/venda de autocaravanas.

---

## 2. Regras Editoriais e Fluxo de Trabalho

- **Aprovação obrigatória:** Nada é publicado em nenhum canal sem aprovação explícita do Délcio. Entregar sempre um rascunho primeiro.
- **Reaproveitamento de conteúdo:** Cada viagem gera:
  - 1 artigo principal no site
  - 1 vídeo no YouTube
  - 3 a 5 publicações e stories nas redes sociais
- **Controlo de peças:** Cada peça deve indicar **canal**, **formato**, **data proposta** e **estado** (`ideia`, `rascunho`, `aprovado`, `publicado`).
- **Verificação factual:** Informações práticas (preços, regras de pernoita, horários) têm de ser verificadas na web antes de publicar.
- **Dispositivo de trabalho:** O Délcio trabalha exclusivamente pelo telemóvel (**Samsung Galaxy Z Fold 8, Android**), sem computador. Priorizar fluxos móveis, links públicos, capturas de ecrã e integrações diretas.

### Tópicos e níveis de esforço
1. **Estratégia e calendário editorial** *(alto)*: plano mensal, temas, sazonalidade, metas por canal.
2. **Site / blog** *(alto)*: artigos de viagem, roteiros, guias de áreas de serviço e parques, SEO on-page, categorias e links internos.
3. **YouTube** *(alto)*: ideias, guiões, títulos, descrições SEO, capítulos, miniaturas, Shorts.
4. **Instagram** *(médio)*: legendas, carrosséis, Reels, hashtags, stories, calendário.
5. **Facebook** *(baixo)*: adaptação de conteúdos do site/Instagram e publicações para grupos de autocaravanismo.
6. **Identidade e marca** *(médio)*: tom de voz, paleta, templates Canva, bio e textos fixos.
7. **Análise e crescimento** *(médio)*: revisão mensal de desempenho e próximos passos.
8. **Parcerias e monetização** *(baixo, quando surgir)*: propostas a marcas, media kit, afiliados.

---

## 3. Decisões de Design e Experiência

- **Estilo visual:** Mistura minimalista entre Google (Google One / Material 3 compacto) e `apple.com`.
- **Paleta:** Cores iniciais estilo `apple.com` (sem dark mode; a experiência cinza/azul-marinho/laranja de 2026-12-21 foi revertida a pedido do Délcio).
- **Ecrã de entrada:** Animação de entrada obrigatória (1x por sessão, com botão *Saltar*).
- **Página inicial:** Fotos nos 5 cartões e foto original da Hymer no topo; botões sem cor nem animação ao tocar.
- **Responsividade:** Telemóvel, dobrável (Z Fold), tablet e computador (`data-device` dinâmico em `assets/js/site.js`).
- **PWA:** `manifest.webmanifest` + `sw.js` + `offline.html` + botão *Instalar app*.

---

## 4. Arquitetura Técnica e Pendências

- **Repositório:** `DelcioCorreia/campertwins` (GitHub, branch `main`).
- **Domínio:** `campertwins.pt` registado em `dominios.pt`, com DNS gerido na **Cloudflare** (`kara.ns.cloudflare.com`, `trevor.ns.cloudflare.com`, zona `848e68fed75c2b8b54c311b959166b45`).
- **Alojamento:** **GitHub Pages** (`CNAME: www.campertwins.pt`).
- **Supabase:** Projeto `campertwins` (`ref: qyluhuenpuqtysdjbpoc`, região `eu-west-3`, plano gratuito).
  - `assets/js/config.js` ligado com URL e chave pública (`sb_publishable_...`).
  - Tabela `public.contactos` criada com RLS (apenas `INSERT` público validado; `SELECT`/`UPDATE`/`DELETE` bloqueados a `anon` e `authenticated`).
- **Pendências conhecidas:**
  1. **Auth OAuth (Google) na Supabase:** Login por email + palavra-passe já funciona; decidiu-se manter apenas **Google** (+ email/password), sem Facebook/Apple/Instagram. Falta configurar o Client ID/Secret do projeto Google Cloud `campertwins-pt` em **Authentication → Providers → Google** na Supabase e adicionar `https://www.campertwins.pt/trabalhar-na-estrada/` às Redirect URLs.
  2. **Desligar Netlify:** Assim que o GitHub Pages emitir o certificado HTTPS, ativar `Enforce HTTPS` e remover o site na Netlify.

---

## 5. Histórico de Marcos

- **2026-12-20:** Definição das instruções do projeto, reestruturação visual (Material 3 + Apple) e publicação inicial do novo site em `www.campertwins.pt` (Netlify + PWA).
- **2026-12-21:** Upgrade da Netlify para plano Personal; teste e reversão de paleta de cores; último deploy direto na Netlify (`6b288563b500333f7dc94350`).
- **2026-12-27:** Recuperação completa dos 68 ficheiros de produção, criação do repositório `DelcioCorreia/campertwins` e ativação do GitHub Pages.
- **2026-12-28:** Criação da zona DNS na Cloudflare, alteração dos nameservers em `dominios.pt`, criação do projeto Supabase `campertwins` (`eu-west-3`) e ligação do login + formulário de contacto à Supabase.
