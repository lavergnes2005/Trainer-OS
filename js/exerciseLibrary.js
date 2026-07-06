/* ============================================================
   exerciseLibrary.js — exercise library browse modal, add-to-
   library form, and the Current Program exercise picker.
   ============================================================ */

/* ---------- Browse full library (top toolbar) ---------- */

function openLibraryModal() {
  openModal(`
    <h2>Exercise Library <button class="close" id="modal-close">✕</button></h2>
    <input type="text" class="search-box" id="library-search" placeholder="Search by name, movement pattern, or equipment...">
    <div id="library-list"></div>
    <button class="save-entry-btn" id="btn-add-exercise" style="margin-top:0.6rem;">+ Add exercise to library</button>
  `);
  document.getElementById("modal-close").addEventListener("click", closeModal);

  const renderList = (filter = "") => {
    const f = filter.toLowerCase();
    const items = state.library.filter(ex =>
      !f || Object.values(ex).join(" ").toLowerCase().includes(f)
    );
    document.getElementById("library-list").innerHTML = items.length === 0
      ? `<p class="muted-note">No exercises${filter ? " match that search" : " yet"}.</p>`
      : items.map(ex => `
          <div class="entry-card">
            <div class="entry-date">
              ${escapeHtml(ex.name)}
              <span style="color:var(--muted);font-weight:400;"> — ${escapeHtml(ex.movementPattern)}</span>
            </div>
            <dt>Default Prescription</dt><dd>${escapeHtml(ex.defaultPrescription || "—")}</dd>
            <dt>Progression</dt><dd>${escapeHtml(ex.progression || "—")}</dd>
            <dt>Coaching Cue</dt><dd>${escapeHtml(ex.coachingCue || "—")}</dd>
            <dt>Equipment</dt><dd>${escapeHtml(ex.equipment || "—")}</dd>
            <dt>Regression</dt><dd>${escapeHtml(ex.regression || "—")}</dd>
            <dt>Common Substitute</dt><dd>${escapeHtml(ex.commonSubstitute || "—")}</dd>
          </div>
        `).join("");
  };

  renderList();
  document.getElementById("library-search").addEventListener("input", e => renderList(e.target.value));
  document.getElementById("btn-add-exercise").addEventListener("click", openAddExerciseModal);
}

function openAddExerciseModal() {
  openModal(`
    <h2>Add Exercise <button class="close" id="modal-close">✕</button></h2>
    <div class="form-row">
      <div><label>Name</label><input type="text" id="new-ex-name"></div>
      <div><label>Movement Pattern</label><input type="text" id="new-ex-pattern"></div>
    </div>
    <div class="form-row">
      <div><label>Default Prescription</label><input type="text" id="new-ex-prescription" placeholder="e.g. 20 lb x 10 x 3"></div>
      <div><label>Progression</label><input type="text" id="new-ex-progression"></div>
    </div>
    <div class="form-row">
      <div><label>Equipment</label><input type="text" id="new-ex-equipment"></div>
      <div><label>Common Substitute</label><input type="text" id="new-ex-substitute"></div>
    </div>
    <div class="form-row full">
      <label>Regression</label>
      <input type="text" id="new-ex-regression">
    </div>
    <div class="form-row full">
      <label>Coaching Cue</label>
      <textarea id="new-ex-cue" rows="2"></textarea>
    </div>
    <button class="save-entry-btn" id="save-new-exercise">Save exercise</button>
  `);
  document.getElementById("modal-close").addEventListener("click", closeModal);
  document.getElementById("save-new-exercise").addEventListener("click", () => {
    const name = document.getElementById("new-ex-name").value.trim();
    if (!name) { toast("Name is required"); return; }
    state.library.push({
      id:                  uid("ex"),
      name,
      movementPattern:     document.getElementById("new-ex-pattern").value,
      defaultPrescription: document.getElementById("new-ex-prescription").value,
      progression:         document.getElementById("new-ex-progression").value,
      regression:          document.getElementById("new-ex-regression").value,
      equipment:           document.getElementById("new-ex-equipment").value,
      commonSubstitute:    document.getElementById("new-ex-substitute").value,
      coachingCue:         document.getElementById("new-ex-cue").value,
    });
    saveState();
    toast("Exercise added");
    openLibraryModal();
  });
}

/* ---------- Current Program exercise picker ----------
   Opened from the "+ Add exercise" button in the Current Program
   table. Search-first, so a trainer can find and insert an exercise
   in a couple of keystrokes and a click, with a Recent section for
   exercises used often. Selecting an exercise inserts a fully
   populated (and still fully editable) row; nothing is added until
   a choice is made or "Add custom exercise" is used. */

