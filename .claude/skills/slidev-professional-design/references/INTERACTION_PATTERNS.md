# Interaction Patterns Reference

## 1. Interaction has two channels

### Presenter-controlled sequence

Use Slidev's click system:

- `v-click`
- `v-clicks`
- `v-switch`
- click animation presets
- click-based code highlighting
- `v-motion` with click states
- click markers in presenter notes

This channel preserves the speaker's narrative and can be represented in exports with `--with-clicks`.

### Audience or presenter exploration

Use Vue state for direct interactions:

- Click an icon to open details.
- Toggle before and after.
- Select a process stage.
- Inspect a diagram node.
- Switch a scenario.
- Open an evidence panel.
- Expand an explanation without leaving the slide.

This channel is not automatically captured by Slidev's click-export mechanism. Every direct interaction therefore needs an export fallback.

## 2. Icon-to-card interaction

The user's target pattern is valid and valuable:

```text
Icon grid
  → select one icon
  → open an explanatory card on the same slide
  → explain it
  → close it
  → select another icon
```

Use it when:

- Several related concepts share one visual model.
- The speaker needs non-linear explanation.
- Moving to a new slide would break spatial context.
- The details are short enough to fit a focused card.

Do not use it when:

- The audience must read all details simultaneously.
- The card contains a full paragraph or complex table.
- The sequence is mandatory and should be controlled by Next/Previous.
- The interaction exists only to appear impressive.

### Required behavior

- Each icon is a real `<button>`.
- Active and hover states are visible.
- Use `aria-expanded` and `aria-controls`.
- The card has a clear title and close button.
- Escape closes it.
- Focus returns to the triggering icon.
- State resets on slide leave.
- The card remains inside the slide canvas.
- Motion is brief and reduced-motion aware.
- Clicking controls must not accidentally trigger slide navigation.
- The interaction must work with keyboard and touch.
- A short visual hint explains that icons are interactive.
- Only one card is open unless comparison requires more.

A starter component exists at `templates/InteractiveIconCards.vue`.

## 3. Export fallback for direct interactions

Choose one:

1. Add an appendix slide containing all card details.
2. Provide a compact static summary below or beside the interactive grid.
3. Create a click-driven presentation version using `v-switch`.
4. Export a separate handout deck.
5. Add a visible QR/link to the hosted interactive SPA.

Do not assume PDF or image-based PPTX will preserve arbitrary Vue state.

## 4. Progressive reveal

Use `v-clicks` for short lists. Use `v-switch` when the same region changes content at different click states. Use absolute or relative click positions deliberately.

Good:

```html
<v-switch>
  <template #0>
    <p class="muted">Start with the problem.</p>
  </template>
  <template #1>
    <ProblemState />
  </template>
  <template #2>
    <SolutionState />
  </template>
</v-switch>
```

Avoid allowing click indices to become impossible to maintain. Name complex steps in comments and synchronize speaker notes with `[click]` markers.

## 5. Focus lens

Keep the whole diagram visible but dim non-active regions as the speaker progresses. This is often better than duplicating the diagram across several slides.

Implementation options:

- Click-driven class changes.
- Vue selected state.
- SVG groups with active state.
- `v-motion` for small position or opacity changes.

## 6. Process stepper

Use for workflows, architecture layers, and timelines.

Required:

- Current stage is unambiguous.
- Completed, current, and upcoming states are distinct.
- Details update in a stable panel.
- Direct stage selection is optional.
- A click-sequenced mode exists when the story is linear.

## 7. Code story

Use the most appropriate Slidev feature:

```text
Static code → Shiki block
Progressive focus → click-based line highlighting
Code transformation → Shiki Magic Move
Live editing → Monaco
Execution → Monaco Runner, only for supported safe examples
Side-by-side variants → Code Groups
```

Do not use Monaco merely because it is available. It adds complexity and may be unsuitable for export.

## 8. Diagram explorer

Prefer text-based diagrams when maintainability matters:

- Mermaid.
- PlantUML.
- Custom SVG for exact visual control.

For interaction, wrap an SVG or custom component and allow:

- Node selection.
- Layer highlighting.
- Detail panel.
- Relationship emphasis.

Avoid using a screenshot when the diagram must be revised frequently.

## 9. Embedded demonstrations

Use `iframe` layouts or custom components for real demos only when:

- Network availability is controlled.
- The embedded system is stable.
- Authentication is prepared.
- A screenshot or recorded fallback exists.
- The demo cannot modify real production data accidentally.

## 10. Global layers

Use `global-top.vue`, `global-bottom.vue`, `slide-top.vue`, `slide-bottom.vue`, or custom navigation controls for:

- Brand mark.
- Section label.
- Progress.
- Speaker-safe utility controls.
- Persistent visual frame.

Do not put substantial slide content in global layers. Verify layer state during export.

## 11. Shortcuts

Custom shortcuts can improve rehearsed presentations, but they can also conflict with browser, Slidev, or component keyboard behavior.

Rules:

- Keep default shortcuts unless there is a clear reason.
- Document every custom shortcut.
- Do not override Escape for anything that prevents closing dialogs.
- Components must stop propagation only for keys they consume.
- Test presenter mode, remote control, and interactive components together.

## 12. Interaction budget

Recommended:

```text
One primary interaction concept per slide.
One obvious entry point.
One obvious reset or close action.
No nested modal inside modal.
No hidden essential information.
```

The best interaction makes explanation easier. It does not turn the presentation into a UI showcase.
