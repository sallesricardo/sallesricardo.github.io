// Monta caminhos respeitando o "base" do astro.config.mjs (necessário no GitHub Pages).
export function withBase(path = ''): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}/${path.replace(/^\//, '')}`;
}
