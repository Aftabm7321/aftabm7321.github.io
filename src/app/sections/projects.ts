import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PROJECTS } from '../data/portfolio';
import { Reveal } from '../shared/reveal';
import { ProjectVisual } from './project-visual';

@Component({
  selector: 'app-projects',
  imports: [ProjectVisual, Reveal],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="projects" class="section" aria-labelledby="projects-title">
      <div class="container">
        <h2 id="projects-title">Projects</h2>
        <div class="grid">
          @for (project of projects; track project.name) {
            <article appReveal>
              <app-project-visual [kind]="project.visual" />
              <div class="body">
                <h3>{{ project.name }}</h3>
                <p class="role">
                  {{ project.role }}
                  @if (project.context) {
                    <span>at {{ project.context }}</span>
                  }
                </p>
                <p>{{ project.summary }}</p>
                <ul class="points">
                  @for (highlight of project.highlights; track $index) {
                    <li>{{ highlight }}</li>
                  }
                </ul>
                <ul class="stack" aria-label="Stack">
                  @for (item of project.stack; track item) {
                    <li>{{ item }}</li>
                  }
                </ul>
              </div>
            </article>
          }
        </div>
      </div>
    </section>
  `,
  styleUrl: './projects.scss',
})
export class Projects {
  protected readonly projects = PROJECTS;
}
