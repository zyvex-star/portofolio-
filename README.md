# ZYVEX Portfolio

Personal portfolio website for ZYVEX. Built with plain HTML, CSS, JavaScript, and SVG.

## Run locally
Open `index.html` in a browser, or serve the folder with a local static server.

## Pages
- `index.html` — home and selected work
- `about.html` — about ZYVEX
- `projects.html` — project details
- `contact.html` — contact links

## Before publishing
1. Replace `hello@your-domain.com` in `contact.html` with your real contact email (and delete the "(ganti dengan email kamu)" hint).
2. Confirm the GitHub profile URL in `contact.html`.
3. Add your preferred domain and update metadata if needed.
4. Review project descriptions and statuses so they match the latest releases.
5. Deploy the folder to your preferred static hosting provider.

No build step or framework required.

## Notes
- Header is a floating pill navbar; on mobile the hamburger animates into an X.
- Splash screen plays once per browser-tab session, then the iOS-style greeting appears (day, date and time come from the visitor's device clock).
- Add `?intro` to any URL (e.g. `index.html?intro`) to replay the splash. To replay the greeting on every load, set `showOncePerSession` to `false` in `script.js`.
- Brand colors follow the logo: change `--accent` in `styles.css` to re-theme.
- Logos live in `assets/` (`zyvex-mark.png`, `zvx-ai-cli.webp`, `zvx-design-to-code.webp`, `zvx-store.webp`).
