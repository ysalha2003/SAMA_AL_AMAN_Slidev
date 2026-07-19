# QA and Export Reference

## 1. Verification is visual and operational

Do not claim completion from:

- Type checking alone.
- A successful build alone.
- Markdown validity alone.
- A single screenshot.
- A PDF alone.

Verify the running presentation.

## 2. Required views

Inspect:

```text
Main slideshow
Presenter mode
Overview
Next-slide preview
Hosted production build
Browser exporter
PDF output
PPTX output when required
```

Interactive slides must be tested in their initial, open, closed, keyboard, and reset states.

## 3. Browser sizes

At minimum:

```text
1280 × 720
1366 × 768
1920 × 1080
One smaller laptop viewport
Presenter window with limited vertical height
```

Respect the deck's aspect ratio and canvas width.

## 4. Visual checks

For every slide:

- No overflow or clipping.
- No text behind global layers.
- No accidental scrollbars.
- Stable title position.
- Consistent alignment.
- Sufficient contrast.
- Images are sharp.
- Icons are from the intended family.
- No unresolved placeholder.
- No dead interaction.
- No hover-only information.
- No control that looks clickable but is not.
- No animation that leaves an incorrect final state.
- No font fallback that changes wrapping.

## 5. Interaction checks

For each interactive component:

- Mouse.
- Touch emulation.
- Keyboard.
- Visible focus.
- Escape.
- Close button.
- Focus restoration.
- State reset on slide leave and return.
- Backward navigation.
- Presenter mode.
- Overview mode.
- Reduced-motion preference.
- Rapid repeated activation.
- Long content.
- Empty or missing optional data.

## 6. Slidev click choreography

Check:

- Forward and backward navigation.
- Relative and absolute click positions.
- Total click count.
- `v-switch` ranges.
- click-based code highlighting.
- speaker notes `[click]` markers.
- no skipped or phantom click.
- no interaction control that consumes navigation keys unexpectedly.

## 7. Export strategy

CLI export requires `playwright-chromium`.

Typical commands:

```bash
pnpm slidev export
pnpm slidev export --format pptx
pnpm slidev export --format png
pnpm slidev export --with-clicks
```

Use the project's actual package manager and scripts.

Important:

- PPTX output is image-based.
- Direct Vue interactions are not automatically represented.
- `--with-clicks` captures Slidev click states, not arbitrary component state.
- Remote images and fonts may require additional wait time or local bundling.
- Speaker notes and private information must be reviewed before public hosting.

For each direct interaction, document the export fallback.

## 8. Accessibility

Check:

- Semantic buttons rather than clickable divs.
- Clear labels.
- `aria-expanded`, `aria-controls`, and dialog labeling where relevant.
- Escape behavior.
- Focus restoration.
- Focus ring visibility.
- No color-only meaning.
- Reduced motion.
- Reading order.
- Sufficient text size.
- Language and direction attributes.
- Links have meaningful labels.

## 9. Performance and resilience

Check:

- Initial load.
- Image preload behavior.
- No unexpectedly large asset.
- No unnecessary framework dependency.
- No remote asset required for a critical slide unless a fallback exists.
- No embedded demo that blocks the deck.
- No console errors.
- No missing network resource.
- Hosted subpath works when applicable.

## 10. Automated support

Use the repository's existing browser and visual testing skills.

Where practical:

- Playwright screenshots for representative slides.
- Visual baselines.
- Accessibility checks.
- Console and network error collection.
- Export existence checks.
- Link and asset checks.

Run `/run-skill-generator` once when Claude Code cannot reliably start the project. Use `/run` and `/verify` when available to inspect the real app rather than substituting tests for browser validation.

## 11. Final evidence

Produce:

```text
reports/SLIDEV_QA_EVIDENCE.md
```

Include:

- Commands.
- Environment.
- Slidev version.
- Browser.
- Viewports.
- Screenshots.
- Interactive states tested.
- Export files and sizes.
- Errors found.
- Fixes applied.
- Remaining limitations.
- Final verdict.
