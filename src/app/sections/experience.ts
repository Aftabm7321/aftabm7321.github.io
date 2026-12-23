import { ChangeDetectionStrategy, Component } from '@angular/core';
import { JOBS } from '../data/portfolio';
import { Reveal } from '../shared/reveal';

@Component({
  selector: 'app-experience',
  imports: [Reveal],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './experience.html',
  styles: `
    ol {
      margin: 0;
      padding: 0;
      list-style: none;
    }
    ol > li {
      position: relative;
      padding: 0 0 3rem 2.25rem;
    }
    ol > li:last-child {
      padding-bottom: 0;
    }
    ol > li::before {
      content: '';
      position: absolute;
      top: 0.4rem;
      left: 0;
      width: 0.8125rem;
      height: 0.8125rem;
      border: 3px solid var(--accent);
      border-radius: 50%;
      background: var(--bg);
    }
    ol > li:first-child::before {
      background: var(--accent);
    }
    ol > li:not(:last-child)::after {
      content: '';
      position: absolute;
      top: 1.625rem;
      bottom: 0;
      left: calc(0.40625rem - 1px);
      width: 2px;
      background: var(--line-strong);
    }
    p {
      margin: 0;
    }
    .period {
      color: var(--muted);
      font-size: 0.9375rem;
      font-variant-numeric: tabular-nums;
    }
    h3 {
      margin: 0.25rem 0 0;
      font-size: 1.375rem;
    }
    .company {
      font-weight: 500;
    }
    .note {
      color: var(--muted);
      font-size: 0.9375rem;
    }
    .points {
      max-width: 66ch;
      margin-top: 1rem;
    }
  `,
})
export class Experience {
  protected readonly jobs = JOBS;
}
