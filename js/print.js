/* ============================================================
   print.js — workout card print engine v2.3
   
   Design principle: optimize for the coach using the printed
   sheet during a live training session — not for visual
   similarity to the on-screen editor.
   
   Physical units only: in, pt, mm.
   No zoom. No transform:scale. No viewport calculations.
   No window.innerHeight. No pixel math.
   
   Page: US Letter 8.5 × 11 in, 0.4 in margins.
   Printable area: 7.7 in wide × 10.2 in tall.
   ============================================================ */

/* ---------- Debug mode ----------
   Set to true to open print HTML in a new tab instead of
   calling window.print(). Makes CSS debugging far easier.   */
const PRINT_DEBUG = false;

/* ---------- Layout constants (physical inches) ---------- */
const PRINT = {
  pageHeight:    10.2,   // printable height after 0.4in margins
  headerHeight:  0.65,   // name + sessions left row
  dividerGap:    0.08,   // space below header rule
  tableHeadH:    0.2,    // thead row
  notesHeadH:    0.22,   // "Session Notes" label row
  notesMinH:     0.5,    // minimum notes section height
};

/* ---------- Adaptive row heights ----------
   Tier         Count    Max row height
   Large        1–4      uncapped (fills space)
   Medium       5–7      0.95 in
   Compact      8–10     0.65 in
   Very compact 11–14    0.48 in
   Minimum      15+      0.38 in
   ------------------------------------------ */
function calcRowHeight(count) {
  const fixedH  = PRINT.headerHeight + PRINT.dividerGap
                + PRINT.tableHeadH   + PRINT.notesHeadH
                + PRINT.notesMinH;
  const available = PRINT.pageHeight - fixedH;
  const natural   = available / count;

  if (count <= 4)  return natural.toFixed(3)              + "in";
  if (count <= 7)  return Math.min(natural, 0.95).toFixed(3) + "in";
  if (count <= 10) return Math.min(natural, 0.65).toFixed(3) + "in";
  if (count <= 14) return Math.min(natural, 0.48).toFixed(3) + "in";
  return "0.38in";
}

/* ---------- Render functions ---------- */

function renderHeader(client) {
  const sessions = (client.sessionBank != null)
    ? client.sessionBank
    : "—";
  return `
    <div class="pw-header">
      <div class="pw-client-name">${escapeHtml(client.name)}</div>
      <div class="pw-sessions-block">
        <span class="pw-sessions-label">Sessions Left</span>
        <span class="pw-sessions-value">${sessions}</span>
      </div>
    </div>
  `;
}

function renderExerciseRow(row, rowHeight) {
  return `
    <tr class="pw-row" style="height:${rowHeight}">
      <td class="pw-td pw-exercise-cell">
        <span class="pw-ex-name">${escapeHtml(row.exercise || "")}</span>
        ${row.currentPrescription
          ? `<span class="pw-ex-rx">${escapeHtml(row.currentPrescription)}</span>`
          : ""}
      </td>
      <td class="pw-td pw-wk-cell"></td>
      <td class="pw-td pw-wk-cell"></td>
      <td class="pw-td pw-wk-cell"></td>
      <td class="pw-td pw-wk-cell"></td>
      <td class="pw-td pw-wk-cell"></td>
      <td class="pw-td pw-wk-cell"></td>
    </tr>
  `;
}

function renderWorkoutTable(rows) {
  const rowHeight = calcRowHeight(rows.length);
  return `
    <table class="pw-table">
      <colgroup>
        <col class="pw-col-exercise">
        <col class="pw-col-wk">
        <col class="pw-col-wk">
        <col class="pw-col-wk">
        <col class="pw-col-wk">
        <col class="pw-col-wk">
        <col class="pw-col-wk">
      </colgroup>
      <thead>
        <tr>
          <th class="pw-th" rowspan="2">Exercise / Prescription</th>
          <th class="pw-th pw-th-sessions" colspan="6">Sessions</th>
        </tr>
        <tr>
          <th class="pw-th pw-th-center">1</th>
          <th class="pw-th pw-th-center">2</th>
          <th class="pw-th pw-th-center">3</th>
          <th class="pw-th pw-th-center">4</th>
          <th class="pw-th pw-th-center">5</th>
          <th class="pw-th pw-th-center">6</th>
        </tr>
      </thead>
      <tbody>
        ${rows.map(r => renderExerciseRow(r, rowHeight)).join("")}
      </tbody>
    </table>
  `;
}

