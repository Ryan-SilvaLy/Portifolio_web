export interface Project {
  name: string;
  summary: string;
  /** Como o trabalho foi dividido e o que coube a mim. */
  role: string;
  technologies: string;
  liveUrl?: string;
}

export interface Print {
  /** Arquivo em public/img/projetos, em 1600x757. */
  src: string;
  caption: string;
}

export interface MainProject extends Project {
  prints: Print[];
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
    name: 'ALOrganiza',
    summary: 'Monta rotas de entrega e acompanha cada ordem de serviço até a confirmação.',
    role: 'Em equipe. Desenvolvi a importação de ordens, a montagem de rotas e a API do futuro aplicativo do motorista.',
    technologies: 'React, FastAPI e PostgreSQL',
    prints: [
      { src: 'img/projetos/alorganiza/rotas.webp', caption: 'Montagem de rotas' },
      { src: 'img/projetos/alorganiza/servicos.webp', caption: 'Serviços' },
      { src: 'img/projetos/alorganiza/telemetria.webp', caption: 'Telemetria' },
      { src: 'img/projetos/alorganiza/motoristas.webp', caption: 'Cadastro de motoristas' },
    ],
  },
  {
    name: 'ALO Controle',
    summary: 'Organiza o estoque de um almoxarifado, das compras à entrega de materiais.',
    role: 'Iniciado em dupla. Desenvolvi a sugestão de reposição, o controle por lote e a saída por código de barras.',
    technologies: 'Angular, Django REST e PostgreSQL',
    prints: [
      { src: 'img/projetos/alo-controle/estoque.webp', caption: 'Estoque' },
      { src: 'img/projetos/alo-controle/movimentacoes.webp', caption: 'Movimentações' },
      { src: 'img/projetos/alo-controle/indicadores.webp', caption: 'Painel de indicadores' },
      { src: 'img/projetos/alo-controle/pedidos.webp', caption: 'Pedidos de compra' },
    ],
  },
  {
    name: 'Gestão de entregas e recibos',
    summary: 'Reúne clientes, rotas, contas a pagar e recibos em PDF.',
    role: 'Em dupla. Desenvolvi a exclusão de serviços em lote.',
    technologies: 'Angular e Laravel',
    prints: [
      { src: 'img/projetos/entregas-recibos/clientes.webp', caption: 'Clientes' },
      { src: 'img/projetos/entregas-recibos/recibo.webp', caption: 'Geração de recibo' },
      { src: 'img/projetos/entregas-recibos/perfil.webp', caption: 'Perfil do usuário' },
    ],
  },
];

export const otherProjects: Project[] = [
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
