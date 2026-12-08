# 12. Final project rubric check (site portion)

Checked on 7 Dec 2026 against the live repo (commit after v2.3). Paper and presentation are excluded.

| Criterion | Points | Status | Evidence | Open items |
|---|---|---|---|---|
| Website design and functionality | 220 | Met | 5 pages (index, team, learn, educators, toolkit) plus 404; shared nav and footer; link check found 0 broken internal links or anchors after the poster fix; no horizontal overflow at 1440, 1024, 768 and 390 px | Confirm on the live URL and on a real phone and tablet |
| Content and visual presentation | 120 | Mostly met | Real photos, gallery, archive, timeline, behind the scenes | Placeholders still visible: Miguel, Júnior and director bios, portraits, poster, trailer, hero video, director statement marked DRAFT |
| Accessibility and responsiveness | 60 | Met | axe-core 0 violations (WCAG 2 A and AA) on all pages at 1440 and 390 px; 1 h1 per page, no heading level jumps; every image has alt text; no vague link text; skip link, focus styles, keyboard tabs, lightbox and modals | Screen reader pass by hand; descriptive alt text for future photos |
| Consistency and branding | 60 | Met | One stylesheet, same nav, footer, fonts and palette on every page | Title is now Roots of Faith everywhere. Director credit stays Yasmin Barbosa (the poster still reads Dianni, update the poster if needed) |
| Functionality and enhancements (+20 grad bonus) | 60 | Met, one item pending | JavaScript: tabs, filter, lightbox with arrows, roots timeline, counters, accordion, UTM builder, copy buttons; favicon; embedded form that sends in place; consent-gated analytics code | GA4 ID not set, so analytics is not collecting yet; form needs one activation email (FormSubmit) |

## Why this can support the bonus
Consent banner before analytics, event tracking, a keyboard-accessible interactive timeline, a working link builder for marketing, and a reusable config file for the next film.
