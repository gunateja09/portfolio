import { Component, HostListener, signal } from '@angular/core';

@Component({
  selector: 'app-nav',
  template: `
    <nav class="nav" [class.solid]="solid()">
      <div class="container">
        <a href="#hero" class="nav-logo">GB.</a>
        <ul class="nav-links" [class.open]="menuOpen()">
          @for (link of links; track link.id) {
            <li><a [href]="'#' + link.id" (click)="closeMenu()">{{ link.label }}</a></li>
          }
        </ul>
        <button class="nav-toggle" aria-label="Toggle menu" (click)="toggleMenu()">
          <span></span><span></span><span></span>
        </button>
      </div>
    </nav>
  `,
})
export class NavComponent {
  readonly solid = signal(false);
  readonly menuOpen = signal(false);

  readonly links = [
    { id: 'about', label: 'About' },
    { id: 'tech', label: 'Tech Stack' },
    { id: 'projects', label: 'Projects' },
    { id: 'experience', label: 'Experience' },
    { id: 'contact', label: 'Contact' },
  ];

  @HostListener('window:scroll')
  onScroll(): void {
    this.solid.set(window.scrollY > 40);
  }

  toggleMenu(): void {
    this.menuOpen.update((v) => !v);
  }

  closeMenu(): void {
    this.menuOpen.set(false);
  }
}
