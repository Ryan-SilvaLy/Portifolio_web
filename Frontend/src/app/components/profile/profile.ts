import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

interface Project {
  name: string;
  category: string;
  description: string;
  technologies: string[];
  repository: string;
  liveUrl?: string;
  image?: string;
  imageAlt?: string;
  icon: string;
}

interface TechnologyGroup {
  name: string;
  technologies: string[];
  icon: string;
}

@Component({
  selector: 'app-profile',
  imports: [CommonModule],
  templateUrl: './profile.html',
  styleUrl: './profile.scss',
})
export class Profile {
  readonly currentYear = new Date().getFullYear();

  readonly projects: Project[] = [
    {
      name: 'ALO Controle',
      category: 'Gestão de estoque',
      description:
        'Sistema de almoxarifado com controle de estoque, movimentações, pedidos, compras e relatórios operacionais e financeiros.',
      technologies: ['Angular', 'TypeScript', 'Django REST'],
      repository: 'https://github.com/Ryan-SilvaLy/alo_controle',
      liveUrl: 'https://alo-controle.vercel.app',
      image: '/img/alo_controle/dashboard.png',
      imageAlt: 'Dashboard do sistema ALO Controle',
      icon: 'bi-box-seam',
    },
    {
      name: 'Startboy Transporte',
      category: 'Solução para transporte',
      description:
        'Projeto web do Startboy voltado ao segmento de transporte, com código organizado em TypeScript, PHP e Blade.',
      technologies: ['TypeScript', 'PHP', 'Blade'],
      repository: 'https://github.com/Ryan-SilvaLy/StartboyTransporte_LC',
      image: '/img/startboy/painel.png',
      imageAlt: 'Painel do sistema Startboy',
      icon: 'bi-truck',
    },
    {
      name: 'Startboy Express',
      category: 'Aplicação web',
      description:
        'Repositório público do Startboy Express, desenvolvido com TypeScript, PHP e Blade.',
      technologies: ['TypeScript', 'PHP', 'Blade'],
      repository: 'https://github.com/Ryan-SilvaLy/startboyexpress_LC',
      icon: 'bi-send',
    },
  ];

  readonly technologyGroups: TechnologyGroup[] = [
    {
      name: 'Frontend',
      technologies: ['Angular', 'TypeScript', 'HTML', 'SCSS'],
      icon: 'bi-window',
    },
    {
      name: 'Backend',
      technologies: ['Python', 'Django REST', 'PHP', 'Blade'],
      icon: 'bi-hdd-network',
    },
    {
      name: 'Ferramentas',
      technologies: ['Git', 'GitHub', 'Docker'],
      icon: 'bi-tools',
    },
  ];
}
