export interface Project {
  name: string;
  summary: string;
  /** Como o trabalho foi dividido e o que coube a mim. */
  role: string;
  technologies: string;
  liveUrl?: string;
}

export interface MainProject extends Project {
  art: 'route' | 'stock';
}

export interface Technology {
  name: string;
  /** Arquivo em public/tech, copiado do pacote devicon. */
  logo?: string;
}

export const contact = {
  email: 'ryan.ly777skrr@gmail.com',
  whatsapp: 'https://wa.me/5521970791997',
  github: 'https://github.com/Ryan-SilvaLy',
  linkedin: 'https://www.linkedin.com/in/ryan-silva-ly/',
  certifications: 'https://www.linkedin.com/in/ryan-silva-ly/details/certifications/',
  instagram: 'https://www.instagram.com/r.silvaa_ly/',
} as const;

export const mainProjects: MainProject[] = [
  {
    name: 'Roteirização de entregas',
    summary: 'Acompanha cada ordem de serviço, da importação à confirmação da entrega.',
    role: 'Em equipe. Desenvolvi a importação de ordens, a montagem de rotas e a API do futuro aplicativo do motorista.',
    technologies: 'React, FastAPI e PostgreSQL',
    art: 'route',
  },
  {
    name: 'ALO Controle',
    summary: 'Organiza o estoque de um almoxarifado, das compras à entrega de materiais.',
    role: 'Iniciado em dupla. Desenvolvi a sugestão de reposição, o controle por lote e a saída por código de barras.',
    technologies: 'Angular, Django REST e PostgreSQL',
    art: 'stock',
  },
];

export const otherProjects: Project[] = [
  {
    name: 'Gestão de entregas e recibos',
    summary: 'Clientes, rotas, contas a pagar e recibos em PDF.',
    role: 'Em dupla. Desenvolvi a exclusão de serviços em lote.',
    technologies: 'Angular e Laravel',
  },
  {
    name: 'Painéis de almoxarifado',
    summary: 'Consumo e gasto por setor, lidos direto da planilha.',
    role: 'Projeto próprio.',
    technologies: 'JavaScript e Chart.js',
  },
  {
    name: 'Site para transportadora',
    summary: 'Modelo com pedido de orçamento e mapa da área atendida.',
    role: 'Projeto próprio.',
    technologies: 'JavaScript e Leaflet',
    liveUrl: 'https://transporte-view.vercel.app',
  },
];

export const technologies: Technology[] = [
  { name: 'Angular', logo: 'angular' },
  { name: 'React', logo: 'react' },
  { name: 'TypeScript', logo: 'typescript' },
  { name: 'Tailwind CSS', logo: 'tailwindcss' },
  { name: 'Python', logo: 'python' },
  { name: 'Django REST', logo: 'djangorest' },
  { name: 'FastAPI', logo: 'fastapi' },
  { name: 'PostgreSQL', logo: 'postgresql' },
  { name: 'Git', logo: 'git' },
  { name: 'Claude (IA)' },
];
