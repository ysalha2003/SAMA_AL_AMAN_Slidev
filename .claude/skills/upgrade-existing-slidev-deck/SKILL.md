---
name: Upgrade Existing Slidev Deck
description: >
  Audit and progressively modernize an existing Slidev deck without deleting
  or replacing the original presentation. Use only when the user explicitly
  asks to upgrade, redesign, modernize, or add professional interactions to an
  existing Slidev presentation.
argument-hint: "[entry-file or modernization goal]"
disable-model-invocation: true
effort: high
---

# Upgrade Existing Slidev Deck

Target or request:

```text
$ARGUMENTS
```

Apply the official Slidev skill and the `slidev-professional-design` skill.

## Non-negotiable outcome

Modernize the existing deck in place through a reversible, evidence-based process. Do not create a replacement deck and do not erase existing slides.

## Phase 1: Discover and preserve

1. Read all project instructions, skills, README files, and package scripts.
2. Locate the actual Slidev entry and imported Markdown files.
3. Inspect components, layouts, styles, setup files, public assets, theme, and addons.
4. Record versions and Git state.
5. Run the current deck before editing.
6. Use Slidev MCP when available to inventory slides.
7. Capture baseline screenshots.
8. Create `reports/SLIDE_INVENTORY.md`.
9. Establish a rollback path.
10. Do not upgrade dependencies in this phase.

## Phase 2: Analyze

For every slide, identify:

- Narrative role.
- Primary message.
- Existing strength.
- Visual problem.
- Content density.
- Interaction opportunity.
- Export risk.
- Notes quality.
- Recommended treatment.

Create a short visual design brief based on existing identity and owner intent.

## Phase 3: Pilot

Select three to five representative slides. Include at least one interactive candidate.

Build a project-local pilot using:

- Design tokens.
- One or more reusable layouts.
- A restrained motion system.
- A professional typography hierarchy.
- A meaningful Vue interaction.
- Presenter-note alignment.
- Export fallback.

For an icon-detail slide, use the pattern in `templates/InteractiveIconCards.vue` or an equivalent accessible implementation.

Do not propagate the system across the deck until the pilot is verified in the browser.

## Phase 4: Implement progressively

After the pilot passes:

1. Group slides by family.
2. Apply proven layouts and tokens.
3. Create reusable components only for repeated behavior.
4. Use Slidev click choreography for linear narration.
5. Use direct Vue state for optional exploration.
6. Reset interactive state when leaving slides.
7. Preserve speaker notes and add click markers where useful.
8. Keep direct interactions export-safe through summary, appendix, click variant, or hosted-deck link.
9. Keep the current theme unless replacement is justified by the audit.
10. Extract a theme or addon only when reuse is proven.

## Phase 5: Verify

Run:

- Existing checks.
- Slidev formatting.
- Development presentation.
- Presenter mode.
- Overview.
- Production build.
- PDF export.
- PPTX export when required.
- Browser tests and screenshots.

Test all direct interactions with mouse, keyboard, Escape, focus restoration, backward navigation, and reduced motion.

## Phase 6: Document

Create or update:

```text
reports/SLIDE_INVENTORY.md
reports/SLIDEV_MODERNIZATION_REPORT.md
reports/SLIDEV_QA_EVIDENCE.md
COMMAND_LOG.md
```

The final report must state:

- What was preserved.
- What changed.
- Which slides changed.
- New components and layouts.
- Dependencies added or rejected.
- Interaction behavior.
- Export fallback.
- Tests and results.
- Known limitations.
- Rollback path.

Do not claim completion without browser evidence.
