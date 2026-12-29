import { Component } from '@angular/core';

import { mainProjects, otherProjects } from '../../data/portfolio';
import { Carousel } from '../carousel/carousel';
import { Icon } from '../icon/icon';

@Component({
  selector: 'app-projects',
  imports: [Carousel, Icon],
  templateUrl: './projects.html',
  styleUrl: './projects.scss',
})
export class Projects {
  protected readonly mainProjects = mainProjects;
  protected readonly otherProjects = otherProjects;
}
