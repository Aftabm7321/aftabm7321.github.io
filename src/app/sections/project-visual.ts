import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { VisualKind } from '../data/portfolio';

/** Abstract artwork hinting at what each project does. Purely decorative. */
@Component({
  selector: 'app-project-visual',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <svg viewBox="0 0 400 220" aria-hidden="true" focusable="false">
      @switch (kind()) {
        <!-- One mixed bundle of paperwork, sorted into separate documents -->
        @case ('documents') {
          <rect class="soft" x="62" y="48" width="86" height="112" rx="4" />
          <rect class="mid" x="54" y="56" width="86" height="112" rx="4" />
          <rect class="paper" x="46" y="64" width="86" height="112" rx="4" />
          @for (y of [80, 94, 108, 122, 136, 150]; track y) {
            <rect
              [attr.class]="y < 100 ? 'strong' : y < 128 ? 'accent' : 'mid'"
              x="58"
              [attr.y]="y"
              [attr.width]="y % 4 ? 44 : 60"
              height="5"
            />
          }
          @for (doc of documents; track doc.y) {
            <path
              class="wire"
              [attr.d]="
                'M140 ' +
                doc.from +
                'C200 ' +
                doc.from +
                ' 210 ' +
                (doc.y + 24) +
                ' 270 ' +
                (doc.y + 24)
              "
            />
            <rect class="paper" x="270" [attr.y]="doc.y" width="86" height="48" rx="4" />
            <rect
              [attr.class]="doc.tone"
              x="280"
              [attr.y]="doc.y + 10"
              width="22"
              height="28"
              rx="2"
            />
            <rect class="mid" x="310" [attr.y]="doc.y + 14" width="36" height="5" />
            <rect class="mid" x="310" [attr.y]="doc.y + 26" width="24" height="5" />
          }
        }
        <!-- Racking, with one box carrying a printed logo -->
        @case ('warehouse') {
          @for (box of boxes; track $index) {
            <rect
              [attr.class]="box.tone"
              [attr.x]="box.x"
              [attr.y]="box.shelf - box.h"
              [attr.width]="box.w"
              [attr.height]="box.h"
            />
            <rect
              class="tape"
              [attr.x]="box.x + box.w / 2 - 3"
              [attr.y]="box.shelf - box.h"
              width="6"
              height="9"
            />
          }
          <circle class="logo" cx="213" cy="107" r="9" />
          @for (y of [70, 130, 190]; track y) {
            <rect class="strong" x="40" [attr.y]="y" width="320" height="5" />
          }
          @for (x of [40, 145, 250, 355]; track x) {
            <rect class="strong" [attr.x]="x" y="22" width="5" height="184" />
          }
        }
        <!-- A long run of generated pages: delivered, one retrying, the rest queued -->
        @case ('pipeline') {
          @for (page of pages; track $index) {
            <rect
              [attr.class]="page.tone"
              [attr.x]="page.x"
              [attr.y]="page.y"
              width="13"
              height="17"
              rx="1.5"
            />
          }
        }
        <!-- File explorer beside an editor -->
        @case ('workspace') {
          <rect class="paper" x="44" y="30" width="312" height="160" rx="6" />
          <path class="strong" d="M44 54V36a6 6 0 0 1 6-6h300a6 6 0 0 1 6 6v18z" />
          <rect class="soft" x="44.5" y="54" width="84" height="135.5" rx="1" />
          @for (row of files; track row.y) {
            <rect
              [attr.class]="row.open ? 'accent' : 'mid'"
              [attr.x]="56 + row.indent * 12"
              [attr.y]="row.y"
              [attr.width]="row.w"
              height="5"
            />
          }
          @for (row of code; track row.y) {
            <rect class="soft" x="142" [attr.y]="row.y" width="6" height="5" />
            <rect
              class="strong"
              [attr.x]="160 + row.indent * 14"
              [attr.y]="row.y"
              [attr.width]="row.a"
              height="5"
            />
            <rect
              [attr.class]="row.tone"
              [attr.x]="166 + row.indent * 14 + row.a"
              [attr.y]="row.y"
              [attr.width]="row.b"
              height="5"
            />
          }
        }
        <!-- Competing bids, with one selected -->
        @case ('bids') {
          <path class="wire" d="M176 26V194" stroke-dasharray="3 5" />
          @for (bid of bids; track bid.y) {
            <circle [attr.class]="bid.won ? 'accent' : 'mid'" cx="58" [attr.cy]="bid.y + 9" r="9" />
            <rect
              [attr.class]="bid.won ? 'accent' : 'mid'"
              x="80"
              [attr.y]="bid.y"
              [attr.width]="bid.w"
              height="18"
              rx="2"
            />
          }
          <path class="tick" d="M53.5 109.5l3.5 3.5 6-7" />
        }
      }
    </svg>
  `,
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
