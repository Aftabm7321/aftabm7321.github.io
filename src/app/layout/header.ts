import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { SectionTracker } from '../core/section-tracker';
import { ThemeService } from '../core/theme';
import { NAV_SECTIONS, PROFILE } from '../data/portfolio';
import { Icon } from '../shared/icon';

@Component({
  selector: 'app-header',
  imports: [Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '(keydown.escape)': 'menuOpen.set(false)' },
  template: `
    <header>
      <div class="bar container">
        <a class="brand" href="#top" (click)="menuOpen.set(false)">{{ name }}</a>

        <nav id="site-nav" aria-label="Sections" [class.open]="menuOpen()">
          <ul>
            @for (section of sections; track section.id) {
              <li>
                <a
                  [href]="'#' + section.id"
                  [attr.aria-current]="tracker.current() === section.id ? 'location' : null"
                  (click)="menuOpen.set(false)"
                  >{{ section.label }}</a
                >
              </li>
            }
          </ul>
        </nav>

        <button
          type="button"
          class="icon-button"
          [attr.aria-label]="themeLabel()"
          [title]="themeLabel()"
          (click)="themes.toggle()"
        >
          <app-icon [name]="themes.theme() === 'dark' ? 'sun' : 'moon'" />
        </button>
        <button
          type="button"
          class="icon-button menu-button"
          aria-controls="site-nav"
          [attr.aria-expanded]="menuOpen()"
          aria-label="Menu"
          (click)="menuOpen.set(!menuOpen())"
        >
          <app-icon [name]="menuOpen() ? 'close' : 'menu'" />
        </button>
      </div>
    </header>
  `,
  styleUrl: './header.scss',
})
export class Header {
  protected readonly themes = inject(ThemeService);
  protected readonly tracker = inject(SectionTracker);
  protected readonly name = PROFILE.name;
  protected readonly sections = NAV_SECTIONS;
  protected readonly menuOpen = signal(false);
  protected readonly themeLabel = computed(() =>
    this.themes.theme() === 'dark' ? 'Switch to light theme' : 'Switch to dark theme',
  );
}
