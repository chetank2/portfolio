---
name: Chetan Kummari Portfolio
description: Design tokens and implementation guidance for the portfolio.
themes:
  light:
    background: "#ffffff"
    surface: "#fafafa"
    popover: "#ffffff"
    hover: "#f4f4f5"
    textPrimary: "#0a0a0a"
    textSecondary: "#71717a"
    accent: "#18181b"
    border: "#e4e4e7"
    borderHover: "#d4d4d8"
  dark:
    background: "#0a0a0a"
    surface: "#171717"
    popover: "#0a0a0a"
    hover: "#27272a"
    textPrimary: "#fafafa"
    textSecondary: "#a1a1aa"
    accent: "#fafafa"
    border: "#27272a"
    borderHover: "#52525b"
  machine:
    background: "#0b0a08"
    surface: "#13120e"
    elevated: "#1b1a14"
    hover: "#23221a"
    textPrimary: "#f0ebe0"
    textSecondary: "#8c8577"
    accent: "#c8a555"
    border: "#252318"
    borderHover: "#353225"
typography:
  display: "Libre Baskerville, EB Garamond, ui-serif, Georgia, serif"
  body: "EB Garamond, ui-serif, Georgia, Cambria, Times New Roman, Times, serif"
  mono: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, Liberation Mono, Courier New, monospace"
typeScale:
  title: "1.875–2.375rem"
  section: "1.375–1.625rem"
  subheading: "1.25–1.375rem"
  body: "1.125–1.1875rem"
  support: "1.0625rem"
  meta: "0.9375rem"
  label: "0.875rem"
radii:
  sm: "0.375rem"
  md: "0.625rem"
  lg: "0.875rem"
  xl: "1.25rem"
layout:
  editorialWidth: "600px"
  pagePadding: "5rem 1.5rem 6rem"
  pagePaddingFrom640px: "7rem 2rem 8rem"
motion:
  sectionReveal:
    startOpacity: 0.85
    startOffset: "8px"
    duration: "240ms"
    opacityEasing: "ease-out"
    transformEasing: "cubic-bezier(0.23, 1, 0.32, 1)"
  askAiShimmer:
    duration: "2s"
    easing: "linear"
    repeat: "infinite"
---

# Portfolio design system

This is the portfolio’s public design reference. Designers can use it to understand the choices behind the site. Developers and coding agents can use it to extend the existing components and tokens. For Chetan’s experience, projects and supporting evidence, use the [portfolio index](/llms.txt).

## Editorial principles

Give readers a consistent column, generous space between subjects and a clear path from a project summary to its evidence. Serif type sets the reading rhythm, while muted supporting copy and hairline rules help readers scan. Use the nearly monochrome human themes to give project imagery room. Warm graphite, muted gold and monospace identify the browser’s machine view.

Use the existing theme and type variables in `src/styles/global.css`. The scale above describes shared tokens. Individual components set their own line height and weight. TL;DR section labels, for example, are uppercase at `0.875rem`, weight 600 and `0.06em` tracking.

## Layout and navigation

- **Reading column.** The main editorial content has a 600px maximum content width. The header and footer share its alignment. The `1.5rem` horizontal gutters grow to `2rem` from 640px. Case studies can widen supporting visuals where their template allows.
- **Header.** TL;DR and Detailed sit next to the light/dark control. An underline identifies the current page. The theme choice is stored locally.
- **TL;DR.** [Home](/) and [the direct TL;DR route](/tldr) offer a quick scan of the profile, work, experience and contact options. [Detailed](/detailed) expands the biography, project list and writing.
- **Human and machine views.** The floating switch links to a separate [browser machine view](/view/machine/tldr). Plain-text resources are available at [TL;DR text](/machine/tldr), [Detailed text](/machine/detailed), [Archive text](/machine/archive) and `/machine/work/:slug`.

## Work and case-study components

| Component | Structure and behavior |
| --- | --- |
| Selected work on TL;DR | Linked artwork with an 8px radius, semibold project title, one supporting line, three labeled evidence points and an underlined case-study link. A hairline separates projects. |
| Project index rows | Text-led rows with a bottom rule. Hover strengthens the rule and changes the text tone. |
| At a glance | When a brief is available, show its status and four labeled evidence groups before the full body. Above 640px each group puts the label and bullets side by side. At 640px and below, stack the title and status, then place each label above its bullets. The plain-text case study carries the same brief. |
| Case-study back link | Italic serif text with a short line that extends on hover. The sticky row uses an 82% page background and 16px blur when visible. |

