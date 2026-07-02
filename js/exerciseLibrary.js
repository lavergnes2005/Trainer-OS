/* ============================================================
   exerciseLibrary.js — exercise library modal, search, add exercise
   ============================================================ */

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
            <dt>Equipment</dt><dd>${escapeHtml(ex.equipment || "—")}</dd>
            <dt>Regression</dt><dd>${escapeHtml(ex.regression || "—")}</dd>
            <dt>Progression</dt><dd>${escapeHtml(ex.progression || "—")}</dd>
            <dt>Coaching Cue</dt><dd>${escapeHtml(ex.coachingCue || "—")}</dd>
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
      <div><label>Regression</label><input type="text" id="new-ex-regression"></div>
      <div><label>Progression</label><input type="text" id="new-ex-progression"></div>
    </div>
    <div class="form-row">
      <div><label>Equipment</label><input type="text" id="new-ex-equipment"></div>
      <div><label>Common Substitute</label><input type="text" id="new-ex-substitute"></div>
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
      id:              uid("ex"),
      name,
      movementPattern: document.getElementById("new-ex-pattern").value,
      regression:      document.getElementById("new-ex-regression").value,
      progression:     document.getElementById("new-ex-progression").value,
      equipment:       document.getElementById("new-ex-equipment").value,
      commonSubstitute: document.getElementById("new-ex-substitute").value,
      coachingCue:     document.getElementById("new-ex-cue").value,
    });
    saveState();
    toast("Exercise added");
    openLibraryModal();
  });
}
