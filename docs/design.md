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

Fredoka is also linked. Only the activity cards on the Tjanser page use it.

## Rules from the manual

- Dark text on a light background, or light text on forest green.
- No light yellow text on cream.
- No pure white surfaces and no pure black text as the default.
- No neon colours, no glossy 3D graphics, no stock images that break the style.
- One strong motif, one clear headline and one clear action for each view.
- Use the logo with its own colours and proportions. Keep about 10 % of its width free around it.

## Page structure

`sf_app.ts` renders, from the top: a forest green bar with the logo, the name
and the dates; the wide poster as the hero image; the tagline; the menu as a
forest green band; the page; the footer. A page puts its text in a
`.sf-content` card. A page that is only an image (the map, a poster) uses
`.sf-content-special`.

The hero image carries the festival name and the dates as part of the picture.
Its `alt` text and the top bar repeat the dates as text. Update both when the
poster changes.
