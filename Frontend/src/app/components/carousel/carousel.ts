import {
  Component,
  ElementRef,
  afterNextRender,
  computed,
  input,
  signal,
  viewChild,
} from '@angular/core';

import { Print } from '../../data/portfolio';
import { Icon } from '../icon/icon';

@Component({
  selector: 'app-carousel',
  imports: [Icon],
  host: {
    role: 'group',
    'aria-roledescription': 'carrossel',
    '[attr.aria-label]': "'Telas do projeto ' + label()",
  },
  templateUrl: './carousel.html',
  styleUrl: './carousel.scss',
})
export class Carousel {
  readonly prints = input.required<Print[]>();
  readonly label = input.required<string>();

  protected readonly index = signal(0);
  protected readonly current = computed(() => this.prints()[this.index()]);
  private readonly track = viewChild.required<ElementRef<HTMLElement>>('track');
  private moving = false;
  private rest?: ReturnType<typeof setTimeout>;

  constructor() {
    // A página já vem pronta: dá para arrastar as telas antes de o JavaScript carregar.
    afterNextRender(() => this.sync());
  }

  protected move(step: number): void {
    const total = this.prints().length;
    this.show((this.index() + step + total) % total);
  }

  protected show(index: number): void {
    const track = this.track().nativeElement;

    this.index.set(index);
    this.moving = true;
    this.waitForRest();
    track.scrollTo({ left: index * track.clientWidth });
  }

  protected onScroll(): void {
    // Durante a animação dos botões, a legenda já mostra a tela de destino.
    if (!this.moving) {
      this.sync();
    }
    this.waitForRest();
  }

  private waitForRest(): void {
    clearTimeout(this.rest);
    this.rest = setTimeout(() => {
      this.moving = false;
      this.sync();
    }, 120);
  }

  private sync(): void {
    const track = this.track().nativeElement;
    this.index.set(Math.round(track.scrollLeft / track.clientWidth) || 0);
  }
}
