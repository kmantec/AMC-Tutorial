import { problems } from './problems.js';
import { walkthroughVideos } from './videos.js';
import { newAttempt, gradeAnswer, summarizeProgress } from './practice-state.js';
import { coachGuides } from './coach-content.js';
import { newCoachState, answerCoachCheck, nextCoachCheck, answerSimilar, retrySimilar, answerReflection } from './coaching-state.js';
import { createLearningStore, learningStorageKeys } from './learning-store.js';
import { createCoachSpeech, spokenCheck, spokenProblem } from './coach-speech.js';
import { homePlan, topicBreakdown, getProblemCategory, topicBreakdownByYear } from './home-plan.js';
import { createExamStore, createExamRoom } from './exam-ui.js';
import { distractorsByProblem } from './distractors.js';
import { ERROR_TYPES, ERROR_KEYS } from './error-log.js';

const YEARS = [2026, 2025, 2024, 2023, 2022, 2020, 2019];
const ids = Object.keys(problems);
const $ = (selector) => document.querySelector(selector);
const icon = (name) => '<svg class="icon" aria-hidden="true"><use href="#i-' + name + '"/></svg>';
// A fraction typed as a/b reads badly inside a maths line, so stack it. The
// replacement works on already-escaped text and keeps a spoken label, so a
// screen reader hears "3 over 4" rather than the two digits side by side.
const FRACTION = /(\d+)\s*\/\s*(\d+)/g;
const mathLine = (text) => '<span class="math-line">' + escape(text).replace(FRACTION,
  '<span class="frac" role="math" aria-label="$1 over $2"><span class="frac-n">$1</span><span class="frac-d">$2</span></span>') + '</span>';

