import { Component } from '@angular/core';

@Component({
  selector: 'app-art-route',
  host: {
    class: 'art',
    role: 'img',
    'aria-label': 'Ilustração de uma rota com quatro paradas no mapa e a situação de cada uma',
  },
  template: `
    <svg viewBox="0 0 520 250" aria-hidden="true">
      <g class="streets">
        <path d="M-10 62 540 30M-10 142 540 118M-10 222 540 206" />
        <path d="M78-10 104 260M196-10 210 260M322-10 318 260M438-10 420 260" />
        <path d="M-10 190 180-10M270 260 530 60" />
      </g>
      <path class="trail" d="M60 216 93 139 203 133 207 50 320 43 319 126 428 122 433 62" />
      <circle class="base" cx="60" cy="216" r="9" />
      <text class="base-name" x="78" y="236">Base</text>
      @for (stop of stops; track stop.number) {
        <circle [class]="'stop ' + stop.state" [attr.cx]="stop.x" [attr.cy]="stop.y" r="17" />
        <text [attr.x]="stop.x" [attr.y]="stop.y + 6">{{ stop.number }}</text>
      }
    </svg>
    <div class="art-rows" aria-hidden="true">
      @for (stop of stops; track stop.number) {
        <p>
          <b>{{ stop.number }}</b>
          <span>{{ stop.address }}</span>
          <em [class]="stop.state">{{ stop.status }}</em>
        </p>
      }
    </div>
  `,
  styles: `
    svg {
      display: block;
      width: 100%;
      background: var(--surface-2);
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

    .base-name {
      fill: var(--text);
      text-anchor: start;
    }

    .stop {
      fill: var(--muted);
      stroke: var(--surface-2);
      stroke-width: 4;
    }

    .stop.ok {
      fill: var(--ok);
    }

    .stop.now {
      fill: var(--signal);
    }

    .stop.back {
      fill: var(--back);
    }

    b {
      width: 1em;
    }
  `,
})
export class ArtRoute {
  protected readonly stops = [
    {
      number: 1,
      x: 93,
      y: 139,
      address: 'Rua das Acácias, 120',
      status: 'Entregue',
      state: 'ok',
    },
    {
      number: 2,
      x: 207,
      y: 50,
      address: 'Avenida Central, 45',
      status: 'Voltou: ausente',
      state: 'back',
    },
    { number: 3, x: 319, y: 126, address: 'Rua do Porto, 8', status: 'A caminho', state: 'now' },
    { number: 4, x: 433, y: 62, address: 'Praça Nova, 300', status: 'Na fila', state: '' },
  ];
}
