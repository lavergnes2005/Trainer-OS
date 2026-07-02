/* ============================================================
   state.js — application state and data model factories
   No rendering. No DOM. No persistence.
   ============================================================ */

const STORAGE_KEY          = "trainerOS.clients";
const LIBRARY_KEY          = "trainerOS.exerciseLibrary";
const BACKUP_TIMESTAMP_KEY = "trainerOS.lastBackupAt";
const RESTORE_POINTS_KEY   = "trainerOS.restorePoints";
const MAX_RESTORE_POINTS   = 10;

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

const DEFAULT_EXERCISE_LIBRARY = [
  { id:"ex_goblet_squat", name:"Goblet Squat", movementPattern:"Squat", regression:"Box Squat (sit-to-stand)", progression:"Front Squat", equipment:"Kettlebell/Dumbbell", coachingCue:"Elbows inside knees, chest tall", commonSubstitute:"Leg Press" },
  { id:"ex_leg_press", name:"Leg Press", movementPattern:"Squat", regression:"Reduced ROM Leg Press", progression:"Single Leg Press", equipment:"Machine", coachingCue:"Knees track over toes, controlled tempo", commonSubstitute:"Goblet Squat" },
  { id:"ex_rdl", name:"Romanian Deadlift (RDL)", movementPattern:"Hinge", regression:"Cable Pull-Through", progression:"Single Leg RDL", equipment:"Barbell/Dumbbell", coachingCue:"Hinge at hips, soft knees, neutral spine", commonSubstitute:"Hip Thrust" },
  { id:"ex_hip_thrust", name:"Hip Thrust", movementPattern:"Hinge", regression:"Glute Bridge", progression:"Barbell Hip Thrust", equipment:"Bench/Barbell", coachingCue:"Drive through heels, squeeze glutes at top", commonSubstitute:"RDL" },
  { id:"ex_lat_pulldown", name:"Lat Pulldown", movementPattern:"Vertical Pull", regression:"Assisted Pulldown (wide grip)", progression:"Pull-Up", equipment:"Cable Machine", coachingCue:"Lead with elbows, avoid leaning back", commonSubstitute:"Straight-Arm Pulldown" },
  { id:"ex_straight_arm_pulldown", name:"Straight-Arm Pulldown", movementPattern:"Vertical Pull", regression:"Band Pulldown", progression:"Lat Pulldown", equipment:"Cable Machine", coachingCue:"Soft elbows, drive bar to thighs", commonSubstitute:"Lat Pulldown" },
  { id:"ex_seated_row", name:"Seated Cable Row", movementPattern:"Horizontal Pull", regression:"Chest-Supported Row (light)", progression:"Single Arm Row", equipment:"Cable Machine", coachingCue:"Drive elbows back, squeeze shoulder blades", commonSubstitute:"Chest-Supported Row" },
  { id:"ex_chest_press", name:"Chest Press Machine", movementPattern:"Horizontal Push", regression:"Reduced ROM Press", progression:"Dumbbell Bench Press", equipment:"Machine", coachingCue:"Shoulder blades pinned, controlled descent", commonSubstitute:"Push-Up (incline)" },
  { id:"ex_shoulder_press", name:"Shoulder Press Machine", movementPattern:"Vertical Push", regression:"Partial ROM Press", progression:"Standing Dumbbell Press", equipment:"Machine", coachingCue:"Ribs down, avoid arching low back", commonSubstitute:"Landmine Press" },
  { id:"ex_split_squat", name:"Split Squat", movementPattern:"Single Leg", regression:"Static Split Squat (no descent)", progression:"Bulgarian Split Squat", equipment:"Bodyweight/Dumbbell", coachingCue:"Vertical shin on front leg, controlled descent", commonSubstitute:"Step-Up" },
  { id:"ex_step_up", name:"Step-Up", movementPattern:"Single Leg", regression:"Low Box Step-Up", progression:"Weighted Step-Up", equipment:"Box/Bench", coachingCue:"Drive through full foot, avoid push-off from trail leg", commonSubstitute:"Split Squat" },
  { id:"ex_plank", name:"Plank", movementPattern:"Core/Anti-Extension", regression:"Incline Plank / Knee Plank", progression:"Plank with Reach", equipment:"Bodyweight", coachingCue:"Ribs down, glutes lightly squeezed", commonSubstitute:"Dead Bug" },
  { id:"ex_dead_bug", name:"Dead Bug", movementPattern:"Core/Anti-Extension", regression:"Dead Bug (bent knee, no arm reach)", progression:"Plank", equipment:"Bodyweight", coachingCue:"Low back stays flat against floor", commonSubstitute:"Plank" },
  { id:"ex_farmer_carry", name:"Farmer Carry", movementPattern:"Loaded Carry", regression:"Shorter distance, lighter load", progression:"Single Arm Carry", equipment:"Dumbbell/Kettlebell", coachingCue:"Tall posture, brace core, even steps", commonSubstitute:"Suitcase Carry" },
  { id:"ex_pallof_press", name:"Pallof Press", movementPattern:"Core/Anti-Rotation", regression:"Half-Kneeling Pallof Hold", progression:"Standing Pallof Press with Rotation", equipment:"Cable Machine/Band", coachingCue:"Brace core, resist rotation, controlled press", commonSubstitute:"Side Plank" },
  { id:"ex_cable_pull_through", name:"Cable Pull-Through", movementPattern:"Hinge", regression:"Bodyweight Good Morning", progression:"Barbell RDL", equipment:"Cable Machine", coachingCue:"Hip hinge, push hips back, neutral spine", commonSubstitute:"RDL" },
  { id:"ex_ab_wheel", name:"Ab Wheel Rollout", movementPattern:"Core/Anti-Extension", regression:"Plank", progression:"Full Ab Wheel Rollout", equipment:"Ab Wheel", coachingCue:"Ribs down, brace core, don't let low back sag", commonSubstitute:"Plank" },
  { id:"ex_band_pull_apart", name:"Band Pull Apart", movementPattern:"Horizontal Pull", regression:"Light Band Pull Apart", progression:"Weighted Face Pull", equipment:"Resistance Band", coachingCue:"Squeeze shoulder blades, keep arms straight", commonSubstitute:"Face Pull" },
];

let state = {
  clients: [],
  library: [],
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
