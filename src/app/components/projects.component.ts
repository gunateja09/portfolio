import { Component } from '@angular/core';
import { RevealDirective } from '../reveal.directive';
import { PROJECTS } from '../portfolio-data';

@Component({
  selector: 'app-projects',
  imports: [RevealDirective],
  template: `
    <section class="section-pad section-light" id="projects">
      <div class="container">
        <div class="section-head" appReveal>
          <p class="eyebrow">Projects</p>
          <h2>Things I've built.</h2>
          <p>Real-time, full-stack applications designed for scale and clarity.</p>
        </div>
        <div class="projects-grid">
          @for (project of projects; track project.title; let i = $index) {
            <article class="project-card reveal" [class.d2]="i === 1" appReveal>
              <div class="project-banner" [class]="project.bannerClass">
                <span class="glyph">{{ project.glyph }}</span>
                <span class="ptype">{{ project.type }}</span>
              </div>
              <div class="project-body">
                <h3>{{ project.title }}</h3>
                <p>{{ project.description }}</p>
                <div class="tags">
                  @for (tag of project.tags; track tag) {
                    <span class="tag">{{ tag }}</span>
                  }
                </div>
                <div class="project-actions">
                  <a [href]="project.demoUrl" class="btn btn-dark">View Project</a>
                  <a [href]="project.githubUrl" class="btn btn-outline">GitHub</a>
                </div>
              </div>
            </article>
          }
        </div>
      </div>
    </section>
  `,
})
export class ProjectsComponent {
  readonly projects = PROJECTS;
}
