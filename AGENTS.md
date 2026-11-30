# fitzsimons.dev

Devin's personal site, built with Astro and Tailwind. Blog posts are Markdown files in `src/content/blog/`.

## Pushing deploys

Netlify builds and publishes every push to `master`. There is no staging step, so a push is a release.

## Before pushing

- Run `npm run test:mobile`. It builds the site and loads every page at two phone widths, failing if anything runs off the edge of the screen. A pre-push hook runs it too, and GitHub Actions runs it on every push.
- The first time on a new machine, run `npm install` and then `npx playwright install chromium`.
- For any visible change, look at it at phone width as well as desktop before calling it done. A passing build says nothing about layout.

## Images in posts

Put a post's images in a folder next to it, `src/content/blog/<post-name>/`, and link them with a relative path: `![alt text](./<post-name>/picture.png)`. Astro then converts them to WebP, adds their width and height, and lazy-loads them. Images in `public/` are served untouched, so don't put post images there.

## Layout notes

- Code blocks must scroll sideways inside themselves and never widen the page. The blog column in `src/layouts/BlogLayout.astro` is `w-full` for that reason.
- Long words in headings wrap (`break-words` on the same element).
