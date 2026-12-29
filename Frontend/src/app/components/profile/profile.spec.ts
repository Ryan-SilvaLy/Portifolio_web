import { ComponentFixture, TestBed } from '@angular/core/testing';
import { vi } from 'vitest';

import { contact, projects } from '../../data/portfolio';
import { Profile } from './profile';

describe('Profile', () => {
  let fixture: ComponentFixture<Profile>;
  let page: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [Profile] }).compileComponents();
    fixture = TestBed.createComponent(Profile);
    await fixture.whenStable();
    page = fixture.nativeElement as HTMLElement;
  });

  afterEach(() => vi.unstubAllGlobals());

  it('should show every project with its illustration and contributions', () => {
    const articles = Array.from(page.querySelectorAll('article'));

    expect(articles.length).toBe(projects.length);
    projects.forEach((project, index) => {
      const article = articles[index];
      expect(article.querySelector('h3')?.textContent).toContain(project.name);
      expect(article.querySelector('.art')?.getAttribute('aria-label')).toBeTruthy();
      expect(article.querySelectorAll('.contributions li').length).toBe(
        project.contributions.length,
      );
    });
  });

  it('should point every menu link to an existing section', () => {
    const links = Array.from(page.querySelectorAll('a[href^="#"]'));

    expect(links.length).toBeGreaterThan(0);
    for (const link of links) {
      expect(page.querySelector(link.getAttribute('href')!)).not.toBeNull();
    }
  });

  it('should link to the certifications and open external links safely', () => {
    expect(page.querySelector('a[href$="/details/certifications/"]')).not.toBeNull();
    for (const link of Array.from(page.querySelectorAll('a[target="_blank"]'))) {
      expect(link.getAttribute('rel')).toContain('noopener');
    }
  });

  it('should open the mobile menu and close it after choosing a section', async () => {
    const button = page.querySelector<HTMLButtonElement>('.menu-button')!;
    const nav = page.querySelector('nav')!;
    expect(nav.classList.contains('open')).toBe(false);

    button.click();
    await fixture.whenStable();
    expect(button.getAttribute('aria-expanded')).toBe('true');
    expect(nav.classList.contains('open')).toBe(true);

    page.querySelector<HTMLAnchorElement>('nav a')!.click();
    await fixture.whenStable();
    expect(button.getAttribute('aria-expanded')).toBe('false');
    expect(nav.classList.contains('open')).toBe(false);
  });

  it('should close the menu with Escape and give focus back to its button', async () => {
    document.body.appendChild(page);
    const button = page.querySelector<HTMLButtonElement>('.menu-button')!;
    const link = page.querySelector<HTMLAnchorElement>('nav a')!;

    button.click();
    await fixture.whenStable();
    link.focus();
    link.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    await fixture.whenStable();

    expect(page.querySelector('nav')!.classList.contains('open')).toBe(false);
    expect(document.activeElement).toBe(button);
  });

  it('should close the menu when focus moves to the page, but not inside the header', async () => {
    const nav = page.querySelector('nav')!;
    const leave = async (to: Element) => {
      nav
        .querySelector('a')!
        .dispatchEvent(new FocusEvent('focusout', { bubbles: true, relatedTarget: to }));
      await fixture.whenStable();
    };
    page.querySelector<HTMLButtonElement>('.menu-button')!.click();
    await fixture.whenStable();

    await leave(page.querySelector('.brand')!);
    expect(nav.classList.contains('open')).toBe(true);
    await leave(page.querySelector('.hero .button')!);
    expect(nav.classList.contains('open')).toBe(false);
  });

  it('should say whether the e-mail was copied', async () => {
    const writeText = vi.fn().mockResolvedValueOnce(undefined).mockRejectedValueOnce(new Error());
    vi.stubGlobal('navigator', { clipboard: { writeText } });
    const button = page.querySelector<HTMLButtonElement>('.contact button')!;
    const status = page.querySelector('.copy-status')!;

    button.click();
    await vi.waitFor(() => expect(status.textContent).toContain('E-mail copiado'));
    expect(writeText).toHaveBeenCalledWith(contact.email);

    button.click();
    await vi.waitFor(() => expect(status.textContent).toContain('Não deu para copiar'));
    expect(button.textContent).toContain('Copiar e-mail');
  });
});
