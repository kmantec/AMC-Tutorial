// Drives the real app in jsdom for 2022 problems 1-5 using isolated synthetic storage.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { JSDOM } from 'jsdom';
import { problems } from './problems.js';
import { coachGuides } from './coach-content.js';

const html = fs.readFileSync(new URL('./index.html', import.meta.url), 'utf8');
const dom = new JSDOM(html, { url: 'https://kmantec.github.io/AMC-Tutorial/', pretendToBeVisual: true });
const w = dom.window, errors = [], registrations = new Map();
w.addEventListener('error', (event) => { errors.push(event.error || event.message); event.preventDefault(); });
w.HTMLElement.prototype.scrollIntoView = function () {};
w.scrollTo = () => {};
w.HTMLDialogElement.prototype.showModal = function () { this.open = true; };
w.HTMLDialogElement.prototype.close = function () { this.open = false; this.dispatchEvent(new w.Event('close')); };
w.document.modelContext = { registerTool(tool) { registrations.set(tool.name, tool); } };
Object.assign(globalThis, { window: w, document: w.document, location: w.location, history: w.history, FormData: w.FormData });
await import('./app.js?e2e2022=1');

const q = (selector) => { const found = w.document.querySelector(selector); assert.ok(found, 'Missing element: ' + selector); return found; };
const click = (selector) => { q(selector).click(); assert.deepEqual(errors, []); };
const open = (id) => registrations.get('start_practice_problem').execute({ problemId: id });
const answer = (value) => registrations.get('submit_practice_answer').execute({ answer: value });
const close = () => q('#practice-dialog').close();

let passed = 0;
for (const id of ['2022-1', '2022-2', '2022-3', '2022-4', '2022-5']) {
  const problem = problems[id];
  open(id);
  assert.equal(q('#problem-title').textContent.trim().length > 0, true, id + ' has a title');
  assert.equal(q('#suggested-pace').textContent, 'Suggested pace: within ' + problem.suggestedPace, id + ' pace');
  assert.equal(q('#options').children.length, 5, id + ' renders five choices');

  const figure = w.document.querySelector('.problem-figure img');
  if (problem.diagram) {
    assert.ok(figure, id + ' must show its figure');
    assert.equal(figure.getAttribute('src'), problem.diagram.replace('./', ''), id + ' figure path');
    assert.equal(figure.naturalWidth > -1, true);
  } else {
    assert.equal(figure, null, id + ' should not invent a figure');
  }

  const result = answer(problem.answer);
  assert.equal(result.correct, true, id + ' accepts its own answer');
  assert.equal(result.independent, true, id + ' first try is independent');

  click('#coach-open');
  const guide = coachGuides[id];
  for (const check of guide.checks) {
    for (const option of check.options) {
      assert.ok(w.document.querySelector(`[data-coach-answer="${option.id}"]`), id + ' renders coach option ' + option.id);
    }
    click(`[data-coach-answer="${check.options.find((option) => option.correct).id}"]`);
    const next = w.document.querySelector('#coach-next');
    if (next && !next.hidden) next.click();
    assert.deepEqual(errors, []);
  }
  close();
  passed += 1;
}

for (const id of ['2022-1', '2022-4']) {
  open(id);
  const figure = w.document.querySelector('.problem-figure img');
  click('.problem-figure');
  assert.match(figure.className, /expanded/, id + ' figure expands on click');
  click('.problem-figure');
  assert.doesNotMatch(figure.className, /expanded/, id + ' figure collapses again');
  close();
}

assert.deepEqual(errors, [], 'No console or window errors while driving 2022');
console.log(`2022 e2e: ${passed}/5 problems opened, answered and coached with figures intact`);
