import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PROFILE } from '../data/portfolio';
import { Icon } from '../shared/icon';

@Component({
  selector: 'app-contact',
  imports: [Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="contact" class="section" aria-labelledby="contact-title">
      <div class="container">
        <h2 id="contact-title">Contact</h2>
        <p>
          Open to full stack roles (Angular + Node.js/NestJS). The quickest way to reach me is
          email.
        </p>
        <a class="email" [href]="'mailto:' + profile.email">
          <app-icon name="mail" /><span>{{ profile.email }}</span>
        </a>
        <ul>
          <li>
            <a [href]="profile.linkedin" target="_blank" rel="noopener">
              <app-icon name="linkedin" />LinkedIn
            </a>
          </li>
          <li>
            <a [href]="profile.github" target="_blank" rel="noopener">
              <app-icon name="github" />GitHub
            </a>
          </li>
        </ul>
      </div>
    </section>
  `,
  styleUrl: './contact.scss',
})
export class Contact {
  protected readonly profile = PROFILE;
}
