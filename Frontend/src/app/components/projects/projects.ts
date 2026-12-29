import { Component } from '@angular/core';

import { mainProjects, otherProjects } from '../../data/portfolio';
import { ArtRoute } from '../art/art-route';
import { ArtStock } from '../art/art-stock';
import { Icon } from '../icon/icon';

@Component({
  selector: 'app-projects',
  imports: [ArtRoute, ArtStock, Icon],
  templateUrl: './projects.html',
  styleUrl: './projects.scss',
})
export class Projects {
  protected readonly mainProjects = mainProjects;
  protected readonly otherProjects = otherProjects;
}
