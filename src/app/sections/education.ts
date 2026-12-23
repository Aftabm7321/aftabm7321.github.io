import { ChangeDetectionStrategy, Component } from '@angular/core';
import { EDUCATION } from '../data/portfolio';
import { Reveal } from '../shared/reveal';

@Component({
  selector: 'app-education',
  imports: [Reveal],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './education.html',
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
