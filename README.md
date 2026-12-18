# QGENZ DESIGN — Next.js migration

Node.js 20.9+ (22 LTS recommended). Run `npm install`, `npm run dev`, then open http://localhost:3000. Run `npm run typecheck` and `npm run build` before deployment; `npm start` serves the production build.

Migrated from supplied Vite project. Original section components, service data, Pexels image URLs and motion effects retained; mobile hero, swipeable industries, service cards, footer and heading scroll effects added. Approved Q and GENZ artwork included locally. No Bolt files or Vite dependencies. Tailwind v4 CSS-first tokens.

Contact form validates locally but does not send or store enquiries. Configure a real endpoint before launch. Set NEXT_PUBLIC_SITE_URL to the confirmed domain for canonical metadata. Original remote photos and Google Fonts require network access; availability and licensing should be checked before launch. No database added.

Build verification: package registry unavailable in the migration environment; dependencies and lockfile could not be installed/generated. Run npm install locally and commit the resulting package-lock.json. Browser visual parity and production build remain unverified.
