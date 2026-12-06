import assert from 'node:assert/strict';
import { coachGuides } from './coach-content.js';
import { problems } from './problems.js';
import { newAttempt, gradeAnswer, validRecords, summarizeProgress } from './practice-state.js';
import { newCoachState, answerCoachCheck, nextCoachCheck, answerSimilar, retrySimilar, answerReflection } from './coaching-state.js';

assert.deepEqual(Object.keys(coachGuides),Object.keys(problems));
const adaptationIds = new Set();
for (const [id,g] of Object.entries(coachGuides)) {
  assert.equal(g.checks.length,2);
  assert.ok(g.intro);
  for (const check of [...g.checks,g.similar.reflection]) {
    assert.equal(check.options.length,2);
    assert.equal(new Set(check.options.map((option) => option.id)).size,2);
    assert.equal(check.options.filter((option) => option.correct === true).length,1);
    assert.ok(check.options.every((option) => typeof option.correct === 'boolean' && option.feedback.length > 20));
  }
  assert.equal(g.similar.sourceProblem,id);
  assert.equal(g.similar.sourceUrl,problems[id].sourceUrl);
  assert.match(g.similar.label,/not an official AMC question/);
  assert.ok(g.similar.options.length>=2 && g.similar.options.length<=5,id + ' adaptation offers 2 to 5 choices');
  assert.equal(new Set(g.similar.options.map((option) => option.value)).size,g.similar.options.length,id + ' choices must be distinct');
  assert.ok(g.similar.options.some((option) => option.value === g.similar.answer));
  assert.ok(!Object.hasOwn(problems,g.similar.id));
  adaptationIds.add(g.similar.id);
  const state = newCoachState(), other = newCoachState();
  assert.throws(() => answerCoachCheck(g,state,g.checks[0].options[0].id),/Open/);
  state.open = true;
  assert.throws(() => nextCoachCheck(g,state),/Choose/);
  assert.throws(() => answerCoachCheck(g,state,'invalid'),/Choose/);
  const wrong = g.checks[0].options.find((option) => !option.correct);
  assert.equal(answerCoachCheck(g,state,wrong.id).correct,false);
  assert.throws(() => answerCoachCheck(g,state,g.checks[0].options.find((option) => option.correct).id),/already/);
  assert.equal(state.answers[0].correct,false,'A second choice cannot erase a first wrong response');
  assert.equal(other.answers.length,0,'Coaching stays local to each question');
  nextCoachCheck(g,state);
  const correct = g.checks[1].options.find((option) => option.correct);
  assert.equal(answerCoachCheck(g,state,correct.id).correct,true);
  assert.throws(() => nextCoachCheck(g,state),/no more/);
  assert.throws(() => answerSimilar(g,state,g.similar.answer),/Open/);
  state.similarOpen = true;
  assert.throws(() => answerReflection(g,state,g.similar.reflection.options[0].id),/Try/);
  assert.throws(() => answerSimilar(g,state,'invalid'),/Choose/);
  const wrongSimilar = g.similar.options.find((option) => option.value !== g.similar.answer);
  const result = answerSimilar(g,state,wrongSimilar.value);
  assert.equal(result.correct,false);
  assert.equal(result.independent,false);
  assert.equal(result.firstTry,true);
  assert.throws(() => answerSimilar(g,state,g.similar.answer),/already/);
  const reflection = g.similar.reflection.options.find((option) => option.correct);
  assert.equal(answerReflection(g,state,reflection.id).correct,true);
  assert.throws(() => answerReflection(g,state,reflection.id),/already/);
  retrySimilar(state);
  assert.equal(state.similarAnswer,null);
  assert.equal(state.similarSeen,true);
  const retry = answerSimilar(g,state,g.similar.answer);
  assert.equal(retry.correct,true);
  assert.equal(retry.independent,false,'Seeing a solution before retry is not fresh independent evidence');
  assert.equal(retry.firstTry,false);
  assert.equal(answerReflection(g,state,reflection.id).firstTry,false);
}
assert.equal(adaptationIds.size,Object.keys(problems).length);
const expression = coachGuides['2026-1'].similar.expression;
const terms = expression.replaceAll('−','-').replaceAll(' ','').match(/[+-]?\d+/g).map(Number);
assert.equal(terms.length,12);
assert.equal(terms.reduce((sum,value) => sum + value,0),22);
assert.equal(coachGuides['2026-1'].similar.answer,22);
const matrix = coachGuides['2026-2'].similar.matrix;
assert.deepEqual(matrix.map((row) => row.length),[7,7,7,7,7]);
assert.deepEqual([2,3,4].map((n) => matrix.flat().filter((value) => value === n).length),[20,12,3]);
assert.equal(matrix.flat().reduce((sum,value) => sum+value,0),88);
assert.equal(coachGuides['2026-2'].similar.answer,88);
assert.deepEqual([6*6,4*Math.sqrt(100),9+12+Math.hypot(9,12)],[36,40,36]);
assert.equal(coachGuides['2026-3'].similar.answer,'A');
const percentPractice = coachGuides['2026-4'].similar;
assert.match(percentPractice.prompt,/25%/);
assert.match(percentPractice.prompt,/20%/);
assert.equal((100 - 25) + (100 - 25) / 5,90);
assert.equal(percentPractice.answer,90);
assert.deepEqual(percentPractice.options.map((option) => option.value),[95,90]);
const travelPractice = coachGuides['2026-5'].similar;
assert.match(travelPractice.prompt,/150 miles/);
assert.match(travelPractice.prompt,/3 hours 15 minutes/);
assert.match(travelPractice.prompt,/60 miles per hour/);
assert.equal(150 / 60 * 60,150);
assert.equal(3 * 60 + 15 - 150,45);
assert.equal((3.25 - 150 / 60) * 60,45);
assert.equal(travelPractice.answer,45);
assert.deepEqual(travelPractice.options.map((option) => option.value),[45,75]);
assert.deepEqual(travelPractice.options.filter((option) => (195 - option.value) / 60 * 60 === 150).map((option) => option.value),[45]);
assert.equal(travelPractice.reflection.options.find((option) => option.correct).id,'false');
const sandwichPractice = coachGuides['2019-1'].similar;
assert.equal(Math.floor(40 / 7.5),5);
assert.equal(40 - 5 * 7.5,2.5);
assert.equal(Math.floor(2.5 / 1),2);
assert.equal(sandwichPractice.answer,7);
assert.deepEqual(sandwichPractice.options.map((option) => option.value),[7,9]);
assert.match(sandwichPractice.facts[0],/40\.00/);
assert.match(sandwichPractice.facts[1],/7\.50/);
assert.equal(sandwichPractice.reflection.options.find((option) => option.correct).id,'true');
assert.equal(Object.keys(problems).length,Object.keys(coachGuides).length,'Every problem has exactly one coach guide');
assert.equal(16*(1-1/4),12);
assert.equal(coachGuides['2025-16'].similar.reflection.options.find((option) => option.correct).id,'false');
assert.equal(coachGuides['2025-17'].similar.reflection.options.find((option) => option.correct).id,'true');
assert.equal(coachGuides['2025-18'].similar.reflection.options.find((option) => option.correct).id,'true');
assert.equal(coachGuides['2025-19'].similar.reflection.options.find((option) => option.correct).id,'false');
assert.equal(coachGuides['2025-20'].similar.reflection.options.find((option) => option.correct).id,'true');
assert.equal(coachGuides['2025-21'].similar.reflection.options.find((option) => option.correct).id,'true');
assert.equal(coachGuides['2025-22'].similar.reflection.options.find((option) => option.correct).id,'true');
assert.equal(coachGuides['2025-23'].similar.reflection.options.find((option) => option.correct).id,'true');
assert.equal(coachGuides['2025-24'].similar.reflection.options.find((option) => option.correct).id,'true');
assert.equal(coachGuides['2025-25'].similar.reflection.options.find((option) => option.correct).id,'true');
assert.equal(coachGuides['2025-21'].checks.length,2);
assert.equal(coachGuides['2025-25'].similar.reflection.options.filter((option) => option.correct).length,1,'One correct option per reflection');
assert.equal((3 - 5*3 + 20) % 10,coachGuides['2024-1'].similar.answer);
assert.equal(coachGuides['2024-1'].similar.answer,8);
assert.equal(coachGuides['2024-1'].similar.options.length,2);
assert.equal(coachGuides['2024-1'].checks.length,2);
assert.equal(coachGuides['2024-1'].similar.reflection.options.find((option) => option.correct).id,'true');
assert.equal(coachGuides['2024-1'].similar.reflection.options.filter((option) => option.correct).length,1,'One correct option per reflection');
assert.ok(Math.abs(66/22+120/48+66/1650-coachGuides['2024-2'].similar.answer)<1e-12);
assert.equal(coachGuides['2024-2'].similar.answer,5.54);
assert.equal(coachGuides['2024-2'].checks.length,2);
assert.equal(coachGuides['2024-2'].similar.reflection.options.find((option) => option.correct).id,'true');
assert.equal(6*6-3*3,coachGuides['2024-3'].similar.answer);
assert.equal(coachGuides['2024-3'].similar.answer,27);
assert.deepEqual(coachGuides['2024-3'].similar.options.map((option) => option.value),[27,36]);
assert.equal(coachGuides['2024-3'].similar.reflection.options.find((option) => option.correct).id,'true');
assert.equal(66-coachGuides['2024-4'].similar.answer,64);
assert.equal(coachGuides['2024-4'].similar.answer,2);
assert.match(coachGuides['2024-4'].similar.prompt,/1 to 11/);
assert.equal(coachGuides['2024-4'].similar.reflection.options.find((option) => option.correct).id,'true');
{
  const sums = [];
  for (let a = 1; a <= 6; a++) for (let b = 1; b <= 6; b++) if ((a*b) % 4 === 0) sums.push(a+b);
  const reachable = new Set(sums);
  assert.ok(!reachable.has(coachGuides['2024-5'].similar.answer),'The adapted answer must be an unreachable sum');
  assert.ok(reachable.has(coachGuides['2024-5'].similar.options.find((option) => option.value !== coachGuides['2024-5'].similar.answer).value));
}
assert.equal(coachGuides['2024-5'].similar.answer,11);
assert.equal(coachGuides['2024-5'].similar.reflection.options.find((option) => option.correct).id,'true');
// 2024 Problems 11-15 adaptations: geometry, equation building, path counting, shortest paths, digits.
assert.equal(0.5*8*(coachGuides['2024-11'].similar.answer-9),16);
assert.equal(coachGuides['2024-11'].similar.answer,13);
assert.equal(coachGuides['2024-11'].similar.reflection.options.find((option) => option.correct).id,'true');
assert.equal(4*25+10,110);
assert.equal(25+26+28+31,110);
assert.equal(coachGuides['2024-12'].similar.answer,31);
assert.equal(coachGuides['2024-12'].similar.reflection.options.find((option) => option.correct).id,'false');
function hopCount(hops) {
  const seen = new Set();
  const walk = (height, sequence) => {
    if (sequence.length === hops) { if (height === 0) seen.add(sequence.join('')); return; }
    walk(height+1, sequence.concat('U'));
    if (height-1 >= 0) walk(height-1, sequence.concat('D'));
  };
  walk(0, []);
  return seen.size;
}
assert.equal(hopCount(6),5);
assert.equal(hopCount(8),14);
assert.equal(coachGuides['2024-13'].similar.answer,hopCount(8));
assert.equal(coachGuides['2024-13'].similar.reflection.options.find((option) => option.correct).id,'true');
assert.equal(7+12,19);
assert.equal(coachGuides['2024-14'].similar.answer,19);
assert.equal(coachGuides['2024-14'].similar.reflection.options.find((option) => option.correct).id,'true');
assert.equal(7*136,952);
assert.equal(new Set('136952').size,6);
assert.equal(coachGuides['2024-15'].similar.answer,136+952);
assert.equal(coachGuides['2024-15'].similar.reflection.options.find((option) => option.correct).id,'true');
assert.equal(coachGuides['2024-16'].similar.answer,12);
assert.equal(coachGuides['2024-16'].similar.reflection.options.find((option) => option.correct).id,'false');
assert.equal(coachGuides['2024-17'].similar.answer,74);
assert.equal(coachGuides['2024-17'].similar.reflection.options.find((option) => option.correct).id,'true');
assert.equal(coachGuides['2024-18'].similar.answer,150);
assert.equal(coachGuides['2024-18'].similar.reflection.options.find((option) => option.correct).id,'true');
assert.equal(coachGuides['2024-19'].similar.answer,5);
assert.equal(coachGuides['2024-19'].similar.reflection.options.find((option) => option.correct).id,'true');
assert.equal(coachGuides['2024-20'].similar.answer,8);
assert.equal(coachGuides['2024-20'].similar.reflection.options.find((option) => option.correct).id,'true');
// 2023 problems 1-5: two checks each, a labelled adaptation, and one correct reflection option.
const grid23 = [
  [37,36,35,34,33,32,31],
  [38,17,16,15,14,13,30],
  [39,18,5,4,3,12,29],
  [40,19,6,1,2,11,28],
  [41,20,7,8,9,10,27],
  [42,21,22,23,24,25,26],
  [43,44,45,46,47,48,49],
];
const isPrime23 = (n) => n > 1 && [2,3,5,7].every((d) => n === d || n % d !== 0);
// 2023-1 adapted: (9 × 3 + 4) − (9 + 3 × 4), recomputed rather than trusted.
assert.equal((9*3+4)-(9+3*4),coachGuides['2023-1'].similar.answer);
assert.equal(coachGuides['2023-1'].similar.reflection.options.find((option) => option.correct).id,'false');
// 2023-2 adapted: one fold, cut on the folded edge -> two mirrored holes.
assert.equal(coachGuides['2023-2'].similar.answer,'A');
assert.equal(coachGuides['2023-2'].similar.reflection.options.find((option) => option.correct).id,'true');
// 2023-3 adapted: W = 50 − 0.7 × 20.
assert.equal(50-0.7*20,coachGuides['2023-3'].similar.answer);
assert.equal(coachGuides['2023-3'].similar.reflection.options.find((option) => option.correct).id,'true');
// 2023-4 adapted: the anti-diagonal's shaded squares are 43, 21, 13 and 31.
assert.deepEqual([grid23[6][0],grid23[5][1],grid23[1][5],grid23[0][6]],[43,21,13,31]);
assert.equal([43,21,13,31].filter(isPrime23).length,coachGuides['2023-4'].similar.answer);
assert.equal(coachGuides['2023-4'].similar.reflection.options.find((option) => option.correct).id,'false');
// 2023-5 adapted: 20/150 = 2/15, so 400 carp means 3000 fish.
assert.equal(400/(20/150),coachGuides['2023-5'].similar.answer);
assert.equal(coachGuides['2023-5'].similar.reflection.options.find((option) => option.correct).id,'false');

const attempt = newAttempt();
attempt.coached = true;
assert.equal(gradeAnswer(problems['2026-1'],attempt,18).independent,false);
const untouched = newAttempt();
assert.equal(gradeAnswer(problems['2026-2'],untouched,53).independent,true);
const saved = validRecords([{problem:'2026-1',result:'coach',hints:0,independent:false,coached:true,at:'2026-09-27T00:00:00Z'}],problems);
assert.equal(saved.length,1);
assert.equal(summarizeProgress(saved).independent,0);
console.log('Verified coaching: ten binary checks, five checked adaptations, reflection feedback, gated state, duplicate protection, retries, and assisted original grading.');
