# Trainer OS — Architecture

## Guiding Principles
- Offline-first, local-first, single-user
- No server, no login, no internet required
- Data lives in localStorage
- Optimized for coaching sessions and paper workflow

## File Structure

```
TrainerOS/
  index.html          Shell — loads all modules in dependency order
  css/
    app.css           All screen styles (no print rules)
    print.css         All print rules (physical units only, no screen CSS)
  js/
    utils.js          Generic helpers: uid, formatDate, escapeHtml, toast, downloadJson
    exerciseData.js   Seed exercise library data (~165 exercises), pure data, no logic
    state.js          Application state, constants, data model factories
    storage.js        Save, load, autosave, restore points, export/import
    modals.js         Modal scaffold, confirmAction, restore points UI
    render.js         Screen rendering: client list, center panel, right panel
    history.js        Journal, program history, archive logic
    assessments.js    Assessment and measurement recording/display
    exerciseLibrary.js Exercise library browse modal + Current Program exercise picker
    print.js          Print engine — document generation, no screen coupling
    app.js            Top bar wiring, init
  docs/
    Architecture.md   This file
    Printing.md       Print engine documentation
    RestorePoints.md  Restore points documentation
    Roadmap.md        Future features
    VersionHistory.md Change log
```

## Script Load Order
Dependencies must load before dependents:
1. utils.js (no deps)
2. exerciseData.js (no deps — pure data)
3. state.js (needs uid from utils; references DEFAULT_EXERCISE_LIBRARY at seed time)
4. storage.js (needs state, utils)
5. modals.js (needs utils, storage)
6. render.js (needs state, storage, modals, utils, exerciseLibrary)
7. history.js (needs state, storage, modals, utils)
8. assessments.js (needs state, storage, modals, utils)
9. exerciseLibrary.js (needs state, storage, modals, utils)
10. print.js (needs state, history, utils)
11. app.js (needs everything — calls init())

## Data Flow
Edit → scheduleAutosave() → [1.2s] saveState() → localStorage
                          → [30s]  createRestorePoint() → localStorage
