import { DOCUMENT, DestroyRef, Injectable, afterNextRender, inject, signal } from '@angular/core';
import { NAV_SECTIONS } from '../data/portfolio';

/** Tracks which page section is currently being read, for highlighting in the nav. */
@Injectable({ providedIn: 'root' })
export class SectionTracker {
  private readonly document = inject(DOCUMENT);
  readonly current = signal<string | null>(null);

  constructor() {
    const window = this.document.defaultView;
    if (!window) return;

    const destroyRef = inject(DestroyRef);
    let frame = 0;
    const schedule = () => {
      frame ||= window.requestAnimationFrame(() => {
        frame = 0;
        this.update(window);
      });
    };

    afterNextRender(() => {
      window.addEventListener('scroll', schedule, { passive: true });
      window.addEventListener('resize', schedule);
      schedule();
      destroyRef.onDestroy(() => {
        window.removeEventListener('scroll', schedule);
        window.removeEventListener('resize', schedule);
        window.cancelAnimationFrame(frame);
      });
    });
  }

  private update(window: Window): void {
    const root = this.document.documentElement;
    const scrollable = root.scrollHeight > window.innerHeight;
    const atBottom = window.scrollY + window.innerHeight >= root.scrollHeight - 2;
    if (scrollable && atBottom) {
      // The last section may be too short to ever reach the reading line.
      this.current.set(NAV_SECTIONS[NAV_SECTIONS.length - 1].id);
      return;
    }

    const readingLine = window.innerHeight * 0.35;
    let current: string | null = null;
    for (const { id } of NAV_SECTIONS) {
      const section = this.document.getElementById(id);
      if (section && section.getBoundingClientRect().top <= readingLine) current = id;
    }
    this.current.set(current);
  }
}