const escape = (value) => String(value).replace(/[&<>"']/g, (character) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[character]));
const source = (year) => 'https://artofproblemsolving.com/wiki/index.php?title=' + year + '_AMC_8';
const attempts = new Map();
const coachStates = new Map();
let activeId = ids[0];
let records = [];
let storageAvailable = true;
let toastTimer;
let homeSelection = null;
// Which year headers have their full topic mix open. Kept outside the render so
// a re-render (filtering, opening a problem) does not silently collapse it.
const expandedYearMixes = new Set();
let filterCategories = []; // empty = show all
const problem = () => problems[activeId];
const attempt = () => {
  if (!attempts.has(activeId)) attempts.set(activeId, newAttempt());
  return attempts.get(activeId);
};
let browserStorage = null;
try { browserStorage = window.localStorage; } catch { /* Session-only practice is still available. */ }
const learning = createLearningStore(browserStorage, problems, { forcePreview: new URL(location.href).searchParams.get('preview') === '1' });
function syncRecords() {
  records = learning.records;
  storageAvailable = learning.storageAvailable;
}
const guide = () => coachGuides[activeId];
function coachState() {
  if (!coachStates.has(activeId)) {
    const fresh = newCoachState();
    const history = learning.coachingRecords.filter((record) => record.problem === activeId);
    fresh.similarSeen = history.some((record) => record.kind === 'similar');
    fresh.reflectionSeen = history.some((record) => record.kind === 'reflection');
    coachStates.set(activeId, fresh);
  }
  return coachStates.get(activeId);
}
syncRecords();
const examStore = createExamStore(browserStorage);
const examRoom = createExamRoom({
  problems, $, escape, icon, store: examStore, toast,
  onProgress: () => renderProgress(),
});

let renderedVoiceOptions = '';
function renderSpeechControls(state) {
  const select = $('#coach-voice');
  const options = '<option value="">Automatic English voice</option>' + state.voices.map((voice) =>
    '<option value="' + escape(voice.id) + '">' + escape(voice.name + ' · ' + voice.lang) + '</option>').join('');
  if (renderedVoiceOptions !== options) { select.innerHTML = options; renderedVoiceOptions = options; }
  select.value = state.selected;
  select.disabled = !state.supported;
  $('#coach-mute').disabled = !state.supported;
  $('#coach-mute').setAttribute('aria-pressed',String(state.muted));
  $('#coach-mute').textContent = state.muted ? 'Unmute coach' : 'Mute coach';
  $('#coach-listen').disabled = !state.supported || state.muted;
  $('#solution-listen').disabled = !state.supported || state.muted;
  $('#coach-stop').disabled = !state.supported || !['starting','speaking'].includes(state.status);
  $('#coach-voice-status').textContent = !state.supported
    ? 'Voice is unavailable in this browser. All coach text and choices still work.'
    : state.muted ? 'Coach is muted. You can keep reading and choosing.'
    : state.status === 'error' ? state.error
    : state.status === 'starting' ? 'Starting the coach voice…'
    : state.status === 'speaking' ? 'Coach is speaking. You can stop or mute at any time.'
    : 'Sound is on. Coach speaks when you ask for guidance or choose an answer.';
}
const coachSpeech = createCoachSpeech(window,{onChange:renderSpeechControls});
let coachNarration = [];
renderSpeechControls(coachSpeech.state);
function sayCoach(parts) {
  coachNarration = parts;
  if ($('#practice-dialog').open && !document.hidden) {
    stopVideo();
    coachSpeech.speak(parts);
  }
}
function currentCheckSpeech() {
  const c = coachState(), check = guide().checks[c.checkIndex], result = c.answers[c.checkIndex];
  return result ? [...spokenCheck(check),result.feedback] : spokenCheck(check);
}
function prepareCoachNarration() {
  // A fresh dialog context can only replay text already revealed in that context.
  coachSpeech.stop();
  const c = coachState();
  coachNarration = c.open ? currentCheckSpeech() : [guide().intro];
}

function practiceButton(id, label, className = 'text-button') {
  return '<button class="' + className + '" data-action="practice" data-problem="' + id + '">' + escape(label) + '</button>';
}
$('#today-date').textContent = new Intl.DateTimeFormat('en', {weekday:'long',month:'long',day:'numeric'}).format(new Date()).toUpperCase();
$('#home-years').innerHTML = (() => {
  const perYear = {};
  for (const id of ids) perYear[problems[id].year] = (perYear[problems[id].year] || 0) + 1;
  return YEARS.map((year) => {
    // The count must come from the data: two of the seven papers are still
    // empty, and a hard-coded "25 problems" told the learner otherwise.
    const count = perYear[year] || 0;
    const label = count ? count + ' problem' + (count === 1 ? '' : 's') : 'In preparation';
    return '<a class="year-card year-' + year + (count ? '' : ' year-empty') + '" href="' + source(year) + '" target="_blank" rel="noopener noreferrer" aria-label="Open ' + year + ' AMC 8 on AoPS"><strong>' + year + '</strong><small>' + label + '</small>' + icon('external') + '</a>';
  }).join('');
})();
$('#paper-grid').innerHTML = (() => {
  const byYear = {};
  for (const id of ids) {
    const y = problems[id].year;
    byYear[y] = (byYear[y] || 0) + 1;
  }
  return YEARS.map((year) => {
    const count = byYear[year] || 0;
    return '<article class="paper-card"><div class="paper-card-top year-' + year + '-bg"><span class="paper-card-badge">' + year + '</span><span class="paper-card-subtitle">AMC 8</span></div><div class="paper-card-body">' + (count ? '<span class="paper-card-count">' + count + ' practice problem' + (count > 1 ? 's' : '') + ' available</span>' : '<span class="paper-card-count coming-soon">In preparation</span>') + '<div class="paper-card-links">' + (count ? ids.filter((id) => problems[id].year === year).map((id) => practiceButton(id, 'Problem ' + problems[id].number)).join('') : '<span class="paper-card-soon">Coaching guides are being prepared for this exam.</span>') + '</div><a class="paper-card-explore" href="' + source(year) + '" target="_blank" rel="noopener noreferrer">View on AoPS ' + icon('external') + '</a></div></article>';
  }).join('');
})();
$('#available-practice').innerHTML = (() => {
  const byYear = {};
  for (const id of ids) {
    const y = problems[id].year;
    if (!byYear[y]) byYear[y] = [];
    byYear[y].push(id);
  }
  return Object.keys(byYear).sort().reverse().map(year => {
    const yearIds = byYear[year];
    return '<div class="map-year-group"><div class="map-year-header"><span class="map-year-badge year-' + year + '">' + year + '</span><span class="map-year-count">' + yearIds.length + ' practice problem' + (yearIds.length > 1 ? 's' : '') + '</span></div><div class="map-year-grid">' + yearIds.map(id => '<button type="button" class="map-problem" data-home-problem="' + id + '" aria-pressed="false" aria-controls="home-selection"><span class="map-number">' + problems[id].number + '</span><span class="map-copy"><strong>Problem ' + problems[id].number + '</strong><span class="map-topic"></span></span><span class="map-status"></span></button>').join('') + '</div></div>';
  }).join('');
})();
$('#nav-year-count').textContent = String(new Set(Object.values(problems).map((p) => p.year)).size);
$('#archive-total').textContent = String(ids.length);
$('#archive-count').textContent = String(ids.length);

function navigate(view, focus = false) {
  coachSpeech.stop();
  if (!['home','papers','notebook','coach','exam','drills'].includes(view)) view = 'home';
  document.querySelectorAll('.view').forEach((node) => { node.hidden = node.id !== 'view-' + view; });
  document.querySelectorAll('.nav-item').forEach((node) => {
    const active = node.dataset.view === view;
    node.classList.toggle('active', active);
    if (active) node.setAttribute('aria-current', 'page'); else node.removeAttribute('aria-current');
  });
  if (location.hash !== '#' + view) { const url = new URL(location.href); url.hash = view; history.replaceState(null, '', url.href); }
  if (view === 'notebook' || view === 'home') renderProgress();
  if (view === 'exam') examRoom.renderSetup();
  if (view === 'drills') examRoom.renderDrillHome();
  if (focus) { $('#main').focus({preventScroll:true}); window.scrollTo({top:0,behavior:'instant'}); }
  return {view};
}
function stopVideo() {
  $('#video-player').replaceChildren();
  $('#video-player-area').hidden = true;
}
function hideVideos() {
  stopVideo();
  $('#video-section').hidden = true;
  $('#video-button').setAttribute('aria-expanded','false');
  $('#video-review-note').textContent = '';
}
function openPractice(id = ids[0]) {
  if (!Object.hasOwn(problems,id)) throw new Error('Choose an available reviewed problem.');
  hideVideos();
  activeId = id;
  renderProblem();
  if (!$('#practice-dialog').open) $('#practice-dialog').showModal();
  document.body.classList.add('dialog-open');
  $('#practice-dialog').scrollTop = 0;
  $('#practice-heading').focus({preventScroll:true});
  return {problem:activeId,opened:true,selectedAnswer:attempt().selectedAnswer,submitted:attempt().submitted};
}
function renderProblem() {
  const p = problem(), state = attempt();
  $('#exam-name').textContent = p.year + ' AMC 8';
  $('#exam-problem-number').textContent = 'PROBLEM ' + p.number;
  $('#practice-heading').textContent = p.year + ' AMC 8 — Problem ' + p.number;
  $('#suggested-pace').textContent = 'Suggested pace: within ' + p.suggestedPace;
  $('#problem-prompt').innerHTML = '<strong class="exam-number">' + p.number + '.</strong> ' + escape(p.prompt);
  $('#wording-note').hidden = p.wording !== 'restated';
  $('#problem-data').className = p.expression ? 'practice-expression' : 'problem-data';
  if (p.expression) $('#problem-data').innerHTML = mathLine(p.expression);
  else if (p.matrix) $('#problem-data').innerHTML = '<table class="number-array" aria-label="Number array, 5 rows and 7 columns"><tbody>' + p.matrix.map((row) => '<tr>' + row.map((value) => '<td>' + value + '</td>').join('') + '</tr>').join('') + '</tbody></table>';
  else if (p.diagram) $('#problem-data').innerHTML = '<figure class="problem-figure-wrap"><img src="' + escape(p.diagram) + '" alt="Diagram for problem" class="problem-figure" tabindex="0" role="button" aria-label="Enlarge or shrink the diagram"><figcaption class="figure-hint">Tap the figure to switch between half and full width.</figcaption></figure>';
  else $('#problem-data').innerHTML = p.facts?.length ? '<ol class="shape-facts" type="I">' + p.facts.map((fact) => '<li>' + escape(fact) + '</li>').join('') + '</ol>' : '';
  $('#problem-data').hidden = !$('#problem-data').innerHTML;
  $('#answer-options').classList.toggle('long-options',p.options.some((option) => option.label.length > 8));
  $('#answer-options').innerHTML = p.options.map((option,i) => '<label><input type="radio" name="answer" value="' + escape(option.value) + '"' + (i === 0 ? ' required' : '') + (state.selectedAnswer === String(option.value) ? ' checked' : '') + (state.submitted ? ' disabled' : '') + '><span><small>(' + option.letter + ')</small>' + escape(option.label) + '</span></label>').join('');
  $('#check-answer').disabled = state.submitted;
  $('#problem-source').href = p.sourceUrl;
  $('#checked-source').hidden = !p.checkedSourceUrl;
  if (p.checkedSourceUrl) {
    $('#checked-source').href = p.checkedSourceUrl;
    $('#checked-source').textContent = 'Source checked for this guide · ' + p.checkedSourceName;
  }
  $('#problem-position').textContent = 'Problem ' + p.number + ' · ' + ids.length + ' guides available';
  $('#previous-problem').disabled = ids.indexOf(activeId) === 0;
  $('#next-problem').disabled = ids.indexOf(activeId) === ids.length - 1;
  $('#next-problem').textContent = ids.indexOf(activeId) === ids.length - 1 ? 'Last available problem' : 'Next problem';
  renderSolution(); renderAttempt(); renderVideos(); prepareCoachNarration();
}

// A second, slower version of the solution, written for readers who need the
// steps spelled out one at a time. Only problems that carry `easyRead` show it.
function renderEasyRead(p) {
  const section = $('#easy-read');
  const steps = p.easyRead || [];
  // Hidden until the solution is revealed, so it can never give the answer away.
  section.hidden = steps.length === 0 || !attempt().revealed;
  if (section.hidden) return;
  $('#easy-read-lead').textContent = 'No symbols yet — just the story of the problem, told in order.';
  $('#easy-read-steps').innerHTML = steps.map((step) => '<li>' + escape(step) + '</li>').join('');
  const figure = $('#easy-read-figure');
  const wrap = $('#easy-read-figure-wrap');
  if (p.teachDiagram) {
    figure.src = p.teachDiagram;
    figure.alt = 'Teaching figure for problem ' + p.number;
    figure.classList.remove('expanded');
    $('#easy-read-caption').textContent = (p.teachCaption ? p.teachCaption + ' ' : '') + 'Tap the figure to open it full screen.';
    wrap.hidden = false;
  } else {
    wrap.hidden = true;
  }
}

function renderSolution() {
  const p = problem();
  renderEasyRead(p);
  $('#solution-title').textContent = p.method;
  $('#solution-steps').innerHTML = p.solution.map((step) => '<li>' + escape(step) + '</li>').join('');
  $('#solution-answer').textContent = p.answerLabel;
  $('#method-score').textContent = String(p.score);
  $('#rating-reason').textContent = p.ratingReason;
  $('#solution-credit').textContent = p.credit + ' Teaching suitability is a subjective AI assessment, not an official AMC rating.';
  $('#tip-title').textContent = p.tipTitle;
  $('#tip-text').textContent = p.tip;
  $('#tip-credit').textContent = p.tipCredit;
  $('#common-error').textContent = p.commonError;
  $('#alternative-text').textContent = p.alternative;
  $('#alternative-method').open = false;
  // Distractor map: name the mistake behind each wrong option, but only when a
  // curated note exists for this problem.
  const map = distractorsByProblem[activeId];
  const node = $('#distractor-map');
  if (map) {
    node.hidden = false;
    node.innerHTML = '<strong>Where the other options come from</strong>' + Object.entries(map).map(([value, note]) => {
      const option = p.options.find((o) => String(o.value) === value);
      return '<span class="dm-row"><b>(' + (option?.letter || '?') + ') ' + escape(option?.label || value) + '</b> ' + escape(note) + '</span>';
    }).join('');
  } else node.hidden = true;
}
function renderAttempt() {
  const state = attempt(), p = problem();
  $('#hint-content').hidden = state.hints === 0;
  $('#hint-content').innerHTML = state.hints ? p.hints.slice(0,state.hints).map((hint,i) => '<div><strong>HINT ' + (i+1) + ' OF ' + p.hints.length + '</strong>' + escape(hint) + '</div>').join('') : '';
  $('#hint-button').disabled = state.submitted || state.hints === p.hints.length;
  $('#hint-button').innerHTML = icon('spark') + (state.hints === p.hints.length ? 'All hints shown' : state.hints ? 'Another hint' : 'Give me a hint');
  $('#solution-content').hidden = !state.revealed;
  renderEasyRead(p);
  $('#reveal-button').disabled = state.revealed;
  const feedback = $('#answer-feedback');
  feedback.hidden = !state.feedback && !state.revealed;
  feedback.className = 'feedback' + (state.feedback?.correct ? ' success' : '');
  if (state.feedback?.correct) feedback.textContent = 'Correct — ' + p.answerLabel + '. ' + (state.feedback.independent ? 'You solved this attempt on your own.' : 'You worked through it with support. Revisit it later to try on your own.');
  else if (state.feedback) feedback.textContent = 'Not quite yet. Check the information and your calculation, then try again. A hint is here if you need one.';
  else if (state.revealed) feedback.textContent = 'Solution reviewed. Come back later and try it without the steps.';
  renderCoach();
}
function persist(result, independent = false) {
  const state = attempt();
  learning.addOriginal({problem:activeId,result,hints:state.hints,independent,video:state.video,coached:state.coached,at:new Date().toISOString()});
  renderProgress();
}
function showHint() {
  requirePractice();
  const state = attempt();
  if (state.submitted) throw new Error('This attempt is complete. Try again before requesting hints.');
  if (state.hints < problem().hints.length) { state.hints++; persist('hint'); }
  renderAttempt();
  $('#hint-content').scrollIntoView({behavior:'instant',block:'nearest'});
  sayCoach([problem().hints[state.hints-1]]);
  return {problem:activeId,hint:problem().hints[state.hints-1],count:state.hints};
}
function showSolution() {
  requirePractice();
  const state = attempt();
  if (!state.revealed && !state.submitted) { state.revealed = true; persist('revealed'); }
  state.revealed = true;
  renderAttempt();
  sayCoach([problem().method,...problem().solution]);
  return {problem:activeId,solution:problem().method,answer:problem().answer};
}
function checkAnswer(answer) {
  requirePractice();
  const result = gradeAnswer(problem(),attempt(),answer);
  persist(result.correct ? 'correct' : 'incorrect',result.independent);
  if (result.correct) attempt().revealed = true;
  $('#answer-options').querySelectorAll('input').forEach((input) => {
    input.checked = input.value === attempt().selectedAnswer;
    input.disabled = attempt().submitted;
  });
  $('#check-answer').disabled = attempt().submitted;
  renderAttempt();
  renderErrorTag(result.correct);
  coachSpeech.stop();
  coachNarration = [$('#answer-feedback').textContent];
  return {problem:activeId,...result};
}
function renderErrorTag(correct) {
  const node = $('#error-tag');
  if (correct) { node.hidden = true; return; }
  node.hidden = false;
  $('#error-tag-thanks').hidden = true;
  $('#error-tag-options').innerHTML = ERROR_KEYS.map((key) =>
    '<button type="button" class="error-choice" data-error-type="' + key + '">' + escape(ERROR_TYPES[key].label) + '</button>').join('');
}
function tagError(type) {
  if (!Object.hasOwn(ERROR_TYPES, type)) return null;
  const record = examStore.addDiagnosis({ problem: activeId, type });
  const node = $('#error-tag-options');
  node.innerHTML = '';
  $('#error-tag-thanks').hidden = false;
  $('#error-tag-thanks').textContent = ERROR_TYPES[type].remedy;
  renderProgress();
  return record;
}
function retryPractice() {
  requirePractice();
  attempts.set(activeId,newAttempt());
  coachStates.delete(activeId);
  hideVideos(); renderProblem();
  $('#practice-dialog').scrollTop = 0;
  $('#answer-options input').focus({preventScroll:true});
  return {problem:activeId,reset:true};
}
function renderProgress() {
  syncRecords();
  renderLearningMode();
  renderCoachingHistory();
  examRoom.renderNotebookExtras();
  const {explored,independent,revisit,latest} = summarizeProgress(records);
  $('#completed-count').textContent = String(explored);
  $('#independent-count').textContent = String(independent);
  $('#review-count').textContent = String(revisit);
  $('#available-count').textContent = String(ids.length);
  renderHome();
  $('#storage-status').textContent = learning.mode === 'preview' ? 'Parent preview · Not saved' : storageAvailable ? 'Learning saved on this device' : 'Learning for this session only';
  $('#notebook-storage').textContent = learning.mode === 'preview' ? 'Preview activities are temporary. They will not be copied into Pingping’s learning notebook.' : storageAvailable ? 'Saved in this browser on this device. Reloading begins fresh attempts and retains your learning history.' : 'Saving is unavailable. Your learning record lasts for this session.';
  const date = (at) => new Intl.DateTimeFormat('en',{month:'short',day:'numeric',hour:'numeric',minute:'2-digit'}).format(new Date(at));
  const resultText = (record) => ({coach:'Coach’s guided questions opened',video:'Video walkthrough opened',hint:'Hint ' + record.hints + ' opened',revealed:'Solution reviewed',incorrect:'An attempt to learn from',correct:record.independent ? 'Correct · On my own this attempt' : 'Correct · With support this attempt'}[record.result]);
  if (!explored) {
    $('#notebook-content').innerHTML = '<div class="empty-notebook">' + icon('note') + '<h2>Your progress starts here.</h2><p>Try a problem to begin your learning record.</p>' + practiceButton(ids[0],'Start my first practice','button button-primary') + '</div>';
    return;
  }
  $('#notebook-content').innerHTML = ids.filter((id) => latest.has(id)).map((id) => {
    const record = latest.get(id), count = records.filter((item) => item.problem === id).length;
    return '<article class="notebook-card"><div><span class="eyebrow">2026 AMC 8 · PROBLEM ' + problems[id].number + '</span><h2>' + escape(problems[id].title) + '</h2><p>' + resultText(record) + '</p><p>' + count + ' learning ' + (count === 1 ? 'moment' : 'moments') + ' recorded</p></div>' + practiceButton(id,'Return to this problem','button button-primary') + '</article>';
  }).join('') + '<section class="notebook-history"><h3>Your recent learning moments</h3>' + records.slice(-12).reverse().map((record) => '<div class="history-row"><span>Problem ' + problems[record.problem].number + ' · ' + resultText(record) + '</span><small>' + date(record.at) + '</small></div>').join('') + '</section>';
}
function renderTopicBreakdown() {
  const categories = topicBreakdown(problems);
  const container = $('#topic-breakdown');
  if (!container) return;
  const activeCount = filterCategories.length;
  container.innerHTML = '<div class="tb-header"><span class="tb-title">Topic breakdown</span>' +
    (activeCount ? '<button class="tb-clear text-button" data-clear-filters>Clear filter</button>' : '<span class="tb-hint">Tap a bar to filter</span>') +
    '</div>' +
    categories.map(c => {
      const active = filterCategories.includes(c.category);
      return '<button type="button" class="tb-row' + (active ? ' tb-active' : '') + '" data-tb-cat="' + c.category + '">' +
        '<span class="tb-label"><span class="tb-dot" style="background:' + c.color + '"></span>' + c.category + '</span>' +
        '<div class="tb-bar-track"><div class="tb-bar-fill" style="width:' + c.pct + '%;background:' + c.color + '"></div></div>' +
        '<span class="tb-pct">' + c.pct + '%</span>' +
        '<span class="tb-count">' + c.count + '</span>' +
      '</button>';
    }).join('');
}
function rebuildMapGrid() {
  const byYear = {};
  for (const id of ids) {
    if (filterCategories.length && !filterCategories.includes(getProblemCategory(id, problems))) continue;
    const y = problems[id].year;
    if (!byYear[y]) byYear[y] = [];
    byYear[y].push(id);
  }
  $('#available-practice').innerHTML = Object.keys(byYear).sort().reverse().map(year => {
    const yearIds = byYear[year];
    const yrBreakdown = topicBreakdownByYear(problems, +year);
    // A bare coloured dot forces the reader to hunt for a legend. Name the
    // topic next to its share instead, and keep only the three biggest so the
    // year header stays one line; the rest are summarised in a count.
    const TOP = 3;
    const shown = yrBreakdown.slice(0, TOP);
    const rest = yrBreakdown.length - shown.length;
    const hiddenPills = yrBreakdown.slice(TOP).map(c =>
      '<span class="yrb-pill yrb-pill-extra" style="--yrb-c:' + c.color + '">' +
        '<span class="yrb-dot"></span>' +
        '<span class="yrb-name">' + escape(c.category) + '</span>' +
        '<span class="yrb-pct">' + c.pct + '%</span>' +
      '</span>'
    ).join('');
    const yrPills = shown.map(c =>
      '<span class="yrb-pill" style="--yrb-c:' + c.color + '">' +
        '<span class="yrb-dot"></span>' +
        '<span class="yrb-name">' + escape(c.category) + '</span>' +
        '<span class="yrb-pct">' + c.pct + '%</span>' +
      '</span>'
    ).join('') + (rest > 0
      // A tooltip alone hid seven of 2026's ten categories behind a hover that
      // a tablet cannot perform. The chip is a real button: it reveals the rest.
      ? '<span class="yrb-rest"' + (expandedYearMixes.has(String(year)) ? '' : ' hidden') + '>' + hiddenPills + '</span>' +
        '<button type="button" class="yrb-more" data-yrb-more data-count="+' + rest + '" data-expand-label="Show the other ' + rest + ' topic' + (rest === 1 ? '' : 's') + '" aria-expanded="' + (expandedYearMixes.has(String(year)) ? 'true' : 'false') + '" aria-label="Show the other ' + rest + ' topic' + (rest === 1 ? '' : 's') + '">' + (expandedYearMixes.has(String(year)) ? '−' : '+' + rest) + '</button>'
      : '');
    return '<div class="map-year-group">' +
      '<div class="map-year-header">' +
        '<span class="map-year-badge year-' + year + '">' + year + '</span>' +
        '<span class="map-year-count">' + yearIds.length + ' problem' + (yearIds.length > 1 ? 's' : '') + '</span>' +
        (yrPills ? '<span class="yrb-pills">' + yrPills + '</span>' : '') +
      '</div>' +
      '<div class="map-year-grid">' +
        yearIds.map(id =>
          '<button type="button" class="map-problem" data-home-problem="' + id + '" aria-pressed="false" aria-controls="home-selection">' +
            '<span class="map-number">' + problems[id].number + '</span>' +
            '<span class="map-copy"><strong>Problem ' + problems[id].number + '</strong><span class="map-topic"></span></span>' +
            '<span class="map-status"></span>' +
          '</button>'
        ).join('') +
      '</div>' +
    '</div>';
  }).join('');
  // re-apply state from plan
  const plan = homePlan(problems,records,attempts,activeId);
  const selected = plan.items.find(item => item.id === homeSelection) || plan.next;
  for (const item of plan.items) {
    const button = $('#available-practice').querySelector('[data-home-problem="' + item.id + '"]');
    if (!button) continue;
    button.dataset.status = item.status;
    button.setAttribute('aria-pressed',String(item.id === selected.id));
    button.setAttribute('aria-label','Problem ' + item.number + ', ' + item.topic + ', ' + item.label);
    button.querySelector('.map-topic').textContent = item.topic;
    button.querySelector('.map-status').textContent = item.label;
    button.querySelector('.map-number').innerHTML = item.status === 'independent' ? icon('check') : String(item.number);
  }
}
function renderHome() {
  const plan = homePlan(problems,records,attempts,activeId);
  const selected = plan.items.find(item => item.id === homeSelection) || plan.next;
  const suggested = selected.id === plan.next.id;
  $('#next-win-heading').textContent = plan.explored === ids.length ? 'A familiar idea. A fresh try.' : 'A little practice. A new idea.';
  $('#home-record-mode').textContent = learning.mode === 'preview' ? 'Preview · Nothing saved' : storageAvailable ? 'Saved on this device' : 'This session only';
  $('#home-selection-label').textContent = suggested ? 'COACH\u2019S SUGGESTION' : 'YOUR CHOICE';
  $('#home-problem-status').textContent = selected.label;
  $('#home-problem-meta').textContent = problems[selected.id].year + ' AMC 8 \u00b7 Problem ' + selected.number;
  $('#next-problem-title').textContent = selected.title;
  $('#home-reason').textContent = suggested ? plan.reason : selected.continuing
    ? 'Your unfinished attempt is ready to continue.'
    : selected.record ? 'Return to a familiar idea. Take a fresh look when you are ready.'
    : 'Choose your own route. This problem is ready whenever you are.';
  $('#home-practice').textContent = selected.action;
  $('#home-practice').dataset.problem = selected.id;
  const alternative = suggested ? plan.review.find(item => item.id !== selected.id) : plan.next;
  $('#home-secondary').hidden = !alternative;
  if (alternative) {
    $('#home-secondary').textContent = suggested ? 'Revisit Problem ' + alternative.number : 'Coach\u2019s suggestion \u00b7 Problem ' + alternative.number;
    $('#home-secondary').dataset.problem = alternative.id;
  }
  $('#home-coach-message').textContent = selected.record || selected.continuing ? selected.detail
    : 'Try your own approach first. A hint or a guided check is here whenever you want help. You can choose any problem on the map.';
  $('#available-count').textContent = String(ids.length);
  renderTopicBreakdown();
  rebuildMapGrid();
  const fc = $('#available-practice').querySelectorAll('[data-home-problem]').length;
  if (filterCategories.length) $('#available-count').textContent = fc + ' of ' + ids.length;
}
function renderLearningMode() {
  const preview = learning.mode === 'preview';
  $('#learning-mode-name').textContent = preview ? 'Parent preview' : 'Pingping’s learning';
  $('#learning-mode-detail').textContent = preview
    ? 'Try the activities freely. Preview results are not saved to Pingping’s notebook.'
    : learning.storageAvailable ? 'Your learning is saved in this browser. Take your time.'
    : 'Saving is unavailable in this browser. This session will not survive a reload.';
  $('#start-learning-button').hidden = !preview;
  $('#enter-preview-button').hidden = preview;
  $('#reset-learning-button').hidden = preview;
  $('#practice-mode').textContent = preview ? 'Parent preview · Not saved' : learning.storageAvailable ? 'Learning · Saved on this device' : 'Learning · Session only';
}
function showLearningSetup() {
  coachSpeech.stop();
  $('#continue-learning').hidden = !learning.hasSavedRecords;
  $('#learning-clear-note').hidden = !learning.hasSavedRecords;
  $('#confirm-fresh').textContent = learning.hasSavedRecords ? 'Start fresh · Clear saved practice' : 'Start fresh for Pingping';
  $('#learning-dialog-message').textContent = learning.storageAvailable
    ? 'Begin with an empty notebook when Pingping is ready. Parent preview activities will not be copied into learning.'
    : 'Saving is unavailable. You can start an empty notebook for this session, but it will not survive a reload.';
  $('#learning-dialog').showModal();
}
function setLearningMode(fresh) {
  learning.startLearning({fresh});
  coachSpeech.stop(); coachNarration = [];
  attempts.clear(); coachStates.clear(); hideVideos();
  homeSelection = null;
  const url = new URL(location.href); url.searchParams.delete('preview');
  history.replaceState(null, '', url.href);
  $('#learning-dialog').close();
  renderProgress();
  if ($('#practice-dialog').open) renderProblem();
  toast(fresh ? 'A fresh notebook is ready for Pingping.' : 'Your saved learning is ready.');
}
function enterPreview() {
  learning.enterPreview();
  coachSpeech.stop(); coachNarration = [];
  attempts.clear(); coachStates.clear(); hideVideos();
  homeSelection = null;
  const url = new URL(location.href); url.searchParams.set('preview','1');
  history.replaceState(null, '', url.href);
  renderProgress();
  if ($('#practice-dialog').open) renderProblem();
  toast('Parent preview is on. Saved learning stays unchanged.');
}
function choiceButtons(check, selected, attribute) {
  return check.options.map((option) => '<button type="button" class="coach-choice" ' + attribute + '="' + escape(option.id) + '" aria-pressed="' + String(selected?.answer === option.id) + '"' + (selected ? ' disabled' : '') + '>' + escape(option.label) + '</button>').join('');
}
function showCoachFeedback(selector, result) {
  const node = $(selector);
  node.hidden = !result;
  node.textContent = result ? result.feedback : '';
  node.classList.toggle('correct-choice',Boolean(result?.correct));
}
function renderMathData(p) {
  if (p.expression) return '<div class="practice-expression">' + mathLine(p.expression) + '</div>';
  if (p.matrix) return '<table class="number-array" aria-label="Number array, ' + p.matrix.length + ' rows and ' + p.matrix[0].length + ' columns"><tbody>' + p.matrix.map((row) => '<tr>' + row.map((value) => '<td>' + value + '</td>').join('') + '</tr>').join('') + '</tbody></table>';
  return p.facts?.length ? '<ol class="shape-facts" type="I">' + p.facts.map((fact) => '<li>' + escape(fact) + '</li>').join('') + '</ol>' : '';
}
function renderCoach() {
  const g = guide(), c = coachState(), state = attempt();
  $('#coach-corner-heading').textContent = 'Let’s explore Problem ' + problem().number + '.';
  $('#coach-intro').textContent = g.intro;
  $('#coach-status').textContent = state.submitted
    ? 'You have an answer. Check the reasoning, then try the idea with new numbers.'
    : state.revealed ? 'We have looked at a method. Explore why it works, one small step at a time.'
    : c.open ? 'This is guided practice. Choose an idea and I’ll explain it.'
    : state.wrong ? 'You can try again, or we can check one step together.'
    : 'Try your own approach first. Open a guided check whenever you want help.';
  $('#coach-open').hidden = c.open;
  $('#coach-open').textContent = state.revealed ? 'Check my thinking · 2 choices' : 'Guide me · 2 choices';
  $('#coach-check').hidden = !c.open;
  if (c.open) {
    const check = g.checks[c.checkIndex], result = c.answers[c.checkIndex];
    $('#coach-step').textContent = 'SMALL STEP ' + (c.checkIndex + 1) + ' OF ' + g.checks.length;
    $('#coach-question').textContent = check.prompt;
    $('#coach-options').innerHTML = choiceButtons(check,result,'data-coach-answer');
    showCoachFeedback('#coach-feedback',result);
    $('#coach-next').hidden = !result || c.checkIndex === g.checks.length - 1;
    $('#coach-back').textContent = state.revealed ? 'Back to the original problem' : 'Back to my answer';
  }
  $('#similar-entry').hidden = !state.revealed;
  $('#similar-content').hidden = !c.similarOpen;
  $('#similar-open').setAttribute('aria-expanded',String(c.similarOpen));
  $('#similar-open').textContent = c.similarOpen ? 'Similar problem open below' : 'Try a similar problem';
  $('#similar-open').disabled = c.similarOpen;
  if (!c.similarOpen) return;
  const p = g.similar, result = c.similarAnswer;
  $('#similar-label').textContent = p.label;
  $('#similar-prompt').textContent = p.prompt;
  $('#similar-data').innerHTML = renderMathData(p);
  $('#similar-data').hidden = !$('#similar-data').innerHTML;
  $('#similar-options').innerHTML = p.options.map((option,i) => '<label><input type="radio" name="similar-answer" value="' + escape(option.value) + '"' + (i === 0 ? ' required' : '') + (String(c.similarSelection) === String(option.value) ? ' checked' : '') + (result ? ' disabled' : '') + '><span><small>(' + option.letter + ')</small> ' + escape(option.label) + '</span></label>').join('');
  $('#similar-submit').disabled = Boolean(result);
  $('#similar-feedback').hidden = !result;
  $('#similar-feedback').textContent = !result ? '' : result.correct
    ? (result.firstTry ? 'That answer matches. Now check why the method works.' : 'That answer matches on this revisit. The steps below can help you explain it.')
    : 'Let’s work through it together. Read the steps, then try the short reasoning check.';
  $('#similar-explanation').hidden = !result;
  $('#similar-solution').innerHTML = result ? p.solution.map((step) => '<li>' + escape(step) + '</li>').join('') : '';
  $('#reflection-question').textContent = result ? p.reflection.prompt : '';
  $('#reflection-options').innerHTML = result ? choiceButtons(p.reflection,c.reflectionAnswer,'data-reflection-answer') : '';
  showCoachFeedback('#reflection-feedback',c.reflectionAnswer);
  $('#similar-credit').textContent = p.credit;
  $('#similar-source').href = p.sourceUrl;
}
function openCoach() {
  requirePractice();
  const state = attempt();
  if (!state.submitted && !state.revealed && !state.coached) {
    state.coached = true; persist('coach');
  }
  coachState().open = true;
  renderCoach();
  $('#coach-question').focus({preventScroll:true});
  $('#coach-check').scrollIntoView({behavior:'instant',block:'nearest'});
  sayCoach(currentCheckSpeech());
}
function saveCoachResult(kind,result) {
  const alreadyAnswered = learning.coachingRecords.some((record) => record.problem === activeId && record.kind === kind && record.id === result.id);
  if (alreadyAnswered) { result.firstTry = false; if (kind === 'similar') result.independent = false; }
  learning.addCoaching({problem:activeId,kind,...result,at:new Date().toISOString()});
  renderProgress();
}
function submitCoachAnswer(answer) {
  requirePractice();
  const result = answerCoachCheck(guide(),coachState(),answer);
  saveCoachResult('check',result);
  renderCoach();
  $('#coach-feedback').scrollIntoView({behavior:'instant',block:'nearest'});
  sayCoach([result.feedback]);
  return result;
}
function openSimilar() {
  requirePractice();
  if (!attempt().revealed) throw new Error('Complete or review the original problem first.');
  hideVideos(); coachState().similarOpen = true; renderCoach();
  $('#similar-content').scrollIntoView({behavior:'instant',block:'start'});
  sayCoach(spokenProblem(guide().similar));
}
function submitSimilarAnswer(answer) {
  requirePractice();
  if (!attempt().revealed) throw new Error('Complete or review the original problem first.');
  const c = coachState(), result = answerSimilar(guide(),c,answer);
  c.similarSelection = String(answer);
  saveCoachResult('similar',result);
  renderCoach();
  $('#similar-feedback').scrollIntoView({behavior:'instant',block:'nearest'});
  sayCoach([$('#similar-feedback').textContent,...guide().similar.solution,...spokenCheck(guide().similar.reflection)]);
  return result;
}
function submitReflection(answer) {
  requirePractice();
  const result = answerReflection(guide(),coachState(),answer);
  saveCoachResult('reflection',result);
  renderCoach();
  $('#reflection-feedback').scrollIntoView({behavior:'instant',block:'nearest'});
  sayCoach([result.feedback]);
  return result;
}
function renderCoachingHistory() {
  const history = learning.coachingRecords;
  $('#coaching-history').hidden = history.length === 0;
  const label = (record) => record.kind === 'similar' ? 'Adapted practice' : record.kind === 'reflection' ? 'Adapted reasoning check' : 'Guided reasoning check';
  $('#coaching-history').innerHTML = history.length ? '<h3>Coach & similar practice</h3><p class="coaching-history-note">These are learning moments, separate from original AMC attempts. A short check is not a mastery score.</p>' +
    history.slice(-12).reverse().map((record) => '<div class="history-row"><span>Problem ' + problems[record.problem].number + ' · ' + label(record) + '</span><small>' + (record.correct ? 'Correct choice' : 'Reasoning to revisit') + (record.firstTry ? ' · First response' : ' · Revisit') + '</small></div>').join('') : '';
}

function toast(message) {
  $('#toast').textContent = message; $('#toast').hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { $('#toast').hidden = true; },5000);
}
function requirePractice() {
  if (!$('#practice-dialog').open) throw new Error('Start a practice problem first.');
}
function markVideoSupport() {
  coachSpeech.stop();
  if (!attempt().video && !attempt().submitted) { attempt().video = true; persist('video'); }
}
function renderVideos() {
  const videos = walkthroughVideos[activeId] || [];
  $('#video-button').hidden = !videos.length;
  $('#video-unavailable').hidden = videos.length > 0;
  $('#video-unavailable').textContent = videos.length ? '' : problem().videoNote;
  $('#video-recommendations').replaceChildren();
  for (const video of videos) {
    const card = document.createElement('article'); card.className = 'video-card';
    const label = video.selectionBasis ? 'PARENT’S SELECTION' : 'COACH’S PICK';
    card.innerHTML = '<span class="eyebrow">' + label + ' · ' + escape(video.segmentLabel) + '</span><h4>' + escape(video.title) + '</h4><p class="video-channel">' + escape(video.channel) + '</p><p>' + escape(video.reason) + '</p>';
    const actions = document.createElement('div'); actions.className = 'video-card-actions';
    const play = document.createElement('button'); play.type = 'button'; play.className = 'button button-primary'; play.innerHTML = '<svg class="icon" aria-hidden="true"><use href="#i-play"/></svg> Watch here';
    play.addEventListener('click',() => loadWalkthrough(video.id));
    const link = document.createElement('a'); link.className = 'text-button youtube-link'; link.href = video.watchUrl; link.target = '_blank'; link.rel = 'noopener noreferrer'; link.innerHTML = '<svg class="icon" aria-hidden="true"><use href="#i-youtube"/></svg> Open on YouTube';
    link.addEventListener('click',markVideoSupport);
    actions.append(play,link); card.append(actions); $('#video-recommendations').append(card);
  }
}
function openVideoSection() {
  requirePractice();
  coachSpeech.stop();
  $('#video-section').hidden = false;
  $('#video-button').setAttribute('aria-expanded','true');
  $('#video-section').scrollIntoView({behavior:'instant',block:'start'});
  return {problem:activeId,availableVideos:(walkthroughVideos[activeId] || []).map((video) => ({id:video.id,title:video.title,channel:video.channel}))};
}
function loadWalkthrough(videoId) {
  requirePractice();
  const video = (walkthroughVideos[activeId] || []).find((item) => item.id === videoId);
  if (!video) throw new Error('Choose an available walkthrough for this problem.');
  openVideoSection(); stopVideo(); markVideoSupport();
  const embed = new URL('https://www.youtube-nocookie.com/embed/' + video.id);
  for (const [key,value] of Object.entries({playsinline:1,rel:0,autoplay:0,start:video.startSeconds || 0})) embed.searchParams.set(key,String(value));
  if (Number.isInteger(video.endSeconds)) embed.searchParams.set('end',String(video.endSeconds));
  const frame = document.createElement('iframe');
  frame.src = embed.href; frame.title = video.title + ' — ' + video.channel;
  frame.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
  frame.allowFullscreen = true; frame.referrerPolicy = 'strict-origin-when-cross-origin';
  $('#video-player').append(frame); $('#video-player-area').hidden = false;
  $('#youtube-fallback').href = video.watchUrl;
  $('#playing-video-label').textContent = video.channel + ' · ' + video.segmentLabel;
  $('#video-review-note').textContent = video.reviewNote;
  $('#video-player-area').scrollIntoView({behavior:'instant',block:'start'});
  return {problem:activeId,id:video.id,embedUrl:embed.href,fallbackUrl:video.watchUrl,assistedAttempt:attempt().video};
}
function backToProblem() {
  requirePractice(); coachSpeech.stop(); hideVideos();
  $('.problem-column').scrollIntoView({behavior:'instant',block:'start'});
  $('#video-button').focus({preventScroll:true});
  return {problem:activeId,selectedAnswer:attempt().selectedAnswer,videoStopped:true};
}
document.addEventListener('click',(event) => {
  const target = event.target.closest('[data-view],[data-action]');
  if (!target) return;
  if (target.dataset.view) navigate(target.dataset.view,true);
  else if (target.dataset.action === 'practice') openPractice(target.dataset.problem || ids[0]);
});
// A teaching figure carries small labels, so on a phone it has to be opened over
// the page at its own size and panned, not shrunk to fit the column.
const zoomNode = $('#figure-zoom');
const zoomImage = $('#figure-zoom-image');
const closeZoom = () => {
  zoomNode.hidden = true;
  document.body.classList.remove('zooming');
};
const openZoom = (image) => {
  if (!image?.src) return;
  zoomImage.src = image.src;
  zoomImage.alt = image.alt || 'Teaching figure';
  zoomNode.hidden = false;
  document.body.classList.add('zooming');
  $('#figure-zoom-close').focus({preventScroll:true});
};
$('#figure-zoom-close').addEventListener('click',closeZoom);
// Drag to pan: the overlay is wider than the screen, so a mouse or finger drag
// has to move the picture the way a trackpad would.
const zoomScroll = $('#figure-zoom-scroll');
let drag = null;
zoomScroll.addEventListener('pointerdown',(event) => {
  if (event.target !== zoomImage) return;
  drag = {x:event.clientX,y:event.clientY,left:zoomScroll.scrollLeft,top:zoomScroll.scrollTop};
  zoomScroll.setPointerCapture?.(event.pointerId);
});
zoomScroll.addEventListener('pointermove',(event) => {
  if (!drag) return;
  zoomScroll.scrollLeft = drag.left - (event.clientX - drag.x);
  zoomScroll.scrollTop = drag.top - (event.clientY - drag.y);
  event.preventDefault();
});
const endDrag = () => { drag = null; };
zoomScroll.addEventListener('pointerup',endDrag);
zoomScroll.addEventListener('pointercancel',endDrag);
zoomScroll.addEventListener('pointerleave',endDrag);
zoomNode.addEventListener('click',(event) => { if (event.target === zoomNode) closeZoom(); });
document.addEventListener('keydown',(event) => { if (event.key === 'Escape' && !zoomNode.hidden) closeZoom(); });

// Figures inside the practice panel are opened in the zoom overlay; the problem
// figures on the map keep their half-width toggle.
const toggleFigure = (image) => {
  if (image.classList.contains('easy-read-figure')) { openZoom(image); return; }
  const expanded = image.classList.toggle('expanded');
  image.setAttribute('aria-label',expanded ? 'Shrink the figure' : 'Enlarge or shrink the figure');
};
document.addEventListener('click',(event) => {
  const image = event.target.closest('.problem-figure, .easy-read-figure');
  if (image) toggleFigure(image);
});
document.addEventListener('keydown',(event) => {
  if (event.key !== 'Enter' && event.key !== ' ') return;
  const image = event.target.closest?.('.problem-figure, .easy-read-figure');
  if (!image) return;
  event.preventDefault();
  toggleFigure(image);
});
$('#available-practice').addEventListener('click',event => {
  const more = event.target.closest('[data-yrb-more]');
  if (more) {
    // Expanding a summary is a read, not a navigation: toggle the hidden pills
    // in place and remember the state so a later re-render keeps them open.
    const group = more.closest('.map-year-group');
    const year = group.querySelector('.map-year-badge').textContent.trim();
    const rest = group.querySelector('.yrb-rest');
    const open = more.getAttribute('aria-expanded') !== 'true';
    more.setAttribute('aria-expanded', String(open));
    more.textContent = open ? '−' : more.dataset.count;
    more.setAttribute('aria-label', open ? 'Show fewer topics' : more.dataset.expandLabel);
    rest.hidden = !open;
    if (open) expandedYearMixes.add(year); else expandedYearMixes.delete(year);
    return;
  }
  const button = event.target.closest('[data-home-problem]');
  if (!button) return;
  homeSelection = null;
  openPractice(button.dataset.homeProblem);
  renderHome();
});
$('#topic-breakdown').addEventListener('click',event => {
  const catBtn = event.target.closest('[data-tb-cat]');
  const clearBtn = event.target.closest('[data-clear-filters]');
  if (clearBtn) {
    filterCategories = [];
    renderHome();
    return;
  }
  if (!catBtn) return;
  const cat = catBtn.dataset.tbCat;
  const idx = filterCategories.indexOf(cat);
  if (idx >= 0) filterCategories.splice(idx, 1);
  else filterCategories.push(cat);
  renderHome();
});
$('#home-secondary').addEventListener('click',() => {
  homeSelection = $('#home-secondary').dataset.problem;
  renderHome();
  $('#home-practice').focus({preventScroll:true});
});
$('#home-practice').addEventListener('click',() => {
  const id = $('#home-practice').dataset.problem;
  const state = attempts.get(id);
  // A completed/revealed attempt needs an explicit fresh try; unfinished help stays attached.
  const fresh = state?.submitted || state?.revealed;
  homeSelection = null;
  openPractice(id);
  if (fresh) retryPractice();
});
$('#answer-form').addEventListener('change',(event) => { if (event.target.name === 'answer') attempt().selectedAnswer = event.target.value; });
$('#error-tag-options').addEventListener('click',(event) => {
  const button = event.target.closest('[data-error-type]');
  if (button) tagError(button.dataset.errorType);
});
$('#exam-year-list').addEventListener('click',(event) => {
  const button = event.target.closest('[data-exam-year]');
  if (button) examRoom.selectYear(button.dataset.examYear);
});
$('#exam-start').addEventListener('click',() => { if (examRoom.selectedYear !== null) examRoom.begin(examRoom.selectedYear); });
$('#exam-options').addEventListener('change',(event) => { if (event.target.name === 'exam-answer') examRoom.choose(event.target.value); });
$('#exam-grid').addEventListener('click',(event) => {
  const cell = event.target.closest('[data-exam-jump]');
  if (cell) examRoom.jump(Number(cell.dataset.examJump));
});
$('#exam-prev').addEventListener('click',() => examRoom.jump((examRoom.active?.current ?? 0) - 1));
$('#exam-next').addEventListener('click',() => {
  const active = examRoom.active;
  if (!active) return;
  examRoom.jump(active.current === active.ids.length - 1 ? 0 : active.current + 1);
});
$('#exam-flag').addEventListener('click',() => examRoom.flag());
$('#exam-submit').addEventListener('click',() => {
  const active = examRoom.active;
  if (!active) return;
  const answered = active.ids.filter((id) => active.answers[id] !== undefined).length;
  const message = answered < active.ids.length
    ? 'You have answered ' + answered + ' of ' + active.ids.length + '. A blank scores the same as a wrong answer. Hand in now?'
    : 'Hand in this paper?';
  if (window.confirm(message)) examRoom.submitExam(false);
});
$('#drill-start').addEventListener('click',() => examRoom.startDrill());
$('#drill-questions').addEventListener('input',() => examRoom.updateDrillProgress());
$('#drill-submit').addEventListener('click',() => examRoom.submitDrill());
$('#drill-cancel').addEventListener('click',() => examRoom.cancelDrill());
$('#answer-form').addEventListener('submit',(event) => {
  event.preventDefault();
  const choice = new FormData(event.currentTarget).get('answer');
  if (choice) checkAnswer(choice);
});
$('#previous-problem').addEventListener('click',() => openPractice(ids[ids.indexOf(activeId)-1]));
$('#next-problem').addEventListener('click',() => openPractice(ids[ids.indexOf(activeId)+1]));
$('#close-practice').addEventListener('click',() => $('#practice-dialog').close());
$('#practice-dialog').addEventListener('close',() => { coachSpeech.stop(); coachNarration = []; hideVideos(); document.body.classList.remove('dialog-open'); renderProgress(); });
$('#hint-button').addEventListener('click',showHint);
$('#reveal-button').addEventListener('click',showSolution);
$('#retry-button').addEventListener('click',retryPractice);
$('#video-button').addEventListener('click',openVideoSection);
$('#back-to-problem').addEventListener('click',backToProblem);
$('#visit-coach').addEventListener('click',() => { $('#coaching-area').scrollIntoView({behavior:'instant',block:'start'}); $('#coach-open').hidden ? $('#coach-question').focus({preventScroll:true}) : $('#coach-open').focus({preventScroll:true}); });
$('#coach-open').addEventListener('click',openCoach);
$('#coach-options').addEventListener('click',(event) => { const button = event.target.closest('[data-coach-answer]'); if (button && !button.disabled) submitCoachAnswer(button.dataset.coachAnswer); });
$('#coach-next').addEventListener('click',() => { nextCoachCheck(guide(),coachState()); renderCoach(); $('#coach-question').focus({preventScroll:true}); sayCoach(currentCheckSpeech()); });
$('#coach-back').addEventListener('click',() => { coachSpeech.stop(); $('.problem-column').scrollIntoView({behavior:'instant',block:'start'}); $('#practice-heading').focus({preventScroll:true}); });
$('#similar-open').addEventListener('click',openSimilar);
$('#similar-form').addEventListener('change',(event) => { if (event.target.name === 'similar-answer') coachState().similarSelection = event.target.value; });
$('#similar-form').addEventListener('submit',(event) => { event.preventDefault(); const choice = new FormData(event.currentTarget).get('similar-answer'); if (choice !== null) submitSimilarAnswer(choice); });
$('#reflection-options').addEventListener('click',(event) => { const button = event.target.closest('[data-reflection-answer]'); if (button && !button.disabled) submitReflection(button.dataset.reflectionAnswer); });
$('#similar-retry').addEventListener('click',() => { retrySimilar(coachState()); coachState().similarSelection = null; renderCoach(); $('#similar-options input').focus(); sayCoach(spokenProblem(guide().similar)); });
$('#coach-voice').addEventListener('change',(event) => coachSpeech.setVoice(event.target.value));
$('#coach-mute').addEventListener('click',() => coachSpeech.setMuted(!coachSpeech.state.muted));
$('#coach-listen').addEventListener('click',() => { requirePractice(); sayCoach(coachNarration.length ? coachNarration : [guide().intro]); });
$('#coach-stop').addEventListener('click',() => coachSpeech.stop());
$('#solution-listen').addEventListener('click',() => { requirePractice(); if (attempt().revealed) sayCoach([problem().method,...problem().solution]); });
$('#easy-read-listen').addEventListener('click',() => { requirePractice(); sayCoach(problem().easyRead || []); });
$('#start-learning-button').addEventListener('click',showLearningSetup);
$('#reset-learning-button').addEventListener('click',showLearningSetup);
$('#enter-preview-button').addEventListener('click',enterPreview);
$('#confirm-fresh').addEventListener('click',() => setLearningMode(true));
$('#continue-learning').addEventListener('click',() => setLearningMode(false));
$('#cancel-learning').addEventListener('click',() => $('#learning-dialog').close());

window.addEventListener('hashchange',() => { if (location.hash !== '#main') navigate(location.hash.slice(1),true); });
window.addEventListener('storage',(event) => {
  if (event.key !== null && !Object.values(learningStorageKeys).includes(event.key)) return;
  if (learning.mode === 'preview') return;
  learning.refresh();
  // Never submit an attempt begun before a fresh start in another tab.
  coachSpeech.stop(); coachNarration = [];
  attempts.clear(); coachStates.clear(); hideVideos();
  homeSelection = null;
  renderProgress();
  if ($('#practice-dialog').open) renderProblem();
});
window.addEventListener('pagehide',() => { coachSpeech.stop(); stopVideo(); });
document.addEventListener('visibilitychange',() => { if (document.hidden) coachSpeech.stop(); });
renderProgress();
navigate(location.hash.slice(1));
const requestedProblem = new URL(location.href).searchParams.get('problem');
if (requestedProblem && Object.hasOwn(problems,requestedProblem)) openPractice(requestedProblem);

const modelContext = document.modelContext;
if (modelContext?.registerTool) {
  const lifecycle = new AbortController();
  const objectSchema = (properties = {},required = []) => ({type:'object',properties,required,additionalProperties:false});
  const register = (name,title,description,inputSchema,readOnlyHint,execute) => {
    try { Promise.resolve(modelContext.registerTool({name,title,description,inputSchema,annotations:{readOnlyHint},execute},{signal:lifecycle.signal})).catch(() => {}); } catch { /* Optional browser capability. */ }
  };
  register('read_practice_progress','Read practice progress','Read the actual device-local records, available questions, and current attempt.',objectSchema(),true,() => ({
    reviewedProblemsAvailable:ids.length,examEditions:YEARS,availableProblems:ids.map((id) => ({id,number:problems[id].number})),
    mode:learning.mode,records:learning.records,coachingRecords:learning.coachingRecords,activeProblem:activeId,practiceOpen:$('#practice-dialog').open,
    submitted:attempt().submitted,selectedAnswer:attempt().selectedAnswer,hintsUsed:attempt().hints,
    coachUsed:attempt().coached,videoUsed:attempt().video,videoOpen:$('#practice-dialog').open && !$('#video-section').hidden,activeEmbed:$('#video-player iframe')?.src || null,
    choices:problem().options,videos:(walkthroughVideos[activeId] || []).map((video) => ({id:video.id,segment:video.segmentLabel,reviewStatus:video.selectionBasis ? 'parent-selected; coach review pending' : 'coach-reviewed'}))
  }));
  register('start_practice_problem','Open a reviewed AMC 8 problem','Open or resume a reviewed question, preserving each question’s attempt while switching. Use retry_practice_problem to reset.',objectSchema({problemId:{type:'string',enum:ids}},['problemId']),false,(input) => { if (!ids.includes(input?.problemId)) throw new Error('Choose an available reviewed problem.'); return openPractice(input.problemId); });
  register('submit_practice_answer','Submit a practice answer','Check a current choice and record the attempt. Use a numeric value for numeric choices, or A–E for text choices.',objectSchema({answer:{type:['integer','string']}},['answer']),false,(input) => {
    if (!['number','string'].includes(typeof input?.answer)) throw new Error('Provide an answer from the current question.');
    return checkAnswer(input.answer);
  });
  register('request_practice_hint','Show the next hint','Show and record the next staged hint for the current question.',objectSchema(),false,showHint);
  register('reveal_practice_solution','Reveal the solution','Reveal the explanation and record solution support for an unfinished attempt.',objectSchema(),false,showSolution);
  register('retry_practice_problem','Start a new attempt','Reset only the current question’s attempt. Keep saved learning records and other questions unchanged.',objectSchema(),false,retryPractice);
  register('open_recommended_walkthrough','Open a video walkthrough','Load an available segment for the current question and record support for an unfinished attempt. The card distinguishes coach-reviewed and parent-selected videos. The learner presses play to begin.',objectSchema({videoId:{type:'string'}},['videoId']),false,(input) => loadWalkthrough(input?.videoId));
  register('return_to_practice_problem','Return from video to the problem','Stop and remove the video while preserving the current answer and attempt state.',objectSchema(),false,backToProblem);
  window.addEventListener('pagehide',() => lifecycle.abort(),{once:true});
}
