/* ============================================================
   app.js — top bar wiring and application init
   ============================================================ */

function wireTopBar() {
  document.getElementById("btn-add-client").addEventListener("click", () => {
    const c = createBlankClient("New Client");
    state.clients.push(c);
    state.activeClientId = c.id;
    saveState(false);
    renderClientList();
    renderCenterPanel();
    renderRightPanel();
    document.getElementById("field-name").focus();
    document.getElementById("field-name").select();
  });

  document.getElementById("btn-print").addEventListener("click", () => {
    const client = getActiveClient();
    if (!client) { toast("Select a client first"); return; }
    openPrintWindow(client);
  });

  document.getElementById("btn-assessments").addEventListener("click", openAssessmentsModal);
  document.getElementById("btn-history").addEventListener("click", openHistoryModal);
  document.getElementById("btn-library").addEventListener("click", openLibraryModal);

  document.getElementById("btn-backup").addEventListener("click", () => {
    exportBackup();
    closeOverflowMenu();
  });

  document.getElementById("btn-restore").addEventListener("click", () => {
    document.getElementById("file-restore").click();
  });

  document.getElementById("btn-restore-points").addEventListener("click", () => {
    closeOverflowMenu();
    openRestorePointsModal();
  });

  document.getElementById("btn-diagnostics").addEventListener("click", () => {
    closeOverflowMenu();
    openDiagnosticsModal();
  });

  document.getElementById("file-restore").addEventListener("change", e => {
    const file = e.target.files[0];
    if (file) importBackup(file);
    e.target.value = "";
    closeOverflowMenu();
  });

  const overflowBtn  = document.getElementById("btn-more");
  const overflowMenu = document.getElementById("overflow-menu");

  overflowBtn.addEventListener("click", e => {
    e.stopPropagation();
    const isOpen = overflowMenu.classList.toggle("open");
    overflowBtn.setAttribute("aria-expanded", String(isOpen));
  });

  document.addEventListener("click", e => {
    if (!overflowMenu.contains(e.target) && e.target !== overflowBtn) {
      closeOverflowMenu();
    }
  });

  renderLastBackupNote();

  // Last-resort save + restore point on page hide.
  window.addEventListener("beforeunload", () => {
    saveState(false);
    createRestorePoint();
  });
}

function closeOverflowMenu() {
  const overflowMenu = document.getElementById("overflow-menu");
  const overflowBtn  = document.getElementById("btn-more");
  overflowMenu.classList.remove("open");
  overflowBtn.setAttribute("aria-expanded", "false");
}

async function init() {
  loadState();
  await seedLibraryIfEmpty();
  wireTopBar();
  renderClientList();
  renderCenterPanel();
  renderRightPanel();
}

init();
