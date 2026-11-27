# Portfolio (Next.js, static)

## Run

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static site in ./out
```

## Customize

- `data/profile.ts` – your name, bio, skills, links
- `data/projects.ts` – your projects. `github` and `demo` are optional; the button only shows if the link is set.
- `public/projects/` – drop screenshots here (about 800x500) and point `image` to them.

## Deploy

Upload the `out/` folder to Netlify, Vercel, Cloudflare Pages or GitHub Pages.
For GitHub Pages under `user.github.io/repo`, set `basePath` in `next.config.mjs`.
