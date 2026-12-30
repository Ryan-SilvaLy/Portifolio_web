export interface Print {
  /** Arquivo em public/img/projetos, em 1600x757. */
  src: string;
  caption: string;
}

export interface Project {
  name: string;
  summary: string;
  /** Como o trabalho foi dividido e o que coube a mim. */
  role: string;
  languages: string[];
  prints: Print[];
  liveUrl?: string;
}

export interface Technology {
  name: string;
  /** Arquivo em public/tech, copiado do pacote devicon. */
  logo?: string;
}

export interface Course {
  name: string;
  /** Arquivo em public/img/badges. */
  badge: string;
  /** Página pública do badge no Credly. */
  url: string;
}

export const contact = {
  email: 'ryan.ly777skrr@gmail.com',
  whatsapp: 'https://wa.me/5521970791997',
  github: 'https://github.com/Ryan-SilvaLy',
  linkedin: 'https://www.linkedin.com/in/ryan-silva-ly/',
  certifications: 'https://www.linkedin.com/in/ryan-silva-ly/details/certifications/',
  instagram: 'https://www.instagram.com/r.silvaa_ly/',
} as const;

export const projects: Project[] = [
  {
    name: 'ALOrganiza',
    summary: 'Monta rotas de entrega e acompanha cada ordem de serviço até a confirmação.',
    role: 'Em equipe. Desenvolvi a importação de ordens, a montagem de rotas e a API do futuro aplicativo do motorista.',
    languages: ['TypeScript', 'Python', 'React', 'FastAPI', 'PostgreSQL'],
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
    languages: ['TypeScript', 'Python', 'Angular', 'Django REST', 'PostgreSQL'],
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
    languages: ['TypeScript', 'PHP', 'Angular', 'Laravel'],
    prints: [
      { src: 'img/projetos/entregas-recibos/clientes.webp', caption: 'Clientes' },
      { src: 'img/projetos/entregas-recibos/recibo.webp', caption: 'Geração de recibo' },
      { src: 'img/projetos/entregas-recibos/perfil.webp', caption: 'Perfil do usuário' },
    ],
  },
  {
    name: 'Site para transportadora',
    summary: 'Modelo de site com pedido de orçamento e mapa da área atendida.',
    role: 'Projeto próprio.',
    languages: ['JavaScript', 'HTML', 'CSS', 'Leaflet'],
    prints: [
      { src: 'img/projetos/transportadora/inicio.webp', caption: 'Página inicial' },
      { src: 'img/projetos/transportadora/orcamento.webp', caption: 'Pedido de orçamento' },
      { src: 'img/projetos/transportadora/servicos.webp', caption: 'Serviços' },
      { src: 'img/projetos/transportadora/mapa.webp', caption: 'Mapa de cobertura' },
    ],
    liveUrl: 'https://transporte-view.vercel.app',
  },
];

/** Badges de conclusão de curso. Não são a certificação oficial da AWS. */
export const awsCourses: Course[] = [
  {
    name: 'Cloud Foundations',
    badge: 'img/badges/cloud-foundations.webp',
    url: 'https://www.credly.com/badges/98880d17-ce9f-4268-a856-5bf08e6ffffb',
  },
  {
    name: 'Cloud Architecting',
    badge: 'img/badges/cloud-architecting.webp',
    url: 'https://www.credly.com/badges/b91d704b-ec79-4119-b2f1-1125b698c6b8',
  },
  {
    name: 'Cloud Developing',
    badge: 'img/badges/cloud-developing.webp',
    url: 'https://www.credly.com/badges/0df60273-ed77-4e99-9c6d-5523e11920ad',
  },
  {
    name: 'Cloud Security Foundations',
    badge: 'img/badges/cloud-security-foundations.webp',
    url: 'https://www.credly.com/badges/bb53600e-ff1f-4778-801c-e7d065df9649',
  },
  {
    name: 'Generative AI Foundations',
    badge: 'img/badges/generative-ai-foundations.webp',
    url: 'https://www.credly.com/badges/fed9d636-7680-4d2a-8807-c00d1b468581',
  },
];

export const technologies: Technology[] = [
  { name: 'TypeScript', logo: 'typescript' },
  { name: 'JavaScript', logo: 'javascript' },
  { name: 'Python', logo: 'python' },
  { name: 'Angular', logo: 'angular' },
  { name: 'React', logo: 'react' },
  { name: 'Django REST', logo: 'djangorest' },
  { name: 'FastAPI', logo: 'fastapi' },
  { name: 'Tailwind CSS', logo: 'tailwindcss' },
  { name: 'PostgreSQL', logo: 'postgresql' },
  { name: 'Git', logo: 'git' },
  { name: 'Claude (IA)' },
];
