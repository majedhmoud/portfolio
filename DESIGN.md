---
name: "Majed Hmoud Portfolio"
description: "A bilingual developer portfolio centered on technical case studies."
colors:
  accent: "#f5c451"
  accent-hover: "#ffda79"
  ink: "#191510"
  dark-background: "#0b0b0b"
  dark-panel: "#10100f"
  dark-panel-raised: "#1d1c19"
  dark-section: "#151513"
  dark-line: "#2c2b27"
  dark-control-line: "#4b4942"
  dark-text: "#f4f3f1"
  dark-muted: "#bcbab4"
  dark-highlight: "#edc365"
  dark-highlight-hover: "#ffe2a2"
  dark-tint: "#262014"
  light-background: "#f7f7f8"
  light-panel: "#fbfbfc"
  light-panel-raised: "#e9e9ec"
  light-section: "#f1f2f5"
  light-line: "#dbdce0"
  light-control-line: "#b9bac1"
  light-text: "#14161a"
  light-muted: "#54555d"
  light-highlight: "#795407"
  light-highlight-hover: "#573800"
  light-tint: "#f8edce"
  dark-diagram-ground: "#17140f"
  light-diagram-ground: "#f1ebe0"
  dark-diagram-secondary-ground: "#19151a"
  light-diagram-secondary-ground: "#efebf0"
typography:
  display:
    fontFamily: "Geist Sans, system-ui, sans-serif"
    fontSize: "clamp(3.5rem, 7.25vw, 7.5rem)"
    fontWeight: 600
    lineHeight: 0.92
  display-accent:
    fontFamily: "'Source Serif 4', 'Charter', 'Georgia', serif"
    fontWeight: 400
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Geist Sans, system-ui, sans-serif"
    fontSize: "clamp(2.25rem, 5vw, 4.25rem)"
    fontWeight: 650
    lineHeight: 1.02
  title:
    fontFamily: "Geist Sans, system-ui, sans-serif"
    fontSize: "clamp(1.85rem, 3.4vw, 3rem)"
    fontWeight: 650
    lineHeight: 1.04
  body:
    fontFamily: "Geist Sans, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.65
  reading:
    fontFamily: "'Source Serif 4', 'Charter', 'Georgia', serif"
    fontWeight: 400
    lineHeight: 1.6
  arabic:
    fontFamily: "'IBM Plex Sans Arabic', Geist Sans, system-ui, sans-serif"
  mono:
    fontFamily: "Geist Mono, monospace"
rounded:
  pill: "999px"
  card: "1.25rem"
spacing:
  gutter: "clamp(1.15rem, 5vw, 4.5rem)"
  section-space: "clamp(4rem, 9vw, 8.5rem)"
  shell-max: "81rem"
  header-block: "5.25rem"
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0.62rem 1.35rem"
    height: "2.95rem"
  button-primary-hover:
    backgroundColor: "{colors.accent-hover}"
  button-secondary:
    backgroundColor: "transparent"
    rounded: "{rounded.pill}"
    padding: "0.62rem 1.35rem"
    height: "2.95rem"
  desktop-nav:
    rounded: "{rounded.pill}"
    padding: "0.3rem"
  theme-switch:
    rounded: "{rounded.pill}"
    padding: "0.3rem"
    width: "4.75rem"
    height: "2.75rem"
  tech-chip:
    backgroundColor: "transparent"
    rounded: "{rounded.pill}"
    padding: "0.24rem 0.7rem"
  project-diagram:
    rounded: "{rounded.card}"
    padding: "clamp(0.7rem, 2vw, 1.5rem)"
---

# Design System: Majed Hmoud Portfolio

## Overview

**Creative North Star** · Technical case-study portfolio

The portfolio is quiet, technical, and direct. A centered portrait and display name introduce the author. Project diagrams, clear titles, and short reading passages carry attention into the case studies.

Warm gold accents mark actions and meaningful details. Neutral surfaces and thin borders define the page, with shadows reserved for floating navigation. English prose uses an editorial serif. Arabic uses a sans-serif reading stack and a right-to-left layout.