function renderSessionNotes(rows) {
  // Notes section fills all remaining vertical space after the table.
  // Calculated as: pageHeight - fixed elements - (rowHeight × rowCount)
  const rowHeight  = parseFloat(calcRowHeight(rows.length));
  const tableBodyH = rowHeight * rows.length;
  const fixedH     = PRINT.headerHeight + PRINT.dividerGap
                   + PRINT.tableHeadH   + PRINT.notesHeadH;
  const notesH     = Math.max(
    PRINT.notesMinH,
    PRINT.pageHeight - fixedH - tableBodyH
  );

  // Use a real HTML table for writing lines instead of CSS background-image.
  // background-image gradients are unreliable in Safari/AirPrint print output.
  // Real borders on table rows print consistently across all engines.
  const lineHeightIn = 0.28;            // comfortable writing line spacing
  const lineCount    = Math.max(3, Math.floor(notesH / lineHeightIn));
  const actualLineH  = (notesH / lineCount).toFixed(3) + "in";

  const lineRows = Array.from({ length: lineCount }, () =>
    `<tr class="pw-notes-row"><td class="pw-notes-cell" style="height:${actualLineH}"></td></tr>`
  ).join("");

  return `
    <div class="pw-notes">
      <div class="pw-notes-label">Session Notes</div>
      <table class="pw-notes-table">
        <tbody>${lineRows}</tbody>
      </table>
    </div>
  `;
}

function renderFooter(client) {
  return `
    <div class="pw-footer">
      <span>Trainer OS</span>
      <span>v${client.programVersion} · ${formatDateDisplay(todayISO())}</span>
    </div>
  `;
}

function renderPrintPage(client) {
  const rows = client.currentProgram.length > 0
    ? client.currentProgram
    : [createBlankProgramRow()];

  return `
    <div class="pw-page">
      ${renderHeader(client)}
      ${renderWorkoutTable(rows)}
      ${renderSessionNotes(rows)}
      ${renderFooter(client)}
    </div>
  `;
}

/* ---------- Print workflow ---------- */

function openPrintWindow(client) {
  const overlay = document.getElementById("print-card-overlay");
  overlay.innerHTML = `
    <div class="print-controls" id="print-controls">
      <span>${escapeHtml(client.name)} — v${client.programVersion}</span>
      <div class="controls-buttons">
        <button class="btn-print" id="btn-do-print">Print</button>
        <button class="btn-close" id="btn-close-print">Close</button>
      </div>
    </div>
    ${renderPrintPage(client)}
  `;
  overlay.classList.add("active");

  document.getElementById("btn-do-print").addEventListener("click", () => {
    if (PRINT_DEBUG) {
      openPrintDebugTab(client);
      return;
    }
    let asked = false;
    const askOnce = () => {
      if (asked) return;
      asked = true;
      window.removeEventListener("afterprint", askOnce);
      askDidPrintSucceed(client);
    };
    window.addEventListener("afterprint", askOnce);
    setTimeout(askOnce, 15000);
    window.print();
  });

  document.getElementById("btn-close-print").addEventListener("click", closePrintOverlay);
}

function openPrintDebugTab(client) {
  // Grab the print CSS from the page's stylesheet link
  const printCssUrl = Array.from(document.querySelectorAll('link[rel="stylesheet"]'))
    .find(l => l.href.includes("print.css"))?.href || "";

  const html = `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>DEBUG PRINT — ${escapeHtml(client.name)}</title>
  <link rel="stylesheet" href="${printCssUrl}">
  <style>
    body { background: #e8e6df; padding: 0.4in; margin: 0; }
    .debug-banner {
      background: #a23b2e; color: white;
      font-family: monospace; font-size: 13px;
      padding: 8px 14px; margin-bottom: 16px;
      border-radius: 4px;
    }
    /* Force print styles to apply on screen in debug mode */
    @media screen {
      body > * { display: revert !important; }
      #print-card-overlay { display: revert !important; position: static !important; }
      .pw-page { background: white; padding: 0.4in; max-width: 7.7in; box-shadow: 0 4px 24px rgba(0,0,0,.2); }
    }
  </style>
</head>
<body>
  <div class="debug-banner">⚠ DEBUG PRINT MODE — CSS is live, window.print() suppressed</div>
  ${renderPrintPage(client)}
</body>
</html>`;

  const blob = new Blob([html], { type: "text/html" });
  window.open(URL.createObjectURL(blob), "_blank");
}

function askDidPrintSucceed(client) {
  const controls = document.getElementById("print-controls");
  if (!controls) return;
  controls.innerHTML = `
    <span>Did that print successfully?</span>
    <div class="controls-buttons">
      <button class="btn-print" id="btn-print-confirmed">Yes, it printed</button>
      <button class="btn-close" id="btn-print-failed">No / try again</button>
      <button class="btn-close" id="btn-print-dismiss">Close, don't archive</button>
    </div>
  `;
  document.getElementById("btn-print-confirmed").addEventListener("click", () => {
    archiveAndStartNewCycle(client);
    saveState(false);
    renderClientList();
    renderCenterPanel();
    renderRightPanel();
    toast("Program archived, journal updated, cycle reset");
    closePrintOverlay();
  });
  document.getElementById("btn-print-failed").addEventListener("click", () => openPrintWindow(client));
  document.getElementById("btn-print-dismiss").addEventListener("click", closePrintOverlay);
}

function closePrintOverlay() {
  const overlay = document.getElementById("print-card-overlay");
  overlay.classList.remove("active");
  overlay.innerHTML = "";
}
