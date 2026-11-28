import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
    })
      .compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render the portfolio headline and cloud skills', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('I build web apps');
    expect(compiled.textContent).toContain('Cloud Composer');
  });

  it('should include the resume background and education in the about section', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();

    const about = fixture.nativeElement.querySelector('#about') as HTMLElement;
    expect(about.textContent).toContain('teaching college-level');
    expect(about.textContent).toContain('Cebu Technological University');
    expect(about.textContent).toContain('Cum Laude');
  });

  it('should show details for the selected architecture layer', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();

    const firstLayer = fixture.nativeElement.querySelector('.architecture-layer') as HTMLButtonElement;
    firstLayer.click();
    fixture.detectChanges();

    expect(firstLayer.getAttribute('aria-pressed')).toBe('true');
    expect(fixture.nativeElement.querySelector('#architecture-detail')?.textContent)
      .toContain('responsive interfaces');
  });

  it('should open the mobile menu and close it after selecting a section', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();

    const menuButton = fixture.nativeElement.querySelector('.menu-toggle') as HTMLButtonElement;
    menuButton.click();
    fixture.detectChanges();
    expect(menuButton.getAttribute('aria-expanded')).toBe('true');

    const aboutLink = fixture.nativeElement.querySelector('.navigation a[href="#about"]') as HTMLAnchorElement;
    aboutLink.click();
    fixture.detectChanges();
    expect(menuButton.getAttribute('aria-expanded')).toBe('false');
  });
});
