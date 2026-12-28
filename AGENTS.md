# CamperTwins (`www.campertwins.pt`) — Regras do Projeto

Este repositório é o site oficial e a base operacional da **CamperTwins** (`https://www.campertwins.pt`).

## Identidade e Regras Obrigatórias
- **Quem somos:** Uma **família de quatro** que viaja de autocaravana (Hymer) a partir de **Óbidos**. Voz autêntica, prática e coerente entre canais.
- **Língua:** Sempre **Português de Portugal (`pt-PT`)**. Inglês apenas quando pedido explicitamente (SEO internacional ou legendas).
- **Aprovação obrigatória:** Nunca publicar nada (no site, GitHub, YouTube, Instagram ou Facebook) sem aprovação explícita do Délcio. Entregar sempre rascunho/proposta primeiro quando se tratar de conteúdo editorial ou alterações visuais não pedidas diretamente.
- **Dispositivo do Délcio:** Trabalha pelo telemóvel (**Samsung Galaxy Z Fold 8, Android**), sem computador. Priorizar instruções curtas, links diretos clicáveis, capturas de ecrã e automações via conectores/CLI (nunca sugerir extensões do Chrome ou fluxos que exijam PC).
- **Redes sociais:** Apenas **Instagram** (`@campertwins.pt`), **YouTube** (`@campertwinspt`) e **Facebook** — sempre por esta ordem, uma vez por página. **Sem TikTok.**
- **Âmbito do site:** Família, Viagens em família, Transformação da autocaravana (Hymer), Onde comer, Trabalhar na estrada (livros, IA para PMEs, escritório sobre rodas), Loja (livros, roupa e acessórios para autocaravanas), Contacto e Privacidade. *Fora de âmbito por agora:* aluguer/venda de autocaravanas.

## Arquitetura Atual (100% Gratuita — Sem Netlify)
- **Repositório e Alojamento:** GitHub Pages em `DelcioCorreia/campertwins` (branch `main`, raiz `/`, `.nojekyll`, `CNAME: www.campertwins.pt`).
- **Domínio:** `campertwins.pt` registado em `dominios.pt`.
- **DNS e HTTPS:** Cloudflare (`kara.ns.cloudflare.com`, `trevor.ns.cloudflare.com`, zona `848e68fed75c2b8b54c311b959166b45`, proxy ativo, SSL `Full` + `Always Use HTTPS`).
- **Backend / Auth / Contactos:** Supabase projeto `campertwins` (`ref: qyluhuenpuqtysdjbpoc`, região `eu-west-3`).
  - Login ativo em `/trabalhar-na-estrada/`: **Google OAuth** (projeto Google Cloud `campertwins-pt`) + **Email/Palavra-passe** (sem Facebook, Apple ou Instagram).
  - Formulário `/contacto/`: grava em `public.contactos` via REST com RLS (apenas `INSERT` público validado; leitura pública bloqueada).

## Regras Técnicas e Visuais
- **Design:** Minimalista, mistura Google (Material 3 compacto / Google One) com `apple.com`, **sem dark mode**, paleta clara inicial estilo Apple.
- **Início:** Animação de entrada obrigatória (1x por sessão com botão *Saltar*), foto original da Hymer no topo, fotos nos 5 cartões, botões sem cor nem animação ao tocar.
- **PWA e Cache:** Sempre que alterar JS/CSS/HTML críticos, atualizar `?v=` nos ficheiros alterados e incrementar `VERSION` em `sw.js`.
- **Links internos:** Manter caminhos relativos (`./`, `../`, `window.CT_PRE`) para compatibilidade total.

## Skills do Projeto
- Usar **`campertwins-site-ops`** para editar páginas, CSS/JS, PWA, SEO técnico, Cloudflare, GitHub Pages ou Supabase.
- Usar **`campertwins-conteudo`** para estratégia editorial, artigos de viagem, guiões YouTube, posts/carrosséis/Reels Instagram, Facebook, Canva, parcerias e calendário.
- Consultar `docs/PROJETO.md` para histórico completo de marcos e decisões.