- Large headings and generous spacing establish the reading order.
- Project diagrams explain architecture or workflow alongside a written project summary.
- Dark and light themes preserve component roles and hierarchy.

## Colors

- **Primary.** Use gold on filled calls to action and the theme switch, with warm ink for legibility. Use the theme-specific highlight for links, focus, and selected project metadata. The light theme uses deep amber for these foreground details.
- **Secondary.** Project diagrams use a warm ground, with a muted plum ground for the procurement case study. Grid lines, connector lines, and a localized glow stay inside the illustration.
- **Neutral.** The dark theme uses charcoal surfaces, warm white text, and muted warm gray. The light theme uses cool off-white surfaces and cool gray text. Use the line token for section separators and the stronger control line for outlined controls.

## Typography

English headings and UI use Geist Sans. The homepage name is set at weight 600, with an italic Source Serif 4 accent in its second line. Section and project headings use weight 650 with fluid sizing. The separate case-study title scales from `2.45rem` to `5rem`.

Source Serif 4 is used for the hero introduction, experience summaries, About prose, and case-study paragraphs and lists. Reading text uses weight 400, line-height 1.6, and weight 600 for inline emphasis. Geist Mono serves code, technology chips, and compact labels such as the English wordmark and hero role.

Arabic uses the IBM Plex Sans Arabic stack for interface text and prose, with Geist Sans and system fallbacks. The document is right-to-left in Arabic. Keep the language codes and theme switch left-to-right.

## Layout

- The centered content shell has a maximum inline size of `81rem`, a fluid gutter, and generous section padding. The sticky header spans the viewport independently of the shell.
- Selected Work uses one project per row. At wide widths, the diagram takes the slightly wider column. The biography and experience sections use a heading-and-content split, with experience entries bounded to `42rem`.
- At `850px` and below, the desktop navigation becomes a menu, and project rows and split sections stack. At `660px` and below, skills and case-study columns also stack. At `480px` and below, header controls tighten and the menu uses an icon with an accessible label.
- In wide case studies, the supporting column is sticky. It returns to the normal reading flow when the case-study columns stack.

## Elevation & Depth

Use surface color and fine borders for structural separation. The desktop navigation has a translucent surface, `12px` backdrop blur, and a `0 0.75rem 2rem` shadow. The open mobile menu uses a `0 1rem 2rem` shadow. Both use the current theme’s shadow color.

Project diagrams add texture with a grid and a subdued radial glow inside their boundaries. Hero and scroll entrances use short vertical movement with opacity, while common control transitions use `150ms`. Reduced motion disables the animations, transitions, and smooth scrolling.

## Shapes

Use pills for action buttons, navigation items, language and theme controls, and tags. The portrait uses the same full rounding with its original proportions and no visible border. Diagram frames and the mobile menu use a `1.25rem` radius. The `1px` divider is the default edge for sections and project rows.

## Components

- **Buttons.** Filled gold is the primary action and is used for project demos. Secondary buttons use a transparent fill and a control border. Both use a shared pill shape and minimum height of `2.95rem`. Project case-study links use a gold-tinted treatment and a directional arrow.
- **Navigation.** Show a wordmark, a centered row of equal-weight links, and locale and theme controls on desktop. Use a disclosure menu at narrower widths. The theme control is a two-position switch with a circular gold thumb.
- **Project rows.** Pair a framed architecture or workflow diagram with the project’s context, title, contribution, and links. Use a compact outlined award marker when there is an actual award. Use monospace outline chips for stack labels.
- **Experience entries.** Use a role heading, muted organization and date metadata, and a short summary separated by hairline rules.
- **Portrait links.** Reveal icon links around the portrait on desktop hover and keyboard focus. On touch and small screens, show them directly beneath the portrait.

## Do's and Don'ts

- Do use the shared focus outline on interactive elements and retain the reduced-motion override.
- Do use logical spacing, preserve Arabic reading direction, and mirror directional arrows.
- Do pair project artwork with a readable title, concise context, and clear links.
- Don't apply uppercase English tracking to Arabic labels.
- Don't add shadows to project rows or experience entries.
- Don't introduce gold badges for ordinary status or metadata.
