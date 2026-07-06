/* ============================================================
   utils.js — generic helpers
   No DOM dependencies except toast() and errorDialog().
   ============================================================ */

const APP_VERSION = "3.1.1";

function uid(prefix = "id") {
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
}

function todayISO() {
  return new Date().toISOString().slice(0, 10);
}

function formatDateDisplay(iso) {
  if (!iso) return "—";
  const [y, m, d] = iso.split("-");
  const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  return `${months[Number(m) - 1]} ${Number(d)}, ${y}`;
}

function escapeHtml(str) {
  if (str == null) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/* ---------- Toast ---------- */
let toastTimer = null;
function toast(msg) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2400);
}

/* ---------- Error dialog ----------
   Use instead of toast() for failures that need user action.
   Never fails silently. */
function errorDialog(title, message, suggestion = "") {
  // If modal system isn't ready yet, fall back to a visible DOM alert
  const root = document.getElementById("modal-root");
  if (!root) {
    console.error(`[TrainerOS] ${title}: ${message}`);
    return;
  }
  root.innerHTML = `
    <div class="modal-overlay" role="alertdialog" aria-modal="true" aria-labelledby="err-title" aria-describedby="err-body">
      <div class="modal">
        <h2 id="err-title" style="color:var(--danger);">
          ${escapeHtml(title)}
          <button class="close" id="err-close" aria-label="Close">✕</button>
        </h2>
        <p id="err-body" style="font-size:0.9rem;line-height:1.5;margin-bottom:${suggestion ? "0.6rem" : "0"};">
          ${escapeHtml(message)}
        </p>
        ${suggestion ? `<p style="font-size:0.82rem;color:var(--muted);line-height:1.4;">${escapeHtml(suggestion)}</p>` : ""}
        <div style="display:flex;justify-content:flex-end;margin-top:1rem;">
          <button id="err-ok" class="btn-primary">OK</button>
        </div>
      </div>
    </div>
  `;
  const close = () => { root.innerHTML = ""; };
  document.getElementById("err-close").addEventListener("click", close);
  document.getElementById("err-ok").addEventListener("click", close);
  document.getElementById("err-ok").focus();
}

/* ---------- DOM helpers ---------- */
function autoResize(textarea) {
  textarea.style.height = "auto";
  textarea.style.height = textarea.scrollHeight + "px";
}

function downloadJson(payload, filename) {
  try {
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url  = URL.createObjectURL(blob);
    const a    = document.createElement("a");
    a.href     = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  } catch (e) {
    errorDialog(
      "Export Failed",
      "Could not create the backup file.",
      "Try again, or check that your browser allows file downloads from this page."
    );
  }
}
