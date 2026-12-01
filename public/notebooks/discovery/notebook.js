const form = document.getElementById('worksheet');
const fields = Array.from(form.querySelectorAll('[name]'));
const byId = id => document.getElementById(id);
const sectionButtons = Array.from(form.querySelectorAll('[data-show]'));
const stageNames = {prepare:'Before the call', capture:'During the conversation', review:'After the call'};
let unsaved = false;
let lastCopyButton = null;

function readNote() {
  return Object.fromEntries(fields.map(field => [field.name, field.value.trim()]));
}

function formatDate(value) {
  if (!value) return '';
  return new Intl.DateTimeFormat('en-US', {year:'numeric', month:'long', day:'numeric', timeZone:'UTC'})
    .format(new Date(value + 'T12:00:00Z'));
}

function recap(note) {
  const lines = [];
  const add = (label, value) => { if (value) lines.push(label + ' ' + value); };
  add('What I heard:', note.problem);
  add('Impact you described:', note.impact);
  add('Desired outcome:', note.outcome);
  add('Open question:', note.question);
  if (note.buyer_action) add('Your agreed next step:', note.buyer_action + (note.buyer_due ? ' (by ' + formatDate(note.buyer_due) + ')' : ''));
  if (note.seller_action) add('My agreed next step:', note.seller_action + (note.seller_due ? ' (by ' + formatDate(note.seller_due) + ')' : ''));
  if (!lines.length) return '';
  return ['Subject: ' + (note.account ? note.account + ' discovery follow-up' : 'Discovery follow-up'),
    note.buyer ? 'Hi ' + note.buyer + ',' : 'Hi,', ...lines, 'What would you change or add?'].join('\n\n');
}

function internalNote(note) {
  const blocks = ['# Discovery call note' + (note.account ? ' | ' + note.account : '')];
  for (const [id, title] of Object.entries(stageNames)) {
    const entries = Array.from(byId(id).querySelectorAll('[name]')).filter(field => note[field.name]);
    if (entries.length) blocks.push('## ' + title, ...entries.map(field => '**' + field.labels[0].textContent + '**\n' + note[field.name]));
  }
  const draft = recap(note);
  if (draft) blocks.push('## Buyer recap draft', draft);
  return blocks.join('\n\n') + '\n';
}

function setSection(id, moveFocus = false) {
  for (const button of sectionButtons) {
    const active = button.dataset.show === id;
    button.setAttribute('aria-selected', String(active));
    button.tabIndex = active ? 0 : -1;
    byId(button.dataset.show).hidden = !active;
  }
  if (moveFocus) byId(id + '-title').focus();
}

function refresh() {
  const note = readNote();
  const empty = !Object.values(note).some(Boolean);
  const draft = recap(note);
  byId('buyer-draft').value = draft;
  byId('save-note').disabled = empty;
  byId('copy-note').disabled = empty;
  byId('copy-recap').disabled = !draft;
  byId('manual-copy').hidden = true;
  byId('selected-text').value = '';
  document.querySelectorAll('.copy-feedback').forEach(el => {el.textContent = '';});
  return !empty;
}

function announce(button, message) {
  let status = button.nextElementSibling;
  if (!status || !status.classList.contains('copy-feedback')) {
    status = document.createElement('p');
    status.className = 'copy-feedback';
    status.setAttribute('role','status');
    button.after(status);
  }
  status.textContent = message;
}

async function copyText(button, text, name) {
  if (!text) return;
  let ok = false;
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      ok = true;
    }
  } catch { /* Clipboard may be restricted when opening a downloaded file. */ }
  lastCopyButton = button;
  const area = byId('selected-text');
  if (!ok) {
    byId('manual-label').textContent = name + ' for manual copying';
    byId('manual-copy').hidden = false;
    area.value = text;
    area.focus();
    area.select();
    try { ok = document.execCommand('copy'); } catch { ok = false; }
  }
  if (ok) {
    byId('manual-copy').hidden = true;
    area.value = '';
    button.focus({preventScroll:true});
  }
  announce(button, ok ? name + ' copied.' : 'Text selected. Use your device’s Copy command.');
}

function downloadNote() {
  const note = readNote();
  const content = internalNote(note);
  const blob = new Blob([content], {type:'text/markdown;charset=utf-8'});
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = ((note.account || 'enterprise').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,60) || 'enterprise') + '-discovery-note.md';
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 30000);
  unsaved = false;
  announce(byId('save-note'), 'Markdown download requested.');
}

