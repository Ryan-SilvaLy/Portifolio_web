import { ComponentFixture, TestBed } from '@angular/core/testing';

import {
  awsCourses,
  contact,
  mainProjects,
  otherProjects,
  technologies,
} from '../../data/portfolio';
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

  it('should show every project with its summary and role', () => {
    const articles = Array.from(page.querySelectorAll('article'));
    const all = [...mainProjects, ...otherProjects];

    expect(articles.length).toBe(all.length);
    all.forEach((project, index) => {
      expect(articles[index].querySelector('h3')?.textContent).toContain(project.name);
      expect(articles[index].textContent).toContain(project.summary);
      expect(articles[index].textContent).toContain(project.role);
    });
  });

  it('should show the prints of each main project', () => {
    const articles = Array.from(page.querySelectorAll('.main article'));

    mainProjects.forEach(({ prints }, index) => {
      const images = Array.from(articles[index].querySelectorAll('app-carousel img'));

      expect(images.length).toBeGreaterThan(0);
      expect(images.map((image) => image.getAttribute('src'))).toEqual(prints.map((p) => p.src));
    });
  });

  it('should list every technology', () => {
    const names = Array.from(page.querySelectorAll('.technologies li')).map((item) =>
      item.textContent?.trim(),
    );

    expect(names).toEqual(technologies.map((technology) => technology.name));
  });

  it('should link each AWS Academy course to its public badge', () => {
    const links = Array.from(page.querySelectorAll('.courses a'));

    expect(links.map((link) => link.textContent?.trim())).toEqual(awsCourses.map((c) => c.name));
    expect(links.map((link) => link.getAttribute('href'))).toEqual(awsCourses.map((c) => c.url));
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
