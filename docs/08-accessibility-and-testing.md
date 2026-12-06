# 08. Accessibility and testing (v2.1)

## What was added
- Skip link ("Skip to main content") on every page, visible when focused.
- Visible focus ring on every interactive element (yellow on dark sections, green on sand).
- Darker terracotta for small text on light backgrounds, and a dark-on-yellow active filter chip, to pass WCAG AA contrast.
- Hero background video: marked decorative, with a "Pause background video" button. It starts paused for visitors who prefer reduced motion.
- Terreiro tabs: proper tab roles, with Left/Right arrow, Home and End keys.
- Gallery photos open with Enter or Space, and filter chips announce their pressed state.
- Modals trap keyboard focus, close with Escape, and return focus to the button that opened them.
- Accordion buttons are linked to their panels with aria-controls.
- Mobile menu is hidden from keyboard users while closed, and closes with Escape.
- Forms use autocomplete attributes and a hidden spam trap field.
- Favicon (SVG, ICO, Apple touch icon) and a custom 404 page.

## How it was tested
| Check | Tool | Result |
|---|---|---|
| WCAG 2.0/2.1 A and AA plus best practices | axe-core 4, all 5 pages at 1440 and 390 px | 0 violations |
| Keyboard path (skip link, tabs, gallery, Escape) | Playwright | Pass |
| JavaScript errors | Playwright page errors, all pages | None |
| Horizontal overflow | 1440, 1024, 768 and 390 px, all pages | None |
| Screenshots | desktop, tablet and phone | docs/screenshots/v2.1-* |

## Still to test by hand
- A real phone and a real tablet (Safari on iPhone, Chrome on Android).
- A screen reader pass (VoiceOver on Mac) once real photos have final alt text.
- Re-run axe after real photos and video are added.
