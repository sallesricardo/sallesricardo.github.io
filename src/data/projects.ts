export interface Project {
  title: string;
  /** Texto curto com a stack, ex.: "Python · API REST" */
  tags: string;
  /** Caminho dentro de public/, ex.: "projects/meu-projeto.png" */
  image?: string;
  /** Link do projeto (site no ar ou repositório). Torna o cartão clicável. */
  href?: string;
}

// O primeiro projeto aparece em destaque. Troque pelos seus.
export const projects: Project[] = [
  { title: 'Nome do projeto', tags: 'Python · API REST' },
  { title: 'Nome do projeto', tags: 'React.js · Node.js' },
  { title: 'Nome do projeto', tags: 'Full Stack' },
  { title: 'Nome do projeto', tags: 'Python · Automação' },
];
