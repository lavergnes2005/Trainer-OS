/* ============================================================
   modals.js — modal scaffold, confirmAction, restore points,
               diagnostics
   History, Assessments, Library modals are in their own files.
   ============================================================ */

function openModal(innerHtml) {
  const root = document.getElementById("modal-root");
  root.innerHTML = `
    <div class="modal-overlay" role="dialog" aria-modal="true">
      <div class="modal">${innerHtml}</div>
    </div>
  `;
  root.querySelector(".modal-overlay").addEventListener("click", e => {
    if (e.target.classList.contains("modal-overlay")) closeModal();
  });
  // Move focus into the modal for keyboard/screen-reader users
  requestAnimationFrame(() => {
    const first = root.querySelector("button, [href], input, select, textarea, [tabindex]");
    if (first) first.focus();
  });
}

function closeModal() {
  document.getElementById("modal-root").innerHTML = "";
}

/* confirmAction
   opts.extraLabel / opts.extraAction: optional non-destructive side action
   (e.g. "Export first") that does NOT close the modal. */
function confirmAction(message, onConfirm, opts = {}) {
  const { extraLabel, extraAction } = opts;
  openModal(`
    <h2 id="confirm-title">
      Confirm
      <button class="close" id="confirm-cancel-x" aria-label="Cancel">✕</button>
    </h2>
    <p class="modal-body-text">${escapeHtml(message)}</p>
    <div class="modal-actions">
      ${extraLabel
        ? `<button id="confirm-extra-btn" class="btn-outline-accent">${escapeHtml(extraLabel)}</button>`
        : ""}
      <button id="confirm-cancel-btn" class="btn-outline">Cancel</button>
      <button id="confirm-ok-btn" class="btn-danger">Confirm</button>
    </div>
  `);
  document.querySelector(".modal").setAttribute("aria-labelledby", "confirm-title");
  document.getElementById("confirm-cancel-x").addEventListener("click", closeModal);
  document.getElementById("confirm-cancel-btn").addEventListener("click", closeModal);
  document.getElementById("confirm-ok-btn").addEventListener("click", () => { closeModal(); onConfirm(); });
  if (extraLabel && extraAction) {
    document.getElementById("confirm-extra-btn").addEventListener("click", extraAction);
  }
}

/* ---------- Restore Points modal ---------- */

function openRestorePointsModal() {
  const points = loadRestorePoints().slice().reverse(); // newest first

  openModal(`
    <h2 id="rp-title">
      Restore Points
      <button class="close" id="rp-close" aria-label="Close">✕</button>
    </h2>
    <p class="modal-body-text muted">
      Created automatically after 30 seconds of inactivity. Up to 10 kept.
      Restoring always saves your current state first, so it's reversible.
    </p>
    <div id="rp-list">
      ${points.length === 0
        ? `<p class="muted-note">No restore points yet. They appear here as you work.</p>`
        : points.map((p, i) => `
            <div class="rp-item">
              <div class="rp-label">${escapeHtml(formatRestorePointLabel(p.timestamp))}</div>
              <div class="rp-meta">${p.data.clients.length} client${p.data.clients.length === 1 ? "" : "s"}</div>
              <button class="rp-restore-btn" data-index="${i}" aria-label="Restore to ${escapeHtml(formatRestorePointLabel(p.timestamp))}">Restore</button>
            </div>
          `).join("")
      }
    </div>
  `);
  document.querySelector(".modal").setAttribute("aria-labelledby", "rp-title");
  document.getElementById("rp-close").addEventListener("click", closeModal);

  document.querySelectorAll(".rp-restore-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const point = points[Number(btn.dataset.index)];
      confirmAction(
        `Restore to "${formatRestorePointLabel(point.timestamp)}"? Your current state will be saved as a restore point first, making this reversible.`,
        () => { closeModal(); restoreFromPoint(point); }
      );
    });
  });
}

/* ---------- Diagnostics modal ---------- */

async function openDiagnosticsModal() {
  openModal(`
    <h2 id="diag-title">
      Diagnostics
      <button class="close" id="diag-close" aria-label="Close">✕</button>
    </h2>
    <div id="diag-body" class="diag-table-wrap">Loading…</div>
  `);
  document.querySelector(".modal").setAttribute("aria-labelledby", "diag-title");
  document.getElementById("diag-close").addEventListener("click", closeModal);

  const d = await getPWADiagnostics();

  const fmt = v => escapeHtml(v ?? "Unknown");
  const rows = [
    ["App Version",          d.version],
    ["Build",                d.build],
    ["Origin",               d.origin],
    ["PWA Installed",        d.installed],
    ["Network",              d.online],
    ["Service Worker",       d.swActive],
    ["SW Cache Version",     d.cacheVersion],
    ["Storage Backend",      d.storage],
    ["Storage Keys",         d.storageKeys],
    ["Storage Used",         d.storageSize],
    ["Clients",              d.clients],
    ["Library Exercises",    d.library],
    ["Restore Points",       d.restorePoints],
    ["Last Autosave",        d.lastAutosave],
    ["Last Restore Point",   d.lastRestorePoint],
    ["Last Backup",          d.lastBackup],
  ];

  document.getElementById("diag-body").innerHTML = `
    <table class="diag-table">
      <tbody>
        ${rows.map(([k, v]) => `
          <tr>
            <td class="diag-key">${escapeHtml(k)}</td>
            <td class="diag-val">${fmt(v)}</td>
          </tr>
        `).join("")}
      </tbody>
    </table>
  `;
}
