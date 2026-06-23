import { Component } from '@angular/core';
import { NavComponent } from './components/nav.component';
import { HeroComponent } from './components/hero.component';
import { AboutComponent } from './components/about.component';
import { TechStackComponent } from './components/tech-stack.component';
import { ProjectsComponent } from './components/projects.component';
import { ExperienceComponent } from './components/experience.component';
import { ContactComponent } from './components/contact.component';
import { FooterComponent } from './components/footer.component';

@Component({
  selector: 'app-root',
  imports: [
    NavComponent,
    HeroComponent,
    AboutComponent,
    TechStackComponent,
    ProjectsComponent,
    ExperienceComponent,
    ContactComponent,
    FooterComponent,
  ],
  template: `
    <app-nav />
    <app-hero />
    <app-about />
    <app-tech-stack />
    <app-projects />
    <app-experience />
    <app-contact />
    <app-footer />
  `,
})
export class App {}
