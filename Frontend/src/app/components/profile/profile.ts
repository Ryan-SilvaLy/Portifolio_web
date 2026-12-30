import { Component } from '@angular/core';

import { awsCourses, contact, technologies } from '../../data/portfolio';
import { Icon } from '../icon/icon';
import { Projects } from '../projects/projects';

@Component({
  selector: 'app-profile',
  imports: [Icon, Projects],
  templateUrl: './profile.html',
  styleUrl: './profile.scss',
})
export class Profile {
  protected readonly contact = contact;
  protected readonly technologies = technologies;
  protected readonly awsCourses = awsCourses;
  protected readonly currentYear = new Date().getFullYear();
}
