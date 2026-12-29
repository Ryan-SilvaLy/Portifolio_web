import { Component } from '@angular/core';

@Component({
  selector: 'app-art-coverage',
  host: {
    class: 'art',
    role: 'img',
    'aria-label': 'Ilustração de um mapa de cobertura com três regiões e um pedido de orçamento',
  },
  template: `
    <svg viewBox="0 0 520 250" aria-hidden="true">
      <path
        class="land"
        d="M0 0H520V150C470 158 452 190 404 186 350 182 338 214 280 212 214 210 190 236 120 226 70 219 40 240 0 236Z"
      />
      @for (area of areas; track area.name) {
        <circle
          [class]="'area ' + area.tone"
          [attr.cx]="area.x"
          [attr.cy]="area.y"
          [attr.r]="area.radius"
        />
        <circle [class]="'pin ' + area.tone" [attr.cx]="area.x" [attr.cy]="area.y + 12" r="5" />
        <text [attr.x]="area.x" [attr.y]="area.y - 4">{{ area.name }}</text>
      }
    </svg>
    <div class="art-bar" aria-hidden="true">
      <span>Orçamento: Centro para Bangu</span>
      <span class="send">Enviar</span>
    </div>
  `,
  styles: `
    svg {
      display: block;
      width: 100%;
      background: #0d1a34;
    }

    .land {
      fill: var(--surface-2);
    }

    .area {
      fill-opacity: 0.2;
      stroke-width: 2;
    }

    .west {
      fill: var(--accent);
      stroke: var(--accent);
    }

    .north {
      fill: var(--ok);
      stroke: var(--ok);
    }

    .center {
      fill: var(--signal);
      stroke: var(--signal);
    }

    text {
      fill: var(--text);
      font: 600 15px var(--body);
      text-anchor: middle;
    }

    @media (max-width: 600px) {
      text {
        font-size: 20px;
      }
    }

    .art-bar {
      border-top: 1px solid var(--line);
      border-bottom: 0;
    }

    .art-bar .send {
      padding: 4px 12px;
      border-radius: 6px;
      background: var(--ok);
      color: #06281b;
      font-weight: 700;
    }
  `,
})
export class ArtCoverage {
  protected readonly areas = [
    { name: 'Oeste, 48 h', x: 132, y: 104, radius: 78, tone: 'west' },
    { name: 'Norte, 24 h', x: 272, y: 88, radius: 62, tone: 'north' },
    { name: 'Centro, 12 h', x: 404, y: 96, radius: 66, tone: 'center' },
  ];
}
