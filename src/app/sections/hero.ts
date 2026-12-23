import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PROFILE } from '../data/portfolio';
import { Icon } from '../shared/icon';
import { HeroVisual } from './hero-visual';

@Component({
  selector: 'app-hero',
  imports: [HeroVisual, Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="container" aria-labelledby="hero-name">
      <div>
        <h1 id="hero-name">{{ profile.name }}</h1>
        <p class="role">
          <span>{{ profile.role }} ·</span>&ngsp;<span>{{ profile.stack }}</span>
        </p>
        <p class="intro">{{ profile.intro }}</p>
        <div class="actions">
          <a class="button primary" [href]="'mailto:' + profile.email">
            <app-icon name="mail" />Get in touch
          </a>
          <a class="button" [href]="profile.resume" download>
            <app-icon name="download" />Download Resume
          </a>
          <span class="social">
            <a [href]="profile.linkedin" target="_blank" rel="noopener" aria-label="LinkedIn">
              <app-icon name="linkedin" />
            </a>
            <a [href]="profile.github" target="_blank" rel="noopener" aria-label="GitHub">
              <app-icon name="github" />
            </a>
          </span>
        </div>
        <p class="location"><app-icon name="pin" />{{ profile.location }}</p>
      </div>
      <app-hero-visual />
    </section>
  `,
  styleUrl: './hero.scss',
})
export class Hero {
  protected readonly profile = PROFILE;
}
