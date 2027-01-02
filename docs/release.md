# Release and yearly rollover

## Hosting

The site is static. The server foadell serves
`/home/fmadsen/www_root/domains/vedverdensende.dk/` as
`https://vedverdensende.dk/`. A subdirectory there is a path on the site, so
several years can be online at once.

`npm run release` builds with `vite build --base <url>` and copies `build/` to
the server with `scp`. The base URL and the target directory are written in
the two `release` scripts in `package.json`. They must name the same path.
`release-web` is the same release through the SSH host alias `foadell-web`.

Only the maintainer runs a release. An agent prepares the change and reports
that the release is outstanding.

## The life of a year

1. Rollover. In the winter, `main` changes to the coming festival and releases to `/<year>/`. That is the test site for the working group. The site root still shows the previous year.
2. Switch to the root. When the working group has approved the test site, the previous year is archived and `main` releases to the site root.
3. Festival. More pages are filled in up to the festival (programme, duties, menus, merchandise).
4. After the festival. In 2025 the Feedback page and the "Billeder og Videoer" page were added to the menu then (branch `2025-feedback`). Both are commented out in `menu_items`.

## Rollover checklist

The content comes from the working group's doc for the year (see "Content" in
`AGENTS.md`).

1. Dates. Search for the old dates and the old year in `index.html` and `src/`. The countdown target is in `src/sf_about.ts`.
2. Release path. Set both `release` scripts in `package.json` to `/<year>/`, and `og:url` in `index.html` to the same URL.
3. Database keys. Change `DB_KEY` in `src/sf_feedback.ts` and `src/sf_media.ts` to the new year, so the new site starts with empty lists.
4. Menu. Keep the pages with new content in `menu_items` in `src/sf_app.ts`. Comment out the pages that still hold last year's content, and list them in `pending_pages`.
5. Archive link. Add the previous year to `src/sf_archive.ts`.
6. Images. Convert and host the new images (see `docs/media.md`). Update the hero image, its `alt` text and `og:image`.
7. Run `npm test` and look at every visible page (see "Verification" in `AGENTS.md`).
8. Before the first release of the year, create the directory on the server: `ssh foadell mkdir -p /home/fmadsen/www_root/domains/vedverdensende.dk/<year>`.

## Switch to the root

1. Archive the previous year. Create the branch `<previous year>` at the last commit of that year's site. On that branch, set both `release` scripts to `/<previous year>` and run the release from the branch. The directory `/<previous year>/` on the server still holds the redirect page and the old test files of that year, and the release overwrites them.
2. On `main`, set both `release` scripts and `og:url` to the site root.
3. Release `main`.
4. Redirect the test path. Copy `docs/redirect.html` to `/<year>/index.html` on the server: `scp docs/redirect.html fmadsen@foadell:/home/fmadsen/www_root/domains/vedverdensende.dk/<year>/index.html`. An old link to the test site then opens the site root, and not a copy that no longer follows the site.

## Branches

| Branch | Content |
|---|---|
| `main` | The site for the coming festival |
| `2026` | The 2026 site, released to `/2026` |
| `2025` | The 2025 site before the festival, released to `/2025` |
| `2025-feedback` | The 2025 site after the festival, with the feedback form |
