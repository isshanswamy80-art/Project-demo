# Design QA — Cinematic Salon concept

## Comparison target

- Source visual truth: `C:\Users\ADMIN\Desktop\Sites\ChatGPT Image Aug 10, 2026, 08_01_43 PM.png`
- Browser-rendered implementation: `C:\Users\ADMIN\Documents\Codex\2026-08-10\new-chat\outputs\cinematic-salon\implementation-desktop.png`
- Combined comparison evidence: `C:\Users\ADMIN\Documents\Codex\2026-08-10\new-chat\outputs\cinematic-salon\qa-comparison-desktop.png`
- Mobile evidence: `C:\Users\ADMIN\Documents\Codex\2026-08-10\new-chat\outputs\cinematic-salon\implementation-mobile.png`
- Tablet evidence: `C:\Users\ADMIN\Documents\Codex\2026-08-10\new-chat\outputs\cinematic-salon\implementation-tablet.png`
- State: home hero, opening animation complete, no menu or modal open.
- CSS viewport: 1440 × 1000 desktop, 768 × 1024 tablet, 390 × 844 mobile.
- Device scale factor: 1.
- Source pixels: 1487 × 1058.
- Desktop implementation pixels: 1425 × 990. The browser screenshot excludes its 15 px vertical scrollbar and 10 px capture edge from the 1440 × 1000 CSS viewport.
- Density normalization: the source was proportionally normalized to 1405 × 1000 and placed beside the 1425 × 990 implementation on a 2854 × 1000 comparison canvas. No density mismatch was used to file findings.

## Full-view comparison evidence

The combined source/implementation image was opened and inspected at original resolution. The implementation preserves the moodboard's dominant visual signals: near-black cinematic field, warm amber/oxblood photography, high-contrast ivory display serif, restrained Swiss-style navigation, edge-to-edge media, controlled negative space and chapter-like editorial pacing. The implementation is intentionally an original site composition rather than a copy of the moodboard layout.

Focused-region comparison was not required for this pass because the complete above-the-fold typography, navigation, image crop, palette and body copy remain legible at the comparison's original 2854 × 1000 resolution. Mobile was evaluated separately for hierarchy and resilience because the source moodboard does not provide a mobile viewport.

## Required fidelity surfaces

- Fonts and typography: Instrument Serif and Inter are used consistently. The display/body contrast, optical weight, line height, letter spacing and responsive wraps match the supplied editorial direction. The hero remains readable without obscuring the strongest photographic focal areas.
- Spacing and layout rhythm: desktop uses a controlled asymmetrical composition and broad outer margins; mobile preserves the large headline and editorial crop without horizontal scroll. Tablet and mobile screenshots show no collisions or clipped primary controls.
- Colors and visual tokens: the implementation maps the source's near-black, espresso, oxblood, burnt sienna, tobacco, travertine and warm ivory palette without decorative gradients or generic luxury gold. Localized dark overlays maintain text contrast.
- Image quality and asset fidelity: all visible project and detail imagery is original raster photography generated for the concept and consistently graded. No placeholder boxes, CSS illustrations, inline SVGs or fake brand assets are present. Images were converted to high-quality JPEGs to reduce transfer weight while retaining clean detail at their rendered sizes.
- Copy and content: all studio identity, founder and project claims remain explicitly replaceable concept content. No awards, testimonials, clients, metrics or biographies were fabricated.
- Interaction and accessibility: mobile menu, SPA navigation, project filters, project detail navigation, qualified form validation and form success state were tested. Semantic labels, useful alt text, visible focus states, 44 px touch targets and reduced-motion fallbacks are present.

## Findings

No actionable P0, P1 or P2 visual, interaction or responsive issues remain.

## Comparison history

- Pass 1: the original moodboard and the 1440 px rendered hero were compared together. No P0/P1/P2 visual mismatch was found; the typography, crop, palette, information density and dark/light hierarchy supported the selected direction.
- Validation pass: desktop, tablet and 390 px mobile views were captured. Mobile navigation, project filtering, project-detail navigation and the enquiry journey were exercised. No horizontal overflow or console errors were found.
- Performance refinement: the original generated PNG assets were converted to visually equivalent quality-88 JPEGs, reducing the eight-image library from roughly 27 MB to roughly 2.2 MB. The final build was rebuilt, recaptured and visually rechecked; no visible regression was found.

## Implementation checklist

- [x] Production build completes.
- [x] Sites packaging tests pass.
- [x] Desktop, tablet and mobile layouts inspected.
- [x] Primary navigation and mobile menu tested.
- [x] Project filters tested without reload.
- [x] Project-detail navigation tested.
- [x] Form error and success states tested.
- [x] Browser console checked; no warnings or errors.
- [x] Reduced-motion behavior implemented.

## Follow-up polish

No blocking follow-up polish remains. Final studio name, biographies, contact details, project photography and real project data should replace the clearly marked concept content after client discovery.

final result: passed
