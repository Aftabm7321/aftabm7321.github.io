import {
  ChangeDetectionStrategy,
  Component,
  DOCUMENT,
  afterNextRender,
  inject,
} from '@angular/core';
import { Footer } from './layout/footer';
import { Header } from './layout/header';
import { About } from './sections/about';
import { Contact } from './sections/contact';
import { Education } from './sections/education';
import { Experience } from './sections/experience';
import { Hero } from './sections/hero';
import { Projects } from './sections/projects';
import { Skills } from './sections/skills';

@Component({
  selector: 'app-root',
  imports: [About, Contact, Education, Experience, Footer, Header, Hero, Projects, Skills],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <a class="skip-link" href="#main">Skip to content</a>
    <app-header />
    <main id="main" tabindex="-1">
      <app-hero />
      <app-about />
      <app-experience />
      <app-projects />
      <app-skills />
      <app-education />
      <app-contact />
    </main>
    <app-footer />
  `,
})
export class App {
  constructor() {
    const document = inject(DOCUMENT);
    // Sections don't exist yet when the browser first handles a link such as /#projects.
    afterNextRender(() => {
      const id = document.location.hash.slice(1);
      if (id) document.getElementById(id)?.scrollIntoView({ behavior: 'instant' });
    });
  }
}
