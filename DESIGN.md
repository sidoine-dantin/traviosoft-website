# Design and content rules

Standing rules for the website (and the ads, emails and brand profiles that share its look and voice). They come from the owner's review of every draft and preview up to 20 November 2026. Where two remarks conflicted, the latest one is the rule. Check a change against this file and `MOBILE.md` before pushing.

Code: tokens in `src/app/globals.css`, fonts in `src/app/[locale]/layout.tsx`, prices in `src/content/prices.ts`.

## 1. Purpose first

Every colour, shape, detail and movement has a reason the visitor could guess. If it is there only to fill space, remove it.

- No filler data: no invoice numbers on brand cards, no step numbers, no numbered or colour-coded menus.
- No decoration without meaning. Map contour lines were rejected; the dotted routes stay because they echo the logo.
- Each section has its own visual. Never show the same picture twice on a page.

## 2. Colour (palette A)

| Role | Token | Hex |
|---|---|---|
| Page background | `--cream` | #F7F8F6 |
| Surface (cards) | `--cream-2`, `--white` | #FCFDFB |
| Text | `--ink` | #14231E |
| Muted text | `--muted` | #5E6661 |
| Lines | `--line` | #E3E6E2 |
| Brand green (buttons, links) | `--green` | #015D47 |
| Dark green (dark sections, text on yellow) | `--deep` | #013A2D |
| Yellow accent | `--yellow` | #E0F354 |

