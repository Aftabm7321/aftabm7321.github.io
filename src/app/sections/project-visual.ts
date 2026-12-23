import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { VisualKind } from '../data/portfolio';

/** Abstract artwork hinting at what each project does. Purely decorative. */
@Component({
  selector: 'app-project-visual',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './project-visual.html',
  styleUrl: './project-visual.scss',
})
export class ProjectVisual {
  readonly kind = input.required<VisualKind>();

  protected readonly documents = [
    { y: 26, from: 88, tone: 'strong' },
    { y: 86, from: 110, tone: 'accent' },
    { y: 146, from: 140, tone: 'mid' },
  ];

  protected readonly boxes = [
    { x: 52, w: 34, h: 30, shelf: 70, tone: 'mid' },
    { x: 90, w: 46, h: 22, shelf: 70, tone: 'soft-box' },
    { x: 158, w: 40, h: 34, shelf: 70, tone: 'mid' },
    { x: 262, w: 30, h: 26, shelf: 70, tone: 'soft-box' },
    { x: 296, w: 50, h: 36, shelf: 70, tone: 'mid' },
    { x: 54, w: 52, h: 38, shelf: 130, tone: 'soft-box' },
    { x: 184, w: 58, h: 46, shelf: 130, tone: 'accent' },
    { x: 262, w: 40, h: 30, shelf: 130, tone: 'mid' },
    { x: 52, w: 38, h: 40, shelf: 190, tone: 'mid' },
    { x: 94, w: 44, h: 28, shelf: 190, tone: 'mid' },
    { x: 158, w: 32, h: 24, shelf: 190, tone: 'soft-box' },
    { x: 194, w: 46, h: 42, shelf: 190, tone: 'mid' },
    { x: 304, w: 44, h: 32, shelf: 190, tone: 'soft-box' },
  ];

  protected readonly pages = Array.from({ length: 7 * 16 }, (_, i) => ({
    x: 40 + (i % 16) * 20.4,
    y: 24 + Math.floor(i / 16) * 25.5,
    tone: i === 59 ? 'strong' : i < 78 ? 'accent' : 'queued',
  }));

  protected readonly files = [
    { y: 68, indent: 0, w: 34, open: false },
    { y: 82, indent: 1, w: 40, open: false },
    { y: 96, indent: 1, w: 30, open: true },
    { y: 110, indent: 1, w: 44, open: false },
    { y: 124, indent: 0, w: 28, open: false },
    { y: 138, indent: 1, w: 36, open: false },
    { y: 152, indent: 0, w: 42, open: false },
  ];

  protected readonly code = [
    { y: 68, indent: 0, a: 28, b: 62, tone: 'accent' },
    { y: 82, indent: 0, a: 40, b: 36, tone: 'mid' },
    { y: 96, indent: 1, a: 22, b: 84, tone: 'mid' },
    { y: 110, indent: 2, a: 34, b: 48, tone: 'accent' },
    { y: 124, indent: 2, a: 18, b: 70, tone: 'mid' },
    { y: 138, indent: 1, a: 30, b: 24, tone: 'mid' },
    { y: 152, indent: 0, a: 16, b: 40, tone: 'accent' },
    { y: 166, indent: 0, a: 24, b: 58, tone: 'mid' },
  ];

  protected readonly bids = [
    { y: 34, w: 232, won: false },
    { y: 67, w: 176, won: false },
    { y: 100, w: 96, won: true },
    { y: 133, w: 262, won: false },
    { y: 166, w: 148, won: false },
  ];
}
