// Adept — app logic. State lives in localStorage; one skill unlocks per calendar day.
const STORE = 'adept_state_v1';
const CAT_NAMES = {
  practical: 'Practical', creative: 'Creative', mind: 'Mind',
  social: 'Social', body: 'Body', money: 'Money'
};

function loadState() {
  const raw = localStorage.getItem(STORE);
  if (raw) return JSON.parse(raw);
  const fresh = { start: todayKey(), completed: [] }; // completed = array of day numbers
  localStorage.setItem(STORE, JSON.stringify(fresh));
  return fresh;
}
function saveState(s) { localStorage.setItem(STORE, JSON.stringify(s)); }

// Date as YYYY-MM-DD in local time (no time component, so day maths is clean).
function todayKey(d) {
  d = d || new Date();
  return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
}
function daysBetween(startKey, endKey) {
  const a = new Date(startKey + 'T00:00:00');
  const b = new Date(endKey + 'T00:00:00');
  return Math.round((b - a) / 86400000);
}

const state = loadState();

// Which day are we on? Day 1 on first visit, +1 per calendar day, capped at library length.
function currentDay() {
  const elapsed = daysBetween(state.start, todayKey());
  return Math.min(SKILLS.length, Math.max(1, elapsed + 1));
}

function getSkill(day) { return SKILLS.find(s => s.day === day); }
function isComplete(day) { return state.completed.includes(day); }

// Streak = consecutive completed days counting back from the most recent completion.
function streak() {
  if (!state.completed.length) return 0;
  const done = [...state.completed].sort((a, b) => b - a);
  let count = 1;
  for (let i = 1; i < done.length; i++) {
    if (done[i] === done[i - 1] - 1) count++;
    else break;
  }
  return count;
}

function renderStreak() {
  document.getElementById('streak-count').textContent = streak();
}

function catTag(cat) {
  return `<span class="cat-tag" style="background:var(--cat-${cat})">${CAT_NAMES[cat]}</span>`;
}

function skillCardHTML(skill, opts = {}) {
  const steps = skill.lesson.map(l => `<li>${l}</li>`).join('');
  const done = isComplete(skill.day);
  const btn = opts.showComplete
    ? `<button class="complete-btn ${done ? 'done' : ''}" id="complete-btn">${done ? '✓ Completed' : 'Mark as done'}</button>`
    : '';
  return `
    <div class="card">
      ${catTag(skill.category)}
      <h1 class="skill-title">${skill.title}</h1>
      <div class="section-label">Why it matters</div>
      <p class="why">${skill.why}</p>
      <div class="section-label">The lesson</div>
      <ol class="lesson-steps">${steps}</ol>
      <div class="task-box">
        <div class="section-label">Today's task</div>
        <p>${skill.task}</p>
      </div>
      <div class="tip-box">
        <div class="section-label">Pro tip</div>
        <p>${skill.tip}</p>
      </div>
      ${btn}
    </div>`;
}

function renderToday() {
  const day = currentDay();
  const skill = getSkill(day);
  document.getElementById('day-label').textContent = 'Day ' + day;
  document.getElementById('date-label').textContent = new Date().toLocaleDateString('en-GB', {
    weekday: 'long', day: 'numeric', month: 'long'
  });
  document.getElementById('today-card').innerHTML = skillCardHTML(skill, { showComplete: true });

  const btn = document.getElementById('complete-btn');
  if (btn && !isComplete(day)) {
    btn.addEventListener('click', () => {
      if (!state.completed.includes(day)) {
        state.completed.push(day);
        saveState(state);
      }
      btn.textContent = '✓ Completed';
      btn.classList.add('done');
      renderStreak();
    });
  }
}

function renderBrowse() {
  const today = currentDay();
  const list = document.getElementById('browse-list');
  list.innerHTML = SKILLS.map(s => {
    const locked = s.day > today;
    const done = isComplete(s.day);
    const isToday = s.day === today;
    let state_icon = '';
    if (locked) state_icon = '🔒';
    else if (done) state_icon = '<span style="color:var(--cat-body)">✓</span>';
    else if (isToday) state_icon = '<span class="dot-today">Today</span>';

    const name = locked ? 'Unlocks on day ' + s.day : s.title;
    const cat = locked ? '' : `<div class="row-cat">${CAT_NAMES[s.category]}</div>`;

    return `
      <button class="row ${locked ? 'locked' : ''} ${isToday ? 'today-row' : ''}" ${locked ? '' : `data-day="${s.day}"`}>
        <div class="row-day"><small>DAY</small>${s.day}</div>
        <div class="row-body">
          <div class="row-name">${name}</div>
          ${cat}
        </div>
        <div class="row-state">${state_icon}</div>
      </button>`;
  }).join('');

  list.querySelectorAll('.row[data-day]').forEach(row => {
    row.addEventListener('click', () => openDetail(parseInt(row.dataset.day, 10)));
  });
}

function openDetail(day) {
  const skill = getSkill(day);
  document.getElementById('detail-card').innerHTML = skillCardHTML(skill, { showComplete: false });
  switchView('detail', false);
}

function switchView(name, updateTabs = true) {
  ['today', 'browse', 'detail'].forEach(v => {
    document.getElementById('view-' + v).classList.toggle('hidden', v !== name);
  });
  if (updateTabs) {
    document.querySelectorAll('.tab').forEach(t => {
      t.classList.toggle('active', t.dataset.view === name);
    });
  }
}

document.querySelectorAll('.tab').forEach(tab => {
  tab.addEventListener('click', () => {
    const v = tab.dataset.view;
    if (v === 'today') renderToday();
    if (v === 'browse') renderBrowse();
    switchView(v);
  });
});

document.getElementById('back-btn').addEventListener('click', () => {
  renderBrowse();
  switchView('browse');
});

// boot
renderStreak();
renderToday();
