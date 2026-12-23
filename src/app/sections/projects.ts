import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PROJECTS } from '../data/portfolio';
import { Reveal } from '../shared/reveal';
import { ProjectVisual } from './project-visual';

@Component({
  selector: 'app-projects',
  imports: [ProjectVisual, Reveal],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './projects.html',
  styleUrl: './projects.scss',
})
export class Projects {
  protected readonly projects = PROJECTS;
}
