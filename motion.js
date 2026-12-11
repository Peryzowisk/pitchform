/* PitchForm exercise motion illustrations. Offline, original schematic animations.
   They depict movement intent, not coaching-quality biomechanical demonstrations. */
(function () {
  'use strict';
  // Each exercise has its own short, plain-language movement sequence.
  const entries = {
    'goblet-squat':['squat','Hold the weight at chest height.','Bend hips and knees into a squat.','Stand tall without rushing.'],
    'back-squat':['squat','Position the bar securely on your upper back.','Lower under control with feet planted.','Drive up while keeping the trunk braced.'],
    'front-squat':['squat','Set the bar across the front shoulders.','Sit down between your hips.','Rise while maintaining an upright trunk.'],
    'trap-bar-deadlift':['deadlift','Stand centered inside the trap bar.','Bend knees and hips to grip the handles.','Push through the floor to stand tall.'],
    'rdl':['hinge','Hold weights close to your thighs.','Push hips back with softly bent knees.','Stand by bringing hips forward.'],
    'split-squat':['lunge','Set a long, balanced split stance.','Lower vertically with control.','Push through the front foot to rise.'],
    'reverse-lunge':['lunge','Start tall with feet under your hips.','Step one foot back and lower.','Push through the lead foot to return.'],
    'step-up':['step','Place one whole foot on a stable box.','Drive up using the elevated leg.','Lower slowly without dropping.'],
    'hip-thrust':['bridge','Support upper back against a stable bench.','Extend hips until torso is level.','Lower slowly without arching the back.'],
    'glute-bridge':['bridge','Lie on your back with knees bent.','Squeeze glutes to raise your hips.','Lower to the mat with control.'],
    'hamstring-curl':['curl','Set up with knees aligned to the machine.','Bend your knees against resistance.','Return slowly without swinging.'],
    'calf-raise':['calf','Stand tall with weight evenly distributed.','Rise onto the balls of your feet.','Lower heels with control.'],
    'seated-calf':['seatedcalf','Sit with knees bent and feet supported.','Raise heels without bouncing.','Lower heels slowly.'],
    'push-up':['pushup','Set a straight line from shoulders to feet.','Lower chest by bending elbows.','Press back up without sagging.'],
    'db-bench':['bench','Lie steady on the bench holding dumbbells.','Lower elbows within a stable range.','Press weights up with control.'],
    'db-row':['row','Support your torso and hinge at the hips.','Pull elbow back close to your side.','Lower the dumbbell without twisting.'],
    'lat-pulldown':['pulldown','Sit upright and grip the bar.','Pull toward your upper chest.','Let arms extend without swinging.'],
    'pallof':['press','Stand side-on to a cable or band.','Press your hands straight forward.','Resist turning as you bring hands back.'],
    'plank':['plank','Place elbows below your shoulders.','Maintain a straight trunk while breathing.','Stop before your position collapses.'],
    'side-plank':['sideplank','Support yourself on one forearm and side foot.','Lift hips into a straight body line.','Lower slowly and change sides.'],
    'dead-bug':['deadbug','Lie on your back and brace comfortably.','Extend one arm and the opposite leg.','Return and alternate without arching.'],
    'bird-dog':['birddog','Begin on your hands and knees.','Reach one arm and opposite leg long.','Return without rotating the hips.'],
    'adductor-squeeze':['squeeze','Place a soft ball or cushion between knees.','Gently press inward without pain.','Release the pressure gradually.'],
    'band-walk':['shuffle','Place the band securely above knees or ankles.','Take a controlled sideways step.','Follow with the other foot; keep tension.'],
    'box-jump':['boxjump','Face a low, secure box with space around you.','Jump onto the box and land quietly.','Stand stable, then step down.'],
    'squat-jump':['jump','Start from a comfortable shallow squat.','Drive upward into a vertical jump.','Land softly with knee control.'],
    'pogo':['pogo','Stand tall with ankles ready.','Make small ankle-driven hops.','Keep contacts light and controlled.'],
    'lateral-bound':['bound','Balance on one foot in an athletic stance.','Jump sideways onto the other foot.','Stabilize your landing before repeating.'],
    'broad-jump':['broad','Stand with clear space ahead.','Swing arms and jump forward.','Land with bent knees and balance.'],
    'medball-throw':['throw','Hold a medicine ball at chest level.','Drive hands forward to release safely.','Finish balanced in an open area.'],
    'dynamic-warmup':['run','Begin with easy jogging and marching.','Add skips and controlled mobility.','Build effort gradually before speed work.'],
    'wall-drive':['wall','Lean forward with hands on a wall.','Drive one knee forward under your hip.','Switch legs without losing alignment.'],
    'accel-10':['sprint','Set a forward-leaning start position.','Accelerate smoothly for 10 meters.','Slow down beyond the finish line.'],
    'accel-20':['sprint','Warm up thoroughly and set your start.','Accelerate over 20 meters.','Decelerate gradually and recover fully.'],
    'flying-10':['sprint','Build speed before the marked zone.','Run quickly through the flying 10 meters.','Ease off safely after the zone.'],
    'falling-start':['fall','Lean gently forward from a tall stance.','Catch your balance with the first step.','Accelerate without overstriding.'],
    'deceleration':['stop','Approach at a controlled run.','Shorten steps and lower your center.','Come to a balanced stop.'],
    'shuffle':['shuffle','Set a low, balanced athletic stance.','Push sideways without crossing feet.','Plant and change direction under control.'],
    'cut-45':['cut','Approach a marker at controlled speed.','Brake and plant the outside foot.','Redirect approximately 45 degrees.'],
    'tempo-run':['run','Start at a repeatable moderate pace.','Run the planned distance or duration.','Walk to recover before repeating.'],
    'shuttle-run':['shuttle','Run toward the marked turnaround line.','Slow down and turn under control.','Run back without diving into the turn.'],
    'run-walk':['run','Start with an easy run.','Alternate running with walking periods.','Maintain relaxed, consistent form.'],
    'aerobic-run':['run','Begin at a conversational pace.','Keep breathing and stride comfortable.','Gradually slow down to finish.'],
    'bike-interval':['bike','Set your bike and choose manageable resistance.','Pedal smoothly during the work phase.','Reduce effort for the recovery phase.'],
    'hip-mobility':['hip','Enter a comfortable half-kneeling stance.','Shift the hips gently within your range.','Return and switch sides.'],
    'ankle-mobility':['ankle','Face a wall with one foot planted.','Move the knee forward over the foot.','Return while keeping the heel grounded.'],
    'thoracic-rotation':['rotation','Start in a supported kneeling position.','Rotate through the upper back gently.','Return and repeat on the other side.'],
    'walk-recovery':['walk','Begin with a relaxed walk.','Maintain an easy, restorative pace.','Finish when comfortable.'],
    'breathing':['breathe','Rest comfortably and relax your shoulders.','Breathe in without forcing the breath.','Exhale gently and repeat.'],
    'skip-march':['march','Stand tall and coordinate opposite limbs.','Lift one knee while driving opposite arm.','Alternate sides in a relaxed rhythm.'],
    'cooldown':['walk','Reduce your speed gradually.','Continue with easy walking or gentle movement.','Finish as your breathing settles.']
  };

  // Side-view figure, points in an SVG viewport (360 × 210).
  const stand = {
    head:[150,37], neck:[150,59], shoulder:[150,70], hip:[150,112],
    elbow:[168,87], hand:[173,106], elbow2:[135,87], hand2:[136,106],
    knee:[167,144], foot:[175,174], knee2:[135,143], foot2:[129,174]
  };
  const pose = (overrides) => Object.assign({}, stand, overrides);
  const poses = {
    squat:[stand,pose({head:[147,52],neck:[149,73],shoulder:[148,84],hip:[139,133],elbow:[169,94],hand:[170,107],elbow2:[130,95],hand2:[137,108],knee:[177,145],foot:[175,174],knee2:[110,143],foot2:[128,174]})],
    hinge:[stand,pose({head:[203,66],neck:[188,78],shoulder:[178,83],hip:[138,112],elbow:[201,108],hand:[206,137],elbow2:[175,111],hand2:[178,140],knee:[163,143],foot:[172,174],knee2:[126,145],foot2:[130,174]})],
    deadlift:[pose({head:[202,70],neck:[184,84],shoulder:[178,91],hip:[139,123],elbow:[187,118],hand:[189,148],elbow2:[157,118],hand2:[161,148],knee:[169,140],foot:[172,174],knee2:[131,144],foot2:[129,174]}),stand],
    lunge:[stand,pose({hip:[146,120],knee:[176,137],foot:[178,174],knee2:[111,151],foot2:[95,174],elbow:[169,89],hand:[177,110],elbow2:[132,94],hand2:[125,112]})],
    step:[stand,pose({head:[165,32],neck:[166,55],shoulder:[165,65],hip:[159,102],knee:[190,133],foot:[211,140],knee2:[146,140],foot2:[139,174]})],
    bridge:[pose({head:[84,127],neck:[99,132],shoulder:[116,135],hip:[170,155],elbow:[119,151],hand:[139,164],elbow2:[125,148],hand2:[145,163],knee:[213,139],foot:[247,174],knee2:[217,142],foot2:[245,174]}),pose({head:[84,127],neck:[99,126],shoulder:[116,120],hip:[171,117],elbow:[120,148],hand:[140,164],elbow2:[125,146],hand2:[145,163],knee:[213,139],foot:[247,174],knee2:[216,143],foot2:[245,174]})],
    curl:[pose({head:[85,106],neck:[98,114],shoulder:[116,120],hip:[166,124],elbow:[133,144],hand:[146,153],elbow2:[119,141],hand2:[130,151],knee:[210,129],foot:[253,131],knee2:[208,133],foot2:[250,137]}),pose({head:[85,106],neck:[98,114],shoulder:[116,120],hip:[166,124],elbow:[133,144],hand:[146,153],elbow2:[119,141],hand2:[130,151],knee:[218,136],foot:[226,166],knee2:[218,138],foot2:[230,165]})],
    calf:[stand,pose({head:[150,24],neck:[150,47],shoulder:[150,58],hip:[150,100],elbow:[168,75],hand:[173,94],elbow2:[135,75],hand2:[136,94],knee:[167,132],foot:[175,164],knee2:[135,131],foot2:[129,164]})],
    seatedcalf:[pose({head:[145,54],neck:[145,77],shoulder:[145,88],hip:[145,124],elbow:[163,109],hand:[171,126],elbow2:[130,106],hand2:[129,125],knee:[184,129],foot:[197,170],knee2:[169,132],foot2:[177,170]}),pose({head:[145,54],neck:[145,77],shoulder:[145,88],hip:[145,124],elbow:[163,109],hand:[171,126],elbow2:[130,106],hand2:[129,125],knee:[184,129],foot:[197,160],knee2:[169,132],foot2:[177,160]})],
    pushup:[pose({head:[228,114],neck:[211,124],shoulder:[196,133],hip:[145,140],elbow:[192,154],hand:[185,174],elbow2:[198,154],hand2:[204,174],knee:[109,156],foot:[82,174],knee2:[106,153],foot2:[88,174]}),pose({head:[225,141],neck:[212,152],shoulder:[197,159],hip:[147,160],elbow:[202,170],hand:[185,174],elbow2:[207,168],hand2:[204,174],knee:[108,167],foot:[82,174],knee2:[109,167],foot2:[88,174]})],
    bench:[pose({head:[86,119],neck:[102,120],shoulder:[118,122],hip:[174,124],elbow:[124,89],hand:[122,62],elbow2:[154,89],hand2:[156,62],knee:[215,131],foot:[236,175],knee2:[219,132],foot2:[242,175]}),pose({head:[86,119],neck:[102,120],shoulder:[118,122],hip:[174,124],elbow:[131,111],hand:[138,87],elbow2:[172,111],hand2:[168,87],knee:[215,131],foot:[236,175],knee2:[219,132],foot2:[242,175]})],
    row:[pose({head:[193,67],neck:[178,79],shoulder:[166,89],hip:[140,113],elbow:[182,110],hand:[193,139],elbow2:[155,114],hand2:[165,146]}),pose({head:[193,67],neck:[178,79],shoulder:[166,89],hip:[140,113],elbow:[174,112],hand:[158,110],elbow2:[155,114],hand2:[165,146]})],
    pulldown:[pose({head:[150,75],neck:[150,95],shoulder:[150,104],hip:[150,142],elbow:[179,70],hand:[180,30],elbow2:[121,70],hand2:[120,30],knee:[183,150],foot:[193,174],knee2:[126,151],foot2:[124,174]}),pose({head:[150,75],neck:[150,95],shoulder:[150,104],hip:[150,142],elbow:[177,102],hand:[166,96],elbow2:[124,102],hand2:[137,96],knee:[183,150],foot:[193,174],knee2:[126,151],foot2:[124,174]})],
    press:[pose({elbow:[170,91],hand:[161,95],elbow2:[132,91],hand2:[161,95]}),pose({elbow:[172,88],hand:[220,90],elbow2:[139,91],hand2:[217,91]})],
    plank:[pose({head:[219,114],neck:[206,125],shoulder:[193,135],hip:[146,143],elbow:[187,160],hand:[177,174],elbow2:[199,157],hand2:[190,174],knee:[106,158],foot:[76,174],knee2:[108,157],foot2:[84,174]}),pose({head:[219,116],neck:[206,127],shoulder:[193,137],hip:[146,146],elbow:[187,160],hand:[177,174],elbow2:[199,157],hand2:[190,174],knee:[106,158],foot:[76,174],knee2:[108,157],foot2:[84,174]})],
    sideplank:[pose({head:[223,116],neck:[207,127],shoulder:[191,139],hip:[145,144],elbow:[180,157],hand:[175,174],elbow2:[200,128],hand2:[210,104],knee:[100,160],foot:[77,174],knee2:[106,158],foot2:[84,174]}),pose({head:[223,107],neck:[207,117],shoulder:[191,125],hip:[146,125],elbow:[180,151],hand:[175,174],elbow2:[200,115],hand2:[210,92],knee:[100,152],foot:[77,174],knee2:[106,149],foot2:[84,174]})],
    deadbug:[pose({head:[82,140],neck:[99,140],shoulder:[117,137],hip:[164,139],elbow:[123,102],hand:[119,66],elbow2:[127,115],hand2:[150,94],knee:[189,103],foot:[218,102],knee2:[191,111],foot2:[220,117]}),pose({head:[82,140],neck:[99,140],shoulder:[117,137],hip:[164,139],elbow:[117,109],hand:[93,84],elbow2:[129,115],hand2:[154,92],knee:[194,125],foot:[251,146],knee2:[191,111],foot2:[220,117]})],
    birddog:[pose({head:[230,109],neck:[217,118],shoulder:[202,125],hip:[151,122],elbow:[207,147],hand:[211,174],elbow2:[187,145],hand2:[185,174],knee:[142,153],foot:[151,174],knee2:[126,153],foot2:[132,174]}),pose({head:[231,107],neck:[217,116],shoulder:[202,121],hip:[151,120],elbow:[236,119],hand:[266,110],elbow2:[187,145],hand2:[185,174],knee:[117,135],foot:[72,126],knee2:[126,153],foot2:[132,174]})],
    squeeze:[pose({head:[150,60],neck:[150,79],shoulder:[150,89],hip:[150,130],elbow:[172,116],hand:[181,141],elbow2:[126,117],hand2:[120,142],knee:[184,136],foot:[196,172],knee2:[117,137],foot2:[104,172]}),pose({head:[150,60],neck:[150,79],shoulder:[150,89],hip:[150,130],elbow:[172,116],hand:[181,141],elbow2:[126,117],hand2:[120,142],knee:[173,138],foot:[196,172],knee2:[128,138],foot2:[104,172]})],
    jump:[stand,pose({head:[151,10],neck:[151,32],shoulder:[151,43],hip:[151,85],elbow:[176,58],hand:[193,42],elbow2:[129,58],hand2:[111,42],knee:[169,115],foot:[179,140],knee2:[132,115],foot2:[122,140]})],
    pogo:[stand,pose({head:[150,18],neck:[150,40],shoulder:[150,51],hip:[150,93],elbow:[168,68],hand:[173,87],elbow2:[135,68],hand2:[136,87],knee:[167,125],foot:[175,155],knee2:[135,124],foot2:[129,155]})],
    bound:[pose({head:[144,44],neck:[144,66],shoulder:[144,76],hip:[144,118],elbow:[160,93],hand:[184,99],elbow2:[125,94],hand2:[106,86],knee:[170,143],foot:[172,174],knee2:[126,142],foot2:[116,160]}),pose({head:[185,33],neck:[185,55],shoulder:[185,65],hip:[185,105],elbow:[208,80],hand:[224,65],elbow2:[165,86],hand2:[150,93],knee:[207,138],foot:[217,164],knee2:[165,134],foot2:[144,158]})],
    broad:[stand,pose({head:[218,43],neck:[203,65],shoulder:[190,75],hip:[167,107],elbow:[210,87],hand:[233,79],elbow2:[180,90],hand2:[168,81],knee:[204,125],foot:[230,143],knee2:[155,128],foot2:[135,153]})],
    throw:[pose({elbow:[170,90],hand:[155,90],elbow2:[131,92],hand2:[158,95]}),pose({elbow:[188,85],hand:[235,76],elbow2:[168,96],hand2:[202,89]})],
    run:[pose({elbow:[170,86],hand:[193,92],elbow2:[132,93],hand2:[119,113],knee:[186,132],foot:[197,162],knee2:[126,139],foot2:[99,174]}),pose({elbow:[176,88],hand:[165,116],elbow2:[133,86],hand2:[111,86],knee:[172,139],foot:[149,174],knee2:[131,116],foot2:[116,146]})],
    sprint:[pose({head:[184,42],neck:[170,61],shoulder:[158,75],hip:[139,115],elbow:[176,95],hand:[166,122],elbow2:[138,91],hand2:[110,81],knee:[171,136],foot:[191,166],knee2:[124,133],foot2:[91,166]}),pose({head:[199,47],neck:[184,66],shoulder:[171,78],hip:[145,112],elbow:[193,92],hand:[222,85],elbow2:[147,97],hand2:[140,119],knee:[183,122],foot:[216,131],knee2:[127,135],foot2:[108,167]})],
    wall:[pose({head:[170,40],neck:[159,60],shoulder:[152,73],hip:[134,113],elbow:[178,85],hand:[225,90],elbow2:[171,99],hand2:[225,105],knee:[174,131],foot:[166,166],knee2:[120,143],foot2:[116,174]}),pose({head:[170,40],neck:[159,60],shoulder:[152,73],hip:[134,113],elbow:[178,85],hand:[225,90],elbow2:[171,99],hand2:[225,105],knee:[172,107],foot:[193,111],knee2:[120,143],foot2:[116,174]})],
    fall:[stand,pose({head:[197,45],neck:[183,63],shoulder:[172,76],hip:[145,111],elbow:[186,90],hand:[190,116],elbow2:[151,93],hand2:[133,80],knee:[177,130],foot:[187,161],knee2:[121,145],foot2:[109,174]})],
    stop:[pose({head:[184,42],neck:[170,61],shoulder:[158,75],hip:[139,115],elbow:[176,95],hand:[166,122],elbow2:[138,91],hand2:[110,81],knee:[171,136],foot:[191,166],knee2:[124,133],foot2:[91,166]}),pose({head:[143,54],neck:[147,75],shoulder:[151,87],hip:[161,125],elbow:[173,100],hand:[186,120],elbow2:[137,103],hand2:[125,112],knee:[181,143],foot:[193,174],knee2:[133,145],foot2:[115,174]})],
    shuffle:[pose({head:[150,55],neck:[150,76],shoulder:[150,87],hip:[146,129],elbow:[164,96],hand:[173,110],elbow2:[134,101],hand2:[124,115],knee:[170,148],foot:[188,174],knee2:[124,149],foot2:[111,174]}),pose({head:[189,55],neck:[189,76],shoulder:[189,87],hip:[185,129],elbow:[203,97],hand:[212,111],elbow2:[172,101],hand2:[163,115],knee:[209,148],foot:[228,174],knee2:[165,149],foot2:[152,174]})],
    cut:[pose({head:[184,42],neck:[170,61],shoulder:[158,75],hip:[139,115],elbow:[176,95],hand:[166,122],elbow2:[138,91],hand2:[110,81],knee:[171,136],foot:[191,166],knee2:[124,133],foot2:[91,166]}),pose({head:[180,38],neck:[170,57],shoulder:[160,73],hip:[153,113],elbow:[182,88],hand:[191,108],elbow2:[136,89],hand2:[124,70],knee:[183,135],foot:[165,174],knee2:[134,143],foot2:[110,174]})],
    shuttle:[pose({elbow:[170,86],hand:[193,92],elbow2:[132,93],hand2:[119,113],knee:[186,132],foot:[197,162],knee2:[126,139],foot2:[99,174]}),pose({head:[158,56],neck:[159,76],shoulder:[160,87],hip:[161,124],elbow:[181,99],hand:[196,109],elbow2:[141,98],hand2:[126,110],knee:[190,145],foot:[198,174],knee2:[143,144],foot2:[125,174]})],
    bike:[pose({head:[146,46],neck:[146,65],shoulder:[146,78],hip:[147,115],elbow:[169,93],hand:[207,101],elbow2:[127,97],hand2:[203,104],knee:[193,125],foot:[214,148],knee2:[168,140],foot2:[151,160]}),pose({head:[146,46],neck:[146,65],shoulder:[146,78],hip:[147,115],elbow:[169,93],hand:[207,101],elbow2:[127,97],hand2:[203,104],knee:[179,138],foot:[155,159],knee2:[189,118],foot2:[212,148]})],
    hip:[pose({hip:[146,120],knee:[176,137],foot:[178,174],knee2:[111,151],foot2:[95,174],elbow:[169,89],hand:[177,110],elbow2:[132,94],hand2:[125,112]}),pose({head:[152,57],neck:[152,79],shoulder:[152,89],hip:[164,124],elbow:[176,102],hand:[185,119],elbow2:[139,103],hand2:[127,121],knee:[181,138],foot:[180,174],knee2:[118,148],foot2:[95,174]})],
    ankle:[stand,pose({head:[155,57],neck:[155,78],shoulder:[156,88],hip:[146,121],elbow:[181,100],hand:[212,104],elbow2:[144,110],hand2:[213,118],knee:[192,142],foot:[175,174],knee2:[131,149],foot2:[128,174]})],
    rotation:[pose({head:[224,101],neck:[211,110],shoulder:[195,119],hip:[153,118],elbow:[200,146],hand:[203,174],elbow2:[181,140],hand2:[183,171],knee:[144,146],foot:[151,174],knee2:[130,147],foot2:[126,174]}),pose({head:[223,89],neck:[211,102],shoulder:[195,115],hip:[153,118],elbow:[211,90],hand:[231,62],elbow2:[181,140],hand2:[183,171],knee:[144,146],foot:[151,174],knee2:[130,147],foot2:[126,174]})],
    walk:[pose({elbow:[170,86],hand:[193,92],elbow2:[132,93],hand2:[119,113],knee:[186,132],foot:[197,162],knee2:[126,139],foot2:[99,174]}),pose({head:[153,36],neck:[153,58],shoulder:[153,70],hip:[151,113],elbow:[172,87],hand:[178,102],elbow2:[136,90],hand2:[126,105],knee:[161,138],foot:[182,174],knee2:[137,142],foot2:[122,174]})],
    breathe:[pose({head:[85,139],neck:[99,139],shoulder:[115,135],hip:[163,140],elbow:[128,143],hand:[157,146],elbow2:[123,149],hand2:[151,152],knee:[207,143],foot:[246,174],knee2:[202,144],foot2:[238,174]}),pose({head:[85,139],neck:[99,139],shoulder:[115,132],hip:[163,140],elbow:[128,141],hand:[157,146],elbow2:[123,147],hand2:[151,152],knee:[207,143],foot:[246,174],knee2:[202,144],foot2:[238,174]})],
    march:[stand,pose({head:[151,37],neck:[151,59],shoulder:[151,70],hip:[151,112],elbow:[166,83],hand:[183,73],elbow2:[135,86],hand2:[124,113],knee:[183,111],foot:[205,126],knee2:[135,143],foot2:[129,174]})]
  };
  // Alias specialized presentation variants to their movement family.
  poses.boxjump = poses.jump;
  const decor = {
    squat:'weight',deadlift:'bar',hinge:'weight',lunge:'',step:'box',bridge:'mat',curl:'mat',calf:'',seatedcalf:'bench',
    pushup:'',bench:'bench',row:'weight',pulldown:'cable',press:'band',plank:'mat',sideplank:'mat',deadbug:'mat',
    birddog:'mat',squeeze:'ball',jump:'',boxjump:'box',pogo:'',bound:'arrow',broad:'arrow',throw:'ball',run:'arrow',
    sprint:'cones',wall:'wall',fall:'arrow',stop:'cones',shuffle:'cones',cut:'cones',shuttle:'cones',bike:'bike',
    hip:'mat',ankle:'wall',rotation:'mat',walk:'',breathe:'mat',march:''
  };
  const drawProps = (kind) => {
    if(kind==='box')return '<rect x="191" y="142" width="73" height="33" rx="5" fill="#b3c7b6" stroke="#819b84" stroke-width="2"/>';
    if(kind==='bench')return '<rect x="100" y="143" width="116" height="8" rx="4" fill="#9cb7a7"/><path d="M118 151v23M200 151v23" stroke="#748c80" stroke-width="5"/>';
    if(kind==='wall')return '<path d="M238 23v151" stroke="#819d8e" stroke-width="7" stroke-linecap="round"/><path d="M243 32h12m-12 27h12m-12 27h12m-12 27h12" stroke="#bccfc0" stroke-width="3"/>';
    if(kind==='cones')return '<path d="M265 174l9-26 9 26Z" fill="#f0a862"/><path d="M272 158h5" stroke="white" stroke-width="4"/>';
    if(kind==='bike')return '<g stroke="#668b75" stroke-width="3" fill="none"><circle cx="134" cy="167" r="26"/><circle cx="241" cy="167" r="26"/><path d="M134 167l37-47 30 47-67 0m37-47 70 47m-94-57h32m-8 4 9-17"/></g>';
    if(kind==='cable')return '<path d="M116 28h75M191 28v40" fill="none" stroke="#8aa899" stroke-width="4"/>';
    if(kind==='band')return '<path d="M104 90h75" stroke="#d8ab59" stroke-width="4" stroke-dasharray="7 6"/>';
    if(kind==='mat')return '<rect x="60" y="174" width="225" height="7" rx="3" fill="#bad8cf"/>';
    if(kind==='ball')return '<circle cx="151" cy="152" r="12" fill="#e9b565" stroke="#c89243" stroke-width="2"/>';
    if(kind==='arrow')return '<path d="M235 91h50m-12-12 12 12-12 12" fill="none" stroke="#77ae96" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>';
    return '';
  };
  function animLine(a,b,c,d,duration,cls){
    return `<line class="${cls}" x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}">
      <animate attributeName="x1" values="${a[0]};${c[0]};${a[0]}" dur="${duration}s" repeatCount="indefinite"/>
      <animate attributeName="y1" values="${a[1]};${c[1]};${a[1]}" dur="${duration}s" repeatCount="indefinite"/>
      <animate attributeName="x2" values="${b[0]};${d[0]};${b[0]}" dur="${duration}s" repeatCount="indefinite"/>
      <animate attributeName="y2" values="${b[1]};${d[1]};${b[1]}" dur="${duration}s" repeatCount="indefinite"/>
    </line>`;
  }
  function animJoint(a,b,duration,r=4){
    return `<circle class="motion-joint" cx="${a[0]}" cy="${a[1]}" r="${r}">
      <animate attributeName="cx" values="${a[0]};${b[0]};${a[0]}" dur="${duration}s" repeatCount="indefinite"/>
      <animate attributeName="cy" values="${a[1]};${b[1]};${a[1]}" dur="${duration}s" repeatCount="indefinite"/>
    </circle>`;
  }
  function skeleton(a,b,duration){
    const segs=[['neck','shoulder'],['shoulder','hip'],['shoulder','elbow'],['elbow','hand'],['shoulder','elbow2'],['elbow2','hand2'],['hip','knee'],['knee','foot'],['hip','knee2'],['knee2','foot2']];
    let out=segs.map(([j,k])=>animLine(a[j],a[k],b[j],b[k],duration,j==='shoulder'&&k==='hip'?'motion-trunk':'motion-limb')).join('');
    out+=animJoint(a.head,b.head,duration,12);
    out+=['shoulder','hip','elbow','elbow2','knee','knee2'].map(j=>animJoint(a[j],b[j],duration)).join('');
    return out;
  }
  function preview(ex) {
    const spec=entries[ex.id];
    if(!spec)return '<p>Animation unavailable for this activity.</p>';
    const [type,start,move,reset]=spec;
    const pair=poses[type]||poses.walk;const duration=type==='sprint'||type==='jump'||type==='pogo'||type==='boxjump'?2.1:3.2;
    const svg=`<svg class="motion-stage" viewBox="0 0 360 210" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false">
      <defs><linearGradient id="motion-back" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#eef7ec"/><stop offset="1" stop-color="#e5f3f0"/></linearGradient></defs>
      <rect width="360" height="210" rx="15" fill="url(#motion-back)"/>
      <path d="M36 175h290" stroke="#8ea99c" stroke-width="2" stroke-linecap="round"/>
      ${drawProps(decor[type])}
      ${skeleton(pair[0],pair[1],duration)}
      <text x="15" y="22" class="motion-svg-label">SCHEMATIC LOOP</text>
      <text x="345" y="195" class="motion-svg-label" text-anchor="end">${ex.category.toUpperCase()}</text>
    </svg>`;
    return `<section class="motion-demo" data-motion="${ex.id}" aria-label="Animated illustration of ${escapeHtml(ex.name)}">
      <div class="motion-art">${svg}</div>
      <div class="motion-controls"><span class="motion-length">${duration}s illustrative loop</span><div><button type="button" class="motion-btn" data-action="motion-toggle" aria-label="Pause demonstration">Pause</button><button type="button" class="motion-btn" data-action="motion-replay" aria-label="Replay demonstration">Replay ↻</button></div></div>
      <ol class="motion-steps"><li><b>1 · Set up</b><span>${escapeHtml(start)}</span></li><li><b>2 · Move</b><span>${escapeHtml(move)}</span></li><li><b>3 · Return</b><span>${escapeHtml(reset)}</span></li></ol>
      <p class="motion-disclaimer">Simplified motion guide, not a complete technique demonstration. Follow the exercise's coaching cues and use appropriate supervision.</p>
    </section>`;
  }
  function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
  function setPlayback(container,playing){
    const svg=container?.querySelector('svg.motion-stage');if(!svg)return;
    if(playing)svg.unpauseAnimations?.();else svg.pauseAnimations?.();
    const button=container.querySelector('[data-action="motion-toggle"]');
    if(button){button.textContent=playing?'Pause':'Play';button.setAttribute('aria-label',`${playing?'Pause':'Play'} demonstration`);button.setAttribute('aria-pressed',String(!playing));}
  }
  function toggle(container){const svg=container?.querySelector('svg.motion-stage');if(!svg)return;setPlayback(container,!!svg.animationsPaused?.());}
  function replay(container){const svg=container?.querySelector('svg.motion-stage');if(!svg)return;svg.setCurrentTime?.(0);setPlayback(container,true);}
  function respectReducedMotion(root){
    if(!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)return;
    root?.querySelectorAll('.motion-demo').forEach(el=>setPlayback(el,false));
  }
  window.PitchFormMotion={preview,toggle,replay,respectReducedMotion,has:(id)=>Object.hasOwn(entries,id),count:Object.keys(entries).length};
})();