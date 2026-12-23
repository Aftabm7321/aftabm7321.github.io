import { DOCUMENT, Injectable, computed, effect, inject, signal } from '@angular/core';

export type Theme = 'light' | 'dark';

/** Keep in sync with the inline script in index.html, which sets the theme before first paint. */
const STORAGE_KEY = 'theme';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly document = inject(DOCUMENT);
  private readonly darkQuery = this.document.defaultView?.matchMedia?.(
    '(prefers-color-scheme: dark)',
  );
  private readonly systemTheme = signal<Theme>(this.darkQuery?.matches ? 'dark' : 'light');
  private readonly choice = signal<Theme | null>(readChoice());

  /** The visitor's explicit choice, or the system preference until they make one. */
  readonly theme = computed(() => this.choice() ?? this.systemTheme());

  constructor() {
    this.darkQuery?.addEventListener('change', (event) =>
      this.systemTheme.set(event.matches ? 'dark' : 'light'),
    );
    effect(() => {
      this.document.documentElement.setAttribute('data-theme', this.theme());
    });
  }

  toggle(): void {
    const next: Theme = this.theme() === 'dark' ? 'light' : 'dark';
    this.choice.set(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Storage can be blocked; the choice still applies for this visit.
    }
  }
}

function readChoice(): Theme | null {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored === 'light' || stored === 'dark' ? stored : null;
  } catch {
    return null;
  }
}
