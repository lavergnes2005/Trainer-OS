/* ============================================================
   render.js — all screen rendering: client list, center panel,
   right panel, program rows. Nothing else.
   ============================================================ */

/* ---------- Client list ---------- */

function renderClientList() {
  const listEl = document.getElementById("client-list");
  if (state.clients.length === 0) {
    listEl.innerHTML = `<p class="muted-note" style="padding:0.5rem 0;">No clients yet.</p>`;
    return;
  }

  listEl.innerHTML = state.clients
    .slice()
    .sort((a, b) => a.name.localeCompare(b.name))
    .map(c => {
      const active = c.id === state.activeClientId ? "active" : "";
      const hasBank = typeof c.sessionBank === "number";
      let bankLabel = "";
      if (hasBank) {
        const low = c.sessionBank <= 2;
        const label = c.sessionBank === 1 ? "1 session left" : `${c.sessionBank} sessions left`;
        bankLabel = ` · <span class="${low ? "bank-low" : ""}">${label}</span>`;
      }
      return `
        <button class="client-item ${active}" data-client-id="${c.id}">
          ${escapeHtml(c.name)}
          <span class="meta">${escapeHtml(c.frequency)}${bankLabel}</span>
        </button>
      `;
    })
    .join("");

  listEl.querySelectorAll(".client-item").forEach(btn => {
    btn.addEventListener("click", () => {
      state.activeClientId = btn.dataset.clientId;
      renderClientList();
      renderCenterPanel();
      renderRightPanel();
    });
  });
}

/* ---------- Center panel ---------- */

function renderCenterPanel() {
  const panel = document.getElementById("panel-center");
  const client = getActiveClient();

  if (!client) {
    panel.innerHTML = `<div class="empty-state">Select a client, or add a new one, to get started.</div>`;
    return;
  }

  panel.innerHTML = `
    <div class="client-header">
      <div>
        <h1>${escapeHtml(client.name)}</h1>
        <div class="sub">Program v${client.programVersion} · Card lasts ~6 sessions</div>
      </div>
      <button id="btn-delete-client" style="background:none;border:1px solid var(--line);border-radius:6px;padding:0.35rem 0.7rem;font-size:0.78rem;color:var(--danger);">Delete client</button>
    </div>

    <div class="field-grid">
      <div>
        <label>Frequency</label>
        <input type="text" id="field-frequency" value="${escapeHtml(client.frequency)}" placeholder="Weekly, Twice-weekly, Every other week...">
      </div>
      <div>
        <label>Session bank <span class="muted-note" style="font-size:0.7rem;">(packs purchased, not tied to print cycle)</span></label>
        <div class="bank-row">
          <input type="number" id="field-sessionBank" min="0" value="${client.sessionBank ?? ""}" placeholder="Not tracked">
          <button id="btn-bank-decrement" type="button" ${client.sessionBank == null ? "disabled" : ""}>Used a session</button>
        </div>
      </div>
      <div>
        <label>Goals</label>
        <textarea id="field-goals" rows="2">${escapeHtml(client.goals)}</textarea>
      </div>
      <div>
        <label>Restrictions</label>
        <textarea id="field-restrictions" rows="2">${escapeHtml(client.restrictions)}</textarea>
      </div>
      <div>
        <label>Motivators</label>
        <textarea id="field-motivators" rows="2">${escapeHtml(client.motivators)}</textarea>
      </div>
      <div>
        <label>Client name</label>
        <input type="text" id="field-name" value="${escapeHtml(client.name)}">
      </div>
    </div>

    <h2 style="font-size:0.72rem;text-transform:uppercase;letter-spacing:0.08em;color:var(--muted);margin-bottom:0.5rem;">Current Program</h2>
    <div class="program-table-wrap">
      <table class="program">
        <thead>
          <tr>
            <th style="width:22%">Exercise</th>
            <th style="width:20%">Prescription</th>
            <th style="width:28%">Progression Rule</th>
            <th style="width:28%">Coaching Cue</th>
            <th class="row-actions"></th>
          </tr>
        </thead>
        <tbody id="program-rows"></tbody>
      </table>
      <button class="add-row-btn" id="btn-add-row">+ Add exercise</button>
    </div>
  `;

  renderProgramRows(client);
  attachCenterPanelListeners(client);
}

