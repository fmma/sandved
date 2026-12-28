# Design

The look follows the festival's design manual ("Designmanual", version 1.0 /
2027, in the working group's Drive folder). The manual describes a warm,
handmade expression inspired by festival posters from the 1960s and 1970s. It
stays the same from year to year. Dates, programmes and selected motifs change.

## Colours

The colours are CSS variables at the top of `public/css/styles.css`. Use the
variables, not hex values.

| Manual name | Hex | Variable | Use |
|---|---|---|---|
| Skovgrøn | `#15231B` | `--sf-forest` | Text, dark surfaces |
| Vintage creme | `#F4E8D1` | `--sf-cream` | Page background |
| Gylden sol | `#E9A32D` | `--sf-gold` | Buttons, active menu item, details |
| Naturgrøn | `#39513A` | `--sf-green` | Borders, secondary surfaces |
| Terrakotta | `#B64D2B` | `--sf-terracotta` | Links |
| Olivengrøn | `#979C76` | `--sf-olive` | Accent |
| Petroleumsblå | `#307B86` | `--sf-petrol` | Accent, focus |
| Midnatsblå | `#203D59` | `--sf-midnight` | Accent |
| Hvedegul | `#E5B56A` | `--sf-wheat` | Accent, table heads |
| Sand | `#EFDEC1` | `--sf-sand` | Alternate rows |

`--sf-paper` (`#FBF5E7`) is not in the manual. It is a lighter cream for cards
and form fields, used where the old site had white.

The manual recommends 50 % cream, 25 % forest green, 10 % nature green, 10 %
gold and 5 % for the other accents together. Do not use all the accents at
once.

## Fonts

All three come from Google Fonts and are linked in `index.html`.

| Font | Variable | Use |
|---|---|---|
| Anton | `--sf-font-title` | Page titles, countdown. Upper case. |
| Oswald | `--sf-font-sub` | Menu, dates, subheadings, footer |
| Montserrat | `--sf-font-body` | Body text |

## Font sizes

The manual warns against many font sizes. The stylesheet has five, as CSS
variables. Use them, and do not add a size.

| Variable | Size | Use |
|---|---|---|
| `--sf-text-s` | 1rem | Menu, labels, notes, footer |
| `--sf-text-m` | 1.15rem | Body text |
| `--sf-text-l` | 1.4rem | Subheadings, buttons, the name in the top bar |
| `--sf-text-xl` | 1.8rem | Page titles |
| `--sf-text-xxl` | 2.3rem | The headline under the hero, the countdown |

The pages that are hidden until their content is ready (the calendar on
Tjanser, the activity cards, the programme table) still have sizes of their
own.

## Handmade details

These carry the manual's "organic shapes and light vintage texture". All are
drawn in CSS. No image file is needed.

- Paper grain. `--sf-grain` is a small noise image. The page background and the `.sf-content` cards use it.
- Brush stroke. `--sf-brush` is a `clip-path` with ragged ends, like the date banner on the poster. The countdown and the line under a page title use it.
- Sun and hills. `.sf-horizon` above the footer draws a sun with rays behind two hills, as in the logo.
- Uneven corners. A `.sf-content` card has a different radius in each corner.

Keep the details few. The manual asks for a calm layout.

## Rules from the manual

- Dark text on a light background, or light text on forest green.
- No light yellow text on cream.
- No pure white surfaces and no pure black text as the default.
- No neon colours, no glossy 3D graphics, no stock images that break the style.
- One strong motif, one clear headline and one clear action for each view.
- Not too much information in one view.
- Only the three font families, and few font sizes.
- Organic shapes and a light vintage texture. No stiff corporate design.
- Reuse the sun rays, the rainbow, the ears of corn, the hills, the stars and the brush strokes as secondary details.
- Personality, humour and community.
- Use the logo with its own colours and proportions. Keep about 10 % of its width free around it.
- Maps and practical material: readability comes first. A legend uses the same fonts on warm cream, with forest green text and gold or terracotta number markers. Every item has a number or a label.

## Page structure

The structure follows the manual's principle layout for the website (page 6).
`sf_app.ts` renders, from the top:

1. A forest green top bar with the logo and the name to the left and the menu to the right. The bar sticks to the top of the window. Below 1050 px the menu folds into a "Menu" button. That is the width the menu items need to stand on one row. Raise the limit in the stylesheet when a page is added to the menu.
2. The wide poster as the hero image.
3. One headline, one line with the dates and the address, and one gold button to Pris og tilmelding. The button is left out on that page.
4. The page.
5. The sun and the hills, then the footer. The footer is forest green with centred cream text, as in the working group's sketch. It holds a short text about the community with a link to the Facebook group, then a line, the festival name, the tagline and the copyright line. Only the Facebook icon is gold.

A page puts its text in a `.sf-content` card and starts with an `h3` title. A
page that is only an image (the map, a poster) uses `.sf-content-special`.

A menu click scrolls to the page content, below the sticky bar.
`scroll-padding-top` on `html` holds the height of the bar, and `sf_app.ts`
keeps the height up to date in `--sf-bar-h`.

The hero image carries the festival name and the dates as part of the picture.
Its `alt` text and the line under the headline repeat the dates as text. Update
both when the poster changes.
