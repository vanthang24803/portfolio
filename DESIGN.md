---
version: alpha
name: Portfolio — Paper and Ink
description: The design system of Thang Nguyen's portfolio. A framed page of warm white paper, warm black ink and one hairline, with square corners and no shadows. Colour and motion live inside the illustrations; the chrome around them stays quiet. The style takes its cues from laravel.com, drawn with original compositions.

colors:
  background: "#fdfdfc"
  surface-soft: "#f3f3f1"
  hairline: "#e8e8e3"
  input: "#deded8"
  ink: "#20201d"
  ink-secondary: "#484742"
  ink-muted: "#6b6b66"
  ink-faint: "#757570"
  primary: "#20201d"
  primary-active: "#413f3a"
  on-primary: "#fdfdfc"
  focus-ring: "#0a58ff"
  art-blue: "#006aff"
  art-red: "#f53003"
  art-red-night: "#8e1a0c"
  art-black: "#11110f"
  art-olive: "#7f8649"
  art-hatch-blue: "#004cff"

colors-dark:
  background: "#121211"
  surface-soft: "#20201e"
  popover: "#1a1a19"
  hairline: "#2d2d2a"
  input: "#3a3a36"
  ink: "#efefec"
  ink-secondary: "#cac9c4"
  ink-muted: "#a3a39e"
  ink-faint: "#86857e"
  primary: "#efefec"
  primary-active: "#d1d1c7"
  on-primary: "#121211"
  focus-ring: "#4d85ff"

typography:
  fontFamily: "Instrument Sans, Noto Sans JP, ui-sans-serif, system-ui, sans-serif"
  headline:
    fontSize: 42px
    fontSizeMobile: 32px
    fontSizeJa: 33px
    fontSizeJaMobile: 26px
    fontWeight: 500
    lineHeight: 1.18
    letterSpacing: -0.04em
  figure:
    fontSize: 28px
    fontWeight: 500
    letterSpacing: -0.03em
  section-heading:
    fontSize: 24px
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: -0.025em
  lead:
    fontSize: 17px
    fontSizeJa: 15px
    fontWeight: 400
    lineHeight: 1.6
  title:
    fontSize: 16px
    fontWeight: 500
  body:
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.625
  button:
    fontSize: 14px
    fontWeight: 500
  small:
    fontSize: 13px
  tag:
    fontSize: 12px
  art-label:
    fontFamily: ui-monospace
    fontSize: 10px
    textTransform: uppercase
    letterSpacing: 0.08em

rounded:
  none: 0px
  full: 9999px

spacing:
  page-gutter: 24px
  page-gutter-lg: 32px
  section-y: 56px
  section-y-lg: 64px
  row-y: 16px
  block: 40px

layout:
  frame-max-width: 1320px
  header-height: 64px
  side-nav-width: 160px

components:
  button-solid:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    hoverColor: "{colors.primary-active}"
    padding: 12px 20px
    gap: 12px
    rounded: "{rounded.none}"
    typography: "{typography.button}"
  link-quiet:
    textColor: "{colors.ink}"
    hoverColor: "{colors.ink-muted}"
    typography: "{typography.button}"
  link-inline:
    textColor: "{colors.ink}"
    underline: 1px "{colors.hairline}", offset 5px, turns ink on hover
  tag:
    backgroundColor: "{colors.surface-soft}"
    textColor: "{colors.ink-muted}"
    padding: 2px 8px
    typography: "{typography.tag}"
  field:
    backgroundColor: transparent
    border: 1px "{colors.input}"
    focusBorder: "{colors.ink}"
    padding: 10px 14px
    rounded: "{rounded.none}"
  language-flag:
    size: 22px
    rounded: "{rounded.full}"
  hero-photo:
    aspectRatio: 3/4
    width: 288px
---

## Overview

This is a CV that reads like a product page. The frame is paper: warm white, warm black text, thin rules that divide the page into cells. Nothing in the chrome competes for attention. The colour sits in two sets of hand-built illustrations, and they only move when someone points at them.

