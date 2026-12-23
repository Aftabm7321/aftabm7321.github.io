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
  templateUrl: './header.html',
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
