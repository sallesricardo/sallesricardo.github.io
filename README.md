# Portfólio · Astro

Site estático feito com [Astro](https://astro.build), pronto para o GitHub Pages.

## Rodar localmente

Requer Node.js 18.20.8 ou superior (recomendado: 22).

```bash
npm install
npm run dev
```

O site abre em `http://localhost:4321/NOME-DO-REPOSITORIO/` (o caminho segue o valor de `base`).

## O que editar

| Arquivo | Para quê |
| --- | --- |
| `src/data/site.ts` | Nome, e-mail, GitHub, LinkedIn, texto "Sobre" e stack |
| `src/data/projects.ts` | Seus projetos (o primeiro aparece em destaque) |
| `public/projects/` | Capturas de tela dos projetos (use `image: 'projects/arquivo.png'`) |
| `src/styles/global.css` | Cores e tipografia (variáveis no topo, `--accent` muda o destaque) |
| `astro.config.mjs` | `site` e `base` do GitHub Pages |

## Publicar no GitHub Pages

1. Crie um repositório no GitHub e envie este projeto para a branch `main`.
2. Em `astro.config.mjs`, ajuste:
   - **Repositório `seu-usuario.github.io`:** `site: 'https://seu-usuario.github.io'` e apague a linha `base`.
   - **Outro nome (ex.: `portfolio`):** `site: 'https://seu-usuario.github.io'` e `base: '/portfolio'`.
3. No GitHub, vá em **Settings → Pages** e escolha **Source: GitHub Actions**.
4. Faça um push na `main`. O workflow em `.github/workflows/deploy.yml` compila e publica sozinho.

O endereço final será `https://seu-usuario.github.io/portfolio/` (ou a raiz, no caso do repositório `seu-usuario.github.io`).

## Domínio próprio (depois)

Quando quiser migrar de plataforma ou usar um domínio seu, remova `base` do `astro.config.mjs`, aponte o domínio em **Settings → Pages → Custom domain** (ou na plataforma nova) e atualize `site`. O projeto também roda sem mudanças em Vercel, Netlify e Cloudflare Pages.