The look takes its cues from [laravel.com](https://laravel.com): the framed column, the flat saturated illustration cards, the ruled drafting paper, the hover behaviour. The compositions, wordmark, and fonts are this site's own. Do not copy Laravel's illustrations, logos, or typefaces into it.

Four ideas hold it together:

- **Rules, not boxes.** Hairlines separate content. No shadows, no floating cards.
- **Square corners.** The language flag is the one circle.
- **Ink is the action colour.** The solid button is black on light and white on dark. Blue is reserved for art and the focus ring.
- **Art is data about the work.** Each illustration depicts the system or figure next to it.

## Colors

Values are defined as HSL CSS variables in `src/app/globals.css`; the hex values above are their equivalents. Use the Tailwind names (`bg-background`, `text-ink-muted`, `border-hairline`) so dark mode follows automatically.

### Paper and ink

| Role | Token | Use |
| --- | --- | --- |
| Page | `background` | The only page surface |
| Soft fill | `muted` (`surface-soft`) | Tags, image placeholders |
| Rule | `hairline` | Every divider and frame edge |
| Text | `foreground` / `ink` | Headings, names, links |
| Secondary text | `ink-muted` | Paragraphs, roles, navigation |
| Tertiary text | `ink-faint` | Dates, sources, section subtitles, icons |

`ink-faint` has a contrast of about 4.5:1 on the light page and 5:1 on the dark one, the minimum for small text. Do not lighten it, and do not lower the opacity of text that uses the ink tokens.

### Illustration surfaces

| Token | Illustration | Subject |
| --- | --- | --- |
| `art-blue` | Ledger volumes | Digital wallet core |
| `art-red` (hover `art-red-night`) | Two banks and packets in flight | Interbank transfer |
| `art-black` | Lattice of accounts | E-wallet |
| `art-olive` | Event pipeline | AI context engine |
| `art-hatch-blue` | Hatched line art | The three result figures |

These colours do not change between light and dark, and they are never used for text, buttons, or borders in the chrome.

### Theme

Light is the default. The reader can switch to dark from the header; the site does not follow the system setting.

## Typography

**Instrument Sans** for Latin text, self-hosted through `@fontsource-variable/instrument-sans` and preloaded. **Noto Sans JP** for Japanese comes from Google Fonts and is requested only once the reader switches to Japanese.

- Headings are weight **500** with tight tracking. 600 appears only in the wordmark and client names.
- Section headings are one line of two tones: the title in ink, then a plain sentence in `ink-faint`, as in "Skills. The tools I reach for."
- Paragraphs stay under about 75 characters a line; project bullet lists cap at 62.
- Dates use tabular numerals.
- Copy is sentence case. The mono uppercase `art-label` belongs to the result cards only; do not add eyebrows elsewhere.

## Layout

### Frame

The page is one column, at most 1320px wide, with a hairline on each side from 640px up. Every section ends in a hairline, so the page reads as a stack of cells.

```
┌──────────────────────────────────────────────┐
│ Thang Nguyen   Work Skills …   ⬤ ☼ ⌥  [CV]   │  sticky header, 64px
├──────────────────────────────────────────────┤
│ Headline, three short paragraphs    [photo]  │  hero
├───────────┬───────────┬───────────┬──────────┤
│  art      │  art      │  art      │  art     │  project strip
│  name     │  name     │  name     │  name    │
├───────────┴───────────┴───────────┴──────────┤
│          client logos                        │
├────────┬─────────────────────────────────────┤
│ side   │ Work experience (expandable rows)   │
│ nav    │ Results (three cards)               │
│ 160px  │ Skills · Education · Contact        │
├────────┴─────────────────────────────────────┤
│ footer, four columns                         │
└──────────────────────────────────────────────┘
```

### Alignment and spacing

Everything is left aligned; only the client logos are centred on small screens. Sections use 24px side padding and 56px vertical, rising to 32px and 64px from 1024px.

### Responsive behaviour

| Width | Change |
| --- | --- |
| below 640px | No side frame. Project strip is one column. Header CV button moves into the menu |
| 640px | Frame appears. Project strip and footer gain columns. Results sit three across |
| 768px | Work and certificate rows align into columns |
| 1024px | Full navigation replaces the menu, side nav appears, project strip is four across |

**The hero photo is desktop only.** It shows when the viewport is at least 1024px and the primary pointer is a mouse or trackpad, so phones and tablets never see or download it. It is a `<picture>` whose `<source>` carries the same media query as its visibility class; change both together.

## Elevation and depth

The chrome is flat. Only two things sit above the page: the sticky header, a 95% opaque page colour with a backdrop blur, and the certificate dialog.

Depth belongs to the art:

- **Lit faces.** Isometric boxes use a light top, a mid left face, and a dark right face, mostly as soft gradients.
- **Grain.** A printed-paper noise tile sits over every illustration at 60% opacity in overlay blend.
- **Drafting paper.** The blue card has an 80px ruling with 10px patches in two corners. Result cards have a dashed margin inset 12px and a patch of 12px grid.

## Shapes

Corners are square: buttons, fields, cards, logo frames, photo, dialog. The language flag is circular. `tailwind.config.ts` still defines a radius scale and an accent palette from the earlier design; the current page does not use them.

## Components

### Header

Wordmark, four navigation links in equal 96px columns, then the language flag, theme toggle, GitHub, and a solid **Download CV** button. Below 1024px the links and tools fold into a menu.

The flag shows the **language you will switch to**: Japan while reading English, the United Kingdom while reading Japanese.

### Hero

A headline that says what the person builds, three short paragraphs with inline links, a solid button, and a quiet link. The photo sits to the right, 288px wide at 3:4.

### Project strip

Four equal cells. Each has an illustration 288px tall (320px from 1024px), the project name with a small globe, one sentence, and "Read details". The whole cell is a button that opens the matching row below and scrolls to it. On hover the name underlines, the globe turns, and the art wakes up.

### Client logos

Greyscale; full colour on hover.

### Side navigation

Sticky list of the sections. The current one is ink, weight 500, with a 2px ink bar on the rule.

### Work and education rows

A company or school header (logo in a hairline square, name, role, period), then one row per project. A row shows name, location, dates, and a plus or minus. Opening it animates the height over 300ms and reveals the bullet list beside the stack tags and clients. Closed content is `inert`. The first project is open on load.

### Result cards

Blue cards with hatched line art, a mono label with a white block marker, and a large figure. Below: a one-line explanation and the source project. The middle card is taller, and from 640px up it also drops 40px. Clicking a card opens its source row.

### Skills

A definition list: category on the left (160px), logos with names on the right. Logos drawn in black (Kafka, Next.js) are inverted in dark mode. The AWS logo is inline SVG so its wordmark follows the text colour. Remote devicon URLs are pinned to `v2.16.0`; do not use `@latest`.

### Certificates

Rows with a "View certificate" link that opens a square dialog.

### Contact

A three-field form that opens the reader's email app, followed by one row per channel.

### Footer

Name and tagline, then page links, contact links, and the two CV files.

### Favicon

Three isometric ledger slabs on `art-blue`: `public/favicon.svg`, plus a 180px `apple-touch-icon.png`.

### Share image

`public/og.jpg`, 1200×630: name and role on paper, the photo on the right, and the four illustration surfaces as a strip along the bottom. Redraw it when the headline, role, or photo changes.

### Images

Logos are shown between 20px and 44px, so keep their files within 96px. Images below the hero load lazily.

## Illustration

Both sets are generated in code from lists of boxes, so a new one is data, not an image file.

| Set | File | Style |
| --- | --- | --- |
| Project cards | `src/components/site/project-art.tsx` | Solid isometric volumes, gradient faces, 17-unit grid |
| Result cards | `src/components/site/results-art.tsx` | White outlines, each face ruled in its own direction, 13-unit grid |

When adding one: draw the thing the project does (accounts, transfers, streams, load), give it one surface colour, keep one idea per card, and paint boxes back to front.

## Motion

Illustrations **rest until the reader points at them** or focuses them with the keyboard. Motion eases in, and eases back to rest on leave. `use-hover-motion.ts` drives any element carrying a `data-motion` description:

| Kind | Effect |
| --- | --- |
| `wave` | Volumes bob, staggered |
| `travel` | Packets cross a lane and fade at both ends |
| `glide` | Slabs slide out and back along a diagonal |
| `pop` | Lit cubes appear one after another |
| `dim` | Resting boxes fade so the lit ones read |
| `sink` | The sun sets |
| `scroll` | Event lanes run like a conveyor and keep their place |
| `dash` | Connectors march |
| `spin` | Globe meridians turn |

Outside the art, motion is limited to boxes dropping in once on load (0.7s), rows opening, the red card darkening (700ms), chevrons nudging 4px, and colour transitions. With reduced motion set, the art stays still, scrolling is instant, and rows open without animation.

## Bilingual layout

The site is in English and Japanese, and **switching language must not make the page jump**.

- `Bilingual` stacks both languages in one grid cell and shows one, so the box takes the longer size. It wraps the hero text, project cell text, and header CV button.
- Only the visible language renders the `<h1>`. The hidden copy is a paragraph marked `data-nosnippet`.
- Navigation links sit in equal columns.
- Japanese headline and lead are set smaller so line counts stay close.
- `keepPlace` holds the section being read at the same height when longer content below the hero reflows.

## Writing

- The headline names the person; the rest speaks in the first person. Plain verbs, sentence case.
- A button says what happens, and keeps that name everywhere: "Download CV".
- Every figure shown on the page comes from the project descriptions in `src/data/resume.tsx`. Do not add numbers that are not there.
- Page copy lives in `src/data/site-copy.ts`; update English and Japanese together.

## Do's and Don'ts

### Do

- Divide content with a hairline.
- Use the ink tokens so both themes work.
- Spend colour inside illustrations.
- Make clickable cards real buttons or links, with a visible focus ring.
- Check both languages and both themes after a layout change.

### Don't

- Add shadows, rounded cards, or glass effects.
- Add an accent colour to buttons or headings.
- Loop animation that nobody asked for by hovering or focusing.
- Add emoji as icons.
- Give an illustration a meaning unrelated to the content beside it.
