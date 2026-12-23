import { TestBed } from '@angular/core/testing';
import { App } from './app';
import { NAV_SECTIONS, PROJECTS } from './data/portfolio';

describe('App', () => {
  let page: HTMLElement;

  beforeEach(async () => {
    localStorage.clear();
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    page = fixture.nativeElement;
  });

  it('has one h1 with my name', () => {
    const headings = page.querySelectorAll('h1');
    expect(headings.length).toBe(1);
    expect(headings[0].textContent).toContain('Mehul Prajapati');
  });

  it('has a section for every nav link', () => {
    for (const { id } of NAV_SECTIONS) {
      expect(page.querySelector(`nav a[href="#${id}"]`), `nav link ${id}`).toBeTruthy();
      expect(page.querySelector(`section#${id}`), `section ${id}`).toBeTruthy();
    }
  });

  it('renders every project', () => {
    expect(page.querySelectorAll('#projects article').length).toBe(PROJECTS.length);
  });

  it('never shows a phone number', () => {
    expect(page.querySelector('a[href^="tel:"]')).toBeNull();
    expect(page.textContent).not.toMatch(/(\d[\s-]?){10}/);
  });

  it('toggles the theme and remembers the choice', async () => {
    const root = document.documentElement;
    const before = root.dataset['theme'];
    page.querySelector<HTMLButtonElement>('button[aria-label^="Switch to"]')!.click();
    await new Promise((resolve) => setTimeout(resolve));
    expect(root.dataset['theme']).not.toBe(before);
    expect(localStorage.getItem('theme')).toBe(root.dataset['theme']);
  });
});
