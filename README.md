# Prince Khatik, portfolio

React 19 + Vite 6 + Tailwind 4 + framer-motion. Live at https://www.princekachhwaha.tech

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint     # type check
npm run build    # production build in dist/
```

## Editing content

- Projects: `src/data/projects.ts` (featured cards and the "More projects" list). An empty `live` or `code` hides that button.
- Links, email, resume path: `src/data/site.ts`
- Project media: `public/projects/<slug>.webp` is the card image. Add `public/projects/<slug>.mp4` and set `video: true` on the project to loop a clip in the card.
- Resume: replace `public/Prince_Khatik_Resume.pdf`
- Link preview image (LinkedIn, X): `public/og.png`, 1200x630
- Theme colors and fonts: `src/index.css`

`GITHUB_TOKEN` (optional, see `.env.example`) is only used by `/api/github/repos`. Private repos are never shown.
