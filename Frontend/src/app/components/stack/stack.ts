import { Component } from '@angular/core';

import { otherTechnologies, technologyGroups } from '../../data/portfolio';
import { Icon } from '../icon/icon';

@Component({
  selector: 'app-stack',
  imports: [Icon],
  templateUrl: './stack.html',
  styleUrl: './stack.scss',
})
export class Stack {
  protected readonly groups = technologyGroups;
  protected readonly others = otherTechnologies;
}
