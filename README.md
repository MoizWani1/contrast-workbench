# Contrast Workbench

A responsive, zero-dependency color accessibility tool for designers and developers. Selecting visually appealing color pairs is not enough: text can remain unreadable even when the difference seems obvious. Contrast Workbench applies the WCAG 2.2 sRGB contrast calculation, checks normal/large text and meaningful non-text elements, and explores safer alternatives.

## Run
Open `index.html` in a browser, or host the folder on GitHub Pages. No npm packages or backend required. Changes are saved in browser local storage. No colors or data leave the page.

## Features
- Text or native color picker inputs; three- and six-digit hexadecimal colors.
- Exact sRGB relative luminance, ratio and unrounded criterion comparisons.
- Five distinct checks, contextual typography and component preview, foreground/background swap.
- Suggest a minimally changed foreground along its blend path toward black or white; distances are measured in RGB and not a model of perceived color difference.
- Editable palette (up to ten colors), interactive foreground × background contrast matrix and CSS custom property download.
- Keyboard-operable form controls and status messages.

## Verification
`node tests/color.test.js` checks black/white maximum, identical colors, ratio symmetry, reference luminance values, threshold boundary, impossible target, suggestion, normalization, and unique CSS variable names.

| Criterion | Ratio |
|---|---:|
| AA normal text | 4.5 |
| AA large text | 3 |
| AAA normal text | 7 |
| AAA large text | 4.5 |
| Meaningful UI components and graphical objects | 3 |

Limitations: only solid, opaque sRGB HEX colors are supported; actual composited backgrounds, anti-aliasing, element dimensions and interaction state must be evaluated separately. The preview intentionally reflects failing color pairs. This is not an exhaustive WCAG audit.

## Standards
- [WCAG 2.2: Contrast (Minimum)](https://www.w3.org/TR/WCAG22/#contrast-minimum)
- [Contrast (Enhanced)](https://www.w3.org/TR/WCAG22/#contrast-enhanced)
- [Non-text Contrast](https://www.w3.org/TR/WCAG22/#non-text-contrast)
- [Relative luminance](https://www.w3.org/TR/WCAG22/#dfn-relative-luminance)

Built with HTML, CSS, vanilla JavaScript. No external assets.

## Live application

[Open the web app](https://moizwani1.github.io/contrast-workbench/).

## Interface preview

![Desktop application preview](screenshots/desktop.png)

## Interface component attribution
The animated Suggest button adapts [nikk7007's CSS button on Uiverse.io](https://uiverse.io/nikk7007/nasty-wasp-56), under the MIT License. See [third-party notices](THIRD_PARTY_NOTICES.md). Components are embedded locally, no runtime dependency.
