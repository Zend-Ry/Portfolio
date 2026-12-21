# Riley Daigle — portfolio

React + Vite + Tailwind build of the "F · Swirl" design in Penpot (file "Portfolio redesign").

```sh
npm install
npm run dev      # local dev server
npm run build    # static site in dist/
```

- Projects live in `src/data/projects.ts`. Each one gets a card on Home (newest 4), a card on `/projects` and a page at `/projects/<slug>`. Media without `src` shows a placeholder.
- The résumé is `src/assets/resume.pdf`.
- Links, skills, experience and hero quotes are in `src/data/site.ts`.
- Colours rotate daily between three palettes (`src/theme.ts`, `src/index.css`).
- The site uses client-side routes, so the web server must send `index.html` for unknown paths (nginx: `try_files $uri /index.html;`).
