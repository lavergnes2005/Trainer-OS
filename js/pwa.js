/* ============================================================
   pwa.js — PWA registration, update notifications, install prompt
   Loaded last. Does not affect any app logic.
   ============================================================ */

/* ---------- Service Worker registration ---------- */

async function registerServiceWorker() {
  if (!("serviceWorker" in navigator)) return;
  try {
    const reg = await navigator.serviceWorker.register("/Trainer-OS/service-worker.js");

    reg.addEventListener("updatefound", () => {
      const newWorker = reg.installing;
      if (!newWorker) return;
      newWorker.addEventListener("statechange", () => {
        if (newWorker.state === "installed" && navigator.serviceWorker.controller) {
          showUpdatePrompt(reg);
        }
      });
    });

    if (reg.waiting && navigator.serviceWorker.controller) {
      showUpdatePrompt(reg);
    }

    let refreshing = false;
    navigator.serviceWorker.addEventListener("controllerchange", () => {
      if (!refreshing) { refreshing = true; window.location.reload(); }
    });

  } catch (err) {
    console.warn("[PWA] Service worker registration failed:", err);
  }
}

function showUpdatePrompt(reg) {
  if (document.getElementById("pwa-update-banner")) return;
  const banner = document.createElement("div");
  banner.id        = "pwa-update-banner";
  banner.className = "pwa-banner";
  banner.setAttribute("role", "status");
  banner.innerHTML = `
    <span>A new version of Trainer OS is ready.</span>
    <div class="pwa-banner-actions">
      <button id="pwa-update-now">Update Now</button>
      <button id="pwa-update-later">Later</button>
    </div>
  `;
  document.body.appendChild(banner);
  document.getElementById("pwa-update-now").addEventListener("click", () => {
    banner.remove();
    if (reg.waiting) reg.waiting.postMessage({ type: "SKIP_WAITING" });
  });
  document.getElementById("pwa-update-later").addEventListener("click", () => banner.remove());
}

/* ---------- Install prompt (non-iOS) ---------- */

let deferredInstallPrompt = null;

window.addEventListener("beforeinstallprompt", event => {
  event.preventDefault();
  deferredInstallPrompt = event;
  if (!isInstalled() && !hasRecentlyDismissedInstall()) {
    setTimeout(showInstallPrompt, 2000);
  }
});

function isInstalled() {
  return window.matchMedia("(display-mode: standalone)").matches
    || window.navigator.standalone === true;
}

function hasRecentlyDismissedInstall() {
  const ts = localStorage.getItem("trainerOS.installDismissed");
  return ts ? (Date.now() - Number(ts)) / 86400000 < 14 : false;
}

function showInstallPrompt() {
  if (document.getElementById("pwa-install-banner")) return;
  const banner = document.createElement("div");
  banner.id        = "pwa-install-banner";
  banner.className = "pwa-banner";
  banner.setAttribute("role", "complementary");
  banner.innerHTML = `
    <span>Install Trainer OS for offline access.</span>
    <div class="pwa-banner-actions">
      <button id="pwa-install-btn">Install</button>
      <button id="pwa-install-later">Later</button>
    </div>
  `;
  document.body.appendChild(banner);
  document.getElementById("pwa-install-btn").addEventListener("click", async () => {
    banner.remove();
    if (!deferredInstallPrompt) return;
    deferredInstallPrompt.prompt();
    const { outcome } = await deferredInstallPrompt.userChoice;
    deferredInstallPrompt = null;
  });
  document.getElementById("pwa-install-later").addEventListener("click", () => {
    banner.remove();
    localStorage.setItem("trainerOS.installDismissed", String(Date.now()));
  });
}

window.addEventListener("appinstalled", () => {
  deferredInstallPrompt = null;
  const b = document.getElementById("pwa-install-banner");
  if (b) b.remove();
  toast("Trainer OS installed — open from your home screen anytime.");
});

/* ---------- Diagnostics ---------- */

async function getPWADiagnostics() {
  const unknown = "Unknown";

  let swActive     = "Not registered";
  let cacheVersion = "None";
  try {
    const reg = await navigator.serviceWorker?.getRegistration?.();
    swActive     = reg?.active?.state      ?? unknown;
    const keys   = "caches" in window ? await caches.keys() : [];
    cacheVersion = keys.length > 0 ? keys.join(", ") : "None";
  } catch { swActive = unknown; }

  let storageSize = unknown;
  try {
    if ("storage" in navigator && "estimate" in navigator.storage) {
      const est = await navigator.storage.estimate();
      const mb  = ((est.usage  || 0) / 1048576).toFixed(2);
      const cap = ((est.quota  || 0) / 1048576).toFixed(0);
      storageSize = `${mb} MB / ${cap} MB`;
    }
  } catch { /* leave unknown */ }

  let storageKeys = unknown;
  try { storageKeys = String(localStorage.length); } catch { /* leave unknown */ }

  const points = (() => {
    try {
      const raw = localStorage.getItem("trainerOS.restorePoints");
      return raw ? JSON.parse(raw) : [];
    } catch { return []; }
  })();

  const lastBackupAt = (() => {
    try {
      const raw = localStorage.getItem("trainerOS.lastBackupAt");
      return raw ? new Date(raw) : null;
    } catch { return null; }
  })();

  const fmtTime = d => d
    ? d.toLocaleDateString([], { month: "short", day: "numeric" }) + " " +
      d.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })
    : "Never";

  return {
    version:         APP_VERSION,
    build:           "3.0.1",
    origin:          window.location.origin,
    installed:       isInstalled() ? "Yes" : "No",
    online:          navigator.onLine ? "Online" : "Offline",
    storage:         "localStorage",
    swActive,
    cacheVersion,
    storageKeys,
    storageSize,
    clients:         String(state.clients.length),
    library:         String(state.library.length),
    restorePoints:   `${points.length} of ${MAX_RESTORE_POINTS}`,
    lastAutosave:    fmtTime(lastAutosaveAt),
    lastRestorePoint: points.length > 0
      ? fmtTime(new Date(points[points.length - 1].timestamp))
      : "None yet",
    lastBackup:      fmtTime(lastBackupAt),
  };
}

/* ---------- Init ---------- */
registerServiceWorker();
