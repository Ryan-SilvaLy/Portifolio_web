import { Component } from '@angular/core';

@Component({
  selector: 'app-art-panel',
  host: {
    class: 'art',
    role: 'img',
    'aria-label': 'Ilustração de um painel com o consumo de material por setor',
  },
  template: `
    <div class="art-bar" aria-hidden="true">
      <strong>Consumo por setor</strong>
      <span>unidades no mês</span>
    </div>
    <div class="art-rows" aria-hidden="true">
      @for (row of rows; track row.name) {
        <p>
          <span>{{ row.name }}</span>
          <i><u [style.width.%]="row.share"></u></i>
          <em>{{ row.units }}</em>
        </p>
      }
    </div>
  `,
  styles: `
    .art-rows span {
      flex: 0 0 6.4em;
    }

    i {
      flex: 1;
      height: 14px;
    }

    u {
      display: block;
      height: 100%;
      border-radius: 0 4px 4px 0;
      background: var(--accent);
    }

    em {
      min-width: 2.2em;
      text-align: right;
    }
  `,
})
export class ArtPanel {
  protected readonly rows = [
    { name: 'Manutenção', units: 128, share: 100 },
    { name: 'Produção', units: 96, share: 75 },
    { name: 'Expedição', units: 61, share: 47.7 },
    { name: 'Limpeza', units: 34, share: 26.6 },
  ];
}
