import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SKILLS } from '../data/portfolio';
import { Reveal } from '../shared/reveal';

@Component({
  selector: 'app-skills',
  imports: [Reveal],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="skills" class="section split container" aria-labelledby="skills-title">
      <h2 id="skills-title">Skills</h2>
      <div class="groups" appReveal>
        @for (skill of skills; track skill.group) {
          <div class="group">
            <h3>{{ skill.group }}</h3>
            <ul>
              @for (item of skill.items; track item) {
                <li>{{ item }}</li>
              }
            </ul>
          </div>
        }
      </div>
    </section>
  `,
  styles: `
    .group {
      display: grid;
      grid-template-columns: 11rem minmax(0, 1fr);
      gap: 0.5rem 1.5rem;
      padding-block: 1.125rem;
      border-top: 1px solid var(--line);
    }
    .group:first-child {
      padding-top: 0;
      border-top: 0;
    }
    h3 {
      margin: 0;
      color: var(--accent);
      font-size: 1rem;
      letter-spacing: 0;
      line-height: inherit;
    }
    ul {
      display: flex;
      flex-wrap: wrap;
      gap: 0.25rem 1.5rem;
      margin: 0;
      padding: 0;
      list-style: none;
    }
    li {
      font-weight: 500;
    }
    @media (max-width: 40rem) {
      .group {
        grid-template-columns: minmax(0, 1fr);
      }
    }
  `,
})
export class Skills {
  protected readonly skills = SKILLS;
}
