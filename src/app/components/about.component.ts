import { Component } from '@angular/core';
import { RevealDirective } from '../reveal.directive';

@Component({
  selector: 'app-about',
  imports: [RevealDirective],
  template: `
    <section class="section-pad section-light" id="about">
      <div class="container">
        <div class="section-head" appReveal>
          <p class="eyebrow">About Me</p>
          <h2>Engineering thoughtful, end-to-end products.</h2>
        </div>
        <div class="about-grid">
          <div class="about-text" appReveal>
            <h3>Hi, I'm Gunateja.</h3>
            <p>
              I'm a Full-Stack Java Developer who loves turning complex problems into clean,
              scalable solutions. My focus is on building resilient backends with Spring Boot
              and crafting responsive, intuitive front-ends in Angular.
            </p>
            <p>
              I care deeply about real-time experiences — WebSockets, live data, and the small
              interactions that make software feel alive. When I'm not shipping features, I'm
              refining architecture and chasing that last bit of performance.
            </p>
            <div class="about-stats">
              @for (stat of stats; track stat.label) {
                <div class="stat">
                  <div class="num">{{ stat.num }}</div>
                  <div class="lbl">{{ stat.label }}</div>
                </div>
              }
            </div>
          </div>
          <div class="about-art reveal d2" appReveal>
            <span class="float-chip chip-1">Spring Boot</span>
            <span class="float-chip chip-2">Angular</span>
            <span class="float-chip chip-3">WebSockets</span>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class AboutComponent {
  readonly stats = [
    { num: '5+', label: 'Years building software' },
    { num: '20+', label: 'Projects delivered' },
    { num: '∞', label: 'Cups of coffee' },
  ];
}
