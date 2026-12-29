export type ProjectArt = 'route' | 'stock' | 'bills' | 'panel' | 'coverage';

export interface Project {
  name: string;
  summary: string;
  /** Como o trabalho foi dividido. */
  team: string;
  teamIcon: 'people' | 'person';
  /** Só o que foi feito por mim. */
  contributions: string[];
  technologies: string[];
  art: ProjectArt;
  liveUrl?: string;
  note?: string;
}

export interface JourneyStop {
  period: string;
  title: string;
  description: string;
}

export interface Technology {
  name: string;
  usedIn: string;
  /** Arquivo em public/tech, copiado do pacote devicon. */
  logo?: string;
}

export interface TechnologyGroup {
  name: string;
  technologies: Technology[];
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
    name: 'Sistema de roteirização e entregas',
    summary:
      'Sistema web interno que acompanha cada ordem de serviço, da importação do arquivo até a confirmação da entrega.',
    team: 'Em equipe. Um colega criou o projeto e eu entrei na segunda fase, em dezembro de 2026.',
    teamIcon: 'people',
    contributions: [
      'Importação de ordens de serviço por Excel e PDF, com reconhecimento de texto (OCR) no navegador quando o PDF é uma imagem.',
      'Montagem de rotas por proximidade, com ordem, distância e tempo calculados pelo Google Maps.',
      'Edição da rota e registro do resultado de cada serviço, com o motivo quando a entrega volta.',
      'API para o futuro aplicativo do motorista.',
      'Nova versão da página de indicadores e dos níveis de acesso, que já existiam.',
      'Testes automáticos do backend, que o projeto ainda não tinha.',
    ],
    technologies: ['React', 'TypeScript', 'FastAPI', 'Python', 'PostgreSQL', 'Google Maps'],
    art: 'route',
    note: 'Código privado',
  },
  {
    name: 'ALO Controle',
    summary:
      'Controle de almoxarifado criado porque o sistema de gestão (ERP) não atendia à rotina do estoque. Cuida de entradas, saídas, pedidos de compra e entrega de equipamentos de proteção (EPI).',
    team: 'Começou como um projeto em dupla e eu continuei o desenvolvimento.',
    teamIcon: 'people',
    contributions: [
      'Sugestão de reposição calculada pelo consumo de cada item.',
      'Controle de EPI por lote e certificado de aprovação: o lote mais antigo sai primeiro.',
      'Saída por leitura de código de barras, com etiquetas em PDF.',
      'Testes automáticos do backend para as regras de reposição e de lotes.',
    ],
    technologies: ['Angular', 'TypeScript', 'Django REST', 'PostgreSQL', 'Tailwind CSS'],
    art: 'stock',
  },
  {
    name: 'Gestão de entregas e recibos',
    summary:
      'Duas versões de um sistema para empresas de entrega e transporte, com clientes, rotas, contas a pagar e recibos em PDF.',
    team: 'Feito em dupla.',
    teamIcon: 'people',
    contributions: [
      'Na versão de transporte, exclusão em lote nas contas a pagar: a pessoa seleciona vários serviços, confirma uma única vez e a lista é atualizada.',
    ],
    technologies: ['Angular', 'TypeScript', 'Laravel', 'PostgreSQL', 'Tailwind CSS'],
    art: 'bills',
  },
  {
    name: 'Painéis de almoxarifado',
    summary:
      'Painéis que abrem a planilha de Excel no próprio navegador e mostram para onde o material está indo.',
    team: 'Projeto próprio.',
    teamIcon: 'person',
    contributions: [
      'Consumo e gasto por setor, cruzando pedidos com o cadastro de estoque.',
      'Projeção de consumo por material, com destaque para os de uso irregular.',
    ],
    technologies: ['JavaScript', 'HTML', 'CSS', 'Chart.js', 'SheetJS'],
    art: 'panel',
  },
  {
    name: 'Site modelo para transportadora',
    summary:
      'Página única para uma transportadora fictícia, com pedido de orçamento e mapa da área atendida.',
    team: 'Projeto próprio.',
    teamIcon: 'person',
    contributions: [
      'Formulário de orçamento que monta a mensagem para WhatsApp ou e-mail.',
      'Mapa de cobertura do Rio de Janeiro, com raio, cor e prazo por região.',
    ],
    technologies: ['HTML', 'CSS', 'JavaScript', 'Leaflet'],
    art: 'coverage',
    liveUrl: 'https://transporte-view.vercel.app',
  },
];

export const journey: JourneyStop[] = [
  {
    period: 'Set. a nov. de 2024',
    title: 'Primeiro site em equipe, na faculdade',
    description:
      'HTML, CSS, JavaScript e Bootstrap. Cuidei do visual das telas de contato e login e da adaptação para celular.',
  },
  {
    period: 'Dez. de 2024 a fev. de 2025',
    title: 'Primeiro sistema de estoque',
    description:
      'Django, em dupla. Fiz as telas de fornecedores, com listagem, filtros, detalhes e edição.',
  },
  {
    period: 'Abr. a ago. de 2026',
    title: 'ALO Controle',
    description:
      'Continuação do sistema de estoque, agora em Angular e Django REST, com sugestão de reposição e saída por código de barras.',
  },
  {
    period: 'Maio de 2026',
    title: 'Gestão de entregas e recibos',
    description: 'Exclusão em lote nas contas a pagar de um sistema em Angular e Laravel.',
  },
  {
    period: 'Set. de 2026',
    title: 'Painéis e site para transportadora',
    description: 'JavaScript sem framework: leitura de Excel no navegador, gráficos e mapas.',
  },
  {
    period: 'Dez. de 2026',
    title: 'Sistema de roteirização e entregas',
    description: 'Entrada em um projeto de equipe com React, FastAPI e PostgreSQL.',
  },
];

export const technologyGroups: TechnologyGroup[] = [
  {
    name: 'Interface',
    technologies: [
      { name: 'Angular', usedIn: 'ALO Controle, gestão de recibos e este site', logo: 'angular' },
      { name: 'React', usedIn: 'Roteirização e entregas', logo: 'react' },
      { name: 'TypeScript', usedIn: 'Projetos em Angular e React', logo: 'typescript' },
      { name: 'JavaScript', usedIn: 'Painéis e site modelo', logo: 'javascript' },
      { name: 'Tailwind CSS', usedIn: 'ALO Controle e gestão de recibos', logo: 'tailwindcss' },
    ],
  },
  {
    name: 'API e dados',
    technologies: [
      { name: 'Django REST', usedIn: 'ALO Controle', logo: 'djangorest' },
      { name: 'FastAPI', usedIn: 'Roteirização e entregas', logo: 'fastapi' },
      { name: 'Python', usedIn: 'ALO Controle e roteirização', logo: 'python' },
      { name: 'PostgreSQL', usedIn: 'ALO Controle e roteirização', logo: 'postgresql' },
    ],
  },
  {
    name: 'Ferramentas',
    technologies: [
      { name: 'Git', usedIn: 'Todos os projetos', logo: 'git' },
      { name: 'GitHub Actions', usedIn: 'Testes da roteirização', logo: 'githubactions' },
      { name: 'Pytest', usedIn: 'Testes da roteirização', logo: 'pytest' },
      { name: 'Claude (IA)', usedIn: 'Apoio no desenvolvimento da roteirização e deste site' },
    ],
  },
];

export const otherTechnologies = 'Node.js, Express, MongoDB, MySQL, Firebase e Docker';
