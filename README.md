# Ledgerworks landing page

A responsive landing page for a white-label bookkeeping, payroll, and tax-preparation service serving CPA firms in King County, Washington.

## Run locally

You need Node.js 22 or newer.

```bash
npm install
npm run dev
```

Open the local address shown in the terminal.

## Build for production

```bash
npm run build
npm start
```

## Customize

- Edit the company name and email at the top of `app/page.tsx`.
- Edit page content and sections in `app/page.tsx`.
- Edit colors, typography, spacing, and responsive styles in `app/globals.css`.
- The lead form currently works in demo mode. Connect its `submit` function to Supabase or your preferred form service before publishing.

## Upload to GitHub

```bash
git init
git add .
git commit -m "Initial Ledgerworks landing page"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
git push -u origin main
```
