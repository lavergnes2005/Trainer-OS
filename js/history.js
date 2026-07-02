/* ============================================================
   history.js — journal, program history, archive logic
   ============================================================ */

function openHistoryModal() {
  const client = getActiveClient();
  if (!client) { toast("Select a client first"); return; }

  openModal(`
    <h2>${escapeHtml(client.name)} — History <button class="close" id="modal-close">✕</button></h2>
    <div class="modal-tabs">
      <button class="tab-btn active" data-tab="journal">Journal</button>
      <button class="tab-btn" data-tab="program-history">Program History</button>
    </div>
    <div id="modal-body"></div>
  `);
  document.getElementById("modal-close").addEventListener("click", closeModal);

  document.querySelectorAll(".tab-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      renderHistoryTab(btn.dataset.tab, client);
    });
  });

  renderHistoryTab("journal", client);
}

function renderHistoryTab(tab, client) {
  const body = document.getElementById("modal-body");

  if (tab === "journal") {
    body.innerHTML = `
      <input type="text" class="search-box" id="journal-search" placeholder="Search journal — names, exercises, anything...">
      <div id="journal-entries"></div>
    `;
    const renderEntries = (filter = "") => {
      const f = filter.toLowerCase();
      const entries = client.conversationJournal
        .slice()
        .sort((a, b) => (a.date < b.date ? 1 : -1))
        .filter(e => {
          if (!f) return true;
          return Object.values(e).join(" ").toLowerCase().includes(f);
        });

      document.getElementById("journal-entries").innerHTML = entries.length === 0
        ? `<p class="muted-note">No journal entries${filter ? " match that search" : " yet"}.</p>`
        : entries.map(e => `
            <div class="entry-card">
              <div class="entry-date">${formatDateDisplay(e.date)}</div>
              ${e.workoutNotes       ? `<dt>Workout Notes</dt><dd>${escapeHtml(e.workoutNotes)}</dd>`             : ""}
              ${e.lifeConversation   ? `<dt>Life / Conversation</dt><dd>${escapeHtml(e.lifeConversation)}</dd>`   : ""}
              ${e.programmingDecisions ? `<dt>Programming Decisions</dt><dd>${escapeHtml(e.programmingDecisions)}</dd>` : ""}
              ${e.coachObservations  ? `<dt>Coach Observations</dt><dd>${escapeHtml(e.coachObservations)}</dd>`   : ""}
            </div>
          `).join("");
    };
    renderEntries();
    document.getElementById("journal-search").addEventListener("input", e => renderEntries(e.target.value));

  } else if (tab === "program-history") {
    const history = client.programmingHistory
      .slice()
      .sort((a, b) => (a.archivedDate < b.archivedDate ? 1 : -1));

    body.innerHTML = history.length === 0
      ? `<p class="muted-note">No archived programs yet. Programs archive automatically each time a fresh card is printed.</p>`
      : history.map(h => `
          <div class="entry-card">
            <div class="entry-date">v${h.programVersion} — archived ${formatDateDisplay(h.archivedDate)}</div>
            <table class="history-table">
              <thead><tr><th>Exercise</th><th>Prescription</th></tr></thead>
              <tbody>
                ${h.program.map(r => `
                  <tr>
                    <td>${escapeHtml(r.exercise)}</td>
                    <td>${escapeHtml(r.currentPrescription)}</td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        `).join("");
  }
}

/* Archive the current program and fold pending notes into the journal.
   Called after the user confirms a successful print. */
function archiveAndStartNewCycle(client) {
  if (client.currentProgram.length > 0) {
    client.programmingHistory.push({
      archivedDate:   todayISO(),
      programVersion: client.programVersion,
      program:        JSON.parse(JSON.stringify(client.currentProgram)),
    });
  }

  if (client.pendingProgrammingChanges || client.pendingConversationNotes) {
    client.conversationJournal.push({
      date:                  todayISO(),
      workoutNotes:          "",
      lifeConversation:      client.pendingConversationNotes || "",
      programmingDecisions:  client.pendingProgrammingChanges || "",
      coachObservations:     "",
    });
  }

  client.pendingProgrammingChanges = "";
  client.pendingConversationNotes  = "";
  client.programVersion           += 1;
  client.sessionsRemaining         = 6;
}