form.addEventListener('submit', e => e.preventDefault());
form.addEventListener('input', () => {unsaved = refresh();});
window.addEventListener('beforeunload', event => {
  if (unsaved) {event.preventDefault();event.returnValue = true;}
});
byId('copy').addEventListener('click', e => copyText(e.currentTarget, byId('copy-source').value, 'Blank template'));
byId('copy-note').addEventListener('click', e => copyText(e.currentTarget, internalNote(readNote()), 'Internal note'));
byId('copy-recap').addEventListener('click', e => copyText(e.currentTarget, byId('buyer-draft').value, 'Buyer recap'));
byId('save-note').addEventListener('click', downloadNote);
byId('dismiss-manual').addEventListener('click', () => { byId('manual-copy').hidden = true; byId('selected-text').value = ''; lastCopyButton?.focus(); });

const answers = {
 advance:'Before proposing an evaluation, ask the audit lead how often the interruption occurs and how they would judge a better workflow.',
 continue:'The analyst confirmed a disruption and agreed to involve its owner. The next call can establish frequency, impact and a reason to evaluate.',
 pause:'A pause would fit if there were no agreed next step. Maya has agreed to bring the audit lead to map the last request.'
};
document.querySelectorAll('[name="case-decision"]').forEach(radio => radio.addEventListener('change', () => {
  byId('case-feedback').textContent = answers[radio.value];
}));
form.hidden = false;
byId('copy').hidden = false;
document.querySelector('.practice').hidden = false;
document.body.classList.add('ready');
setSection('prepare');
refresh();

const themeButton = byId('theme');
const track = themeButton.querySelector('.theme-track');
const thumb = themeButton.querySelector('.thumb');
const systemAppearance = matchMedia('(prefers-color-scheme: dark)');
const isDark = () => document.documentElement.classList.contains('dark');
let appearanceSelected = false;
try { appearanceSelected = ['dark','light'].includes(localStorage.getItem('theme')); } catch {}
function applyTheme(dark, remember) {
  document.documentElement.classList.toggle('dark', dark);
  themeButton.setAttribute('aria-checked', String(dark));
  if (remember) {
    appearanceSelected = true;
    try { localStorage.setItem('theme', dark ? 'dark' : 'light'); } catch {}
  }
}
applyTheme(isDark(), false);
themeButton.hidden = false;
systemAppearance.addEventListener('change', e => { if (!appearanceSelected) applyTheme(e.matches, false); });
let gesture = null;
let ignoreClick = false;
themeButton.addEventListener('pointerdown', e => {
  if (!e.isPrimary || e.button !== 0) return;
  const travel = track.clientWidth - thumb.offsetWidth - 6;
  gesture = {id:e.pointerId, x:e.clientX, start:isDark() ? travel : 0, travel, moved:false};
  ignoreClick = false;
  themeButton.setPointerCapture(e.pointerId);
});
function positionAt(x) { return Math.min(gesture.travel, Math.max(0, gesture.start + x - gesture.x)); }
themeButton.addEventListener('pointermove', e => {
  if (gesture?.id !== e.pointerId) return;
  if (Math.abs(e.clientX - gesture.x) > 3) gesture.moved = true;
  if (gesture.moved) {
    track.classList.add('dragging');
    track.style.setProperty('--drag', positionAt(e.clientX) + 'px');
  }
});
function endDrag() {
  gesture = null;
  track.classList.remove('dragging');
  track.style.removeProperty('--drag');
}
themeButton.addEventListener('pointerup', e => {
  if (gesture?.id !== e.pointerId) return;
  if (gesture.moved || Math.abs(e.clientX - gesture.x) > 3) {
    ignoreClick = true;
    applyTheme(positionAt(e.clientX) >= gesture.travel / 2, true);
  }
  endDrag();
});
for (const event of ['pointercancel','lostpointercapture']) {
  themeButton.addEventListener(event, e => {
    if (gesture?.id === e.pointerId) { ignoreClick = true; endDrag(); }
  });
}
themeButton.addEventListener('click', e => {
  if (!(ignoreClick && e.detail > 0)) applyTheme(!isDark(), true);
  ignoreClick = false;
});
const leaves = [
  {id:'prepare', title:'Before the call', focus:'prepare-title', cue:'What would make this conversation useful for you?'},
  {id:'capture', title:'Conversation notes', focus:'capture-title', cue:'Walk me through the last time this happened.'},
  {id:'review', title:'Review & recap', focus:'review-title', cue:'Which part did the buyer confirm? What still needs a question?'},
  {id:'blank-reference', title:'Blank template', focus:'reference-title', cue:'Choose the question that follows from their answer.'},
  {id:'example', title:'Worked example', focus:'example-title', cue:'What did Maya agree to do? What would justify advancing?'}
];
const indexLinks = Array.from(document.querySelectorAll('[data-leaf]'));
const narrowBook = matchMedia('(max-width: 760px)');
const drawer = byId('index-drawer');
const back = byId('turn-back');
const forward = byId('turn-forward');
let currentPage = 0;

