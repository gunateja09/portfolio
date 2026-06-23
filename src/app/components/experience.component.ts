import { Component } from '@angular/core';
import { RevealDirective } from '../reveal.directive';
import { TIMELINE } from '../portfolio-data';

@Component({
  selector: 'app-experience',
  imports: [RevealDirective],
  template: `
    <section class="section-pad section-dark" id="experience">
      <div class="container">
        <div class="section-head" appReveal>
          <p class="eyebrow">Experience</p>
          <h2>A timeline of growth.</h2>
        </div>
        <div class="timeline">
          @for (entry of timeline; track entry.role; let i = $index) {
            <div class="tl-item reveal" [class]="'d' + i" appReveal>
              <span class="tl-dot"></span>
              <div class="tl-date">{{ entry.date }}</div>
              <h3>{{ entry.role }}</h3>
              <div class="role-co">{{ entry.company }}</div>
              <p>{{ entry.description }}</p>
            </div>
          }
        </div>
      </div>
    </section>
  `,
})
export class ExperienceComponent {
  readonly timeline = TIMELINE;
}
