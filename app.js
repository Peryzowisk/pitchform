/* PitchForm. A static, privacy-first prototype. No remote requests or accounts. */
(() => {
  'use strict';
  const { exercises, blocks } = window.SOCCER_DATA;
  const exerciseById = Object.fromEntries(exercises.map(ex => [ex.id, ex]));
  const KEY = 'pitchform-player-v1';
  const DAYS = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
  const SHORT = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
  const DATE_OPTS = { month:'short',day:'numeric' };
  const DEFAULT_PROFILE = { name:'Player',position:'Midfielder',level:'Intermediate',goal:'Balanced performance',equipment:'Full gym',matchDay:6,gymDays:2,fieldDays:1,units:'kg',setup:false };
  const makeDefault = () => ({version:1,profile:{...DEFAULT_PROFILE},logs:{},readiness:{},overrides:{},tests:[]});
  const safe = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const clamp = (x,min,max) => Math.min(max,Math.max(min,x));
  const validNumber = (v,min,max,fallback=0) => { const n=Number(v);return Number.isFinite(n)?clamp(n,min,max):fallback; };
  const dateString = d => `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
  const parseDate = s => { const [y,m,d] = String(s).split('-').map(Number);return new Date(y,m-1,d,12,0,0); };
  const addDays = (d,n) => { const a = new Date(d); a.setDate(a.getDate()+n);return a; };
  const mondayOf = d => addDays(new Date(d.getFullYear(),d.getMonth(),d.getDate(),12),(d.getDay()+6)%7*-1);
  const formatShort = d => d.toLocaleDateString('en-US',DATE_OPTS);
  const formatLong = d => d.toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric'});
  const today = () => new Date();
  const ICONS = {
    home:'<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"/>',
    calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4M17 3v4M3 10h18"/>',
    layers:'<path d="m12 3 9 5-9 5-9-5 9-5zM3 12l9 5 9-5M3 16l9 5 9-5"/>',
    chart:'<path d="M4 20V4M4 20h16M8 15l4-4 3 2 5-7"/>',
    settings:'<circle cx="12" cy="12" r="3"/><path d="M10 2h4l.5 2.5 2 1 2.4-1 2 3.5-2 1.6v2.5l2 1.6-2 3.5-2.4-1-2 1L14 22h-4l-.5-2.5-2-1-2.4 1-2-3.5 2-1.6v-2.5l-2-1.6 2-3.5 2.4 1 2-1z"/>',
    arrow:'<path d="M5 12h14m-7-7 7 7-7 7"/>',
    chevron:'<path d="m9 18 6-6-6-6"/>',
    left:'<path d="m15 18-6-6 6-6"/>',
    search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
    x:'<path d="M18 6 6 18M6 6l12 12"/>',
    check:'<path d="m5 12 5 5L20 7"/>',
    checkcircle:'<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
    trophy:'<path d="M7 4h10v7a5 5 0 0 1-10 0zM7 6H4v3a4 4 0 0 0 4 4M17 6h3v3a4 4 0 0 1-4 4M12 16v4M8 21h8"/>',
    dumbbell:'<path d="M6 8v8M9 6v12M15 6v12M18 8v8M2 10v4M22 10v4M2 12h20"/>',
    wind:'<path d="M3 8h11a3 3 0 1 0-3-3M2 12h18a2 2 0 1 1-2 2M4 16h8a3 3 0 1 1-3 3"/>',
    activity:'<path d="M2 12h4l3-7 4 14 3-7h6"/>',
    heart:'<path d="M20 5a5 5 0 0 0-8 0 5 5 0 0 0-8 0c-3 4 1 9 8 15 7-6 11-11 8-15z"/>',
    zap:'<path d="m13 2-9 12h7l-1 8 10-12h-7z"/>',
    sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/>',
    clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
    play:'<path d="m8 5 11 7-11 7z"/>',
    download:'<path d="M12 3v12m-5-5 5 5 5-5M4 17v4h16v-4"/>',
    upload:'<path d="M12 21V9m-5 5 5-5 5 5M4 7V3h16v4"/>',
    trash:'<path d="M4 7h16M9 7V4h6v3m4 0-1 14H6L5 7m5 4v7m4-7v7"/>',
    info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6m0-10v.5"/>',
    plus:'<path d="M12 5v14M5 12h14"/>',
    shield:'<path d="M12 2 4 5v7c0 5 4 8 8 10 4-2 8-5 8-10V5z"/>',
    flag:'<path d="M5 21V4m0 1c6-4 8 3 15-1v11c-7 4-9-3-15 1"/>',
    spark:'<path d="m12 2 2.6 7.4L22 12l-7.4 2.6L12 22l-2.6-7.4L2 12l7.4-2.6z"/>'
  };
  const ico = (name,cls='') => `<svg class="ico ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name]||ICONS.info}</svg>`;
  function restore(){
    try {
      const raw = JSON.parse(localStorage.getItem(KEY));
      if (!raw || typeof raw !== 'object' || raw.version !== 1) return makeDefault();
      return sanitizeState(raw);
    } catch { return makeDefault(); }
  }
  function sanitizeState(raw) {
    const p = raw.profile && typeof raw.profile === 'object' ? raw.profile : {};
    const profile = {
      name: typeof p.name === 'string' ? p.name.slice(0,55) : 'Player',
      position: ['Goalkeeper','Defender','Midfielder','Forward','Winger','Other'].includes(p.position)?p.position:'Midfielder',
      level:['Beginner','Intermediate','Advanced'].includes(p.level)?p.level:'Intermediate',
      goal:['Balanced performance','Stronger on the ball','Faster acceleration','Improve conditioning'].includes(p.goal)?p.goal:'Balanced performance',
      equipment:['Full gym','Dumbbells + bands','Bodyweight'].includes(p.equipment)?p.equipment:'Full gym',
      matchDay:Number.isInteger(Number(p.matchDay))?clamp(Number(p.matchDay),-1,6):6,
      gymDays:clamp(Number(p.gymDays)||2,1,2),fieldDays:clamp(Number(p.fieldDays)||1,1,2),
      units:p.units==='lb'?'lb':'kg',setup:!!p.setup
    };
    const logs = raw.logs && typeof raw.logs === 'object' && !Array.isArray(raw.logs) ? raw.logs : {};
    const readiness = raw.readiness && typeof raw.readiness==='object' && !Array.isArray(raw.readiness)?raw.readiness:{};
    const overrides = raw.overrides && typeof raw.overrides==='object' && !Array.isArray(raw.overrides)?raw.overrides:{};
    const tests = Array.isArray(raw.tests) ? raw.tests.filter(t => t && typeof t==='object').slice(-1000) : [];
    return {version:1,profile,logs,readiness,overrides,tests};
  }
  let store = restore();
  let currentView = 'today';
  let weekOffset = 0;
  let libraryFilter = 'All';
  let libraryTerm = '';
  let lastFocus = null;
  let motionLastFocus = null;
  const persist = () => { try { localStorage.setItem(KEY,JSON.stringify(store));return true;} catch {notify('Browser storage is unavailable. Export a backup to avoid losing data.');return false;} };
  const page = () => document.getElementById('page-content');
  const modalRoot = () => document.getElementById('modal-root');
  let toastTimer;
  function notify(msg){const el=document.getElementById('app-alert'); el.textContent=msg;el.hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.hidden=true,4300);}
  function getDayPlan(d){
    const iso = dateString(d);
    if (store.overrides[iso] && blocks[store.overrides[iso]]) return store.overrides[iso];
    const p=store.profile;
    if(p.matchDay !== -1){
      const until = (p.matchDay-d.getDay()+7)%7;
      if(until===0)return'match';
      if(until===6)return'recovery';
      if(until===5)return'strength';
      if(until===4)return'speed';
      if(until===3)return p.fieldDays===2?'conditioning':null;
      if(until===2)return p.gymDays===2?'power':null;
      if(until===1)return'primer';
      return null;
    }
    const day=d.getDay();
    if(day===1)return'strength';
    if(day===2)return'speed';
    if(day===3)return null;
    if(day===4)return p.gymDays===2?'power':null;
    if(day===5)return p.fieldDays===2?'conditioning':null;
    if(day===6)return'primer';
    return'recovery';
  }
  const getWeekStart = (offset=weekOffset) => addDays(mondayOf(today()),offset*7);
  const weekDays = (start=getWeekStart()) => Array.from({length:7},(_,i)=>addDays(start,i));
  const dateIsToday = d => dateString(d)===dateString(today());
  const dateIsPast = d => dateString(d)<dateString(today());
  function isLogged(d){return !!store.logs[dateString(d)];}
  function isCore(type){return ['strength','power','speed','conditioning'].includes(type);}
  function getNextSession(){
    for(let i=0;i<15;i++){
      const date=addDays(today(),i);const type=getDayPlan(date);
      if(type && type!=='recovery' && !isLogged(date))return {date,type};
    }
    return {date:today(),type:'recovery'};
  }
  function getStats(){
    const pastStart = addDays(today(),-27);
    let completed=0,scheduled=0,gym=0,field=0;
    for(let i=0;i<28;i++){
      const d=addDays(pastStart,i);const iso=dateString(d);const type=getDayPlan(d);
      if(isCore(type))scheduled++;
      const log=store.logs[iso];
      if(log && isCore(log.type)){completed++; if(['strength','power'].includes(log.type))gym++;else field++;}
    }
    return {completed,scheduled,gym,field,adherence: scheduled?Math.round(100*completed/scheduled):0};
  }
  // Limited, explicit exercise substitutions. No inferred injury or training prescription.
  function drillsFor(type) {
    const p=store.profile;
    let drills=blocks[type].drills.map(([id,sets,target])=>[id,sets,target]);
    if(p.equipment==='Bodyweight' && type==='strength') {
      drills=[['dynamic-warmup','1','6 min'],['split-squat','3','8 / side'],['glute-bridge','3','10 reps'],['reverse-lunge','2','8 / side'],['calf-raise','2','12 reps'],['dead-bug','2','8 / side']];
    }
    if(type==='power' && p.equipment!=='Full gym'){
      drills=drills.map(([id,sets,target])=>[id==='hip-thrust'?'glute-bridge':id,sets,target]);
    }
    if(type==='power' && p.equipment==='Bodyweight'){
      drills=drills.map(([id,sets,target])=>[id==='step-up'?'lateral-bound':id,sets,target]);
    }
    if(p.level==='Beginner'){
      drills=drills.map(([id,sets,target])=>{
        const n=Number(sets);
        return [id, Number.isFinite(n)&&n>2&&['Strength','Power','Speed','Conditioning'].includes(exerciseById[id]?.category)?'2':sets, target];
      });
    }
    return drills;
  }
  const sessionIcon = (type) => `<span class="session-icon ${blocks[type].accent}">${ico(blocks[type].icon)}</span>`;
  const status = d => isLogged(d)?'<span class="session-done">'+ico('checkcircle')+' Logged</span>':'';
  function workoutRow(date,type,compact=false){
    const b=blocks[type];
    return `<button type="button" class="session-card ${compact?'compact-session':''}" data-action="open-session" data-date="${dateString(date)}">${sessionIcon(type)}<span class="session-text"><strong>${safe(b.name)}</strong><small>${safe(SHORT[date.getDay()])} ${safe(formatShort(date))} · ${b.duration} min · ${safe(b.category)}</small></span>${isLogged(date)?status(date):`<span class="session-chevron">${ico('chevron')}</span>`}</button>`;
  }
  function miniWeek(){return `<div class="calendar-mini">${weekDays(mondayOf(today())).map(d=>{
    const t=getDayPlan(d);return `<div class="mini-day ${dateIsToday(d)?'today':''}"><strong>${SHORT[d.getDay()]}</strong><span class="day-num">${d.getDate()}</span><span class="mini-dot ${t?blocks[t].category:''}" title="${t?safe(blocks[t].name):'Rest'}"></span></div>`;
  }).join('')}</div>`;}
  function heading(eyebrow,title,description,actions=''){return `<div class="heading-row"><div><div class="eyebrow">${safe(eyebrow)}</div><h1>${title}</h1><p>${description}</p></div>${actions?`<div class="heading-actions">${actions}</div>`:''}</div>`;}
  function renderToday(){
    const name=store.profile.name.split(' ')[0]||'Player';
    const hour=today().getHours();const greeting=hour<12?'Good morning':hour<17?'Good afternoon':'Good evening';
    const upcoming=getNextSession();const b=blocks[upcoming.type];const stats=getStats();
    const todayIso=dateString(today());const readiness=store.readiness[todayIso]||'';
    const schedule=Array.from({length:9},(_,i)=>addDays(today(),i)).map(d=>({date:d,type:getDayPlan(d)})).filter(x=>x.type&&x.type!=='recovery').slice(0,4);
    const matchDay=store.profile.matchDay;
    const daysUntilMatch=matchDay===-1?null:(matchDay-today().getDay()+7)%7;
    const nextToday=dateString(upcoming.date)===todayIso;
    const caution=readiness==='fatigued' && isCore(b===undefined?'':upcoming.type);
    const introAction=!store.profile.setup?`<button class="btn btn-outline" data-action="open-profile">${ico('settings')} Customize profile</button>`:`<button class="btn btn-outline" data-view="plan">${ico('calendar')} See full plan</button>`;
    return heading('PLAYER DASHBOARD',`${greeting}, ${safe(name)}<span style="color:#7baf60">.</span>`,'Train with purpose. Build your game, one session at a time.',introAction)+
    `<div class="grid-2"><div class="dashboard-stack">
      <section class="hero" aria-label="Next training session"><span class="hero-orbit" aria-hidden="true"></span><span class="hero-ball" aria-hidden="true"><svg viewBox="0 0 180 180" fill="none" stroke="currentColor" stroke-width="3"><circle cx="90" cy="90" r="70"/><path d="m90 50 37 25-14 44H67L53 75zm0 0V20M127 75l31-24m-45 68 20 33m-66-33-20 33M53 75 23 51"/><path d="m77 21 13 29 15-28M145 39l-18 36 33-1M149 137l-36-18 6 36M47 152l20-33-37 4M19 70l34 5-14-36"/></svg></span>
      <div class="hero-content"><div class="eyebrow">${nextToday?'TODAY’S FOCUS':'NEXT UP · '+safe(formatShort(upcoming.date)).toUpperCase()}</div><h2>${safe(b.name)}</h2><p>${safe(b.summary)}</p><div class="hero-badges"><span class="pill">${ico('clock')} ${b.duration} min</span><span class="pill">${ico('target')} ${safe(b.category)}</span><span class="pill">${ico('activity')} ${safe(b.intensity)}</span></div><button class="btn btn-accent" data-action="open-session" data-date="${dateString(upcoming.date)}">${ico('play')} ${nextToday?'View today’s workout':'View next workout'} ${ico('arrow')}</button></div></section>
      ${!store.profile.setup?`<div class="panel-note">${ico('info')}<div><h3>Your plan is using sample preferences</h3><p>Set your position, fitness level and match day to personalize it. All data stays in this browser.</p><button class="text-button" data-action="open-profile" style="margin-top:8px">Set up my profile ${ico('arrow')}</button></div></div>`:''}
      ${caution?`<div class="warning-banner">${ico('info')}<div>You reported high fatigue today. Consider replacing demanding work with recovery. <button class="text-button" data-action="switch-recovery" data-date="${todayIso}">Use recovery session</button>.</div></div>`:''}
      <div class="stat-grid"><div class="stat-card"><div class="stat-top">Sessions done ${ico('checkcircle')}</div><div class="stat-value">${stats.completed}</div><div class="stat-caption">Last 28 days</div></div><div class="stat-card"><div class="stat-top">Gym sessions ${ico('dumbbell')}</div><div class="stat-value">${stats.gym}</div><div class="stat-caption">Strength + power</div></div><div class="stat-card"><div class="stat-top">Training days ${ico('calendar')}</div><div class="stat-value">${stats.scheduled}</div><div class="stat-caption">Planned in 28 days</div></div></div>
      <section class="surface-card"><div class="card-head"><h2>Coming up</h2><button class="text-button" data-view="plan">Full schedule ${ico('arrow')}</button></div><div class="row-sessions">${schedule.map(x=>workoutRow(x.date,x.type)).join('')}</div></section>
    </div><div class="sidebar-stack">
      <section class="surface-card"><div class="card-head"><h2>This week</h2><span class="pill">${formatShort(mondayOf(today()))} – ${formatShort(addDays(mondayOf(today()),6))}</span></div>${miniWeek()}<div style="margin-top:17px" class="program-note">${matchDay===-1?'No fixed weekly match is set.':daysUntilMatch===0?'Match day today. Prioritize your game.':`Next regular match: <strong>${DAYS[matchDay]}</strong> · ${daysUntilMatch} day${daysUntilMatch===1?'':'s'} away.`}</div></section>
      <section class="surface-card"><div class="card-head"><h2>How are you feeling?</h2>${ico('heart')}</div><p class="card-subtitle">A quick training-readiness check-in for today.</p><div class="readiness-choices">${[['fresh','Fresh','sun'],['okay','Normal','activity'],['fatigued','Fatigued','heart']].map(([value,title,ic])=>`<button class="readiness-option ${readiness===value?'active':''}" data-action="readiness" data-readiness="${value}" aria-pressed="${readiness===value}">${ico(ic)}${title}</button>`).join('')}</div><p class="readiness-disclaimer">Your check-in informs training suggestions; it does not diagnose injuries or measure recovery scientifically.</p></section>
      <section class="surface-card"><div class="card-head"><h2>Player profile</h2><button class="text-button" data-action="open-profile">Edit ${ico('chevron')}</button></div><div style="display:grid;gap:15px">${[['Position',store.profile.position],['Primary goal',store.profile.goal],['Level',store.profile.level],['Equipment',store.profile.equipment]].map(([label,val])=>`<div style="display:flex;justify-content:space-between;align-items:center;gap:12px"><span class="small muted">${label}</span><strong style="font-size:12px;text-align:right">${safe(val)}</strong></div>`).join('')}</div></section>
    </div></div>`;
  }
  function renderPlan(){
    const start=getWeekStart();const days=weekDays(start);const end=days[6];
    const count=days.filter(d=>isCore(getDayPlan(d))).length;
    const completed=days.filter(d=>isLogged(d)&&isCore(store.logs[dateString(d)].type)).length;
    return heading('YOUR PROGRAM','The training plan','A match-aware weekly structure for strength, speed and conditioning.',`<button class="btn btn-outline" data-action="open-profile">${ico('settings')} Training preferences</button>`)+
    `<section class="surface-card"><div class="week-tools"><div class="week-pagination"><button class="icon-btn" data-action="week-prev" aria-label="Previous week">${ico('left')}</button><strong>${safe(formatShort(start))} – ${safe(formatShort(end))}, ${end.getFullYear()}</strong><button class="icon-btn" data-action="week-next" aria-label="Next week">${ico('chevron')}</button></div><div class="minor-actions"><span class="pill pill-green">${count} core sessions</span><span class="pill">${completed} logged</span><button class="btn btn-sm btn-soft" data-action="week-reset">This week</button></div></div>
    <div class="weekly-grid">${days.map(d=>{
      const type=getDayPlan(d); const b=type?blocks[type]:null;
      return `<div class="week-col ${dateIsToday(d)?'today':''}"><div class="week-col-head"><div class="week-col-label">${SHORT[d.getDay()]} ${dateIsToday(d)?'· Today':''}</div><div class="week-col-num">${d.getDate()}</div></div>${b?`<button class="day-workout" data-action="open-session" data-date="${dateString(d)}">${sessionIcon(type)}<strong>${safe(b.name)}</strong><span>${b.duration} min ${isLogged(d)?'· ✓ Logged':''}</span></button>`:`<div class="day-rest">Rest day<br><span style="font-size:10px">No scheduled session</span></div>`}</div>`;
    }).join('')}</div><div class="plan-legend"><span><i class="legend-dot gym"></i> Gym</span><span><i class="legend-dot field"></i> Field</span><span><i class="legend-dot recovery"></i> Mobility / recovery</span><span><i class="legend-dot match"></i> Match</span></div></section>
    <div class="grid-2" style="margin-top:22px"><section class="surface-card"><div class="card-head"><h2>Training approach</h2>${ico('target')}</div><div style="display:grid;gap:15px"><div><strong class="small">Foundation strength</strong><p class="small muted" style="margin:5px 0 0">Progress safely through controlled strength and unilateral exercises.</p></div><div><strong class="small">Quality speed</strong><p class="small muted" style="margin:5px 0 0">Fast efforts with sufficient rest. Avoid maximal speed under heavy fatigue.</p></div><div><strong class="small">Match-aware load</strong><p class="small muted" style="margin:5px 0 0">Training intensity tapers as match day approaches; the match itself adds substantial load.</p></div></div></section>
    <section class="surface-card"><div class="card-head"><h2>Preferences</h2><button class="text-button" data-action="open-profile">Adjust ${ico('chevron')}</button></div><div style="display:grid;gap:16px"><div><div class="eyebrow">REGULAR MATCH</div><strong style="display:block;margin-top:5px">${store.profile.matchDay===-1?'Not scheduled':DAYS[store.profile.matchDay]}</strong></div><div><div class="eyebrow">TRAINING TARGET</div><strong style="display:block;margin-top:5px">${store.profile.gymDays} gym + ${store.profile.fieldDays} field / week</strong></div><div><div class="eyebrow">PROGRAM</div><strong style="display:block;margin-top:5px">${safe(store.profile.goal)}</strong></div></div></section></div>
    <div class="panel-note">${ico('info')}<div><h3>Important training note</h3><p>These sample prescriptions are educational. A qualified coach should validate the program for your age, experience, health, match minutes, and existing practices. If you are injured or develop pain, stop the session and seek appropriate assessment. Match-day plans are estimates rather than a medical recovery algorithm.</p></div></div>`;
  }
  function exerciseCard(ex){
    const categoryIcon={Strength:'dumbbell',Speed:'wind',Conditioning:'activity',Mobility:'heart',Power:'zap'}[ex.category];
    return `<article class="exercise-card"><span class="exercise-icon">${ico(categoryIcon)}</span><div><span class="pill pill-${ex.category==='Speed'?'blue':ex.category==='Power'?'amber':'green'}">${safe(ex.category)}</span></div><h3>${safe(ex.name)}</h3><p>${safe(ex.description)}</p><div class="exercise-bottom"><small>${safe(ex.equipment)}</small><button class="text-button" data-action="exercise-details" data-exercise="${safe(ex.id)}">Watch demo ${ico('play')}</button></div></article>`;
  }
  function getFilteredExercises(){return exercises.filter(ex=>(libraryFilter==='All'||ex.category===libraryFilter)&&`${ex.name} ${ex.description} ${ex.equipment}`.toLowerCase().includes(libraryTerm.toLowerCase()));}
  function renderLibrary(){
    return heading('TRAIN SMARTER','Exercise library','A curated starting library for strength, power, speed, mobility and conditioning.',`<span class="pill">${exercises.length} exercises & drills</span>`)+
    `<section class="library-controls"><label class="search-field">${ico('search')}<span class="sr-only">Search exercises</span><input id="exercise-search" type="search" placeholder="Search exercises or equipment..." value="${safe(libraryTerm)}" autocomplete="off"></label><div class="filter-row">${['All','Strength','Power','Speed','Conditioning','Mobility'].map(f=>`<button class="filter ${libraryFilter===f?'active':''}" data-action="filter" data-filter="${f}" aria-pressed="${libraryFilter===f}">${f}</button>`).join('')}</div></section><div id="exercise-grid" class="exercise-grid">${getFilteredExercises().map(exerciseCard).join('')||`<div class="empty-state full-span">${ico('search')}<h3>No matches</h3><p>Try a different exercise name or category.</p></div>`}</div><div class="panel-note">${ico('shield')}<div><h3>Exercise safety</h3><p>Start with loads and intensities you can control. Exercises are not personalized medical recommendations. High-speed and high-impact drills should only be attempted when you are adequately prepared and in a safe training environment.</p></div></div>`;
  }
  function fourWeeks(){
    const currentMonday=mondayOf(today());
    return Array.from({length:4},(_,i)=>{
      const start=addDays(currentMonday,(i-3)*7);
      const total=weekDays(start).filter(d=>store.logs[dateString(d)]&&isCore(store.logs[dateString(d)].type)).length;
      return {label:`W${i+1}`,count:total,week:formatShort(start)};
    });
  }
  function renderProgress(){
    const stats=getStats(); const weeks=fourWeeks();
    const newestTests=[...store.tests].sort((a,b)=>String(b.date).localeCompare(String(a.date))).slice(0,6);
    const recent=Object.entries(store.logs).filter(([date,log])=>log&&typeof log==='object').sort((a,b)=>b[0].localeCompare(a[0])).slice(0,5);
    return heading('MEASURE THE WORK','Your progress','Track consistent effort and your own comparable performance measures.',`<button class="btn btn-primary" data-action="add-test">${ico('plus')} Add performance test</button>`)+
    `<div class="stat-grid" style="margin-bottom:22px"><div class="stat-card"><div class="stat-top">Sessions logged ${ico('checkcircle')}</div><div class="stat-value">${stats.completed}</div><div class="stat-caption">Last 28 days</div></div><div class="stat-card"><div class="stat-top">Gym workouts ${ico('dumbbell')}</div><div class="stat-value">${stats.gym}</div><div class="stat-caption">Last 28 days</div></div><div class="stat-card"><div class="stat-top">Plan completion ${ico('target')}</div><div class="stat-value">${Math.min(100,stats.adherence)}%</div><div class="stat-caption">Relative to current schedule</div></div></div>
    <div class="progress-grid"><section class="surface-card"><div class="card-head"><h2>Weekly training activity</h2><span class="pill">Last 4 weeks</span></div><div class="bar-chart">${weeks.map((w,i)=>`<div class="bar-group"><div class="bar-plot"><div class="bar-fill ${i===3?'current':''}" style="height:${Math.max(3,w.count/7*135)}px"><span class="bar-value">${w.count}</span><span class="bar-label">${safe(w.week)}</span></div></div></div>`).join('')}</div><p class="small muted" style="margin:20px 0 0">Completed core workouts each week. More is not always better; quality and recovery matter.</p></section>
    <section class="surface-card"><div class="card-head"><h2>Physical performance tests</h2><button class="text-button" data-action="add-test">Add result ${ico('plus')}</button></div>${newestTests.length?newestTests.map(t=>`<div class="test-entry">${ico('target')}<div><strong>${safe(TEST_TYPES[t.type]?.label||'Performance test')}</strong><small>${safe(t.date)}</small></div><div class="test-value">${validNumber(t.value,0,100000)} <span class="tiny muted">${safe(TEST_TYPES[t.type]?.unit||'')}</span></div></div>`).join(''):`<div class="empty-state">${ico('chart')}<h3>No tests yet</h3><p>Log a timed sprint, jump or conditioning test to establish your baseline.</p><button class="btn btn-sm btn-outline" data-action="add-test">${ico('plus')} Log baseline</button></div>`}</section>
    <section class="surface-card"><div class="card-head"><h2>Recent sessions</h2><button class="text-button" data-view="plan">Training plan ${ico('chevron')}</button></div><div class="row-sessions">${recent.length?recent.map(([date,log])=>workoutRow(parseDate(date),blocks[log.type]?log.type:'recovery',true)).join(''):`<div class="empty-state">${ico('calendar')}<h3>Your work starts here</h3><p>Sessions you complete will appear in your training history.</p></div>`}</div></section>
    <section class="surface-card"><div class="card-head"><h2>Data and privacy</h2>${ico('shield')}</div><p class="small muted">This version uses browser storage on this device only. You can export your information as JSON and restore it elsewhere. Clearing browser data may permanently erase unsaved training history.</p><div class="minor-actions"><button class="btn btn-outline btn-sm" data-action="export">${ico('download')} Export backup</button><button class="btn btn-outline btn-sm" data-action="import">${ico('upload')} Import backup</button></div></section></div>`;
  }
  const TEST_TYPES = {
    sprint10:{label:'10 m sprint',unit:'s'},sprint20:{label:'20 m sprint',unit:'s'},vertical:{label:'Vertical jump',unit:'cm'},broad:{label:'Standing broad jump',unit:'cm'},run1000:{label:'1 km run',unit:'s'}
  };
  const titleMap={today:'Overview',plan:'Training plan',library:'Exercise library',progress:'Progress'};
  function render(){
    document.querySelectorAll('[data-view]').forEach(el=>{el.classList.toggle('active',el.dataset.view===currentView);if(el.hasAttribute('aria-current'))el.removeAttribute('aria-current');if(el.dataset.view===currentView)el.setAttribute('aria-current','page');});
    const initials=(store.profile.name||'Player').split(/\s+/).slice(0,2).map(w=>w.charAt(0)).join('').toUpperCase()||'PL';
    document.getElementById('side-player-name').textContent=store.profile.name||'Player';
    document.getElementById('topbar-avatar').textContent=initials;
    document.querySelector('.side-profile .avatar').textContent=initials;
    document.getElementById('topbar-page').textContent=titleMap[currentView];
    document.getElementById('topbar-date').textContent=today().toLocaleDateString('en-US',{weekday:'short',month:'short',day:'numeric'});
    page().innerHTML=({today:renderToday,plan:renderPlan,library:renderLibrary,progress:renderProgress})[currentView]();
  }
  function goView(next){if(!titleMap[next])return;currentView=next;render();window.scrollTo(0,0);}
  function openModal(html,narrow=false){
    lastFocus=document.activeElement;
    modalRoot().innerHTML=`<div class="modal-backdrop" data-action="overlay-close"><section class="modal ${narrow?'modal-narrow':''}" role="dialog" aria-modal="true" aria-labelledby="modal-title" tabindex="-1">${html}</section></div>`;
    document.body.style.overflow='hidden';
    const m=modalRoot().querySelector('.modal');m.focus();
    window.PitchFormMotion?.respectReducedMotion(modalRoot());
  }
  function closeModal(){closeMotionOverlay();modalRoot().innerHTML='';document.body.style.overflow='';if(lastFocus&&document.contains(lastFocus))lastFocus.focus();}
  function modalHeader(kicker,title){return `<header class="modal-head"><div><div class="eyebrow">${safe(kicker)}</div><h2 id="modal-title">${title}</h2></div><button class="modal-close" data-action="close-modal" aria-label="Close dialog">${ico('x')}</button></header>`;}
  function openProfile(){
    const p=store.profile;
    const opts=(items,val)=>items.map(x=>`<option value="${safe(x)}" ${x===val?'selected':''}>${safe(x)}</option>`).join('');
    const matchOpts=`<option value="-1" ${p.matchDay===-1?'selected':''}>No regular weekly match</option>`+DAYS.map((d,i)=>`<option value="${i}" ${p.matchDay===i?'selected':''}>${d}</option>`).join('');
    openModal(modalHeader('YOUR PROFILE','Training preferences')+
      `<form id="profile-form"><div class="modal-body"><p class="modal-intro">Your program uses these settings to choose training sessions and place them around your usual soccer match.</p><div class="form-grid">
      <div class="form-field wide"><label for="player-name">Player name</label><input id="player-name" name="name" maxlength="55" required value="${safe(p.name)}"></div>
      <div class="form-field"><label for="player-position">Playing position</label><select id="player-position" name="position">${opts(['Goalkeeper','Defender','Midfielder','Forward','Winger','Other'],p.position)}</select></div>
      <div class="form-field"><label for="player-level">Training experience</label><select id="player-level" name="level">${opts(['Beginner','Intermediate','Advanced'],p.level)}</select></div>
      <div class="form-field wide"><label for="player-goal">Primary goal</label><select id="player-goal" name="goal">${opts(['Balanced performance','Stronger on the ball','Faster acceleration','Improve conditioning'],p.goal)}</select></div>
      <div class="form-field"><label for="player-match">Regular match day</label><select id="player-match" name="matchDay">${matchOpts}</select></div>
      <div class="form-field"><label for="player-equipment">Equipment available</label><select id="player-equipment" name="equipment">${opts(['Full gym','Dumbbells + bands','Bodyweight'],p.equipment)}</select></div>
      <div class="form-field"><label for="gym-days">Gym workouts per week</label><select id="gym-days" name="gymDays">${[1,2].map(v=>`<option value="${v}" ${p.gymDays===v?'selected':''}>${v} workout${v>1?'s':''}</option>`).join('')}</select></div>
      <div class="form-field"><label for="field-days">Field workouts per week</label><select id="field-days" name="fieldDays">${[1,2].map(v=>`<option value="${v}" ${p.fieldDays===v?'selected':''}>${v} workout${v>1?'s':''}</option>`).join('')}</select></div>
      <div class="form-field wide"><label for="player-units">Weight units</label><select id="player-units" name="units">${opts(['kg','lb'],p.units)}</select></div>
      </div><p class="form-note">The planner applies a few equipment-aware exercise substitutions and reduces selected sets for beginners. Full exercise personalization, position-based programming and individualized loading remain future features. Do not interpret these settings as an assessment of safe training capacity.</p>
      <hr class="section-divider"><div class="privacy-card"><h3>${ico('shield')} Privacy and backup</h3><p>Your data stays in this browser. Back up your history before changing devices or clearing browser storage.</p><div class="minor-actions"><button type="button" class="btn btn-outline btn-sm" data-action="export">${ico('download')} Export JSON</button><button type="button" class="btn btn-outline btn-sm" data-action="import">${ico('upload')} Import JSON</button><button type="button" class="btn btn-outline btn-sm" data-action="reset">${ico('trash')} Clear my data</button></div></div></div><div class="modal-footer"><button type="button" class="btn btn-outline" data-action="close-modal">Cancel</button><button type="submit" class="btn btn-primary">Save preferences ${ico('check')}</button></div></form>`);
  }
  function openExercise(exId){
    const ex=exerciseById[exId];if(!ex)return;
    openModal(modalHeader(`${ex.category} • Exercise details`,safe(ex.name))+`<div class="modal-body"><div class="workout-summary"><span class="pill pill-green">${safe(ex.category)}</span><span class="pill">${safe(ex.equipment)}</span></div><p class="modal-intro">${safe(ex.description)}</p>${window.PitchFormMotion.preview(ex)}<div class="workout-why"><strong>Technique cue</strong><br>${safe(ex.cue)}</div><p class="small muted">This exercise should be scaled for experience and mobility. Stop if you experience pain, dizziness, or unusual symptoms.</p></div><div class="modal-footer"><button class="btn btn-primary" data-action="close-modal">Done</button></div>`,true);
  }
  function openSession(dateIso){
    if(!/^\d{4}-\d{2}-\d{2}$/.test(dateIso))return;
    const date=parseDate(dateIso);if(!Number.isFinite(date.getTime()))return;
    const logged=store.logs[dateIso];
    const type=logged && blocks[logged.type] ? logged.type : getDayPlan(date);
    if(!type)return;
    const b=blocks[type];const isGym=b.category==='Gym';
    const fatigued=store.readiness[dateIso]==='fatigued' && isCore(type);
    const trainingTips=store.profile.equipment!=='Full gym'&&isGym?`<div class="program-note" style="margin-bottom:17px">${ico('info')} Exercise selections have been adjusted for your <strong>${safe(store.profile.equipment)}</strong> equipment preference. Review suitability before training.</div>`:'';
    const warning=fatigued?`<div class="warning-banner">${ico('heart')}<div>High fatigue was reported on this date. Consider rest or an easier recovery session instead of demanding work. <button type="button" class="text-button" data-action="switch-recovery" data-date="${dateIso}">Switch to recovery</button></div></div>`:'';
    const priorExercises=Array.isArray(logged?.exercises)?logged.exercises:[];
    const drills=drillsFor(type);
    openModal(modalHeader(`${formatLong(date)} • ${b.category}`,safe(b.name))+`<form id="session-form" data-date="${dateIso}" data-type="${type}"><div class="modal-body"><div class="workout-summary"><span class="pill">${ico('clock')} ${b.duration} min</span><span class="pill pill-${b.accent==='blue'?'blue':b.accent==='amber'?'amber':'green'}">${safe(b.intensity)}</span>${logged?'<span class="pill pill-green">Previously logged</span>':''}</div><p class="modal-intro">${safe(b.summary)}</p><div class="workout-why"><strong>Why it matters for soccer</strong><br>${safe(b.why)}</div>${warning}${trainingTips}<div class="card-head" style="margin-bottom:8px"><h2>Session checklist</h2><span class="small muted">${drills.length} activities</span></div>${drills.map(([id,sets,target],index)=>{
      const ex=exerciseById[id];const previous=priorExercises.find(x=>x&&x.id===id)||{};
      return `<div class="workout-drill"><div class="drill-top"><span class="drill-number">${index+1}</span><div class="drill-content"><strong>${safe(ex.name)}</strong><p>${safe(ex.description)}</p></div><span class="drill-target">${safe(sets)} × ${safe(target)}</span></div><p class="drill-cue">${safe(ex.cue)}</p><button type="button" class="motion-inline-btn" data-action="show-demo" data-exercise="${safe(ex.id)}">${ico('play')} Watch movement · 3 steps</button><div class="drill-inputs">${isGym&&ex.category==='Strength'?
      `<label class="done-label">Done<input class="done-check" type="checkbox" name="done-${id}" ${previous.done?'checked':''}></label><label>Sets<input name="sets-${id}" type="number" min="0" max="20" step="1" value="${Number.isFinite(Number(previous.sets))?Number(previous.sets):sets}"></label><label>Reps<input name="reps-${id}" type="number" min="0" max="100" step="1" value="${Number.isFinite(Number(previous.reps))?Number(previous.reps):(parseInt(target,10)||0)}"></label><label>Load (${store.profile.units})<input name="load-${id}" type="number" min="0" max="1500" step="0.5" value="${Number.isFinite(Number(previous.load))?Number(previous.load):0}"></label>`:
      `<label class="field-check"><input class="done-check" type="checkbox" name="done-${id}" ${previous.done?'checked':''}> Completed this activity</label>`}</div></div>`;
    }).join('')}
    <hr class="section-divider"><div class="form-grid"><div class="form-field"><label for="session-duration">Actual minutes</label><input id="session-duration" type="number" min="0" max="480" name="duration" value="${Number.isFinite(Number(logged?.duration))?Number(logged.duration):b.duration}" required></div><div class="form-field"><label for="session-rpe">Session effort (RPE 1–10)</label><select id="session-rpe" name="rpe"><option value="">Not recorded</option>${Array.from({length:10},(_,i)=>`<option value="${i+1}" ${Number(logged?.rpe)===i+1?'selected':''}>${i+1} / 10</option>`).join('')}</select></div><div class="form-field wide"><label for="session-notes">Notes (optional)</label><textarea id="session-notes" name="notes" maxlength="600" placeholder="How did you feel? What improved?">${safe(logged?.notes||'')}</textarea></div></div></div><div class="modal-footer">${logged?`<button type="button" class="btn btn-outline" data-action="delete-log" data-date="${dateIso}">${ico('trash')} Delete log</button>`:''}<button type="button" class="btn btn-outline" data-action="close-modal">Cancel</button><button type="submit" class="btn btn-primary">${ico('checkcircle')} ${logged?'Update':'Save'} session</button></div></form>`);
  }
  // A second dialog preserves unsaved session inputs while showing the animation.
  function openMotionOverlay(exId){
    const ex=exerciseById[exId];if(!ex)return;
    closeMotionOverlay();
    motionLastFocus=document.activeElement;
    const backdrop=document.createElement('div');
    backdrop.className='modal-backdrop motion-backdrop';
    backdrop.id='exercise-motion-overlay';
    backdrop.dataset.action='motion-close';
    backdrop.innerHTML=`<section class="modal modal-narrow motion-modal" role="dialog" aria-modal="true" aria-labelledby="motion-modal-title" tabindex="-1">
      <header class="modal-head"><div><div class="eyebrow">${safe(ex.category)} · DEMONSTRATION</div><h2 id="motion-modal-title">${safe(ex.name)}</h2></div><button class="modal-close" type="button" data-action="motion-close" aria-label="Close demonstration">${ico('x')}</button></header>
      <div class="modal-body">${window.PitchFormMotion.preview(ex)}<div class="workout-why"><strong>Technique cue</strong><br>${safe(ex.cue)}</div></div>
      <div class="modal-footer"><button type="button" class="btn btn-primary" data-action="motion-close">Back to workout</button></div>
    </section>`;
    document.querySelector('#modal-root .modal')?.setAttribute('inert','');
    document.body.appendChild(backdrop);
    backdrop.querySelector('.motion-modal').focus();
    window.PitchFormMotion.respectReducedMotion(backdrop);
  }
  function closeMotionOverlay(){
    const overlay=document.getElementById('exercise-motion-overlay');
    if(!overlay)return;
    overlay.remove();
    document.querySelector('#modal-root .modal')?.removeAttribute('inert');
    if(motionLastFocus&&document.contains(motionLastFocus))motionLastFocus.focus();
    motionLastFocus=null;
  }
  function openTest(){
    openModal(modalHeader('PERFORMANCE DATA','Log a test result')+`<form id="test-form"><div class="modal-body"><p class="modal-intro">Repeat tests under comparable conditions and with consistent timing methods. Sprint results from manual stopwatches can be noisy.</p><div class="form-grid"><div class="form-field wide"><label for="test-type">Test</label><select name="type" id="test-type">${Object.entries(TEST_TYPES).map(([k,v])=>`<option value="${k}">${safe(v.label)} (${safe(v.unit)})</option>`).join('')}</select></div><div class="form-field"><label for="test-date">Date</label><input name="date" id="test-date" type="date" required value="${dateString(today())}"></div><div class="form-field"><label for="test-value">Result</label><input name="value" id="test-value" type="number" step="0.01" min="0.01" max="100000" required placeholder="Enter result"></div></div><p class="form-note">Performance measures should not be compared across different timing technologies, surfaces, or test protocols without accounting for measurement differences.</p></div><div class="modal-footer"><button class="btn btn-outline" type="button" data-action="close-modal">Cancel</button><button class="btn btn-primary" type="submit">Save result</button></div></form>`,true);
  }
  function exportData(){
    const content=JSON.stringify({...store,exportedAt:new Date().toISOString(),application:'PitchForm'},null,2);
    const url=URL.createObjectURL(new Blob([content],{type:'application/json'}));
    const a=document.createElement('a');a.href=url;a.download=`pitchform-backup-${dateString(today())}.json`;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1500);notify('Backup exported. Keep this file somewhere safe.');
  }
  function importData(){document.getElementById('backup-upload').click();}
  async function handleImport(file){
    if(!file)return;
    if(file.size>2_000_000){notify('Backup is too large (maximum 2 MB).');return;}
    try {
      const raw=JSON.parse(await file.text());
      if(raw.version!==1 || !raw.profile || !raw.logs || !raw.readiness){throw new Error('Unexpected file format');}
      if(!window.confirm('Import this backup? It will replace all currently saved player data on this device.'))return;
      store=sanitizeState(raw);persist();closeModal();render();notify('Backup restored successfully.');
    } catch {notify('This file is not a valid PitchForm v1 backup.');}
  }
  function handleClick(e){
    const view=e.target.closest('[data-view]');
    if(view){goView(view.dataset.view);return;}
    const act=e.target.closest('[data-action]');
    if(!act)return;
    const a=act.dataset.action;
    if(a==='motion-toggle'){window.PitchFormMotion.toggle(act.closest('.motion-demo'));return;}
    if(a==='motion-replay'){window.PitchFormMotion.replay(act.closest('.motion-demo'));return;}
    if(a==='show-demo'){openMotionOverlay(act.dataset.exercise);return;}
    if(a==='motion-close'){
      if(act.id==='exercise-motion-overlay'&&e.target!==act)return;
      closeMotionOverlay();return;
    }
    if(a==='overlay-close'){
      if(e.target===act)closeModal();return;
    }
    if(a==='close-modal'){closeModal();return;}
    if(a==='open-profile'){openProfile();return;}
    if(a==='open-session'){openSession(act.dataset.date);return;}
    if(a==='exercise-details'){openExercise(act.dataset.exercise);return;}
    if(a==='add-test'){openTest();return;}
    if(a==='week-prev'){weekOffset=clamp(weekOffset-1,-52,52);render();return;}
    if(a==='week-next'){weekOffset=clamp(weekOffset+1,-52,52);render();return;}
    if(a==='week-reset'){weekOffset=0;render();return;}
    if(a==='readiness'){
      const x=act.dataset.readiness;
      if(['fresh','okay','fatigued'].includes(x)){store.readiness[dateString(today())]=x;persist();render();notify('Today’s readiness saved.');}return;
    }
    if(a==='switch-recovery'){
      const d=act.dataset.date;
      if(!/^\d{4}-\d{2}-\d{2}$/.test(d))return;
      store.overrides[d]='recovery';persist();closeModal();render();notify('Replaced this date with an optional recovery session.');return;
    }
    if(a==='filter'){
      libraryFilter=act.dataset.filter;render();document.getElementById('exercise-search')?.focus();return;
    }
    if(a==='export'){exportData();return;}
    if(a==='import'){importData();return;}
    if(a==='reset'){
      if(window.confirm('Permanently clear your locally stored training history and restore demo preferences? Export a backup first if you need this data.')){
        store=makeDefault();persist();closeModal();goView('today');notify('Local player data cleared.');
      }return;
    }
    if(a==='delete-log'){
      if(window.confirm('Remove this session log?')){delete store.logs[act.dataset.date];persist();closeModal();render();notify('Session log removed.');}return;
    }
  }
  function handleSubmit(e){
    const form=e.target;if(!['profile-form','session-form','test-form'].includes(form.id))return;
    e.preventDefault();const f=new FormData(form);
    if(form.id==='profile-form'){
      store.profile={
        name:String(f.get('name')||'Player').trim().slice(0,55)||'Player',position:String(f.get('position')),level:String(f.get('level')),goal:String(f.get('goal')),equipment:String(f.get('equipment')),
        matchDay:Number(f.get('matchDay')),gymDays:Number(f.get('gymDays')),fieldDays:Number(f.get('fieldDays')),units:f.get('units')==='lb'?'lb':'kg',setup:true
      };
      store=sanitizeState(store);persist();closeModal();weekOffset=0;render();notify('Training preferences saved.');return;
    }
    if(form.id==='session-form'){
      const iso=form.dataset.date;const type=form.dataset.type;const b=blocks[type];if(!b)return;
      const isGym=b.category==='Gym';
      const completed=drillsFor(type).map(([id])=>{
        const entry={id,done:f.has(`done-${id}`)};
        if(isGym&&exerciseById[id].category==='Strength'){
          entry.sets=validNumber(f.get(`sets-${id}`),0,20);
          entry.reps=validNumber(f.get(`reps-${id}`),0,100);
          entry.load=validNumber(f.get(`load-${id}`),0,1500);
        }
        return entry;
      });
      store.logs[iso]={type,duration:validNumber(f.get('duration'),0,480,b.duration),rpe:validNumber(f.get('rpe'),0,10),notes:String(f.get('notes')||'').slice(0,600),exercises:completed,updatedAt:new Date().toISOString()};
      persist();closeModal();render();notify('Training session saved.');return;
    }
    if(form.id==='test-form'){
      const type=String(f.get('type'));const date=String(f.get('date'));const value=Number(f.get('value'));
      if(!TEST_TYPES[type] || !/^\d{4}-\d{2}-\d{2}$/.test(date)||!Number.isFinite(value)||value<=0||value>100000){notify('Enter a valid performance result.');return;}
      store.tests.push({type,date,value,createdAt:new Date().toISOString()});persist();closeModal();render();notify('Performance result saved.');
    }
  }
  function handleSearch(e){
    if(e.target.id==='exercise-search'){
      libraryTerm=e.target.value;
      const grid=document.getElementById('exercise-grid');
      if(grid)grid.innerHTML=getFilteredExercises().map(exerciseCard).join('')||`<div class="empty-state full-span">${ico('search')}<h3>No matches</h3><p>Try a different search.</p></div>`;
    }
  }
  function init(){
    document.querySelectorAll('[data-icon]').forEach(el=>el.innerHTML=ico(el.dataset.icon));
    document.addEventListener('click',handleClick);
    document.addEventListener('submit',handleSubmit);
    document.addEventListener('input',handleSearch);
    document.addEventListener('keydown',e=>{
      const motionOverlay=document.getElementById('exercise-motion-overlay');
      if(e.key==='Escape'&&motionOverlay){closeMotionOverlay();return;}
      if(e.key==='Escape'&&modalRoot().firstChild){closeModal();return;}
      if(e.key==='Tab'&&(motionOverlay||modalRoot().firstChild)){
        const available=[...(motionOverlay||modalRoot()).querySelectorAll('button:not(:disabled),input:not(:disabled),select:not(:disabled),textarea:not(:disabled)')].filter(el=>el.getClientRects().length);
        if(available.length){const first=available[0],last=available[available.length-1];if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}}
      }
    });
    const hidden=document.createElement('input');hidden.type='file';hidden.id='backup-upload';hidden.accept='application/json,.json';hidden.className='sr-only';hidden.setAttribute('aria-label','Choose backup file');document.body.appendChild(hidden);
    hidden.addEventListener('change',e=>{handleImport(e.target.files?.[0]);e.target.value='';});
    window.addEventListener('hashchange',()=>{const view=location.hash.replace('#','');if(titleMap[view])goView(view);});
    const initial=location.hash.replace('#','');if(titleMap[initial])currentView=initial;
    render();
    if('serviceWorker' in navigator && location.protocol.startsWith('http')){window.addEventListener('load',()=>navigator.serviceWorker.register('./service-worker.js').catch(()=>{}));}
  }
  window.PitchFormDebug={getDayPlan, dateString, getStats, makeDefault};
  init();
})();