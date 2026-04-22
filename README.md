# Internsio

Demo site scaffold (Vite + TypeScript). Use this folder as your Cursor workspace so edits line up with GitHub Desktop.

## Open in Cursor

1. **File → Open Folder**
2. Choose: `C:\Users\jdjmf\OneDrive\Documents\GitHub\internsio`

That switches you off other projects (for example Vinyl Vista) for this repo.

## Local development

```bash
npm install
npm run dev
```

## Ship to GitHub (then your host deploys)

1. In GitHub Desktop: you should see the new files.
2. Commit with a message, then **Push origin**.

If Netlify/Vercel/GitHub Pages is connected to this repo, a push to the tracked branch triggers a new deployment.

## Production build

```bash
npm run build
```

Output is in `dist/`. Point your host’s build command to `npm run build` and publish directory to `dist` if you use a static host.
