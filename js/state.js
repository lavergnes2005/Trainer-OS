/* ============================================================
   state.js — application state and data model factories
   No rendering. No DOM. No persistence.
   ============================================================ */

const STORAGE_KEY          = "trainerOS.clients";
const LIBRARY_KEY          = "trainerOS.exerciseLibrary";
const RECENT_EX_KEY        = "trainerOS.recentExercises";
const LIBRARY_VERSION_KEY  = "trainerOS.libraryVersion";
const BACKUP_TIMESTAMP_KEY = "trainerOS.lastBackupAt";
const RESTORE_POINTS_KEY   = "trainerOS.restorePoints";
const MAX_RESTORE_POINTS   = 10;
const MAX_RECENT_EXERCISES = 8;
/* Bump LIBRARY_VERSION whenever DEFAULT_EXERCISE_LIBRARY grows — existing
   installs get any new default exercises merged in without touching their
   own edits or custom additions. See seedLibraryIfEmpty() in storage.js. */
const LIBRARY_VERSION       = 2;

const ASSESSMENT_FIELDS = [
  { key: "weight",           label: "Weight" },
  { key: "bloodPressure",    label: "Blood Pressure" },
  { key: "restingHeartRate", label: "Resting Heart Rate" },
  { key: "timedUpAndGo",    label: "Timed Up and Go" },
  { key: "sitToStand",      label: "Sit-to-Stand" },
  { key: "singleLegBalance", label: "Single Leg Balance" },
  { key: "gripStrength",     label: "Grip Strength" },
];

const MEASUREMENT_FIELDS = [
  { key: "weight", label: "Weight" },
  { key: "waist",  label: "Waist" },
  { key: "chest",  label: "Chest" },
  { key: "hip",    label: "Hip" },
  { key: "arm",    label: "Arm" },
  { key: "thigh",  label: "Thigh" },
  { key: "calf",   label: "Calf" },
];

/* DEFAULT_EXERCISE_LIBRARY now lives in exerciseData.js (loaded just before
   this file) so the ~150-250 entry seed library doesn't bloat state.js. */

let state = {
  clients: [],
  library: [],
  recentExerciseIds: [],
  activeClientId: null,
};

function getActiveClient() {
  return state.clients.find(c => c.id === state.activeClientId) || null;
}

function createBlankClient(name) {
  return {
    id: uid("client"),
    name: name || "New Client",
    frequency: "Weekly",
    sessionsRemaining: 6,
    sessionBank: null,
    goals: "",
    restrictions: "",
    motivators: "",
    programVersion: 1,
    currentProgram: [],
    workoutHistory: [],
    programmingHistory: [],
    conversationJournal: [],
    assessmentHistory: [],
    measurements: [],
    pendingProgrammingChanges: "",
    pendingConversationNotes: "",
    nextReview: "",
  };
}

function createBlankProgramRow() {
  return {
    movementPattern: "",
    exercise: "",
    currentPrescription: "",
    progressionRule: "",
    substitute: "",
    coachingCue: "",
  };
}
