import { Component } from '@angular/core';

import { projects } from '../../data/portfolio';
import { ArtBills } from '../art/art-bills';
import { ArtCoverage } from '../art/art-coverage';
import { ArtPanel } from '../art/art-panel';
import { ArtRoute } from '../art/art-route';
import { ArtStock } from '../art/art-stock';
import { Icon } from '../icon/icon';

@Component({
  selector: 'app-projects',
  imports: [ArtBills, ArtCoverage, ArtPanel, ArtRoute, ArtStock, Icon],
  templateUrl: './projects.html',
  styleUrl: './projects.scss',
})
export class Projects {
  protected readonly projects = projects;
}
