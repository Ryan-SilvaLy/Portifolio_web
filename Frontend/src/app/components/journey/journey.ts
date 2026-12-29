import { Component } from '@angular/core';

import { journey } from '../../data/portfolio';

@Component({
  selector: 'app-journey',
  templateUrl: './journey.html',
  styleUrl: './journey.scss',
})
export class Journey {
  protected readonly stops = journey;
}
