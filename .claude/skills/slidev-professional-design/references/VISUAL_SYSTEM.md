# Visual System Reference

## 1. Begin with a design brief

Before editing, extract or define:

```text
Audience
Venue and display conditions
Presentation purpose
Desired emotional character
Existing brand assets
Language and reading direction
Expected duration
Live-only versus exported use
```

Produce a short design brief before changing global styles. Do not infer an entirely new identity merely because the current deck is inconsistent.

## 2. Preserve identity before replacing it

Inventory:

- Existing logo treatment.
- Current colors.
- Current fonts.
- Repeated visual motifs.
- Existing diagrams and illustration style.
- Layouts that already work.
- Slides the owner likely considers signature slides.

Retain strong elements. Refine weak ones. A professional modernization is not a forced rebrand.

## 3. Build tokens

Prefer project CSS variables before scattered utility values:

```css
:root {
  --deck-bg: #0d1117;
  --deck-surface: #151b23;
  --deck-surface-raised: #1b2430;
  --deck-text: #f4f7fb;
  --deck-text-muted: #aab6c5;
  --deck-accent: #63d5c9;
  --deck-accent-strong: #24b8aa;
  --deck-border: rgba(255, 255, 255, 0.12);
  --deck-danger: #ff6b6b;

  --deck-radius-sm: 0.5rem;
  --deck-radius-md: 0.9rem;
  --deck-radius-lg: 1.4rem;

  --deck-space-1: 0.35rem;
  --deck-space-2: 0.6rem;
  --deck-space-3: 0.9rem;
  --deck-space-4: 1.35rem;
  --deck-space-5: 2rem;
  --deck-space-6: 3rem;

  --deck-motion-fast: 160ms;
  --deck-motion-normal: 260ms;
  --deck-motion-slow: 420ms;
  --deck-ease: cubic-bezier(.2, .8, .2, 1);
}
```

The values above are examples only. Derive actual values from the deck's identity.

Separate:

- Semantic tokens: text, surface, warning, success, focus.
- Brand tokens: primary hue, logo, typography character.
- Presentation tokens: title scale, margins, footer, grid gap.
- Interaction tokens: focus ring, overlay, hover, active state, motion.

## 4. Typography

Use no more font families than the presentation requires. A common system is:

```text
Display or title family
Body family
Monospace family for code
```

Rules:

- Use a clear size hierarchy.
- Avoid long paragraphs.
- Keep line lengths deliberate.
- Use weight, scale, and spacing before adding decorative boxes.
- Verify all required language glyphs.
- Prefer locally bundled fonts when offline presentation or export consistency matters.
- Test bold, italic, Arabic, Swedish, and code glyphs when relevant.

## 5. Layout rhythm

Create a small set of reusable layout families rather than a unique grid for every slide:

```text
Cover
Section divider
Statement
Narrative split
Image-led
Diagram-led
Data or metric
Code story
Interactive explorer
Comparison
Closing action
```

Use custom Vue layouts in `layouts/` when structure repeats. Use inline slide composition only for truly unique pages.

Maintain alignment across slides:

- Stable title origin.
- Consistent outer margins.
- Consistent content width.
- Intentional column ratios.
- Stable footer or progress placement.
- Predictable spacing between title, body, and evidence.

Avoid making every slide a grid of identical rounded cards. Cards are containers, not a visual identity.

## 6. Color

Use color to create hierarchy and meaning:

- One dominant background family.
- One primary accent.
- One secondary accent only when needed.
- Semantic warning and error colors that are not decorative.
- Adequate contrast.
- Muted text that remains readable at projection distance.

Do not place low-contrast grey text over gradients merely because it looks modern on a laptop.

## 7. Imagery and icons

Choose one image language:

```text
Editorial photography
Technical illustration
Geometric 3D
Line drawing
Industrial documentary
Abstract data form
```

Rules:

- Do not mix unrelated illustration styles.
- Use high-resolution local assets where possible.
- Crop intentionally.
- Avoid decorative images that compete with the message.
- Use one icon family consistently.
- Treat icon size, stroke, container, and active state as tokens.
- Give clickable icons visible affordance and text labels when meaning is not universal.

## 8. Motion

Motion must communicate:

- Sequence.
- Causality.
- Change of state.
- Focus.
- Relationship between objects.

Use:

- `v-click`, `v-clicks`, and `v-switch` for presentational sequence.
- `v-motion` for controlled element movement.
- Built-in or custom slide transitions for section flow.
- Rough markers for selective emphasis.
- View transitions only as a progressive enhancement because browser support is not universal.

Avoid:

- Different transition styles on every slide.
- Long entrance animations.
- Continuous decorative motion.
- Motion that delays the speaker.
- Animating every object independently.

Respect `prefers-reduced-motion`.

## 9. Theme versus project styles

For one existing deck:

```text
Prefer in-project tokens, styles, layouts, and components.
```

For multiple decks sharing a stable identity:

```text
Extract a private/local Slidev theme.
```

For reusable interactive behavior independent of brand:

```text
Extract an addon only after reuse is proven.
```

Do not eject or replace the current theme before the preservation audit and pilot are complete.
