import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Profile } from './profile';

describe('Profile', () => {
  let component: Profile;
  let fixture: ComponentFixture<Profile>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Profile],
    }).compileComponents();

    fixture = TestBed.createComponent(Profile);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should show the featured projects and certification link', () => {
    const page = fixture.nativeElement as HTMLElement;

    expect(page.textContent).toContain('ALO Controle');
    expect(page.textContent).toContain('Startboy Transporte');
    expect(page.textContent).toContain('Startboy Express');
    expect(
      page.querySelector('a[href="https://www.linkedin.com/in/ryan-silva-ly/details/certifications/"]')
    ).not.toBeNull();
  });
});
