# Ved Verdens Ende: instructions for agents

Website for the festival Ved Verdens Ende in Sandved. The site is a
single-page Lit app built with Vite. All text on the site is Danish. `main`
holds the site for the coming festival, 28. - 31. juli 2027.

## Read first

- `docs/design.md`. Colours, fonts and layout rules from the festival's design manual. Read it before a change to markup or CSS.
- `docs/media.md`. How images and video are converted and hosted on snesl.dk.
- `docs/release.md`. Deploy targets, the yearly rollover and the archive branches.

## Commands

```bash
npm install                 # Once, and after a change to package.json
npm run dev -- --no-open    # Dev server at http://localhost:3000, no browser launch
npm run check               # Typecheck with tsc
npm test                    # Typecheck and production build
```

The NixOS development machine has no Node on the PATH. Prefix a command there
with `nix shell nixpkgs#nodejs -c`, for example
`nix shell nixpkgs#nodejs -c npm test`.

## Layout

- `index.html`. Page shell, Open Graph tags and font links.
- `src/sf_app.ts`. Header, menu, hash routing and footer.
- `src/sf_<page>.ts`. One component for each page.
- `src/tjanser/*.ts`. Info cards for the duties and activities on the Tjanser page.
- `public/css/styles.css`. The only stylesheet. The palette is a set of CSS variables at the top.
- `docs/`. Documentation for agents and maintainers.

## How the site works

Each page is a Lit component named `sf-<page>` in `src/sf_<page>.ts`. A
component sets `renderRoot = this`. It renders into the light DOM, and the
global stylesheet applies. Do not add shadow DOM or styles scoped to a
component.

`sf_app.ts` imports every page, lists the visible pages in `menu_items` and
maps the URL hash to a component in `renderPage()`. The hash is `#page` or
`#page:anchor`. The part after the colon is an element id on the page, as in
`#praktisk:q2`.

A visit without a hash first shows the intro overlay. The overlay has two
steps: the festival video, then the quotes of the working group, typed out as
a message thread (`src/sf_intro.ts`). Each step ends with a "Kom ind" button,
and the second one opens the site. A URL with a hash skips the overlay.
`src/arbejdsgruppe.ts` holds the working group's names, contact details,
quotes and card images, for the thread and for the Kontakt page.
`src/facebook.ts` holds the link to the festival's Facebook group and the
Facebook icon, for the footer and the pages.

A new page needs four things: the component file, an import in `sf_app.ts`, a
case in `renderPage()` and an entry in `menu_items`. A page that is not ready
stays out of `menu_items`. When other pages link to that page, add its id to
`pending_pages`, and the link shows a placeholder.

The feedback page and the media page store data on snesl.dk through
`@fmma-npm/http-client`. The database keys carry the year (`sf2027_feedback`,
`sf2027_images`). The dev server uses the same production store. Do not submit
feedback or upload files from a test run.

## Content

The festival's working group owns the text and the images. The content for a
year arrives as a Google Doc named "Hjemmeside <year>" in the working group's
shared Drive folder for that year, with the image files next to the doc. The
doc marks what changed from the current site.

Copy the Danish text as written. Do not rewrite it or translate it, and do not
add text of your own without saying so in the report. When the doc is unclear
(a date that does not exist, an image that is missing), report the point to
the maintainer and state which reading you used.

## Verification

The project has no unit tests. `npm test` runs the typecheck and a production
build, and CI runs the same on every push. Neither looks at the pages.

Check a change to markup or CSS in a browser, at desktop width and at 390 px.
With the dev server running, headless Chromium takes a screenshot:

```bash
chromium --headless --hide-scrollbars --virtual-time-budget=6000 \
    --window-size=390,1900 --screenshot=/tmp/om.png 'http://localhost:3000/#om'
```

On NixOS, prefix the command with `nix shell nixpkgs#chromium -c`. State in the
report which pages were looked at and which were not.

## Commits

The subject has the form `[Component] Description`, in the imperative and
under 72 characters, for example `[Sang] Add dance cues`. The component is the
page or the area, as used in `git log`. Sign off every commit with
`git commit -s`. Record agent assistance with an `Assisted-by:` trailer before
the sign-off. Do not add `Co-Authored-By`.

## Steps for the maintainer

Do not do these without a go from the maintainer in the current session.

- `npm run release` and `npm run release-web`. They publish the site.
- An upload to snesl.dk. The file becomes public, and the API has no delete.
- A push to `main`.
