import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  template: `
    <footer class="footer">
      <div class="container">
        <div class="footer-brand">Gunateja Bodhanapati</div>
        <ul class="footer-links">
          <li><a href="#about">About</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact</a></li>
          <li><a href="https://github.com/gunateja09" target="_blank" rel="noopener">GitHub</a></li>
          <li><a href="https://www.linkedin.com/in/guna-teja-bodhanapati" target="_blank" rel="noopener">LinkedIn</a></li>
        </ul>
        <div class="footer-copy">© {{ year }} Gunateja Bodhanapati.</div>
      </div>
    </footer>
  `,
})
export class FooterComponent {
  readonly year = new Date().getFullYear();
}
