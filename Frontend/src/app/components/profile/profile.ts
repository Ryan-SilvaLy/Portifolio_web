import { Component, ElementRef, signal, viewChild } from '@angular/core';

import { contact } from '../../data/portfolio';
import { Icon } from '../icon/icon';
import { Journey } from '../journey/journey';
import { Projects } from '../projects/projects';
import { Stack } from '../stack/stack';

@Component({
  selector: 'app-profile',
  imports: [Icon, Journey, Projects, Stack],
  templateUrl: './profile.html',
  styleUrl: './profile.scss',
  host: { '(keydown.escape)': 'closeMenuWithEscape()' },
})
export class Profile {
  protected readonly contact = contact;
  protected readonly currentYear = new Date().getFullYear();
  protected readonly menuOpen = signal(false);
  protected readonly copyStatus = signal('');
  private readonly menuButton = viewChild.required<ElementRef<HTMLButtonElement>>('menuButton');

  protected closeMenuWithEscape(): void {
    if (!this.menuOpen()) return;
    this.menuOpen.set(false);
    this.menuButton().nativeElement.focus();
  }

  protected closeMenuWhenFocusLeaves(event: FocusEvent): void {
    const next = event.relatedTarget as Node | null;
    if (next && !(event.currentTarget as Node).contains(next)) this.menuOpen.set(false);
  }

  protected async copyEmail(): Promise<void> {
    this.copyStatus.set('');
    let message = 'E-mail copiado.';
    try {
      await navigator.clipboard.writeText(contact.email);
    } catch {
      message = 'Não deu para copiar. Selecione o e-mail acima.';
    }
    // A pausa deixa o texto vazio ser renderizado, para o leitor de tela anunciar de novo.
    setTimeout(() => this.copyStatus.set(message), 100);
  }
}
