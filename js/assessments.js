/* ============================================================
   assessments.js — assessment and measurement recording/display
   ============================================================ */

function openAssessmentsModal() {
  const client = getActiveClient();
  if (!client) { toast("Select a client first"); return; }

  openModal(`
    <h2>${escapeHtml(client.name)} — Assessments <button class="close" id="modal-close">✕</button></h2>
    <div class="modal-tabs">
      <button class="tab-btn active" data-tab="new">New Assessment</button>
      <button class="tab-btn" data-tab="past-assess">Past Assessments</button>
      <button class="tab-btn" data-tab="measurements">Measurements</button>
    </div>
    <div id="modal-body"></div>
  `);
  document.getElementById("modal-close").addEventListener("click", closeModal);

  document.querySelectorAll(".tab-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      renderAssessmentTab(btn.dataset.tab, client);
    });
  });

  renderAssessmentTab("new", client);
}

function renderAssessmentTab(tab, client) {
  const body = document.getElementById("modal-body");

  if (tab === "new") {
    body.innerHTML = `
      <div class="form-row full">
        <label>Date</label>
        <input type="date" id="assess-date" value="${todayISO()}">
      </div>
      <div class="form-row">
        ${ASSESSMENT_FIELDS.map(f => `
          <div>
            <label>${f.label}</label>
            <input type="text" id="assess-${f.key}">
          </div>
        `).join("")}
      </div>
      <div class="form-row full">
        <label>Comments</label>
        <textarea id="assess-comments" rows="2"></textarea>
      </div>
      <button class="save-entry-btn" id="save-assessment">Save assessment</button>
    `;
    document.getElementById("save-assessment").addEventListener("click", () => {
      const entry = { date: document.getElementById("assess-date").value || todayISO() };
      ASSESSMENT_FIELDS.forEach(f => entry[f.key] = document.getElementById(`assess-${f.key}`).value);
      entry.comments = document.getElementById("assess-comments").value;
      client.assessmentHistory.push(entry);
      saveState();
      toast("Assessment saved");
      document.querySelector('[data-tab="past-assess"]').click();
    });

  } else if (tab === "past-assess") {
    const list = client.assessmentHistory
      .slice()
      .sort((a, b) => (a.date < b.date ? 1 : -1));

    body.innerHTML = list.length === 0
      ? `<p class="muted-note">No assessments recorded yet.</p>`
      : list.map(a => `
          <div class="entry-card">
            <div class="entry-date">${formatDateDisplay(a.date)}</div>
            <table class="history-table">
              <tbody>
                ${ASSESSMENT_FIELDS.filter(f => a[f.key]).map(f =>
                  `<tr>
                    <td style="width:45%;color:var(--muted);">${f.label}</td>
                    <td>${escapeHtml(a[f.key])}</td>
                  </tr>`
                ).join("")}
              </tbody>
            </table>
            ${a.comments ? `<dt>Comments</dt><dd>${escapeHtml(a.comments)}</dd>` : ""}
          </div>
        `).join("");

  } else if (tab === "measurements") {
    body.innerHTML = `
      <div class="form-row full">
        <label>Date</label>
        <input type="date" id="measure-date" value="${todayISO()}">
      </div>
      <div class="form-row">
        ${MEASUREMENT_FIELDS.map(f => `
          <div>
            <label>${f.label}</label>
            <input type="text" id="measure-${f.key}">
          </div>
        `).join("")}
      </div>
      <button class="save-entry-btn" id="save-measurement">Save measurement</button>
      <hr style="margin:1.2rem 0;border:none;border-top:1px solid var(--line);">
      <div id="measurement-list"></div>
    `;
    document.getElementById("save-measurement").addEventListener("click", () => {
      const entry = { date: document.getElementById("measure-date").value || todayISO() };
      MEASUREMENT_FIELDS.forEach(f => entry[f.key] = document.getElementById(`measure-${f.key}`).value);
      client.measurements.push(entry);
      saveState();
      toast("Measurement saved");
      renderMeasurementList(client);
    });
    renderMeasurementList(client);
  }
}

function renderMeasurementList(client) {
  const list = client.measurements.slice().sort((a, b) => (a.date < b.date ? 1 : -1));
  document.getElementById("measurement-list").innerHTML = list.length === 0
    ? `<p class="muted-note">No measurements recorded yet.</p>`
    : `<table class="measure-table">
        <thead>
          <tr>
            <th>Date</th>
            ${MEASUREMENT_FIELDS.map(f => `<th>${f.label}</th>`).join("")}
          </tr>
        </thead>
        <tbody>
          ${list.map(m => `
            <tr>
              <td>${formatDateDisplay(m.date)}</td>
              ${MEASUREMENT_FIELDS.map(f => `<td>${escapeHtml(m[f.key] || "—")}</td>`).join("")}
            </tr>
          `).join("")}
        </tbody>
      </table>`;
}