function setDrawerForWidth() { drawer.open = !narrowBook.matches; }
setDrawerForWidth();
narrowBook.addEventListener('change', setDrawerForWidth);

function openLeaf(id, {focus = false, record = false} = {}) {
  const found = leaves.findIndex(leaf => leaf.id === id);
  currentPage = found < 0 ? 0 : found;
  const leaf = leaves[currentPage];
  const isCallPage = currentPage < sectionButtons.length;
  byId('template').hidden = !isCallPage;
  if (isCallPage) setSection(leaf.id);
  byId('blank-reference').hidden = leaf.id !== 'blank-reference';
  byId('example').hidden = leaf.id !== 'example';
  byId('manual-copy').hidden = true;
  byId('selected-text').value = '';
  document.querySelectorAll('.copy-feedback').forEach(el => { el.textContent = ''; });
  indexLinks.forEach(link => {
    if (link.dataset.leaf === leaf.id) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  byId('folio').textContent = 'Page ' + String(currentPage+1).padStart(2,'0') + ' / 05';
  byId('pencil-cue').textContent = leaf.cue;
  back.disabled = currentPage === 0;
  forward.disabled = currentPage === leaves.length-1;
  back.textContent = back.disabled ? 'Previous page' : '← ' + leaves[currentPage-1].title;
  forward.textContent = forward.disabled ? 'Next page' : leaves[currentPage+1].title + ' →';
  if (narrowBook.matches) drawer.open = false;
  if (record && location.hash !== '#' + leaf.id) {
    try { history.pushState(null, '', '#' + leaf.id); } catch { location.hash = leaf.id; }
  }
  if (focus) {
    byId(leaf.focus).focus({preventScroll:true});
    document.querySelector('.right-leaf').scrollIntoView({block:'start'});
  }
}
indexLinks.forEach(link => link.addEventListener('click', event => {
  if (event.button || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  openLeaf(link.dataset.leaf, {focus:true,record:true});
}));
sectionButtons.forEach((button,i) => {
  button.addEventListener('click', () => openLeaf(button.dataset.show, {record:true}));
  button.addEventListener('keydown', e => {
    const count = sectionButtons.length;
    const next = {ArrowRight:(i+1)%count, ArrowLeft:(i+count-1)%count, Home:0, End:count-1}[e.key];
    if (next === undefined) return;
    e.preventDefault();
    openLeaf(sectionButtons[next].dataset.show, {record:true});
    sectionButtons[next].focus();
  });
});
back.addEventListener('click', () => openLeaf(leaves[currentPage-1].id, {focus:true,record:true}));
forward.addEventListener('click', () => openLeaf(leaves[currentPage+1].id, {focus:true,record:true}));
function restoreLeaf() {
  const id = location.hash.slice(1);
  if (id === 'main') return;
  openLeaf(id === 'template' ? 'prepare' : id);
}
addEventListener('hashchange', restoreLeaf);
document.querySelector('.page-turns').hidden = false;
restoreLeaf();
if (location.hash === '#main') openLeaf('prepare');

function updateReadback() {
  const note = readNote();
  const rows = [
    ['Problem',note.problem], ['Impact',note.impact], ['Desired outcome',note.outcome],
    ['Open question',note.question],
    ['Buyer action',note.buyer_action && [note.buyer_action,formatDate(note.buyer_due)].filter(Boolean).join(' · ')],
    ['Seller action',note.seller_action && [note.seller_action,formatDate(note.seller_due)].filter(Boolean).join(' · ')]
  ].filter(row => row[1]);
  const list = byId('readback-values');
  list.replaceChildren();
  if (!rows.length) rows.push(['Start here','Record a buyer statement or an agreed action above to assemble your readback.']);
  for (const [label,value] of rows) {
    const pair = document.createElement('div');
    const term = document.createElement('dt');
    const description = document.createElement('dd');
    term.textContent = label;
    description.textContent = value;
    pair.append(term,description);
    list.append(pair);
  }
}
form.addEventListener('input', updateReadback);
updateReadback();
