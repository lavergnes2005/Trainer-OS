# Trainer OS — Roadmap

## Not Yet Implemented (Architecture Prepared)

### Progress Graphs
Visualize measurements and assessment trends over time.
Data already captured in `client.measurements` and `client.assessmentHistory`.

### Exercise Autocomplete
As user types in the exercise field, suggest from `state.library`.
Hook point: `renderProgramRows()` in render.js.

### Smart Progression Suggestions
When a prescription is updated, suggest the next logical step
based on the progression rule field and history.

### Search
Global search across clients, programs, journal entries.

### Client Tags
Categorize clients (e.g. "Senior Circuit," "Private," "Online").

### PDF Export
Export printed card directly as PDF without system print dialog.

### Multi-Card Print Templates
Print multiple clients at once, or specialized card layouts.

### Cloud Sync (Optional)
Optional server-side backup for multi-device access.
Must never compromise offline-first operation.
