import { Component } from '@angular/core';

@Component({
  selector: 'app-art-stock',
  host: {
    class: 'art',
    role: 'img',
    'aria-label': 'Ilustração da lista de estoque com saldo, mínimo e sugestão de reposição',
  },
  template: `
    <div class="art-bar" aria-hidden="true">
      <strong>Estoque</strong>
      <span>2 itens para repor</span>
    </div>
    <div class="art-rows" aria-hidden="true">
      @for (item of items; track item.name) {
        <p [class.low]="item.order > 0">
          <span>
            {{ item.name }}
            <small>Saldo {{ item.stock }}, mínimo {{ item.min }}</small>
          </span>
          <i><u [style.width.%]="item.level"></u></i>
          <em [class.now]="item.order > 0">
            {{ item.order > 0 ? 'Pedir ' + item.order : 'Em dia' }}
          </em>
        </p>
      }
    </div>
  `,
  styles: `
    i {
      flex: 0 0 20%;
      height: 6px;
      border-radius: 6px;
      background: var(--line);
    }

    u {
      display: block;
      height: 100%;
      border-radius: inherit;
      background: var(--ok);
    }

    .low u {
      background: var(--signal);
    }

    em {
      min-width: 5em;
      text-align: right;
    }
  `,
})
export class ArtStock {
  protected readonly items = [
    { name: 'Luva de proteção M', stock: 12, min: 40, level: 18, order: 68 },
    { name: 'Óculos de proteção', stock: 85, min: 30, level: 82, order: 0 },
    { name: 'Fita adesiva 48 mm', stock: 9, min: 20, level: 26, order: 31 },
    { name: 'Parafuso M6', stock: 640, min: 200, level: 94, order: 0 },
  ];
}
