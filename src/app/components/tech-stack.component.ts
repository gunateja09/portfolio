import { Component, inject } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { RevealDirective } from '../reveal.directive';
import { TECH_STACK } from '../portfolio-data';

@Component({
  selector: 'app-tech-stack',
  imports: [RevealDirective],
  template: `
    <section class="section-pad section-soft" id="tech">
      <div class="container">
        <div class="section-head" appReveal>
          <p class="eyebrow">Tech Stack</p>
          <h2>Tools I use to ship.</h2>
          <p>A focused toolkit spanning the full stack — backend, frontend, data, and DevOps.</p>
        </div>
        <div class="tech-grid">
          @for (tech of techs; track tech.name; let i = $index) {
            <div class="tech-card reveal" [class]="'d' + ((i % 4) + 1)" appReveal>
              <div class="tech-icon" [innerHTML]="tech.icon"></div>
              <div class="tech-name">{{ tech.name }}</div>
              <div class="tech-tag">{{ tech.tag }}</div>
            </div>
          }
        </div>
      </div>
    </section>
  `,
})
export class TechStackComponent {
  private readonly sanitizer = inject(DomSanitizer);

  readonly techs: { name: string; tag: string; icon: SafeHtml }[] = TECH_STACK.map(
    (t) => ({
      name: t.name,
      tag: t.tag,
      icon: this.sanitizer.bypassSecurityTrustHtml(t.svg),
    }),
  );
}
