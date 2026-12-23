import { ChangeDetectionStrategy, Component } from '@angular/core';
import { EDUCATION } from '../data/portfolio';
import { Reveal } from '../shared/reveal';

@Component({
  selector: 'app-education',
  imports: [Reveal],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="education" class="section split container" aria-labelledby="education-title">
      <h2 id="education-title">Education</h2>
      <ul appReveal>
        @for (item of education; track item.degree) {
          <li>
            <h3>{{ item.degree }}</h3>
            <p>{{ item.school }}</p>
            <p class="meta">{{ item.period }}, {{ item.grade }}</p>
          </li>
        }
      </ul>
    </section>
  `,
  styles: `
    ul {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(min(17rem, 100%), 1fr));
      gap: 2rem;
      margin: 0;
      padding: 0;
      list-style: none;
    }
    h3 {
      margin: 0 0 0.375rem;
      font-size: 1.25rem;
    }
    p {
      margin: 0;
    }
    .meta {
      color: var(--muted);
      font-variant-numeric: tabular-nums;
    }
  `,
})
export class Education {
  protected readonly education = EDUCATION;
}
