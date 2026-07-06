/* ============================================================
   storage.js — persistence: save, load, export, import,
                restore points
   No rendering. No UI beyond toast/errorDialog feedback.
   ============================================================ */

/* ---------- Timestamps (for diagnostics) ---------- */
let lastAutosaveAt    = null;
let lastRestorePointAt = null;

/* ---------- Core save / load ---------- */

function loadState() {
  try {
    const rawClients = localStorage.getItem(STORAGE_KEY);
    const rawLibrary = localStorage.getItem(LIBRARY_KEY);
    const rawRecent  = localStorage.getItem(RECENT_EX_KEY);
    state.clients = rawClients ? JSON.parse(rawClients) : [];
    state.library = rawLibrary ? JSON.parse(rawLibrary) : [];
    state.recentExerciseIds = rawRecent ? JSON.parse(rawRecent) : [];
  } catch (e) {
    console.error("[TrainerOS] Failed to load state:", e);
    // Show recovery UI — never fail silently
    state.clients = [];
    state.library = [];
    state.recentExerciseIds = [];
    // Defer until DOM is ready
    setTimeout(() => {
      errorDialog(
        "Could Not Load Data",
        "Trainer OS could not read your saved data. This can happen if the browser cleared local storage.",
        "Use 'Import Backup' to restore from a previous export, or start fresh. Your data has not been deleted — try refreshing first."
      );
    }, 500);
  }
}

function saveState(showToast = true) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.clients));
    localStorage.setItem(LIBRARY_KEY, JSON.stringify(state.library));
    lastAutosaveAt = new Date();
    if (showToast) toast("Saved");
    markSaved();
  } catch (e) {
    // QuotaExceededError or SecurityError
    markSaved(); // stop the spinner
    errorDialog(
      "Save Failed",
      "Trainer OS could not save your changes. Your device storage may be full.",
      "Export a backup immediately to preserve your data, then free up storage space and try again."
    );
  }
}

function saveRecentExercises() {
  try {
    localStorage.setItem(RECENT_EX_KEY, JSON.stringify(state.recentExerciseIds));
  } catch (e) {
    // Non-critical UX helper — fail silently rather than interrupt the trainer.
    console.error("[TrainerOS] Failed to save recent exercises:", e);
  }
}

/* ---------- Autosave + restore point pipeline ----------
   Every edit calls scheduleAutosave().
   - Autosave fires after 1.2s of inactivity.
   - Restore point fires after 30s of inactivity.
   One snapshot per editing burst. Max 10 kept rolling.
   -------------------------------------------------------- */

let autosaveTimer      = null;
let restorePointTimer  = null;

function scheduleAutosave() {
  markPending();

  clearTimeout(autosaveTimer);
  autosaveTimer = setTimeout(() => saveState(false), 1200);

  clearTimeout(restorePointTimer);
  restorePointTimer = setTimeout(createRestorePoint, 30000);
}

function markPending() {
  const el = document.getElementById("save-status");
  if (!el) return;
  el.textContent = "Saving…";
  el.classList.add("pending");
  el.classList.remove("saved");
}

function markSaved() {
  const el = document.getElementById("save-status");
  if (!el) return;
  el.textContent = "Saved";
  el.classList.remove("pending");
  el.classList.add("saved");
}

/* ---------- Restore Points ---------- */

function snapshotState() {
  return {
    clients: JSON.parse(JSON.stringify(state.clients)),
    library: JSON.parse(JSON.stringify(state.library)),
  };
}

function createRestorePoint() {
  try {
    const points   = loadRestorePoints();
    const snapshot = snapshotState();

    // Skip duplicate — identical to the most recent point
    if (points.length > 0) {
      const latest = points[points.length - 1];
      if (JSON.stringify(latest.data) === JSON.stringify(snapshot)) return;
    }

    points.push({
      timestamp: new Date().toISOString(),
      data: snapshot,
    });

    // Rolling window: keep only MAX_RESTORE_POINTS
    while (points.length > MAX_RESTORE_POINTS) points.shift();

    try {
      localStorage.setItem(RESTORE_POINTS_KEY, JSON.stringify(points));
      lastRestorePointAt = new Date();
    } catch (e) {
      // Quota exceeded — remove oldest and retry once
      points.shift();
      try {
        localStorage.setItem(RESTORE_POINTS_KEY, JSON.stringify(points));
        lastRestorePointAt = new Date();
      } catch (_) {
        // Storage genuinely full — surface to user
        errorDialog(
          "Restore Point Not Saved",
          "Storage is full. The latest restore point could not be saved.",
          "Export a backup to free up space. Your current session data is still saved normally."
        );
      }
    }
  } catch (e) {
    console.error("[TrainerOS] createRestorePoint error:", e);
  }
}

