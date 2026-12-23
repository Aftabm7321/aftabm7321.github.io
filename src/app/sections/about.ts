import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ABOUT } from '../data/portfolio';
import { Reveal } from '../shared/reveal';

@Component({
  selector: 'app-about',
  imports: [Reveal],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="about" class="section split container" aria-labelledby="about-title">
      <h2 id="about-title">About</h2>
      <div appReveal>
        @for (paragraph of about.paragraphs; track $index) {
          <p>{{ paragraph }}</p>
        }
        <ul>
          @for (stat of about.stats; track stat.label) {
            <li>
              <strong>{{ stat.value }}</strong> {{ stat.label }}
            </li>
          }
        </ul>
      </div>
    </section>
  `,
  styles: `
    p {
      max-width: 62ch;
      margin: 0 0 1.25rem;
      font-size: 1.0625rem;
      text-wrap: pretty;
    }
    p:first-child {
      max-width: 44ch;
      font-size: clamp(1.25rem, 2.2vw, 1.5rem);
      font-weight: 500;
      letter-spacing: -0.01em;
      line-height: 1.45;
    }
    ul {
      display: flex;
      flex-wrap: wrap;
      gap: 0.625rem;
      margin: 2rem 0 0;
      padding: 0;
      list-style: none;
    }
    li {
      padding: 0.5rem 1rem;
      border-radius: var(--radius);
      background: var(--tint);
      color: var(--ink);
    }
    strong {
      color: var(--accent-hover);
      font-weight: 700;
    }
  `,
})
export class About {
  protected readonly about = ABOUT;
}
