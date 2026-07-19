---
name: Slidev Professional Design
description: >
  Apply a preservation-first professional design system to Slidev presentations.
  Use for visual identity, custom layouts, Vue interactions, in-slide popovers,
  click choreography, presenter notes, accessibility, browser verification,
  and export-safe modernization of existing or new Slidev decks.
---

# Slidev Professional Design

Apply this skill together with the official Slidev skill. The official skill supplies current Slidev syntax and feature knowledge; this skill governs visual quality, interaction design, preservation, and validation.

## Core contract

1. Treat a presentation as a designed communication system, not a collection of decorated Markdown pages.
2. Preserve existing content, speaker intent, and working behavior before improving appearance.
3. Build visual identity from tokens, typography, layout rhythm, imagery, and motion rather than repeating generic cards.
4. Use Vue components for meaningful interaction, not novelty.
5. Use Slidev click choreography for the presenter's linear story and direct interactions for optional exploration.
6. Keep live presentation, presenter mode, overview, hosted SPA, and exported PDF/PPTX in scope.
7. Prefer official Slidev public APIs from `@slidev/client`; do not import internal implementation modules.
8. Verify the result in a running browser. A build or type check is not sufficient.
9. Respect reduced motion, keyboard access, focus visibility, contrast, and readable type.
10. Do not introduce a theme, addon, component library, or dependency until its role is clear.

## Architecture rule

Use each layer for its intended purpose:

```text
Deck content
  Markdown, notes, per-slide composition

Project visual system or Slidev theme
  Brand tokens, typography, global styles, visual layouts

Components
  Deck-local reusable visual or interactive units

Addon
  Reusable behavior that should work across multiple themes or decks

Global layers
  Persistent footer, progress, brand mark, or global presentation controls
```

A theme is primarily visual. Portable behavior belongs in an addon after it proves reuse. Start inside the current project; extract only after successful use in more than one deck.

## Required supporting references

Read the relevant file before making decisions:

- `references/PRESERVATION_AND_MIGRATION.md` before changing an existing deck.
- `references/VISUAL_SYSTEM.md` before changing typography, color, spacing, layouts, or imagery.
- `references/INTERACTION_PATTERNS.md` before adding popovers, direct manipulation, click choreography, motion, diagrams, code stories, or embedded demos.
- `references/QA_AND_EXPORT.md` before claiming completion.

A starter Vue component is available at:

```text
templates/InteractiveIconCards.vue
```

Use it as a pattern, not as mandatory final code.

## Decision discipline

For each material change, classify it:

```text
Content correction
Visual refinement
Interaction enhancement
Reusable component
Theme candidate
Addon candidate
Deferred
Rejected
```

Avoid turning every repeated style into a framework. Avoid leaving truly repeated interaction logic duplicated across slides.

## Professional quality threshold

A slide is ready only when:

- Its primary message is identifiable in a few seconds.
- Its title states the point rather than naming a topic when possible.
- It uses deliberate hierarchy and whitespace.
- It remains readable from presentation distance.
- The interaction has a visible purpose and a clear way to close or reset.
- Keyboard and focus behavior are sensible.
- Nothing overflows at the target canvas and browser sizes.
- Speaker notes match the click sequence.
- The static export still communicates the essential meaning.
- It has been viewed in the running presentation, not only in source code.
