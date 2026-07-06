/* ============================================================
   exerciseData.js — seed exercise library data
   Pure data, no rendering, no DOM, no persistence.
   Organized by movement pattern. Loaded before state.js, which
   references DEFAULT_EXERCISE_LIBRARY when seeding a fresh install.
   ============================================================ */

function ex(id, name, movementPattern, defaultPrescription, progression, coachingCue, equipment, commonSubstitute) {
  return {
    id: `ex_${id}`,
    name,
    movementPattern,
    defaultPrescription,
    progression,
    coachingCue,
    equipment: equipment || "",
    regression: "",
    commonSubstitute: commonSubstitute || "",
  };
}

const DEFAULT_EXERCISE_LIBRARY = [

  /* ---------- Squat ---------- */
  ex("bodyweight_squat", "Bodyweight Squat", "Squat", "Bodyweight x 15 x 3", "Add a 3-sec descent tempo once 15 reps feel easy.", "Sit back and down.\nKnees track over toes.\nDrive through mid-foot.", "Bodyweight", "Goblet Squat"),
  ex("goblet_squat", "Goblet Squat", "Squat", "20 lb DB x 10 x 3", "Add 5 lb after two clean sessions.", "Elbows inside knees.\nChest stays tall.\nDrive through the full foot.", "Dumbbell/Kettlebell", "Box Squat"),
  ex("box_squat", "Box Squat", "Squat", "Bodyweight x 10 x 3", "Lower the box height once form is consistent.", "Sit back to the box.\nPause briefly, don't relax.\nStand tall to finish.", "Box/Bench", "Back Squat"),
  ex("back_squat", "Back Squat", "Squat", "65 lb x 8 x 3", "Add 5-10 lb once all sets hit target reps.", "Brace before you descend.\nKnees track toes.\nDrive the floor away.", "Barbell", "Front Squat"),
  ex("front_squat", "Front Squat", "Squat", "45 lb x 8 x 3", "Add 5 lb after two clean sessions.", "Elbows high.\nStay upright through the descent.\nDrive up through mid-foot.", "Barbell", "Zercher Squat"),
  ex("zercher_squat", "Zercher Squat", "Squat", "45 lb x 8 x 3", "Add 5 lb once form holds through all sets.", "Brace hard against the bar.\nKeep torso upright.\nStand tall to lock out.", "Barbell", "Leg Press"),
  ex("leg_press", "Leg Press", "Squat", "90 lb x 12 x 3", "Add 10-20 lb after two clean sessions.", "Full foot contact.\nControl the negative.\nAvoid locking the knees hard at the top.", "Machine", "Hack Squat"),
  ex("hack_squat", "Hack Squat", "Squat", "70 lb x 10 x 3", "Add 10 lb after two clean sessions.", "Knees track over toes.\nControl the descent.\nDrive through the heels.", "Machine", "Split Squat"),
  ex("split_squat", "Split Squat", "Squat", "Bodyweight x 10/side x 3", "Add dumbbells once bodyweight feels easy.", "Vertical shin, front leg.\nControlled descent.\nDrive through the front heel.", "Bodyweight/Dumbbell", "Bulgarian Split Squat"),
  ex("bulgarian_split_squat", "Bulgarian Split Squat", "Squat", "15 lb DB x 8/side x 3", "Add 5 lb after two clean sessions.", "Torso stays tall.\nBack knee drops straight down.\nDrive through the front foot.", "Dumbbell/Bench", "Step-Up"),
  ex("step_up", "Step-Up", "Squat", "Bodyweight x 8/side x 3", "Raise box height or add load once controlled.", "Drive through the full foot.\nAvoid pushing off the trail leg.\nStand tall at the top.", "Box/Bench", "Wall Sit"),
  ex("wall_sit", "Wall Sit", "Squat", "Bodyweight x 30 sec x 3", "Add 10 sec once 30 sec feels controlled.", "Knees at 90 degrees.\nPress the low back toward the wall.\nBreathe steadily throughout.", "Bodyweight", "Bodyweight Squat"),

  /* ---------- Hip Hinge ---------- */
  ex("deadlift", "Deadlift", "Hip Hinge", "45 lb x 8 x 3", "Add 5-10 lb after two clean sessions.", "Brace.\nPush the floor away.\nFinish tall.", "Barbell", "Romanian Deadlift (RDL)"),
  ex("rdl", "Romanian Deadlift (RDL)", "Hip Hinge", "30 lb x 10 x 3", "Add 5 lb after two clean sessions.", "Hinge at the hips.\nSoft knees, neutral spine.\nFeel the stretch, then drive the hips forward.", "Barbell/Dumbbell", "Stiff-Leg Deadlift"),
  ex("stiff_leg_deadlift", "Stiff-Leg Deadlift", "Hip Hinge", "25 lb x 10 x 3", "Add 5 lb after two clean sessions.", "Minimal knee bend.\nHinge from the hips.\nStop where the hamstring stretch is felt.", "Barbell/Dumbbell", "Sumo Deadlift"),
  ex("sumo_deadlift", "Sumo Deadlift", "Hip Hinge", "45 lb x 8 x 3", "Add 5-10 lb once form is consistent.", "Wide stance, toes out.\nKnees track over toes.\nDrive the floor away.", "Barbell", "Trap Bar Deadlift"),
  ex("trap_bar_deadlift", "Trap Bar Deadlift", "Hip Hinge", "65 lb x 8 x 3", "Add 10 lb after two clean sessions.", "Chest up, brace hard.\nPush through the floor.\nStand tall, don't overextend.", "Trap Bar", "Single-Leg RDL"),
  ex("single_leg_rdl", "Single-Leg RDL", "Hip Hinge", "10 lb DB x 8/side x 3", "Add load once balance is stable.", "Hinge, don't squat.\nHips stay square.\nLight touch down, then drive back up.", "Dumbbell", "Good Morning"),
  ex("good_morning", "Good Morning", "Hip Hinge", "Bar only x 10 x 3", "Add 5-10 lb once form is consistent.", "Soft knees, hinge back.\nBrace the core throughout.\nStop when the back starts to round.", "Barbell", "Cable Pull-Through"),
  ex("cable_pull_through", "Cable Pull-Through", "Hip Hinge", "30 lb x 12 x 3", "Add 5-10 lb after two clean sessions.", "Push the hips back first.\nSqueeze the glutes to finish.\nKeep the spine neutral.", "Cable Machine", "Hip Thrust"),
  ex("hip_thrust", "Hip Thrust", "Hip Hinge", "Bodyweight x 12 x 3", "Add a barbell once bodyweight feels easy.", "Chin tucked, ribs down.\nDrive through the heels.\nSqueeze the glutes hard at the top.", "Bench/Barbell", "Glute Bridge"),
  ex("glute_bridge", "Glute Bridge", "Hip Hinge", "Bodyweight x 15 x 3", "Progress to Hip Thrust once smooth.", "Push through the heels.\nSqueeze at the top, avoid overarching.\nControl the descent.", "Bodyweight", "Kettlebell Swing"),
  ex("kettlebell_swing", "Kettlebell Swing", "Hip Hinge", "25 lb KB x 15 x 3", "Add weight once the hip snap is consistent.", "Hinge, don't squat.\nSnap the hips to drive the bell.\nLet the arms stay relaxed.", "Kettlebell", "Back Extension"),
  ex("back_extension", "Back Extension", "Hip Hinge", "Bodyweight x 12 x 3", "Add a plate once bodyweight feels easy.", "Hinge from the hips.\nAvoid hyperextending at the top.\nControl the descent.", "Roman Chair", "Deadlift"),

  /* ---------- Horizontal Push ---------- */
  ex("push_up", "Push-Up", "Horizontal Push", "Bodyweight x 10 x 3", "Add reps, then elevate the feet.", "Hands under the shoulders.\nBrace like a plank.\nLower the chest to the floor.", "Bodyweight", "Incline Push-Up"),
  ex("incline_push_up", "Incline Push-Up", "Horizontal Push", "Bodyweight x 12 x 3", "Lower the incline as strength improves.", "Straight line head to heel.\nElbows at roughly 45 degrees.\nPress the floor away.", "Bodyweight/Bench", "Decline Push-Up"),
  ex("decline_push_up", "Decline Push-Up", "Horizontal Push", "Bodyweight x 10 x 3", "Raise the feet higher once controlled.", "Brace hard, avoid sagging hips.\nElbows at roughly 45 degrees.\nFull range each rep.", "Bodyweight/Bench", "Bench Press"),
  ex("bench_press", "Bench Press", "Horizontal Push", "65 lb x 8 x 3", "Add 5-10 lb after two clean sessions.", "Shoulder blades pinned.\nBar to mid-chest.\nDrive the feet into the floor.", "Barbell", "Dumbbell Bench Press"),
  ex("db_bench_press", "Dumbbell Bench Press", "Horizontal Push", "25 lb x 10 x 3", "Add 5 lb after two clean sessions.", "Control the descent.\nElbows at roughly 45 degrees.\nPress up and slightly in.", "Dumbbell", "Incline Bench Press"),
  ex("incline_bench_press", "Incline Bench Press", "Horizontal Push", "55 lb x 8 x 3", "Add 5-10 lb after two clean sessions.", "Bar path toward the upper chest.\nShoulder blades stay set.\nDrive the feet into the floor.", "Barbell", "Floor Press"),
  ex("floor_press", "Floor Press", "Horizontal Push", "55 lb x 8 x 3", "Add 5-10 lb after two clean sessions.", "Elbows touch the floor lightly.\nPress straight up.\nKeep the shoulder blades pinned.", "Barbell", "Chest Press Machine"),
  ex("chest_press_machine", "Chest Press Machine", "Horizontal Push", "40 lb x 12 x 3", "Add 10 lb after two clean sessions.", "Shoulder blades pinned.\nControlled descent.\nAvoid locking the elbows hard.", "Machine", "Cable Chest Fly"),
  ex("cable_chest_fly", "Cable Chest Fly", "Horizontal Push", "15 lb x 12 x 3", "Add 5 lb after two clean sessions.", "Slight bend in the elbows.\nSqueeze at the midline.\nControl the stretch back.", "Cable Machine", "Dumbbell Fly"),
  ex("db_fly", "Dumbbell Fly", "Horizontal Push", "12 lb x 10 x 3", "Add 2-5 lb once form is consistent.", "Soft elbow bend throughout.\nStop at shoulder level.\nSqueeze the chest to close.", "Dumbbell", "Landmine Press (Chest Angle)"),
  ex("landmine_chest_press", "Landmine Press (Chest Angle)", "Horizontal Push", "25 lb x 10/side x 3", "Add 5 lb after two clean sessions.", "Brace the core.\nPress up and slightly forward.\nControl the return.", "Barbell/Landmine", "Svend Press"),
  ex("svend_press", "Svend Press", "Horizontal Push", "10 lb plate x 12 x 3", "Add a small plate once smooth.", "Squeeze the plate hard.\nPress straight out from the chest.\nKeep tension the whole rep.", "Weight Plate", "Push-Up"),

  /* ---------- Vertical Push ---------- */
  ex("overhead_press", "Overhead Press", "Vertical Push", "45 lb x 8 x 3", "Add 5 lb after two clean sessions.", "Brace the core.\nBar path close to the face.\nFinish with the biceps by the ears.", "Barbell", "Seated Dumbbell Press"),
  ex("seated_db_press", "Seated Dumbbell Press", "Vertical Push", "20 lb x 10 x 3", "Add 5 lb after two clean sessions.", "Ribs down, avoid arching.\nPress up and slightly in.\nControl the descent.", "Dumbbell", "Push Press"),
  ex("push_press", "Push Press", "Vertical Push", "55 lb x 6 x 3", "Add 5-10 lb once the dip-drive feels smooth.", "Short dip, straight up.\nDrive through the legs.\nPunch the bar overhead.", "Barbell", "Arnold Press"),
  ex("arnold_press", "Arnold Press", "Vertical Push", "15 lb x 10 x 3", "Add 5 lb after two clean sessions.", "Rotate the palms out as you press.\nControl the rotation on the way down.\nAvoid arching the low back.", "Dumbbell", "Pike Push-Up"),
  ex("pike_push_up", "Pike Push-Up", "Vertical Push", "Bodyweight x 8 x 3", "Elevate the feet to increase difficulty.", "Hips high, form an inverted V.\nHead moves toward the floor.\nPress back to start.", "Bodyweight", "Handstand Push-Up (Wall)"),
  ex("wall_handstand_push_up", "Handstand Push-Up (Wall)", "Vertical Push", "Bodyweight x 5 x 3", "Increase the range of motion as strength allows.", "Brace the whole body.\nLower under control.\nPress through a stable base.", "Bodyweight/Wall", "Shoulder Press Machine"),
  ex("shoulder_press_machine", "Shoulder Press Machine", "Vertical Push", "40 lb x 10 x 3", "Add 10 lb after two clean sessions.", "Ribs down.\nAvoid arching the low back.\nControl the descent.", "Machine", "Single-Arm Dumbbell Press"),
  ex("single_arm_db_press", "Single-Arm Dumbbell Press", "Vertical Push", "15 lb x 8/side x 3", "Add 5 lb after two clean sessions.", "Brace the core against rotation.\nPress straight overhead.\nControl the descent.", "Dumbbell", "Bottoms-Up Kettlebell Press"),
  ex("bottoms_up_kb_press", "Bottoms-Up Kettlebell Press", "Vertical Push", "10 lb KB x 6/side x 3", "Increase load once control is consistent.", "Grip the handle hard.\nKeep the bell stacked over the wrist.\nPress slow and controlled.", "Kettlebell", "Landmine Press"),
  ex("landmine_press", "Landmine Press", "Vertical Push", "25 lb x 10/side x 3", "Add 5 lb after two clean sessions.", "Brace before pressing.\nDrive up and slightly forward.\nControl the return.", "Barbell/Landmine", "Overhead Press"),

  /* ---------- Horizontal Pull ---------- */
  ex("bent_over_row", "Bent-Over Row", "Horizontal Pull", "45 lb x 10 x 3", "Add 5-10 lb after two clean sessions.", "Hinge and brace.\nPull the elbows toward the hips.\nAvoid using momentum.", "Barbell", "Seated Cable Row"),
  ex("seated_cable_row", "Seated Cable Row", "Horizontal Pull", "40 lb x 12 x 3", "Add 5-10 lb after two clean sessions.", "Drive the elbows back.\nSqueeze the shoulder blades together.\nAvoid leaning back excessively.", "Cable Machine", "Chest-Supported Row"),
  ex("chest_supported_row", "Chest-Supported Row", "Horizontal Pull", "20 lb x 12 x 3", "Add 5 lb after two clean sessions.", "Chest stays on the pad.\nDrive the elbows back.\nSqueeze at the top.", "Dumbbell/Machine", "Single-Arm Dumbbell Row"),
  ex("single_arm_db_row", "Single-Arm Dumbbell Row", "Horizontal Pull", "20 lb x 10/side x 3", "Add 5 lb after two clean sessions.", "Flat back, brace the core.\nPull the elbow to the hip.\nAvoid rotating the torso.", "Dumbbell", "T-Bar Row"),
  ex("t_bar_row", "T-Bar Row", "Horizontal Pull", "45 lb x 10 x 3", "Add 5-10 lb after two clean sessions.", "Hinge and brace.\nDrive the elbows back and up.\nControl the lowering.", "Barbell/Landmine", "Inverted Row"),
  ex("inverted_row", "Inverted Row", "Horizontal Pull", "Bodyweight x 10 x 3", "Lower the bar to increase difficulty.", "Straight line head to heel.\nPull the chest to the bar.\nControl the descent.", "Bar/Rings", "Band Pull Apart"),
  ex("band_pull_apart", "Band Pull Apart", "Horizontal Pull", "Light Band x 15 x 3", "Move to a heavier band once smooth.", "Squeeze the shoulder blades together.\nKeep the arms straight.\nSlow, controlled return.", "Resistance Band", "Face Pull"),
  ex("face_pull", "Face Pull", "Horizontal Pull", "15 lb x 15 x 3", "Add 5 lb after two clean sessions.", "Pull to eye level.\nLead with the elbows high.\nExternally rotate at the finish.", "Cable Machine/Band", "Meadows Row"),
  ex("meadows_row", "Meadows Row", "Horizontal Pull", "25 lb x 10/side x 3", "Add 5 lb after two clean sessions.", "Hinge and brace.\nDrive the elbow up and back.\nAvoid twisting the torso.", "Barbell/Landmine", "Renegade Row"),
  ex("renegade_row", "Renegade Row", "Horizontal Pull", "15 lb DB x 8/side x 3", "Add 5 lb after two clean sessions.", "Wide stance for stability.\nBrace like a plank.\nMinimize hip rotation.", "Dumbbell", "Bent-Over Row"),

  /* ---------- Vertical Pull ---------- */
  ex("pull_up", "Pull-Up", "Vertical Pull", "Bodyweight x 5 x 3", "Add reps, then add load.", "Full hang to start.\nPull the chest toward the bar.\nControl the descent.", "Pull-Up Bar", "Chin-Up"),
  ex("chin_up", "Chin-Up", "Vertical Pull", "Bodyweight x 5 x 3", "Add reps, then add load.", "Full hang to start.\nDrive the elbows down and back.\nControl the descent.", "Pull-Up Bar", "Lat Pulldown"),
  ex("lat_pulldown", "Lat Pulldown", "Vertical Pull", "50 lb x 10 x 3", "Add 5-10 lb after two clean sessions.", "Lead with the elbows.\nAvoid leaning back excessively.\nControl the return.", "Cable Machine", "Assisted Pull-Up"),
  ex("assisted_pull_up", "Assisted Pull-Up", "Vertical Pull", "40 lb assist x 8 x 3", "Reduce assistance once reps feel easy.", "Full hang to start.\nPull the chest toward the bar.\nControl the descent.", "Assisted Pull-Up Machine", "Neutral-Grip Pull-Up"),
  ex("neutral_grip_pull_up", "Neutral-Grip Pull-Up", "Vertical Pull", "Bodyweight x 5 x 3", "Add reps, then add load.", "Full hang to start.\nPull the elbows to the ribs.\nControl the descent.", "Pull-Up Bar", "Straight-Arm Pulldown"),
  ex("straight_arm_pulldown", "Straight-Arm Pulldown", "Vertical Pull", "25 lb x 12 x 3", "Add 5 lb after two clean sessions.", "Soft elbows, straight arms.\nDrive the bar to the thighs.\nFeel the lats, not the arms.", "Cable Machine", "Kneeling Lat Pulldown"),
  ex("kneeling_lat_pulldown", "Kneeling Lat Pulldown", "Vertical Pull", "30 lb x 12 x 3", "Add 5 lb after two clean sessions.", "Brace the core.\nLead with the elbows.\nAvoid leaning back excessively.", "Cable Machine", "Muscle-Up"),
  ex("muscle_up", "Muscle-Up", "Vertical Pull", "Bodyweight x 3 x 3", "Build with high pull-ups and dips first.", "Explosive pull, high to the bar.\nTransition quickly over the bar.\nFinish with a controlled press.", "Pull-Up Bar/Rings", "Towel Pull-Up"),
  ex("towel_pull_up", "Towel Pull-Up", "Vertical Pull", "Bodyweight x 5 x 3", "Add reps once grip holds.", "Grip the towel hard.\nPull the chest toward the bar.\nControl the descent.", "Pull-Up Bar/Towel", "Rope Climb (Short)"),
  ex("rope_climb", "Rope Climb (Short)", "Vertical Pull", "Bodyweight x 2 x 3", "Increase climbing height as strength allows.", "Pull with the arms, drive with the legs.\nGrip the rope hard.\nDescend under control.", "Climbing Rope", "Pull-Up"),

  /* ---------- Carry ---------- */
  ex("farmer_carry", "Farmer Carry", "Carry", "35 lb/hand x 40 ft x 3", "Add 5-10 lb after two clean sessions.", "Tall posture.\nBrace the core.\nEven, controlled steps.", "Dumbbell/Kettlebell", "Suitcase Carry"),
  ex("suitcase_carry", "Suitcase Carry", "Carry", "30 lb x 40 ft/side x 3", "Add 5 lb after two clean sessions.", "Resist leaning to the loaded side.\nBrace hard.\nEven, controlled steps.", "Dumbbell/Kettlebell", "Overhead Carry"),
  ex("overhead_carry", "Overhead Carry", "Carry", "15 lb x 30 ft x 3", "Add 5 lb after two clean sessions.", "Stack the wrist over the shoulder.\nBrace the ribs down.\nWalk with control.", "Dumbbell/Kettlebell", "Front Rack Carry"),
  ex("front_rack_carry", "Front Rack Carry", "Carry", "20 lb/side x 40 ft x 3", "Add 5 lb after two clean sessions.", "Elbows up, tall posture.\nBrace the core.\nEven, controlled steps.", "Kettlebell", "Waiter's Carry"),
  ex("waiters_carry", "Waiter's Carry", "Carry", "15 lb x 30 ft/side x 3", "Add 5 lb after two clean sessions.", "Stack the weight over the wrist.\nKeep the shoulder packed.\nWalk with control.", "Dumbbell/Kettlebell", "Trap Bar Carry"),
  ex("trap_bar_carry", "Trap Bar Carry", "Carry", "65 lb x 40 ft x 3", "Add 10 lb after two clean sessions.", "Chest up, brace hard.\nShort, controlled steps.\nAvoid rounding the low back.", "Trap Bar", "Yoke Carry"),
  ex("yoke_carry", "Yoke Carry", "Carry", "Bodyweight-appropriate load x 30 ft x 3", "Add load once posture holds.", "Brace before stepping off.\nShort, quick steps.\nStay tall throughout.", "Yoke/Rack", "Sandbag Carry"),
  ex("sandbag_carry", "Sandbag Carry", "Carry", "40 lb x 40 ft x 3", "Add load once posture holds.", "Hug the bag tight to the body.\nBrace the core.\nEven, controlled steps.", "Sandbag", "Farmer Carry"),

  /* ---------- Core ---------- */
  ex("plank", "Plank", "Core", "Bodyweight x 30 sec x 3", "Add 10 sec once controlled.", "Ribs down, glutes lightly squeezed.\nStraight line head to heel.\nBreathe steadily throughout.", "Bodyweight", "Side Plank"),
  ex("side_plank", "Side Plank", "Core", "Bodyweight x 20 sec/side x 3", "Add 10 sec once controlled.", "Stack the hips and shoulders.\nLift the hips high.\nBreathe steadily throughout.", "Bodyweight", "Dead Bug"),
  ex("dead_bug", "Dead Bug", "Core", "Bodyweight x 8/side x 3", "Add a light weight once controlled.", "Low back stays flat.\nMove opposite arm and leg together.\nExhale as the limbs extend.", "Bodyweight", "Bird Dog"),
  ex("bird_dog", "Bird Dog", "Core", "Bodyweight x 8/side x 3", "Add a pause at extension once controlled.", "Brace before moving.\nExtend without rotating the hips.\nMove slow and controlled.", "Bodyweight", "Pallof Press"),
  ex("pallof_press", "Pallof Press", "Core", "Light Band x 10/side x 3", "Move to a heavier band once controlled.", "Brace against the pull.\nPress straight out.\nResist any rotation.", "Cable/Band", "Ab Wheel Rollout"),
  ex("ab_wheel_rollout", "Ab Wheel Rollout", "Core", "Bodyweight x 8 x 3", "Increase the range of motion as strength allows.", "Brace before rolling out.\nRibs down, no low back sag.\nPull back using the abs.", "Ab Wheel", "Hanging Leg Raise"),
  ex("hanging_leg_raise", "Hanging Leg Raise", "Core", "Bodyweight x 8 x 3", "Progress from bent-knee to straight-leg.", "Brace before lifting.\nCurl the pelvis, avoid swinging.\nLower with control.", "Pull-Up Bar", "Hollow Body Hold"),
  ex("hollow_body_hold", "Hollow Body Hold", "Core", "Bodyweight x 20 sec x 3", "Add 10 sec once controlled.", "Low back pressed to the floor.\nRibs down, legs extended.\nBreathe steadily throughout.", "Bodyweight", "Cable Crunch"),
  ex("cable_crunch", "Cable Crunch", "Core", "30 lb x 12 x 3", "Add 5-10 lb after two clean sessions.", "Round through the spine.\nCrunch from the ribs, not the hips.\nControl the return.", "Cable Machine", "Reverse Crunch"),
  ex("reverse_crunch", "Reverse Crunch", "Core", "Bodyweight x 12 x 3", "Add ankle weights once controlled.", "Curl the hips up and in.\nAvoid swinging the legs.\nControl the descent.", "Bodyweight", "Weighted Sit-Up"),
  ex("weighted_sit_up", "Weighted Sit-Up", "Core", "10 lb plate x 10 x 3", "Add 5 lb after two clean sessions.", "Anchor the feet.\nCurl up through the spine.\nControl the descent.", "Weight Plate", "V-Up"),
  ex("v_up", "V-Up", "Core", "Bodyweight x 10 x 3", "Add a light weight once controlled.", "Reach the hands to the feet.\nKeep the legs straight if possible.\nControl the descent.", "Bodyweight", "Mountain Climber"),
  ex("mountain_climber", "Mountain Climber", "Core", "Bodyweight x 20 sec x 3", "Increase pace once form holds.", "Brace like a plank.\nDrive the knees in without bouncing the hips.\nKeep the shoulders over the hands.", "Bodyweight", "Stir-the-Pot"),
  ex("stir_the_pot", "Stir-the-Pot", "Core", "Bodyweight x 6/direction x 2", "Increase circle size once controlled.", "Brace hard on the ball.\nMove slow, controlled circles.\nAvoid letting the hips sag.", "Stability Ball", "Plank"),

  /* ---------- Balance ---------- */
  ex("single_leg_stand", "Single-Leg Stand", "Balance", "Bodyweight x 30 sec/side x 3", "Close the eyes once stable.", "Soft knee, tall posture.\nFind a fixed point to focus on.\nMake small corrections, don't lock the joint.", "Bodyweight", "Single-Leg RDL Reach"),
  ex("single_leg_rdl_reach", "Single-Leg RDL Reach", "Balance", "Bodyweight x 8/side x 3", "Add a light weight once stable.", "Hinge, don't squat.\nHips stay square.\nLight touch down, then return tall.", "Bodyweight", "Bosu Squat"),
  ex("bosu_squat", "Bosu Squat", "Balance", "Bodyweight x 10 x 3", "Close the eyes once stable.", "Slow, controlled tempo.\nKnees track over toes.\nUse the arms for balance, not momentum.", "Bosu Ball", "Tandem Stance Hold"),
  ex("tandem_stance_hold", "Tandem Stance Hold", "Balance", "Bodyweight x 30 sec x 3", "Close the eyes once stable.", "Heel-to-toe stance.\nTall posture.\nMake small corrections, don't lock the joint.", "Bodyweight", "Single-Leg Box Step-Down"),
  ex("single_leg_box_step_down", "Single-Leg Box Step-Down", "Balance", "Bodyweight x 8/side x 3", "Raise the box height once controlled.", "Slow, controlled descent.\nKnee tracks over the toe.\nLight tap down, then return.", "Box/Step", "Lateral Bound"),
  ex("lateral_bound", "Lateral Bound", "Balance", "Bodyweight x 6/side x 3", "Increase distance once landings are stable.", "Land soft, absorb through the hip.\nStick the landing before the next bound.\nStay balanced on the outside leg.", "Bodyweight", "Airplane Balance"),
  ex("airplane_balance", "Airplane Balance", "Balance", "Bodyweight x 6/side x 3", "Hold longer at the bottom once stable.", "Hinge forward as the leg lifts back.\nKeep the hips square.\nMove slow and controlled.", "Bodyweight", "Balance Beam Walk (Line)"),
  ex("balance_beam_walk", "Balance Beam Walk (Line)", "Balance", "Bodyweight x 20 ft x 3", "Add a head turn once stable.", "Heel-to-toe steps.\nTall posture, eyes forward.\nMove slow and controlled.", "Bodyweight/Line", "Single-Leg Stand"),

  /* ---------- Mobility ---------- */
  ex("cat_cow", "Cat-Cow", "Mobility", "Bodyweight x 10 x 2", "Increase the range of motion as comfort allows.", "Move with the breath.\nRound then arch fully.\nKeep the motion slow.", "Bodyweight", "World's Greatest Stretch"),
  ex("worlds_greatest_stretch", "World's Greatest Stretch", "Mobility", "Bodyweight x 5/side x 2", "Add a reach or rotation once comfortable.", "Sink into the lunge.\nRotate through the upper back.\nMove slow and controlled.", "Bodyweight", "90/90 Hip Switch"),
  ex("hip_switch_90_90", "90/90 Hip Switch", "Mobility", "Bodyweight x 8 x 2", "Reduce hand support as control improves.", "Keep the chest tall.\nRotate from the hips, not the low back.\nMove slow and controlled.", "Bodyweight", "Thoracic Rotation (Quadruped)"),
  ex("thoracic_rotation", "Thoracic Rotation (Quadruped)", "Mobility", "Bodyweight x 8/side x 2", "Increase the range of motion as comfort allows.", "Hips stay still.\nRotate and reach toward the ceiling.\nFollow the hand with the eyes.", "Bodyweight", "Ankle Dorsiflexion Rock"),
  ex("ankle_dorsiflexion_rock", "Ankle Dorsiflexion Rock", "Mobility", "Bodyweight x 10/side x 2", "Increase knee travel as comfort allows.", "Keep the heel down.\nDrive the knee over the toe.\nMove slow and controlled.", "Bodyweight/Wall", "Couch Stretch"),
  ex("couch_stretch", "Couch Stretch", "Mobility", "Bodyweight x 30 sec/side x 2", "Increase depth as comfort allows.", "Keep the hips square.\nTuck the pelvis slightly.\nBreathe steadily throughout.", "Bodyweight/Wall", "Banded Shoulder Dislocate"),
  ex("banded_shoulder_dislocate", "Banded Shoulder Dislocate", "Mobility", "Light Band x 10 x 2", "Narrow the grip as comfort allows.", "Keep the arms straight.\nMove slow, no jerking.\nStop short of pain.", "Resistance Band", "Hip CARs"),
  ex("hip_cars", "Hip CARs", "Mobility", "Bodyweight x 5/side x 2", "Increase the range of motion as comfort allows.", "Move slow and controlled.\nKeep the torso still.\nExplore the full range without pain.", "Bodyweight", "Deep Squat Hold"),
  ex("deep_squat_hold", "Deep Squat Hold", "Mobility", "Bodyweight x 30 sec x 2", "Reduce hand support as comfort allows.", "Chest tall, heels down.\nRelax into the position.\nBreathe steadily throughout.", "Bodyweight", "Wall Slide"),
  ex("wall_slide", "Wall Slide", "Mobility", "Bodyweight x 10 x 2", "Increase the range of motion as comfort allows.", "Keep the low back flat.\nSlide the arms up without arching.\nMove slow and controlled.", "Wall", "Scapular Wall Slide"),
  ex("scapular_wall_slide", "Scapular Wall Slide", "Mobility", "Bodyweight x 10 x 2", "Add a light band once smooth.", "Keep the ribs down.\nDrive the shoulder blades down and together.\nMove slow and controlled.", "Wall", "Thread the Needle"),
  ex("thread_the_needle", "Thread the Needle", "Mobility", "Bodyweight x 8/side x 2", "Increase the range of motion as comfort allows.", "Rotate from the upper back.\nKeep the hips square.\nMove slow and controlled.", "Bodyweight", "Cat-Cow"),

  /* ---------- Rotational ---------- */
  ex("cable_woodchop", "Cable Woodchop", "Rotational", "20 lb x 10/side x 3", "Add 5 lb after two clean sessions.", "Rotate through the torso, not just the arms.\nPivot the back foot.\nControl the return.", "Cable Machine", "Medicine Ball Rotational Throw"),
  ex("med_ball_rotational_throw", "Medicine Ball Rotational Throw", "Rotational", "10 lb ball x 6/side x 3", "Increase ball weight once controlled.", "Load through the hips first.\nRotate and release explosively.\nStay balanced through the finish.", "Medicine Ball", "Russian Twist"),
  ex("russian_twist", "Russian Twist", "Rotational", "Bodyweight x 12/side x 3", "Add a light weight once controlled.", "Rotate from the torso.\nKeep the chest tall.\nMove slow and controlled.", "Bodyweight/Weight", "Landmine Rotation"),
  ex("landmine_rotation", "Landmine Rotation", "Rotational", "Empty bar x 10/side x 3", "Add weight once controlled.", "Rotate through the hips and torso.\nKeep the arms relatively straight.\nControl the return.", "Barbell/Landmine", "Standing Trunk Rotation (Band)"),
  ex("standing_trunk_rotation_band", "Standing Trunk Rotation (Band)", "Rotational", "Light Band x 12/side x 3", "Move to a heavier band once smooth.", "Rotate through the torso.\nKeep the hips relatively stable.\nControl the return.", "Resistance Band", "Pallof Press with Rotation"),
  ex("pallof_press_rotation", "Pallof Press with Rotation", "Rotational", "Light Band x 8/side x 3", "Move to a heavier band once controlled.", "Press out, then rotate.\nBrace against the pull.\nMove slow and controlled.", "Cable/Band", "Half-Kneeling Cable Chop"),
  ex("half_kneeling_cable_chop", "Half-Kneeling Cable Chop", "Rotational", "15 lb x 10/side x 3", "Add 5 lb after two clean sessions.", "Rotate from the torso.\nKeep the hips square in the kneeling position.\nControl the return.", "Cable Machine", "Half-Kneeling Cable Lift"),
  ex("half_kneeling_cable_lift", "Half-Kneeling Cable Lift", "Rotational", "15 lb x 10/side x 3", "Add 5 lb after two clean sessions.", "Drive up and across the body.\nRotate through the torso.\nControl the return.", "Cable Machine", "Seated Twist (Band)"),
  ex("seated_twist_band", "Seated Twist (Band)", "Rotational", "Light Band x 12/side x 2", "Move to a heavier band once smooth.", "Rotate from the torso.\nKeep the spine tall.\nMove slow and controlled.", "Resistance Band", "Anti-Rotation Bear Crawl"),
  ex("anti_rotation_bear_crawl", "Anti-Rotation Bear Crawl", "Rotational", "Bodyweight x 20 ft x 3", "Increase distance once controlled.", "Keep the hips level.\nMove opposite arm and leg.\nAvoid rotating the torso.", "Bodyweight", "Cable Woodchop"),

  /* ---------- Power ---------- */
  ex("box_jump", "Box Jump", "Power", "Bodyweight x 5 x 3", "Raise the box height once landings are stable.", "Swing the arms, load the hips.\nLand soft, knees tracking toes.\nStep down, don't jump down.", "Plyo Box", "Broad Jump"),
  ex("broad_jump", "Broad Jump", "Power", "Bodyweight x 5 x 3", "Increase distance once landings are stable.", "Load the hips, swing the arms.\nLand soft and absorb through the hips.\nStick the landing.", "Bodyweight", "Medicine Ball Slam"),
  ex("med_ball_slam", "Medicine Ball Slam", "Power", "10 lb ball x 8 x 3", "Increase ball weight once controlled.", "Reach tall, then slam explosively.\nBrace through the core.\nUse the whole body, not just the arms.", "Medicine Ball", "Squat Jump"),
  ex("squat_jump", "Squat Jump", "Power", "Bodyweight x 6 x 3", "Add a light load once landings are stable.", "Load into a quarter squat.\nExplode straight up.\nLand soft and quiet.", "Bodyweight", "Depth Jump"),
  ex("depth_jump", "Depth Jump", "Power", "Bodyweight x 5 x 3", "Increase drop height once landings are stable.", "Step off, don't jump off.\nMinimize ground contact time.\nLand soft and absorb through the hips.", "Plyo Box", "Power Clean"),
  ex("power_clean", "Power Clean", "Power", "45 lb x 5 x 3", "Add 5-10 lb once the pull and catch are consistent.", "Pull the bar close.\nExtend explosively through the hips.\nCatch in a stable front rack.", "Barbell", "Push Jerk"),
  ex("push_jerk", "Push Jerk", "Power", "45 lb x 5 x 3", "Add 5-10 lb once the dip-drive is consistent.", "Short dip, drive straight up.\nPunch under the bar.\nCatch with a stable overhead position.", "Barbell", "Clean Pull"),
  ex("clean_pull", "Clean Pull", "Power", "45 lb x 5 x 3", "Add 5-10 lb once the pull feels powerful.", "Push the floor away.\nExtend fully through the hips.\nKeep the bar close to the body.", "Barbell", "Kettlebell Snatch"),
  ex("kettlebell_snatch", "Kettlebell Snatch", "Power", "20 lb KB x 6/side x 3", "Add weight once the technique is smooth.", "Hike the bell back.\nSnap the hips, punch through.\nSoft catch overhead.", "Kettlebell", "Lateral Skater Hop"),
  ex("lateral_skater_hop", "Lateral Skater Hop", "Power", "Bodyweight x 6/side x 3", "Increase distance once landings are stable.", "Push off the outside edge.\nLand soft and stick the landing.\nStay balanced before the next hop.", "Bodyweight", "Box Jump"),

  /* ---------- Isolation ---------- */
  ex("bicep_curl", "Bicep Curl", "Isolation", "15 lb x 10 x 3", "Add 5 lb after two clean sessions.", "Elbows pinned to the sides.\nControl the descent.\nAvoid swinging the torso.", "Dumbbell", "Hammer Curl"),
  ex("hammer_curl", "Hammer Curl", "Isolation", "15 lb x 10 x 3", "Add 5 lb after two clean sessions.", "Neutral grip throughout.\nElbows pinned to the sides.\nControl the descent.", "Dumbbell", "Tricep Pushdown"),
  ex("tricep_pushdown", "Tricep Pushdown", "Isolation", "30 lb x 12 x 3", "Add 5-10 lb after two clean sessions.", "Elbows pinned to the sides.\nFull extension at the bottom.\nControl the return.", "Cable Machine", "Overhead Tricep Extension"),
  ex("overhead_tricep_extension", "Overhead Tricep Extension", "Isolation", "15 lb x 10 x 3", "Add 5 lb after two clean sessions.", "Elbows stay close to the head.\nLower under control.\nAvoid flaring the elbows.", "Dumbbell", "Lateral Raise"),
  ex("lateral_raise", "Lateral Raise", "Isolation", "8 lb x 12 x 3", "Add 2-5 lb after two clean sessions.", "Slight bend in the elbows.\nRaise to shoulder height.\nControl the descent, avoid swinging.", "Dumbbell", "Front Raise"),
  ex("front_raise", "Front Raise", "Isolation", "8 lb x 10 x 3", "Add 2-5 lb after two clean sessions.", "Slight bend in the elbows.\nRaise to shoulder height.\nControl the descent.", "Dumbbell", "Rear Delt Fly"),
  ex("rear_delt_fly", "Rear Delt Fly", "Isolation", "8 lb x 12 x 3", "Add 2-5 lb after two clean sessions.", "Hinge slightly forward.\nSqueeze the shoulder blades.\nControl the descent.", "Dumbbell", "Leg Extension"),
  ex("leg_extension", "Leg Extension", "Isolation", "40 lb x 12 x 3", "Add 5-10 lb after two clean sessions.", "Control the tempo.\nAvoid slamming at full extension.\nSqueeze the quads at the top.", "Machine", "Leg Curl"),
  ex("leg_curl", "Leg Curl", "Isolation", "30 lb x 12 x 3", "Add 5-10 lb after two clean sessions.", "Control the tempo.\nSqueeze the hamstrings at the top.\nAvoid using momentum.", "Machine", "Calf Raise"),
  ex("calf_raise", "Calf Raise", "Isolation", "45 lb x 15 x 3", "Add 10 lb after two clean sessions.", "Full stretch at the bottom.\nPause briefly at the top.\nControl the descent.", "Machine/Bodyweight", "Hip Abduction"),
  ex("hip_abduction", "Hip Abduction", "Isolation", "40 lb x 12 x 3", "Add 5-10 lb after two clean sessions.", "Controlled tempo.\nAvoid leaning the torso.\nSqueeze at the end range.", "Machine/Band", "Hip Adduction"),
  ex("hip_adduction", "Hip Adduction", "Isolation", "40 lb x 12 x 3", "Add 5-10 lb after two clean sessions.", "Controlled tempo.\nSqueeze the inner thigh.\nAvoid using momentum.", "Machine/Band", "Chest Fly Machine"),
  ex("chest_fly_machine", "Chest Fly Machine", "Isolation", "40 lb x 12 x 3", "Add 5-10 lb after two clean sessions.", "Slight bend in the elbows.\nSqueeze at the midline.\nControl the return.", "Machine", "Wrist Curl"),
  ex("wrist_curl", "Wrist Curl", "Isolation", "10 lb x 15 x 2", "Add 2-5 lb after two clean sessions.", "Full range of motion.\nControl the descent.\nAvoid using momentum.", "Dumbbell", "Bicep Curl"),

  /* ---------- Calisthenics ---------- */
  ex("dip", "Dip", "Calisthenics", "Bodyweight x 6 x 3", "Add reps, then add load.", "Lean slightly forward.\nLower under control.\nPress back up without flaring the elbows.", "Parallel Bars", "Bench Dip"),
  ex("bench_dip", "Bench Dip", "Calisthenics", "Bodyweight x 10 x 3", "Elevate the feet to increase difficulty.", "Elbows track straight back.\nLower under control.\nAvoid shrugging the shoulders.", "Bench", "Assisted Pistol Squat"),
  ex("assisted_pistol_squat", "Assisted Pistol Squat", "Calisthenics", "Bodyweight x 6/side x 3", "Reduce assistance as strength improves.", "Sit back and down slowly.\nHeel stays planted.\nDrive through the whole foot to stand.", "Bodyweight/Support", "Wall Handstand Hold"),
  ex("wall_handstand_hold", "Wall Handstand Hold", "Calisthenics", "Bodyweight x 20 sec x 3", "Add 10 sec once controlled.", "Brace the whole body.\nPress the floor away through the hands.\nBreathe steadily throughout.", "Bodyweight/Wall", "L-Sit"),
  ex("l_sit", "L-Sit", "Calisthenics", "Bodyweight x 10 sec x 3", "Add 5 sec once controlled.", "Push the floor away.\nLegs straight, core braced.\nAvoid shrugging the shoulders.", "Parallel Bars/Floor", "Hollow Rock"),
  ex("hollow_rock", "Hollow Rock", "Calisthenics", "Bodyweight x 10 x 3", "Increase the rocking range once controlled.", "Low back pressed down.\nRock from a tight hollow shape.\nKeep the rhythm smooth.", "Bodyweight", "Superman Hold"),
  ex("superman_hold", "Superman Hold", "Calisthenics", "Bodyweight x 20 sec x 3", "Add 10 sec once controlled.", "Lift the chest and legs evenly.\nSqueeze the glutes and back.\nBreathe steadily throughout.", "Bodyweight", "Bear Crawl"),
  ex("bear_crawl", "Bear Crawl", "Calisthenics", "Bodyweight x 20 ft x 3", "Increase distance once controlled.", "Knees hover just above the floor.\nMove opposite arm and leg.\nKeep the hips level.", "Bodyweight", "Crab Walk"),
  ex("crab_walk", "Crab Walk", "Calisthenics", "Bodyweight x 20 ft x 3", "Increase distance once controlled.", "Hips stay lifted.\nMove with control, not speed.\nKeep the core braced.", "Bodyweight", "Burpee"),
  ex("burpee", "Burpee", "Calisthenics", "Bodyweight x 8 x 3", "Increase pace once form holds.", "Chest to the floor.\nStand up fully between reps.\nKeep the movement controlled, not sloppy.", "Bodyweight", "Jump Squat"),
  ex("jump_squat", "Jump Squat", "Calisthenics", "Bodyweight x 8 x 3", "Add a light load once landings are stable.", "Load into a full squat.\nExplode straight up.\nLand soft and reset.", "Bodyweight", "Wall Walk"),
  ex("wall_walk", "Wall Walk", "Calisthenics", "Bodyweight x 3 x 3", "Increase the distance walked up the wall once controlled.", "Brace before starting.\nWalk the hands in slowly.\nControl the walk back down.", "Bodyweight/Wall", "Dip"),

  /* ---------- Advanced Calisthenics ---------- */
  ex("pistol_squat", "Pistol Squat", "Advanced Calisthenics", "Bodyweight x 5/side x 3", "Add a light weight once controlled.", "Sit back and down slowly.\nKeep the heel planted.\nDrive through the whole foot to stand.", "Bodyweight", "Muscle-Up"),
  ex("muscle_up_advanced", "Muscle-Up", "Advanced Calisthenics", "Bodyweight x 3 x 3", "Build with high pull-ups and dips first.", "Explosive pull, high to the bar.\nTransition quickly over the bar.\nFinish with a controlled press.", "Pull-Up Bar/Rings", "Handstand Push-Up (Freestanding)"),
  ex("freestanding_hspu", "Handstand Push-Up (Freestanding)", "Advanced Calisthenics", "Bodyweight x 3 x 3", "Progress from wall-supported reps first.", "Brace the whole body.\nLower under control.\nPress through a stable base.", "Bodyweight", "Archer Push-Up"),
  ex("archer_push_up", "Archer Push-Up", "Advanced Calisthenics", "Bodyweight x 5/side x 3", "Progress toward a one-arm push-up.", "Shift weight to the working arm.\nKeep the body in a straight line.\nControl the descent.", "Bodyweight", "Tuck Front Lever"),
  ex("tuck_front_lever", "Tuck Front Lever", "Advanced Calisthenics", "Bodyweight x 10 sec x 3", "Extend the legs as strength allows.", "Brace the whole body.\nPull the shoulder blades down.\nKeep the hips tucked tight.", "Pull-Up Bar/Rings", "Tuck Back Lever"),
  ex("tuck_back_lever", "Tuck Back Lever", "Advanced Calisthenics", "Bodyweight x 10 sec x 3", "Extend the legs as strength allows.", "Brace the whole body.\nRotate the shoulders under control.\nKeep the hips tucked tight.", "Pull-Up Bar/Rings", "Tuck Planche"),
  ex("tuck_planche", "Tuck Planche", "Advanced Calisthenics", "Bodyweight x 10 sec x 3", "Extend the hips as strength allows.", "Round the upper back.\nProtract the shoulder blades.\nLean the weight forward over the hands.", "Parallel Bars/Floor", "Human Flag Progression"),
  ex("human_flag_progression", "Human Flag Progression", "Advanced Calisthenics", "Bodyweight x 5 sec/side x 3", "Extend hold time as strength improves.", "Brace the whole body.\nSqueeze the pole hard with both hands.\nKeep the body in a straight line.", "Vertical Pole", "Dragon Flag"),
  ex("dragon_flag", "Dragon Flag", "Advanced Calisthenics", "Bodyweight x 5 x 3", "Progress from a bent-knee version first.", "Brace before lowering.\nMove as one rigid unit.\nControl the descent fully.", "Bench", "One-Arm Row (Towel-Assisted)"),
  ex("towel_one_arm_row", "One-Arm Row (Towel-Assisted)", "Advanced Calisthenics", "Bodyweight x 5/side x 3", "Reduce assistance as strength allows.", "Brace against rotation.\nPull with the working arm.\nControl the descent.", "Pull-Up Bar/Towel", "Pistol Squat"),

];
