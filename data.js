/* Curated educational examples. Prescriptions should be reviewed by a qualified coach. */
(function () {
  'use strict';
  const raw = [
    // id | name | category | equipment | description | key cue
    ['goblet-squat','Goblet squat','Strength','Dumbbell','Controlled squat holding a weight in front of the chest.','Keep your torso steady; use a comfortable depth.'],
    ['back-squat','Barbell back squat','Strength','Barbell','Bilateral lower-body squat for experienced lifters.','Use a rack and appropriate supervision; avoid technical breakdown.'],
    ['front-squat','Front squat','Strength','Barbell','Upright squat with the bar supported at the front shoulders.','Maintain a braced trunk and stable foot contact.'],
    ['trap-bar-deadlift','Trap-bar deadlift','Strength','Trap bar','Hip and knee extension using a neutral-grip trap bar.','Push through the floor without jerking the weight.'],
    ['rdl','Romanian deadlift','Strength','Dumbbell / barbell','Hip hinge emphasizing the hamstrings and glutes.','Move the hips backward; keep the load near your legs.'],
    ['split-squat','Split squat','Strength','Bodyweight / dumbbell','Single-leg dominant knee and hip strength.','Maintain balance and control through the full motion.'],
    ['reverse-lunge','Reverse lunge','Strength','Bodyweight / dumbbell','Step backward into a controlled lunge.','Keep the front foot planted and knee aligned.'],
    ['step-up','Step-up','Strength','Bench / box','Single-leg step onto a stable platform.','Drive through the lead foot; control the descent.'],
    ['hip-thrust','Hip thrust','Strength','Bench / barbell','Hip extension emphasizing glute strength.','Finish with a stable trunk, not excessive back extension.'],
    ['glute-bridge','Glute bridge','Strength','Mat','Hip extension performed on the floor.','Use glutes to lift without arching the lower back.'],
    ['hamstring-curl','Hamstring curl','Strength','Machine / ball','Knee-flexion strength for the hamstrings.','Move smoothly through a pain-free range.'],
    ['calf-raise','Standing calf raise','Strength','Bodyweight / machine','Calf strength through controlled ankle movement.','Pause briefly at the top and lower with control.'],
    ['seated-calf','Seated calf raise','Strength','Machine','Bent-knee calf strengthening.','Use a controlled tempo rather than bouncing.'],
    ['push-up','Push-up','Strength','Bodyweight','Upper-body pushing and trunk stability.','Keep the body aligned; scale the angle if needed.'],
    ['db-bench','Dumbbell bench press','Strength','Dumbbells / bench','Upper-body pushing with independent arm control.','Use a stable range and avoid flaring the elbows excessively.'],
    ['db-row','One-arm dumbbell row','Strength','Dumbbell','Upper-back and pulling strength.','Keep the torso stable and pull the elbow backward.'],
    ['lat-pulldown','Lat pulldown','Strength','Cable machine','Vertical pull for upper-back development.','Pull toward the upper chest without swinging.'],
    ['pallof','Pallof press','Strength','Cable / band','Anti-rotation core exercise.','Keep shoulders and hips square.'],
    ['plank','Front plank','Strength','Mat','Trunk endurance and postural stability.','Breathe and maintain a neutral spine.'],
    ['side-plank','Side plank','Strength','Mat','Lateral trunk stability.','Maintain a straight line from shoulder to foot.'],
    ['dead-bug','Dead bug','Strength','Mat','Trunk control with opposite arm and leg movement.','Move slowly while keeping the back comfortable.'],
    ['bird-dog','Bird dog','Strength','Mat','Cross-body trunk control.','Reach long without rotating the pelvis.'],
    ['adductor-squeeze','Adductor squeeze','Strength','Ball / cushion','Low-load adductor isometric exercise.','Apply gentle pressure without pain.'],
    ['band-walk','Mini-band lateral walk','Strength','Resistance band','Hip stability with short lateral steps.','Keep knees aligned and trunk upright.'],
    ['box-jump','Low box jump','Power','Stable box','Explosive jump onto a low, secure platform.','Land quietly and step down; prioritize quality over height.'],
    ['squat-jump','Bodyweight squat jump','Power','Bodyweight','Vertical jump from a controlled shallow squat.','Use a soft landing and full recovery between sets.'],
    ['pogo','Low pogo jumps','Power','Bodyweight','Small quick ankle-driven hops.','Keep amplitude low and contacts controlled.'],
    ['lateral-bound','Lateral bound','Power','Bodyweight','Side-to-side single-leg jump with a controlled landing.','Stabilize every landing before the next repetition.'],
    ['broad-jump','Standing broad jump','Power','Bodyweight','Horizontal power jump from a stationary start.','Land with balance and clear space ahead.'],
    ['medball-throw','Medicine-ball chest throw','Power','Medicine ball','Explosive throw from a stable athletic stance.','Release toward a safe open area.'],
    ['dynamic-warmup','Dynamic running warm-up','Speed','Open space','Gradual jogging, skips and mobility before faster work.','Increase intensity progressively.'],
    ['wall-drive','Wall acceleration drill','Speed','Wall','Practice forward body angle and leg drive.','Keep a straight line from head to heel.'],
    ['accel-10','10 m accelerations','Speed','Field / track','Short accelerations with ample recovery.','Focus on purposeful first steps and full recovery.'],
    ['accel-20','20 m accelerations','Speed','Field / track','Progressive short-distance sprint work.','Do not sprint maximally when unprepared or very fatigued.'],
    ['flying-10','Flying 10 m sprint','Speed','Field / track','Build-up followed by a short high-speed zone.','Reserve for experienced players who are fully warmed up.'],
    ['falling-start','Falling start','Speed','Field / track','Controlled forward fall into acceleration.','Recover your balance with a strong first step.'],
    ['deceleration','Deceleration drill','Speed','Field / cones','Accelerate briefly then stop under control.','Reduce speed over several stable steps.'],
    ['shuffle','Lateral shuffle','Speed','Field / cones','Controlled side-to-side movement with direction changes.','Stay balanced and avoid crossing feet at speed.'],
    ['cut-45','45-degree change of direction','Speed','Field / cones','Approach a marker and redirect at a moderate angle.','Decelerate before cutting; maintain knee alignment.'],
    ['tempo-run','Tempo runs','Conditioning','Field / track','Moderate repeated efforts with walking recovery.','Keep the pace controlled and repeatable.'],
    ['shuttle-run','Shuttle runs','Conditioning','Field / cones','Short repeated out-and-back runs.','Turn under control rather than diving into the line.'],
    ['run-walk','Run/walk intervals','Conditioning','Open space','Alternate controlled running and walking.','Choose a pace at which you maintain consistent form.'],
    ['aerobic-run','Easy aerobic run','Conditioning','Open space','Continuous comfortable aerobic running.','Keep the effort conversational.'],
    ['bike-interval','Bike intervals','Conditioning','Stationary bike','Low-impact conditioning intervals.','Use resistance that permits smooth pedaling.'],
    ['hip-mobility','Hip mobility flow','Mobility','Mat','Gentle mobility for the hips.','Explore a comfortable range without forcing positions.'],
    ['ankle-mobility','Ankle mobility flow','Mobility','Wall','Controlled ankle range-of-motion practice.','Keep the heel grounded as appropriate.'],
    ['thoracic-rotation','Thoracic rotation','Mobility','Mat','Gentle upper-back rotational mobility.','Rotate within a comfortable range.'],
    ['walk-recovery','Recovery walk','Mobility','Open space','Comfortable walking as an optional recovery activity.','Keep effort easy and restorative.'],
    ['breathing','Relaxed breathing','Mobility','Mat','Unhurried breathing while resting.','Avoid breath holding or forcing deep breaths.'],
    ['skip-march','A-skip / marching drill','Speed','Field','Low-intensity running coordination drill.','Coordinate arms and legs with a relaxed rhythm.'],
    ['cooldown','Easy cooldown','Mobility','Open space','Gentle movement after a training session.','Gradually reduce intensity.']
  ];
  const exercises = raw.map(([id,name,category,equipment,description,cue])=>({id,name,category,equipment,description,cue}));
  const blocks = {
    strength: {
      name:'Foundation strength',category:'Gym',icon:'dumbbell',duration:55,intensity:'Moderate',accent:'green',summary:'Build repeatable lower-body and core strength for soccer.',
      why:'Strong legs and hips support running, contact, deceleration, and repeatable movement.',
      drills:[['dynamic-warmup','1','6 min'],['goblet-squat','3','6–8 reps'],['rdl','3','8 reps'],['split-squat','2','8 / side'],['calf-raise','2','12 reps'],['dead-bug','2','8 / side']]
    },
    power: {
      name:'Power & stability',category:'Gym',icon:'zap',duration:40,intensity:'Moderate',accent:'amber',summary:'Short, quality-focused power work and controlled strength.',
      why:'Develop explosive movement without turning the session into a high-fatigue workout.',
      drills:[['dynamic-warmup','1','6 min'],['squat-jump','3','3 reps'],['step-up','2','6 / side'],['hip-thrust','2','8 reps'],['pallof','2','10 / side'],['side-plank','2','25 sec / side']]
    },
    speed: {
      name:'Acceleration & speed',category:'Field',icon:'wind',duration:40,intensity:'High quality',accent:'blue',summary:'Develop first-step mechanics, acceleration, and stopping control.',
      why:'Acceleration and deceleration matter for closing space and creating separation.',
      drills:[['dynamic-warmup','1','8 min'],['wall-drive','2','6 / leg'],['falling-start','3','5 m'],['accel-10','4','10 m; full rest'],['deceleration','3','10 m'],['cooldown','1','5 min']]
    },
    conditioning: {
      name:'Soccer conditioning',category:'Field',icon:'activity',duration:35,intensity:'Controlled',accent:'blue',summary:'Build repeatable aerobic work without relying on maximal intervals.',
      why:'Aerobic fitness supports repeated efforts and recovery between intense actions.',
      drills:[['dynamic-warmup','1','6 min'],['run-walk','6','2 min run / 1 min walk'],['shuttle-run','3','4 × 15 m easy/moderate'],['cooldown','1','5 min']]
    },
    primer: {
      name:'Pre-match primer',category:'Recovery',icon:'sun',duration:20,intensity:'Low',accent:'purple',summary:'Keep the body moving with light drills before match day.',
      why:'A brief low-fatigue session can preserve routine without creating extra soreness.',
      drills:[['walk-recovery','1','5 min'],['hip-mobility','1','3 min'],['skip-march','2','20 m easy'],['band-walk','2','8 / side'],['ankle-mobility','1','3 min']]
    },
    recovery: {
      name:'Recovery & mobility',category:'Recovery',icon:'heart',duration:20,intensity:'Easy',accent:'purple',summary:'An optional gentle session or complete rest if needed.',
      why:'Recovery is part of your program, not a missed workout.',
      drills:[['walk-recovery','1','10 min optional'],['hip-mobility','1','3 min'],['ankle-mobility','1','3 min'],['breathing','1','3 min']]
    },
    match: {
      name:'Match day',category:'Match',icon:'trophy',duration:90,intensity:'Competition',accent:'orange',summary:'The most important performance session of your week.',
      why:'Treat the match as a significant workload when arranging additional training.',
      drills:[['dynamic-warmup','1','As directed by your coach'],['cooldown','1','Optional easy cooldown']]
    }
  };
  window.SOCCER_DATA = Object.freeze({exercises, blocks});
})();