function renderProgramRows(client) {
  const tbody = document.getElementById("program-rows");
  if (client.currentProgram.length === 0) {
    tbody.innerHTML = `<tr><td colspan="5" class="muted-note">No exercises yet — add the first one below.</td></tr>`;
    return;
  }

  tbody.innerHTML = client.currentProgram
    .map((row, i) => `
      <tr data-row-index="${i}">
        <td data-label="Exercise"><textarea data-field="exercise" rows="1">${escapeHtml(row.exercise)}</textarea></td>
        <td data-label="Prescription"><textarea data-field="currentPrescription" rows="1">${escapeHtml(row.currentPrescription)}</textarea></td>
        <td data-label="Progression Rule"><textarea data-field="progressionRule" rows="1">${escapeHtml(row.progressionRule)}</textarea></td>
        <td data-label="Coaching Cue"><textarea data-field="coachingCue" rows="1">${escapeHtml(row.coachingCue)}</textarea></td>
        <td class="row-actions"><button data-remove-row="${i}" title="Remove exercise">✕</button></td>
      </tr>
    `)
    .join("");

  tbody.querySelectorAll("input, textarea").forEach(input => {
    if (input.tagName === "TEXTAREA") autoResize(input);
    input.addEventListener("input", () => {
      const tr    = input.closest("tr");
      const idx   = Number(tr.dataset.rowIndex);
      const field = input.dataset.field;
      client.currentProgram[idx][field] = input.value;
      if (input.tagName === "TEXTAREA") autoResize(input);
      scheduleAutosave();
    });
  });

  tbody.querySelectorAll("[data-remove-row]").forEach(btn => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.dataset.removeRow);
      client.currentProgram.splice(idx, 1);
      renderProgramRows(client);
      scheduleAutosave();
    });
  });
}

function attachCenterPanelListeners(client) {
  document.getElementById("field-name").addEventListener("input", e => {
    client.name = e.target.value;
    document.querySelector(".client-header h1").textContent = e.target.value || "Unnamed Client";
    renderClientList();
    scheduleAutosave();
  });

  document.getElementById("field-frequency").addEventListener("input", e => {
    client.frequency = e.target.value;
    scheduleAutosave();
  });

  document.getElementById("field-sessionBank").addEventListener("input", e => {
    const raw = e.target.value;
    client.sessionBank = raw === "" ? null : Math.max(0, Number(raw));
    document.getElementById("btn-bank-decrement").disabled = client.sessionBank == null;
    renderClientList();
    scheduleAutosave();
  });

  document.getElementById("btn-bank-decrement").addEventListener("click", () => {
    if (client.sessionBank == null) return;
    client.sessionBank = Math.max(0, client.sessionBank - 1);
    document.getElementById("field-sessionBank").value = client.sessionBank;
    renderClientList();
    scheduleAutosave();
    if (client.sessionBank === 0) {
      toast(`${client.name} is out of sessions — time to rebuy`);
    } else if (client.sessionBank <= 2) {
      toast(`${client.name}: ${client.sessionBank} session${client.sessionBank === 1 ? "" : "s"} left`);
    }
  });

  document.getElementById("field-goals").addEventListener("input", e => { client.goals = e.target.value; scheduleAutosave(); });
  document.getElementById("field-restrictions").addEventListener("input", e => { client.restrictions = e.target.value; scheduleAutosave(); });
  document.getElementById("field-motivators").addEventListener("input", e => { client.motivators = e.target.value; scheduleAutosave(); });

  document.getElementById("btn-add-row").addEventListener("click", () => {
    client.currentProgram.push(createBlankProgramRow());
    renderProgramRows(client);
    scheduleAutosave();
  });

  document.getElementById("btn-delete-client").addEventListener("click", () => {
    confirmAction(
      `Delete ${client.name}? This removes all history, journal entries, and assessments for this client permanently. Consider exporting first.`,
      () => {
        state.clients = state.clients.filter(c => c.id !== client.id);
        state.activeClientId = null;
        saveState();
        renderClientList();
        renderCenterPanel();
        renderRightPanel();
      },
      {
        extraLabel: "Export this client first",
        extraAction: () => exportSingleClient(client),
      }
    );
  });
}

/* ---------- Right panel ---------- */

function renderRightPanel() {
  const panel  = document.getElementById("panel-right");
  const client = getActiveClient();

  if (!client) {
    panel.style.display = "none";
    return;
  }
  panel.style.display = "block";

  document.getElementById("field-programmingChanges").value = client.pendingProgrammingChanges || "";
  document.getElementById("field-conversationNotes").value  = client.pendingConversationNotes  || "";
  document.getElementById("field-nextReview").value         = client.nextReview || "";

  document.getElementById("field-programmingChanges").oninput = e => { client.pendingProgrammingChanges = e.target.value; scheduleAutosave(); };
  document.getElementById("field-conversationNotes").oninput  = e => { client.pendingConversationNotes  = e.target.value; scheduleAutosave(); };
  document.getElementById("field-nextReview").oninput         = e => { client.nextReview = e.target.value; scheduleAutosave(); };
}
