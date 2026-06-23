import { Component, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { FormsModule, NgForm } from '@angular/forms';
import { RevealDirective } from '../reveal.directive';

@Component({
  selector: 'app-contact',
  imports: [FormsModule, RevealDirective],
  template: `
    <section class="section-pad section-soft" id="contact">
      <div class="container">
        <div class="section-head" appReveal>
          <p class="eyebrow">Contact</p>
          <h2>Let's build something.</h2>
          <p>Have a project in mind or just want to say hi? My inbox is always open.</p>
        </div>
        <div class="contact-wrap" appReveal>
          <div class="social-row">
            <a href="mailto:gunateja.bodhanapati@cognizant.com" class="social-link">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 5L2 7"/></svg>
              Email
            </a>
            <a href="https://www.linkedin.com/in/guna-teja-bodhanapati" target="_blank" rel="noopener" class="social-link">
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14zM8.34 18.34V9.99H5.67v8.35h2.67zM7 8.81a1.55 1.55 0 1 0 0-3.1 1.55 1.55 0 0 0 0 3.1zm11.34 9.53v-4.58c0-2.45-1.31-3.59-3.06-3.59-1.41 0-2.04.78-2.39 1.32v-1.13h-2.66c.04.75 0 8.35 0 8.35h2.66v-4.66c0-.24.02-.48.09-.65.19-.48.63-.97 1.36-.97.96 0 1.34.73 1.34 1.8v4.48h2.66z"/></svg>
              LinkedIn
            </a>
            <a href="https://github.com/gunateja09" target="_blank" rel="noopener" class="social-link">
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12c0 4.42 2.87 8.17 6.84 9.5.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02A9.56 9.56 0 0 1 12 6.8c.85 0 1.71.12 2.51.34 1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.94.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10.01 10.01 0 0 0 22 12c0-5.52-4.48-10-10-10z"/></svg>
              GitHub
            </a>
          </div>
          <form class="contact-form" #f="ngForm" (ngSubmit)="onSubmit(f)" novalidate>
            <div class="row">
              <div class="field">
                <label for="name">Name</label>
                <input type="text" id="name" name="name" placeholder="Your name"
                       ngModel required />
              </div>
              <div class="field">
                <label for="email">Email</label>
                <input type="email" id="email" name="email" placeholder="you@example.com"
                       ngModel required email />
              </div>
            </div>
            <div class="field">
              <label for="message">Message</label>
              <textarea id="message" name="message" placeholder="Tell me about your project..."
                        ngModel required></textarea>
            </div>
            <button type="submit" class="btn btn-primary" style="justify-content:center;"
                    [disabled]="sending()">
              {{ sending() ? 'Sending…' : 'Send Message' }}
            </button>
            <p class="form-note" [class.ok]="sent()">{{ note() }}</p>
          </form>
        </div>
      </div>
    </section>
  `,
})
export class ContactComponent {
  private readonly http = inject(HttpClient);

  /** FormSubmit delivers submissions to this inbox. */
  private readonly endpoint = 'https://formsubmit.co/ajax/gunatej09@gmail.com';

  readonly note = signal('');
  readonly sent = signal(false);
  readonly sending = signal(false);

  onSubmit(form: NgForm): void {
    if (form.invalid) {
      this.sent.set(false);
      this.note.set('Please fill in all fields with a valid email.');
      form.control.markAllAsTouched();
      return;
    }

    const { name, email, message } = form.value;
    this.sending.set(true);
    this.sent.set(false);
    this.note.set('');

    this.http
      .post<{ success: string; message: string }>(this.endpoint, {
        name,
        email,
        message,
        _subject: `Portfolio contact from ${name}`,
        _template: 'table',
      })
      .subscribe({
        next: () => {
          this.sending.set(false);
          this.sent.set(true);
          this.note.set(
            `Thanks, ${name}! Your message has been sent. I'll reply to ${email} soon.`,
          );
          form.resetForm();
        },
        error: () => {
          this.sending.set(false);
          this.sent.set(false);
          this.note.set(
            'Something went wrong sending your message. Please email me directly instead.',
          );
        },
      });
  }
}
