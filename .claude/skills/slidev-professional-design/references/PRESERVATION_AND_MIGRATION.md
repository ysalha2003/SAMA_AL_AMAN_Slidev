# Preservation and Migration Reference

## 1. Non-destructive rule

For an existing deck:

- Do not delete slides.
- Do not rewrite all Markdown.
- Do not replace the theme globally before reviewing the current result.
- Do not reorder slides without a narrative map.
- Do not change factual content as part of a visual task.
- Do not remove speaker notes.
- Do not remove working custom components merely because a new component is preferred.
- Do not update all dependencies in the same change as the visual modernization.

## 2. Establish a baseline

Before edits:

1. Identify the entry Markdown file or imported deck structure.
2. Record installed versions:
   - Slidev.
   - Theme.
   - Addons.
   - Vue.
   - package manager.
   - export dependencies.
3. Run the current deck.
4. Record build and export status.
5. List every slide with:
   - number
   - title
   - layout
   - purpose
   - notes present or absent
   - interaction
   - assets
   - visible issue
6. Capture baseline screenshots.
7. Record current Git status.

Use Slidev MCP to list and read slides when available. Use normal file inspection for components, layouts, styles, and setup files.

## 3. Backup strategy

If the repository has a clean Git history:

- Record the current commit.
- Work in a dedicated local branch or worktree according to project rules.
- Do not push without owner authorization.

If Git is unavailable or the tree is already unsafe:

- Create a timestamped backup outside the presentation entry path.
- Do not let the backup become another Slidev entry accidentally.

## 4. Create a slide inventory

Produce:

```text
reports/SLIDE_INVENTORY.md
```

Suggested columns:

```text
Slide
Title
Narrative role
Existing strengths
Problems
Proposed treatment
Interaction opportunity
Export risk
Status
```

Map old slide number to new slide number if any insertion or reordering occurs.

## 5. Build a pilot

Choose three to five representative slides:

- Cover or section slide.
- Dense content slide.
- Visual or diagram slide.
- Code or data slide.
- Candidate interactive slide.

Create the visual system and interaction pattern on the pilot only.

Validate:

- Owner intent.
- Identity.
- readability.
- animation pace.
- interaction discoverability.
- export.
- presenter notes.
- browser behavior.

Do not apply a global redesign before the pilot passes.

## 6. Progressive adoption

After pilot approval:

1. Extract proven tokens.
2. Extract repeated layouts.
3. Extract repeated components.
4. Apply by slide family.
5. Re-run screenshots after each family.
6. Keep a migration log.
7. Remove dead experimental files only after proving they are not referenced.

## 7. Content preservation levels

Classify edits:

### Level 0: Mechanical

Formatting, paths, imports, syntax correction.

### Level 1: Visual

Typography, spacing, color, layout, imagery without changing meaning.

### Level 2: Editorial

Shortening or restructuring wording while preserving meaning.

### Level 3: Narrative

Reordering or merging content.

Level 2 and Level 3 changes require explicit documentation and should not be hidden inside a design commit.

## 8. Dependency discipline

Before adding a package:

```text
Can native Vue, Slidev, CSS, HTML, Iconify, or VueUse already solve it?
Is the package actively maintained?
Is it compatible with the installed Slidev/Vue version?
Does it affect browser or export behavior?
Is its license acceptable?
Can it be removed behind a local adapter?
```

Pin material dependencies. Do not add a full component suite to obtain one popover.

## 9. Theme extraction threshold

Keep the system project-local until at least one of these is true:

- The same identity is used by more than one deck.
- The layout set is stable.
- The tokens have survived real presentation use.
- The owner wants centralized updates.
- The theme can be tested independently.

Keep interactive behavior project-local until it is reused. Then consider a private addon.

## 10. Completion artifact

Produce:

```text
reports/SLIDEV_MODERNIZATION_REPORT.md
```

Include:

- Baseline.
- Preserved content.
- New files.
- Changed slides.
- Visual system.
- Interactions.
- Dependencies.
- Tests.
- Screenshots.
- Export results.
- Known limitations.
- Rollback path.
