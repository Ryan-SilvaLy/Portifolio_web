import { Component, computed, input } from '@angular/core';

import { ICON_PATHS, IconName } from './icon-paths';

@Component({
  selector: 'app-icon',
  template: `
    <svg viewBox="0 0 16 16" fill="currentColor" fill-rule="evenodd" aria-hidden="true">
      @for (path of paths(); track path) {
        <path [attr.d]="path" />
      }
    </svg>
  `,
  styles: `
    :host {
      display: inline-flex;
      flex: none;
      width: 1.1em;
      height: 1.1em;
    }

    svg {
      width: 100%;
      height: 100%;
    }
  `,
})
export class Icon {
  readonly name = input.required<IconName>();
  protected readonly paths = computed<readonly string[]>(() => ICON_PATHS[this.name()]);
}
