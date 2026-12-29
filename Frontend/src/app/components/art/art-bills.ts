import { Component } from '@angular/core';

@Component({
  selector: 'app-art-bills',
  host: {
    class: 'art',
    role: 'img',
    'aria-label': 'Ilustração de contas a pagar com três serviços selecionados para exclusão',
  },
  template: `
    <div class="art-bar" aria-hidden="true">
      <strong>Contas a pagar</strong>
      <span class="action">Excluir 3 serviços</span>
    </div>
    <div class="art-rows" aria-hidden="true">
      @for (bill of bills; track bill.route) {
        <p [class.on]="bill.selected">
          <i>{{ bill.selected ? '✓' : '' }}</i>
          <span>{{ bill.route }}</span>
          <em>{{ bill.price }}</em>
        </p>
      }
    </div>
  `,
  styles: `
    .art-bar .action {
      padding: 4px 10px;
      border-radius: 6px;
      background: var(--back);
      color: #35100b;
      font-weight: 700;
    }

    i {
      display: grid;
      flex: none;
      width: 18px;
      height: 18px;
      place-items: center;
      border: 1.5px solid var(--muted);
      border-radius: 5px;
      color: var(--ink);
      font: 700 12px/1 var(--body);
    }

    .on i {
      border-color: var(--accent);
      background: var(--accent);
    }

    .on span {
      color: var(--text);
    }
  `,
})
export class ArtBills {
  protected readonly bills = [
    { route: 'Centro para Tijuca', price: 'R$ 45,00', selected: true },
    { route: 'Lapa para Méier', price: 'R$ 52,00', selected: true },
    { route: 'Barra para Centro', price: 'R$ 80,00', selected: false },
    { route: 'Glória para Penha', price: 'R$ 60,00', selected: true },
  ];
}
