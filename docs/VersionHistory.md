# Trainer OS — Version History

## v3.1.1 (Current)
- "Progression Rule" field on program rows renamed to "Alternate Exercise"
  and now fills with a same-movement-pattern substitute exercise instead
  of a progression sentence when added via the picker
- All 164 seed library exercises now have a populated Common Substitute
- Existing installs backfill the new substitute values automatically

## v3.1
- Exercise picker: "+ Add exercise" now opens a search-first modal instead
  of inserting a blank row
- Comprehensive seed exercise library (~165 exercises across 15 movement
  patterns: Squat, Hip Hinge, Horizontal/Vertical Push, Horizontal/Vertical
  Pull, Carry, Core, Balance, Mobility, Rotational, Power, Isolation,
  Calisthenics, Advanced Calisthenics)
- Seed library moved to its own module (js/exerciseData.js)
- Recent Exercises section in the picker, tracked per-device
- "+ Add custom exercise" preserved inside the picker for blank rows
- Existing installs auto-merge new default exercises without touching
  edits or custom additions (library version migration)

## v2.2
- Rolling restore points system (10-point rolling history, debounced 30s)
- Restore points UI under ⋯ menu
- Restore safety: current state saved before any restore
- Print engine rewrite: dedicated render functions, adaptive row heights
- Physical-unit-only print CSS (no zoom, no viewport tricks)
- CSS cleanup: app.css and print.css fully separated
- docs/ folder created

## v2.1
- Modular architecture: index.html, css/, js/ folders
- Separated: state.js, storage.js, render.js, modals.js, history.js,
  assessments.js, exerciseLibrary.js, print.js, utils.js, app.js
- app.css and print.css split

## v2.0
- Session bank counter (independent of print cycle)
- Debounced autosave on all field edits
- Post-print "Close without archiving" option
- Delete client with single-client export
- Last-backup timestamp in overflow menu
- Topbar reorder: Print first, overflow menu for backup/restore
- iOS 16px input fix (prevents autozoom-on-focus jiggle)
- dvh viewport fix (Safari toolbar hide/show)

## v1.x
- Single-file monolithic app
- Client management, program editor, history, assessments, exercise library
- Print workflow with 6-session cycle and archive-on-print
- localStorage persistence, export/import backup
