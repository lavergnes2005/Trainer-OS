# Trainer OS — Restore Points

## Problem Solved
iOS purges localStorage for standalone web apps (home screen) after ~7 days of inactivity.
Manual exports require user action. Restore points provide automatic, rolling safety nets
stored inside localStorage itself.

## Architecture
- Storage key: `trainerOS.restorePoints`
- Max kept: 10 (oldest automatically deleted when limit exceeded)
- Format: array of `{ timestamp: ISO string, data: { clients, library } }`

## Creation Pipeline
Every field edit calls `scheduleAutosave()`, which:
1. Fires `saveState()` after 1.2 seconds (fast autosave)
2. Fires `createRestorePoint()` after 30 seconds of inactivity

This means one editing burst = one restore point, not dozens.

Restore points are also created:
- On `beforeunload` (page close/hide)
- Automatically before any restore operation (making restores reversible)

## Deduplication
If the new snapshot is identical to the most recent point, it is skipped.

## UI
Located under ⋯ → Restore Points.
Points displayed as:
- "Today 8:41 AM"
- "Yesterday 5:22 PM"
- "Jun 29, 2026 3:10 PM"

Each point shows client count. Restore requires confirmation.

## Restore Safety
Before applying any restore point, the current state is automatically saved
as a new restore point. This makes every restore reversible — you can always
go back to what you had before restoring.
