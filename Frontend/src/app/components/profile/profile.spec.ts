import { ComponentFixture, TestBed } from '@angular/core/testing';

import { awsCourses, contact, projects, technologies } from '../../data/portfolio';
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

  it('should show every project with its prints, explanation and languages', () => {
    const articles = Array.from(page.querySelectorAll('article'));

    expect(articles.length).toBe(projects.length);
    projects.forEach((project, index) => {
      const article = articles[index];
      const images = Array.from(article.querySelectorAll('app-carousel img'));
      const languages = Array.from(article.querySelectorAll('.text li'));

      expect(article.querySelector('h3')?.textContent).toBe(project.name);
      expect(article.textContent).toContain(project.summary);
      expect(article.textContent).toContain(project.role);
      expect(languages.map((item) => item.textContent)).toEqual(project.languages);
      expect(images.length).toBeGreaterThan(0);
      expect(images.map((image) => image.getAttribute('src'))).toEqual(
        project.prints.map((print) => print.src),
      );
    });
  });

  it('should list every technology in the footer', () => {
    const names = Array.from(page.querySelectorAll('footer .technologies li')).map((item) =>
      item.textContent?.trim(),
    );

    expect(names).toEqual(technologies.map((technology) => technology.name));
  });

  it('should link each AWS Academy badge to its public page', () => {
    const links = Array.from(page.querySelectorAll('.badges a'));

    expect(links.map((link) => link.getAttribute('href'))).toEqual(awsCourses.map((c) => c.url));
    expect(links.map((link) => link.querySelector('img')?.getAttribute('src'))).toEqual(
      awsCourses.map((c) => c.badge),
    );
    expect(links.map((link) => link.querySelector('img')?.getAttribute('alt'))).toEqual(
      awsCourses.map((c) => c.name),
    );
    expect(links.every((link) => link.getAttribute('rel')?.includes('noopener'))).toBe(true);
  });

  it('should point every menu link to an existing section', () => {
    const links = Array.from(page.querySelectorAll('a[href^="#"]'));

    expect(links.length).toBeGreaterThan(0);
    for (const link of links) {
      expect(page.querySelector(link.getAttribute('href')!)).not.toBeNull();
    }
  });

  it('should offer every contact and open external links safely', () => {
    const { email, ...links } = contact;

    expect(page.querySelector(`a[href="mailto:${email}"]`)).not.toBeNull();
    for (const url of Object.values(links)) {
      expect(page.querySelector(`a[href="${url}"]`)?.getAttribute('rel')).toContain('noopener');
    }
  });
});
