# portfolio

Personal portfolio of Mehul Prajapati, Full Stack Developer (Angular, Node.js, NestJS). Built with Angular.

## Run locally

Needs Node.js 22.12 or newer.

```bash
npm install
npm start        # dev server at http://localhost:4200
npm test         # unit tests
npm run build    # production build in dist/portfolio/browser
```

If `npm install` stops with `Cannot read properties of null (reading 'edgesOut')`, that is an npm 10 bug; use `npm ci` or `npx npm@11 install`.

## Editing

All text lives in `src/app/data/portfolio.ts`. Colours and shared styles are in `src/styles.scss`.

## Deploy

Merging to `main` does not publish the site. To publish, open **Actions → Deploy to GitHub Pages → Run workflow** on GitHub and keep the branch set to `main`. The workflow runs the tests, builds the site and deploys it.