- No orange anywhere: it reads as a status colour (importance, danger). No beige or cream tints.
- Never pure white (#FFFFFF) or pure black (#000000), shadows included.
- Colour is welcome for character as backgrounds, panels and background shapes, because those imply no meaning.
- Never give items of a list, pills or tags different colours: the visitor reads a meaning into it. The only coloured pills are statuses (green done, yellow waiting), and a status always carries a word, never colour alone.
- Large yellow areas never sit next to mid green (they vibrate). Yellow pairs with dark green. Text on yellow is dark green.
- Text pairs to avoid: dark green on green, muted on green.

## 3. Type and logo

- Schibsted Grotesk for titles (bold 700) and all text.
- Bricolage Grotesque only for the logo and price figures.
- Rejected, do not bring back: Funnel Display ("AI coded"), Archivo bold, Bricolage everywhere, DM Mono or any mono font.
- Logo: lowercase "traviosoft" in Bricolage with the yellow disc and dotted route. Never an uppercase condensed wordmark.

### Typography details (owner, 20 November 2026)

- Tabs and other selectable labels reserve their bold width, so selecting one never shifts the layout: the label is an `inline-grid` with a hidden bold copy of the text in the same cell (`::after { content: attr(data-text); font-weight: 700; visibility: hidden }`, both in `grid-area: 1 / 1`).
- Labels and buttons use `text-box-trim: trim-both; text-box-edge: cap alphabetic`, so the text sits truly centred.
- Links use `text-underline-offset: 0.2em`, so the underline clears g and y (the hover state drops it a little further, section 5).
- Superscripts (the price asterisk) use `line-height: 0; position: relative; vertical-align: baseline; top: -0.5em`, so they never push lines apart.
- Headlines use a fluid size with `clamp()` (for example `clamp(2rem, 1rem + 5vw, 4rem)`) instead of jumping at breakpoints.
- Acronyms (VAT, DMC, REAV) use `font-variant-caps: all-small-caps` instead of full capitals.
- Quotes and apostrophes are always curly in visible text, with each language's own marks (“ ” ’ in English, « » in French, « » or “ ” in Spanish, Italian and Portuguese). Never straight ' or ".
- File names truncate in the middle so the extension stays visible: in a flex row, the name part has `overflow: hidden; text-overflow: ellipsis; white-space: nowrap` and the extension `flex-shrink: 0`.
- Narrow columns use `hyphens: auto`, with the page's real language in the `lang` attribute of `<html>`.
- Card titles stop at two lines (`line-clamp: 2`, with the `-webkit-` fallback).
- Text is left-aligned. Centre only a short title or a single line, never a paragraph or a form.

## 4. No AI look

- No capitalised labels or eyebrows above titles, no full stop at the end of a title, no mono text, no tight letter-spacing (logo excepted).
- No pill rows, no section numbers, no "1 of 4" breadcrumbs.
- Cards and paragraphs do not all have the same length. Some are a few words, some longer.
- No "Premium" pill next to features. Which plan includes what appears only on the Pricing page.
- No emojis anywhere (site, ads, posts, emails). Icons only from one consistent set, and as few as possible. No decorative status dots.
- **No separator lines, ever.** No border between items, no hairline under a header or a sticky bar, no rail beside a list, no row lines in tables or product mocks, no `<hr>`. Separate things with space and grouping, type (weight, size, a green title), soft tinted surfaces (`--tint` zebra rows, rounded `--white` panels on the page background, a background change between sections), a green dot for the current item, and a soft green-tinted shadow under a sticky bar. Lines that carry meaning stay: the dotted route of a timeline, field and button outlines.

## 5. Shape and motion

- Round shapes are true circles, one radius, never ellipses or ovals (owner, 19 November 2026). This covers background shapes on the site, banners, covers and ads.
- Tilt is fine when it means something: the messy "before" pile (overlapping, tilted notes), the two price circles turned in opposite directions, and the stacked-card showcase on the home (the owner's reference method, 29 Nov 2026: one card design duplicated in several colours, turned a little and overlapped, the middle card in front). Product cards stay straight.
- The stacked-card showcase applies on the home only; product pages keep one straight visual per topic. Its colours have a reason: each card is a proposal of another brand of the agency, in that brand's colours. It is the one place on the website with gradients: each card has a soft glow of palette colours, as on the reference's cards (never to white or black). The showcase sits on its own framed layout (small top bar, large centred title, cards over its foot and past the frame's sides, dark pill button), as in the reference.
- Subtle motion is welcome: elements in the home hero move at different speeds as you scroll (desktop only, off when the system asks for reduced motion); link hover where the text gets slightly bolder (a light shadow, not thick), the underline drops a little and extends under the arrow as it moves forward (the text never moves up). "See how" links show no underline until hover.
- Background dotted routes: clean organic curves without hand-drawn wobbles, continuous, wandering left and right with a few loops, spread from top to bottom, both ends off screen, always behind the content.
- A plain one-colour section looks empty: give it a background shape (light and dark circles, a dotted route), never decoration that implies a meaning.
- Videos (product topics, ads, social) tell one story with rhythm: steps overlap instead of step, pause, step; the camera keeps moving; speed varies with easing, never linear. One topic per video. Slides with transitions are not a video. On the site they play silent and loop.

## 6. Layout

- Breathable: few elements per screen, generous space. The home stays light.
- Much more space between sections, site-wide (owner, 19 November 2026): the next section's title never shows while the visitor is still reading the current one.
- Product pages share one layout: every topic has the same shape (title, lead, points in two columns, visual on the right). The topic names sit in a side list that follows the scroll and marks the current topic; on phones it becomes a sticky row. No pill selectors, no different presentation per topic.
- Repeated elements line up (for example every "See how" link on the same line).
- Hover menus forgive the mouse: a bridge to the panel and a short close delay.
- Every page works from 360 px phones to 2560 px screens (`MOBILE.md`).
- No attribute grids (side-by-side tables with an empty corner cell and short phrases): they read as AI. Comparisons are topics, a title and one line per product. Data tables and the pricing comparison are fine.
- Home hero: no call to action (the header link is enough), no extra sentence, start from what the visitor looks for. The hero mock is the real quote document.
- Pricing comparison: three columns (feature, Classic, Premium), grouped in sections, a tick or a dash, and text only where the plans differ. Leave room to breathe.

## 7. Product visuals and mock content

- Visuals are drawn in HTML (`src/components/site/visuals.tsx`) and must be factually right: documents go out in 5 languages (Spanish, Catalan, English, French, Italian); the interface and support are in Spanish, English and French.
- Example text, dates and numbers follow the page language and its number format (FR 4 860, not 4,860).
- Show the real output only if it matches the app. If it cannot be accurate, show nothing (the example trips page was removed for this reason).
- No screens of the app on the site: they show too much, age fast and invite copying. The visuals are the client documents (proposal, itinerary on a phone) and text.
- Devices are drawn generic: a phone may look phone-like but carries no maker's frame, logo or name.
- The sample agency on documents is "Your agency" (a second brand is "Your second brand"). Clients, travellers and suppliers in examples have invented names that match no real client or supplier, the same names as in the videos.
- No third-party logos (Word, Excel, WhatsApp, banks): their brand rules forbid it. Name them in plain text and use our own grey icons.
- No faces, names, testimonials, client logos, stars, ratings or review scores.

## 8. Voice and copy

- Positioning: a complete management system on the level of the established travel software. Never the cheap, light or "boutique" option, never "for small teams". Audience: "tailor-made travel agencies and DMCs". Price is a fact, never the argument. Full list: `brand/positioning.md`.
- Plain, confident tone of established software. No slogans or titles meant to impress ("Send a quote tonight", "Two plans, clear prices"). Plain titles ("Pricing", "Invoices from the trip").
- Describe, never justify. No lines that adapt to the visitor or sell ("so the rest fits your case", "a trip like yours").
- Positive words only: no lose, lost, never, forget, chasing, late, without, and no "No." to open an answer.
- Non-technical: no database, API, MCP or CSV. Never "CRM". Natural words (FR "voyage confirmé", not "dossier").
- Say what it does for the agency, not a list of features. Say the result, never the internal rule behind it.
- Country settings (Veri*Factu, REAV) are not headline features: one line about local tax rules, details on the country page. Veri*Factu appears only in the blog, never on product pages.
- Blog: information only. No advice or recommendations, no downloadable templates. Legal topics state only facts read in official texts, with a clear note that it is not legal advice.
- No summary paragraph that repeats the page, and no text that says what a visual already shows. Answers for search and AI tools go in the meta description, structured data and `llms.txt`.
- Every text (pages, bios, profiles) is written on purpose, never filler.

## 9. Structure and calls to action

- A tunnel: the home gives a light overview and visitors go deeper only into what interests them. A few job pages, each with real depth.
- One quiet "Book a demo" link in the header. No demo buttons or closing pushes in page bodies.
- The demo runs on a sample trip, never on the prospect's own data.

## 10. Comparisons and resources

- Never say or imply that a competitor lacks something or is weak. Describe each tool by what it does well; Traviosoft extras read "Traviosoft also ...".
- Honest, independent-review tone. No ratings or reviews, ours or theirs.

## 11. Prices and legal accuracy

- Never show binding information that is untrue.
- Wherever a price appears, it says "3 users" and carries an asterisk: per month, billed annually, excluding VAT, with the details on the Pricing page.
- The extra-user price comes after the plan price and shows only the selected billing (Classic 60 yearly or 70 monthly, Premium 80 yearly or 95 monthly). Every number comes from `src/content/prices.ts`.
- Setup and onboarding (790 EUR) appear crossed out and "free*" with yearly billing. Import of clean data is 490 EUR once on monthly billing and free yearly; messy data is on quote after a sample. The note reads "* With annual billing. Limited-time offer." The crossed-out price shows the free part has a real value (so it never looks cheap), and "limited-time" keeps the option to end it later. It is not a launch discount, and no other offer or discount is made.
- Pricing page: title, billing switch, the two plan cards, then the comparison table. No lead paragraph, no facts row, no text under the prices.
- Only features that exist in the app's production release are presented as available.

## 12. Cookie banner

- A centred card over a lightly dimmed page that stays usable, shown until the visitor answers.
- The base banner names no vendors and says the least the law requires (what it is for, and where to change the choice). Vendors such as LinkedIn and Meta are named only where the law requires it: the detailed preferences and the cookie and privacy policy.
- Accept is filled and stands out; Refuse has the same size and stays fully readable (CNIL and AEPD require refusing to be as easy as accepting). "Learn more" opens the privacy policy.

## 13. Motion and click targets
Same rule as the app (`apps/web/DESIGN.md` "Motion" in the monorepo): every movement has a reason, the more often something is seen the less it moves, and nothing a visitor waits on takes longer than 250 ms. Curves are `--ease-enter` (arrive, slowing down) and `--ease-exit` (leave, faster) in `globals.css`.

| What | Motion |
|---|---|
| Product menu, language list | 120 ms fade from 97%, closes at once |
| Phone menu | 200 ms fade and 8 px rise |
| Cookie banner | corner card fades in and rises 8 px in 200 ms |
| Buttons (demo, cookie choices, language, menu) | shrink to 97% while pressed, 100 ms; text links don't |
| Text links with an arrow | text a little bolder, underline drops and extends under the arrow, arrow moves forward; text never moves up |
| Cards | shadow deepens on hover; the card does not lift |
| Phone header | slides away 200 ms reading down, back 250 ms on scroll up |
| Home reveals (seen once) | 400 ms fade and 12 px rise; the messy pile drops in one scrap after another with a small settle; the tidy side follows after 250 ms; the two price coins roll a short way into their tilt in 500 ms |
| Hero background (circles, dotted route) | parallax while scrolling, desktop only: the large circle trails the page by 35%, the small one by 20%, the route and its stops by 10% |
| Hero phone | still |
| Stacked cards (seen once) | open from one pile into the fan in 450 ms, one card 35 ms after the other; on hover a card comes to the front and its shadow deepens (it does not lift) |

Reduced motion turns every animation and transition off. Click targets: header links are at least 40 px tall, buttons and phone links 44 px or more (`MOBILE.md`).

## When the owner asks to remove something

Delete it. Do not move it elsewhere or reword it.