For a new TL;DR entry, use a concise decision such as “One row per journey, with loads grouped underneath,” followed by the case-study link. Keep a long process narrative in the case study and attribute metrics at the scope supported by the evidence.

## Contact and employer links

The TL;DR contact row starts with **Ask AI about me**, then **Resume**, **Email** and **LinkedIn**. Align the items vertically within the row and let them wrap as space narrows. At 480px and below the column gap drops to `1rem`. The email and LinkedIn controls use 20px outline icons with the same 1.7 stroke width and accessible names. Email opens the visitor’s mail app and LinkedIn opens in a new tab.

GeneralMind and Freight Tiger use inline text in the surrounding type and color. A quiet dotted underline becomes stronger on hover or keyboard focus. Both links open their employer sites in a new tab.

## Ask AI about me

- **Anatomy.** The TL;DR contact button opens a popover with a heading, close button, Editorial wit slider, five provider links and a View prompt disclosure. The footer presents the same controls inline. Its prompt can be copied after expansion.
- **Placement.** The panel is at most `22rem` wide with `1rem` viewport clearance on either side. With CSS anchor positioning it attaches to the trigger and can sit above or below it according to available space. The fallback centers the panel and constrains it to the viewport.
- **Expansion.** View prompt grows the panel in its current placement as space allows. The popover scrolls as a single surface when it reaches the available height. The prompt text flows inside it and Copy prompt follows the text.
- **Editorial wit.** A native range input offers Straight, Light, Wry, Playful and Sharp, with Wry selected initially. All five use the same rounded `1.8rem` rail, `2rem` thumb, fill and stop dots. The written label and accessible value track the selection. Arrow keys adjust the level alongside pointer and touch input.
- **Providers.** Use the current monochrome brand marks for ChatGPT, Perplexity, Grok, Claude and Google AI Mode. The icon sits on a muted rounded button with a stronger hover and focus surface. At 520px and below, the provider label takes its own line and buttons can narrow to fit. Each link opens a new tab with the selected tone. Google receives its own query format and may ask visitors to confirm the search.
- **Copy and keyboard access.** The disclosure uses native keyboard behavior. Copy prompt confirms success on the button or selects the text when clipboard access is unavailable. Use a visible focus outline for links, the slider, the disclosure and the copy and close buttons.

## Motion and accessibility

The section reveal starts at 85% opacity with an 8px offset and settles in 240ms. It applies to designated sections and case-study headings. Reduced motion displays that content immediately.

The **Ask AI about me** trigger and heading use a continuous two-second text shimmer. Reduced motion and forced colors display static text. In forced colors the wit slider uses its native appearance.

Kalamkari is a decorative line pattern behind the content, shared by layouts that use the base shell. The stationary pattern is revealed locally through a soft mask. The reveal is subdued behind the reading column and fades near the header. Light mode uses a dimmer treatment, while dark and machine views use a faint warm glow.

- **Mouse and pen.** The 230px radius follows pointer movement. The reveal appears over 140ms and fades over 260ms when the pointer leaves or the window loses focus.
- **Touch.** One finger reveals a radius of `clamp(135px, 40vw, 185px)` with a 70ms fade-in. The reveal follows the finger during native scrolling and fades on lift, cancellation or loss of focus. Starting a multi-touch gesture clears it.
- **Accessibility.** The pattern receives no pointer events and is hidden from assistive technology. It is disabled for reduced motion and forced colors. Links and controls should stay legible and operable without the decoration.

## Keeping this reference current

Edit `public/design.md` when a portfolio change affects a documented token, component or interaction. Astro publishes it at `/design.md`. Check the shared CSS, the TL;DR and Detailed pages and the corresponding components when updating examples. At narrow widths, check wrapping, prompt expansion and touch scrolling. With a keyboard, check focus, slider changes and disclosure controls. With reduced motion enabled, check that the static layout remains readable.