function loadRestorePoints() {
  try {
    const raw = localStorage.getItem(RESTORE_POINTS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

function restoreFromPoint(point) {
  try {
    // Always snapshot current state first — makes every restore reversible
    createRestorePoint();

    state.clients        = point.data.clients;
    state.library        = Array.isArray(point.data.library) ? point.data.library : state.library;
    state.activeClientId = null;

    saveState(false);
    renderClientList();
    renderCenterPanel();
    renderRightPanel();
    toast("Restored to " + formatRestorePointLabel(point.timestamp));
  } catch (e) {
    errorDialog(
      "Restore Failed",
      "Could not restore to this point.",
      "Your data has not been changed. Try a different restore point or import a backup."
    );
  }
}

function formatRestorePointLabel(isoTimestamp) {
  const d         = new Date(isoTimestamp);
  const today     = new Date();
  const yesterday = new Date(today);
  yesterday.setDate(today.getDate() - 1);

  const sameDay = (a, b) =>
    a.getFullYear() === b.getFullYear() &&
    a.getMonth()    === b.getMonth()    &&
    a.getDate()     === b.getDate();

  const timeStr = d.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });

  if (sameDay(d, today))     return `Today ${timeStr}`;
  if (sameDay(d, yesterday)) return `Yesterday ${timeStr}`;
  return formatDateDisplay(isoTimestamp.slice(0, 10)) + " " + timeStr;
}

/* ---------- Backup timestamp ---------- */

function getLastBackupAt() {
  const raw = localStorage.getItem(BACKUP_TIMESTAMP_KEY);
  return raw ? new Date(raw) : null;
}

function setLastBackupNow() {
  localStorage.setItem(BACKUP_TIMESTAMP_KEY, new Date().toISOString());
  renderLastBackupNote();
}

function renderLastBackupNote() {
  const el = document.getElementById("last-backup-note");
  if (!el) return;
  const last = getLastBackupAt();
  if (!last) {
    el.textContent = "No backup yet — export one";
    return;
  }
  const days = Math.floor((Date.now() - last.getTime()) / 86400000);
  if (days <= 0)       el.textContent = "Backed up today";
  else if (days === 1) el.textContent = "Backed up 1 day ago";
  else                 el.textContent = `Backed up ${days} days ago`;
}

/* ---------- Export / import ---------- */

function exportBackup() {
  try {
    const payload = {
      exportedAt:  new Date().toISOString(),
      appVersion:  APP_VERSION,
      clients:     state.clients,
      library:     state.library,
    };
    downloadJson(payload, `trainer-os-backup-${todayISO()}.json`);
    setLastBackupNow();
    toast("Backup exported");
  } catch (e) {
    errorDialog("Export Failed", "Could not export backup.", "Try again or check browser download permissions.");
  }
}

function exportSingleClient(client) {
  const payload = {
    exportedAt: new Date().toISOString(),
    appVersion: APP_VERSION,
    clients:    [client],
    library:    state.library,
  };
  const safeName = client.name.trim().toLowerCase()
    .replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "client";
  downloadJson(payload, `trainer-os-${safeName}-${todayISO()}.json`);
  toast(`${client.name} exported`);
}

function importBackup(file) {
  const reader = new FileReader();
  reader.onerror = () => {
    errorDialog(
      "Import Failed",
      "Could not read the selected file.",
      "Make sure the file is not corrupted and try again."
    );
  };
  reader.onload = () => {
    try {
      const data = JSON.parse(reader.result);
      if (!Array.isArray(data.clients)) {
        throw new Error("Missing clients array — this may not be a Trainer OS backup file.");
      }
      confirmAction(
        `Replace all current data with this backup? It contains ${data.clients.length} client${data.clients.length === 1 ? "" : "s"} (exported ${data.exportedAt ? formatDateDisplay(data.exportedAt.slice(0,10)) : "unknown date"}).`,
        () => {
          try {
            state.clients        = data.clients;
            state.library        = Array.isArray(data.library) ? data.library : state.library;
            state.activeClientId = null;
            saveState(false);
            createRestorePoint();
            renderClientList();
            renderCenterPanel();
            renderRightPanel();
            toast("Backup restored");
          } catch (e) {
            errorDialog("Import Failed", "The data was read but could not be saved.", "Your previous data is unchanged. Try exporting a backup first.");
          }
        }
      );
    } catch (e) {
      errorDialog(
        "Invalid Backup File",
        `This file does not appear to be a valid Trainer OS backup. (${e.message})`,
        "Make sure you're selecting a file previously exported from Trainer OS."
      );
    }
  };
  reader.readAsText(file);
}

/* ---------- Library seeding ---------- */

async function seedLibraryIfEmpty() {
  const storedVersion = Number(localStorage.getItem(LIBRARY_VERSION_KEY) || 0);

  if (state.library.length === 0) {
    // Fresh install — seed the full default library.
    state.library = DEFAULT_EXERCISE_LIBRARY.map(ex => ({ ...ex }));
  } else if (storedVersion < LIBRARY_VERSION) {
    // Existing install on an older library.
    const defaultsById = new Map(DEFAULT_EXERCISE_LIBRARY.map(ex => [ex.id, ex]));

    // 1) Backfill fields (e.g. commonSubstitute) that were blank in an
    //    older seed but are populated in the current defaults. Only
    //    touches fields the trainer had no way to edit themselves, so
    //    nothing they've customized gets overwritten.
    state.library.forEach(existing => {
      const def = defaultsById.get(existing.id);
      if (def && !existing.commonSubstitute && def.commonSubstitute) {
        existing.commonSubstitute = def.commonSubstitute;
      }
    });

    // 2) Merge in any new default exercises not already present.
    const existingIds = new Set(state.library.map(ex => ex.id));
    const newDefaults = DEFAULT_EXERCISE_LIBRARY.filter(ex => !existingIds.has(ex.id));
    if (newDefaults.length > 0) {
      state.library.push(...newDefaults.map(ex => ({ ...ex })));
    }
  } else {
    return;
  }

  localStorage.setItem(LIBRARY_VERSION_KEY, String(LIBRARY_VERSION));
  saveState(false);
}
