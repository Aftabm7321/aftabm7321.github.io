import { DestroyRef, Directive, ElementRef, afterNextRender, inject } from '@angular/core';

/** Fades an element in the first time it scrolls into view. Does nothing under reduced motion. */
@Directive({ selector: '[appReveal]' })
export class Reveal {
  constructor() {
    const element = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    let observer: IntersectionObserver | undefined;

    afterNextRender(() => {
      if (
        typeof IntersectionObserver === 'undefined' ||
        matchMedia('(prefers-reduced-motion: reduce)').matches ||
        element.getBoundingClientRect().top < innerHeight
      ) {
        return;
      }
      element.classList.add('reveal');
      observer = new IntersectionObserver(
        ([entry]) => {
          // Anything already scrolled past (e.g. after a nav jump) should be visible too.
          if (entry.isIntersecting || entry.boundingClientRect.top < 0) {
            element.classList.add('is-visible');
            observer?.disconnect();
          }
        },
        { rootMargin: '0px 0px -8% 0px' },
      );
      observer.observe(element);
    });

    inject(DestroyRef).onDestroy(() => observer?.disconnect());
  }
}
