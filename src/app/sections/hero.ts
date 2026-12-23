import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PROFILE } from '../data/portfolio';
import { Icon } from '../shared/icon';
import { HeroVisual } from './hero-visual';

@Component({
  selector: 'app-hero',
  imports: [HeroVisual, Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
})
export class Hero {
  protected readonly profile = PROFILE;
}
