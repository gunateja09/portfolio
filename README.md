# Portfolio — Gunateja Bodhanapati

A personal portfolio for a Full-Stack Java Developer, built with **Angular 21**
(standalone components, signals). Apple-inspired minimalist design with
scroll-triggered reveal animations, a parallax hero, and a responsive layout.

## Tech

- Angular 21 (standalone components, signals, new control flow)
- Custom `appReveal` directive using `IntersectionObserver`
- Template-driven contact form with validation
- Plain CSS design system (no UI framework)

## Sections

Hero · About · Tech Stack · Projects · Experience timeline · Contact · Footer

## Develop

```bash
npm install
npm start          # dev server at http://localhost:4200
```

## Build

```bash
npm run build      # production build to dist/portfolio/browser
```

## Deploy

Pushing to `main` triggers the GitHub Actions workflow in
[.github/workflows/deploy.yml](.github/workflows/deploy.yml), which builds the
app and publishes it to GitHub Pages automatically.

Live site: `https://<your-username>.github.io/<repo-name>/`
