import { Component, HostListener, signal } from '@angular/core';

@Component({
  selector: 'app-hero',
  template: `
    <section class="hero" id="hero">
      <div class="hero-bg" [style.transform]="bgTransform()"></div>
      <div class="hero-grain"></div>
      <div
        class="hero-content"
        [style.transform]="contentTransform()"
        [style.opacity]="contentOpacity()"
      >
        <p class="hero-eyebrow">Full-Stack Java Developer</p>
        <h1>Gunateja<br />Bodhanapati</h1>
        <p class="tagline">
          I build fast, real-time web applications — from the JVM to the browser.
        </p>
        <div class="cta-row">
          <a href="#projects" class="btn btn-primary">View My Work</a>
          <a href="#contact" class="btn btn-ghost">Get in Touch</a>
        </div>
      </div>
      <div class="scroll-hint">SCROLL ↓</div>
    </section>
  `,
})
export class HeroComponent {
  readonly contentTransform = signal('translateY(0)');
  readonly contentOpacity = signal(1);
  readonly bgTransform = signal('translateY(0)');

  private readonly reduced =
    typeof matchMedia !== 'undefined' &&
    matchMedia('(prefers-reduced-motion: reduce)').matches;

  @HostListener('window:scroll')
  onScroll(): void {
    if (this.reduced) return;
    const y = window.scrollY;
    const vh = window.innerHeight;
    if (y >= vh) return;
    this.contentTransform.set(`translateY(${y * 0.35}px)`);
    this.contentOpacity.set(Math.max(0, 1 - y / (vh * 0.8)));
    this.bgTransform.set(`translateY(${y * 0.18}px)`);
  }
}
