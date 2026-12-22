# <img src="public/favicon.svg" width="34" alt=""> Personal Portfolio

My personal portfolio: projects, experience and the stack I work with.

## Description

A small site in three pages: the projects on the home page, an about page with my experience, and a stack page with the tools I use.

It is built with Nuxt 4 and Bootstrap, styled in SCSS. All the content lives in JSON files, so you change the texts without touching the components.

## Getting started

### Dependencies

- Node.js 20 or later (npm included)
- Nuxt 4, Bootstrap 5, Sass and Font Awesome, installed with npm

### Installing

```bash
git clone https://github.com/andrea-salvalaggio/portfolio.git
cd portfolio
npm install
```

### Executing the program

```bash
npm run dev        # site at http://localhost:3000
npm run build      # production build
npm run generate   # static build
npm run preview    # serve the build
```

### Editing the content

The content lives in `app/data/`:

- `projects.json`: the projects on the home page.
- `experiences.json`: the experience on the about page.
- `stacks.json`: the tools on the stack page.
- `connections.json`: links and contacts. The contact button in the header uses its `mailto:` entry.

### Configuration

Set `NUXT_PUBLIC_SITE_URL` to the production domain, for example `https://example.com`. Canonical links and `og:url` need it; without it, `og:image` falls back to the origin the page is served from.

## Help

Check the code before you push:

```bash
npm run lint         # ESLint, lint:fix to fix
npm run typecheck    # nuxt typecheck
npm test             # Vitest, test:watch to watch
```

## Authors

Andrea Salvalaggio — [@andrea-salvalaggio](https://github.com/andrea-salvalaggio)

## License

MIT. See [LICENSE](LICENSE).
