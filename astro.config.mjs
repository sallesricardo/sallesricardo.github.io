// @ts-check
import { defineConfig } from 'astro/config';

// Ajuste estes dois valores para o seu GitHub Pages:
//
// 1) Repositório chamado "seu-usuario.github.io" (site na raiz do domínio):
//      site: 'https://seu-usuario.github.io'
//      e REMOVA a linha "base".
//
// 2) Qualquer outro nome de repositório (ex.: "portfolio"):
//      site: 'https://seu-usuario.github.io'
//      base: '/portfolio'
export default defineConfig({
  site: 'https://SEU-USUARIO.github.io',
  base: '/NOME-DO-REPOSITORIO',
});