function openExercisePickerModal(client) {
  openModal(`
    <h2 id="picker-title">Add Exercise <button class="close" id="picker-cancel-x" aria-label="Cancel">✕</button></h2>
    <input type="text" class="search-box" id="picker-search" placeholder="Search exercises by name, pattern, or equipment...">
    <div id="picker-recent"></div>
    <div id="picker-results"></div>
    <div class="modal-actions" style="justify-content:space-between;">
      <button class="btn-outline" id="picker-custom-btn">+ Add custom exercise</button>
      <button class="btn-outline" id="picker-cancel-btn">Cancel</button>
    </div>
  `);
  document.querySelector(".modal").setAttribute("aria-labelledby", "picker-title");
  document.getElementById("picker-cancel-x").addEventListener("click", closeModal);
  document.getElementById("picker-cancel-btn").addEventListener("click", closeModal);

  document.getElementById("picker-custom-btn").addEventListener("click", () => {
    client.currentProgram.push(createBlankProgramRow());
    closeModal();
    renderProgramRows(client);
    scheduleAutosave();
  });

  const renderPickItem = ex => `
    <div class="ex-pick-item" data-ex-id="${escapeHtml(ex.id)}" role="button" tabindex="0">
      <div class="ex-pick-name">
        ${escapeHtml(ex.name)}
        <span class="ex-pick-pattern">${escapeHtml(ex.movementPattern || "")}</span>
      </div>
      <div class="ex-pick-meta">
        ${ex.defaultPrescription ? escapeHtml(ex.defaultPrescription) : ""}
      </div>
    </div>
  `;

  const attachPickHandlers = container => {
    container.querySelectorAll("[data-ex-id]").forEach(el => {
      const select = () => {
        const found = state.library.find(ex => ex.id === el.dataset.exId);
        if (found) insertExerciseIntoProgram(client, found);
      };
      el.addEventListener("click", select);
      el.addEventListener("keydown", e => {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); select(); }
      });
    });
  };

  const renderRecent = () => {
    const recentEl = document.getElementById("picker-recent");
    const recent = state.recentExerciseIds
      .map(id => state.library.find(ex => ex.id === id))
      .filter(Boolean);
    if (recent.length === 0) { recentEl.innerHTML = ""; return; }
    recentEl.innerHTML = `
      <div class="ex-pick-section-label">Recent</div>
      ${recent.map(renderPickItem).join("")}
    `;
    attachPickHandlers(recentEl);
  };

  const renderResults = (filter = "") => {
    const f = filter.trim().toLowerCase();
    const resultsEl = document.getElementById("picker-results");
    const recentEl  = document.getElementById("picker-recent");

    if (!f) {
      // No search yet: Recent stays visible, full library listed below it.
      recentEl.style.display = "";
      resultsEl.innerHTML = `
        <div class="ex-pick-section-label">All Exercises</div>
        ${state.library.map(renderPickItem).join("")}
      `;
      attachPickHandlers(resultsEl);
      return;
    }

    // Actively searching: hide Recent, show matches only.
    recentEl.style.display = "none";
    const matches = state.library.filter(ex =>
      [ex.name, ex.movementPattern, ex.equipment, ex.commonSubstitute]
        .join(" ").toLowerCase().includes(f)
    );
    resultsEl.innerHTML = matches.length === 0
      ? `<p class="muted-note">No exercises match that search.</p>`
      : matches.map(renderPickItem).join("");
    attachPickHandlers(resultsEl);
  };

  renderRecent();
  renderResults();
  document.getElementById("picker-search").addEventListener("input", e => {
    renderRecent();
    renderResults(e.target.value);
  });
}

function insertExerciseIntoProgram(client, libraryExercise) {
  client.currentProgram.push({
    movementPattern:     libraryExercise.movementPattern || "",
    exercise:            libraryExercise.name || "",
    currentPrescription: libraryExercise.defaultPrescription || "",
    progressionRule:     libraryExercise.commonSubstitute || "",
    substitute:          libraryExercise.commonSubstitute || "",
    coachingCue:         libraryExercise.coachingCue || "",
  });
  addToRecentExercises(libraryExercise.id);
  closeModal();
  renderProgramRows(client);
  scheduleAutosave();
  toast(`${libraryExercise.name} added`);
}

function addToRecentExercises(exerciseId) {
  state.recentExerciseIds = [
    exerciseId,
    ...state.recentExerciseIds.filter(id => id !== exerciseId),
  ].slice(0, MAX_RECENT_EXERCISES);
  saveRecentExercises();
}
