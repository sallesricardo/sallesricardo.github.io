export interface Project {
  title: string;
  tags: string;
  image?: string;
  description: string;
  github?: string;
  demo?: string;
}

// O primeiro projeto aparece em destaque. Troque pelos seus.
export const projects: Project[] = [
  {
    title: 'Toca SonicAura',
    description: 'Aplicação web para gerenciar e ouvir músicas armazenadas em um diretório local, com streaming de áudio nativo, edição de metadados, extração de capas, detecção de duplicatas, organização automática de arquivos e lixeira intermediária segura.',
    tags: 'FastAPI · Next.js',
    image: 'projects/toca-sonicaura.png',
    github: 'https://github.com/sallesricardo/toca-sonicaura',
  }, {
    title: 'LeadFlow',
    description: 'LeadFlow é um CRM SaaS para gerenciamento de leads e oportunidades de venda. O projeto foi desenvolvido como uma aplicação full-stack, com foco em uma arquitetura simples, organizada e preparada para evoluir para funcionalidades de automação, integrações e operação multiusuário.',
    tags: 'FastAPI · Next.js',
    image: 'projects/leadflow.png',
    github: 'https://github.com/sallesricardo/leadflow',
    demo: 'https://leadflow.unvarying.duckdns.org',
  }, {
    title: 'PhotoBooking',
    description: 'Projeto demonstrativo de uma plataforma web para fotógrafos apresentarem seus ensaios, pacotes e conduzirem clientes até o agendamento via WhatsApp.',
    tags: 'FastAPI · Next.js',
    image: 'projects/photobooking.png',
    github: 'https://github.com/sallesricardo/photobooking',
    demo: 'https://photobooking-web.onrender.com/',
  }, {
    title: 'Cafe Menu [Em progresso]',
    description: 'Cardápio digital para cafeterias. FastAPI + Next.js 16 + PostgreSQL com RLS por tenant.',
    tags: 'FastAPI · Next.js',
    github: 'https://github.com/sallesricardo/cafe-menu',
  },
];
