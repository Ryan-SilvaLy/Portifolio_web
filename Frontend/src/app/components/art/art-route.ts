import { Component } from '@angular/core';

@Component({
  selector: 'app-art-route',
  host: {
    class: 'art',
    role: 'img',
    'aria-label': 'Ilustração de uma rota de entregas no mapa, com quatro paradas',
  },
  template: `
    <svg viewBox="0 0 520 250" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <g class="streets">
        <path d="M-10 62 540 30M-10 142 540 118M-10 222 540 206" />
        <path
          d="M20-10 44 260M118-10 140 260M208-10 218 260M312-10 308 260M402-10 390 260M492-10 474 260"
        />
        <path d="M-10 190 180-10M270 260 530 60" />
      </g>
      <path class="trail" d="M112 218 131 136 214 132 211 49 311 43 310 128 394 124 399 60" />
      <circle class="base" cx="112" cy="218" r="9" />
      @for (stop of stops; track stop.number) {
        <circle [class]="'stop ' + stop.state" [attr.cx]="stop.x" [attr.cy]="stop.y" r="17" />
        <text [attr.x]="stop.x" [attr.y]="stop.y + 6">{{ stop.number }}</text>
      }
    </svg>
  `,
  styles: `
    :host {
      background: var(--surface-2);
    }

    svg {
      display: block;
      width: 100%;
      height: 100%;
    }

    .streets path {
      fill: none;
      stroke: var(--line);
      stroke-width: 7;
    }

    .trail {
      fill: none;
      stroke: var(--signal);
      stroke-width: 4;
      stroke-dasharray: 2 9;
      stroke-linecap: round;
      stroke-linejoin: round;
    }

    text {
      fill: var(--ink);
      font: 700 18px var(--body);
      text-anchor: middle;
    }

    .base {
      fill: var(--ink);
      stroke: var(--signal);
      stroke-width: 4;
    }

    .stop {
      fill: var(--muted);
      stroke: var(--surface-2);
      stroke-width: 4;
    }

    .done {
      fill: var(--ok);
    }

    .now {
      fill: var(--signal);
    }
  `,
})
export class ArtRoute {
  protected readonly stops = [
    { number: 1, x: 131, y: 136, state: 'done' },
    { number: 2, x: 211, y: 49, state: 'done' },
    { number: 3, x: 310, y: 128, state: 'now' },
    { number: 4, x: 399, y: 60, state: 'next' },
  ];
}
