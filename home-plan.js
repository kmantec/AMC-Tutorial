import { summarizeProgress } from './practice-state.js';

// Descriptive topic labels, never hints or inferred skill ratings.
export const homeTopics = {
  '2026-1': ['Arithmetic', 'Explore an arithmetic expression.'],
  '2026-2': ['Number arrays', 'Explore a number array.'],
  '2026-3': ['Geometry', 'Explore shapes and perimeter.'],
  '2026-4': ['Percentages', 'Explore changing percentages.'],
  '2026-5': ['Speed & time', 'Explore a journey with a stop.'],
  '2022-1': ['Geometry · area on a grid', 'Measure a tilted shape by its diagonals.'],
  '2022-2': ['Algebra · custom operations', 'Read two made-up operations inside-out.'],
  '2022-3': ['Number theory · factors and ordering', 'Count ordered triples with a fixed product.'],
  '2022-4': ['Geometry · composition of reflections', 'Turn two mirrors into one rotation.'],
  '2022-5': ['Algebra · ages', 'Move three ages to the present before adding.'],
  '2022-6': ['Algebra · arithmetic sequences', 'Use the middle of three equally spaced numbers as their average.'],
  '2022-7': ['Rates · unit conversion', 'Match the units before dividing.'],
  '2022-8': ['Number theory · telescoping products', 'Stack the fractions and cancel the middle block.'],
  '2022-9': ['Patterns · geometric sequences', 'Halve the gap above room temperature.'],
  '2022-10': ['Rates · graph interpretation', 'Read a trip graph: height, plateau, and descent width.'],
  '2022-11': ['Counting · invariants', 'Turn a count of pieces into a count of cuts.'],
  '2022-12': ['Probability · squares', 'Read two spinners as a two-digit number.'],
  '2022-13': ['Algebra · counting a range', 'Let the small number be the variable.'],
  '2022-14': ['Combinatorics · restricted arrangements', 'Place the E’s before anything else.'],
  '2022-15': ['Data · rate and slope', 'Compare price per ounce, not price.'],
  '2022-16': ['Algebra · averages as sums', 'Turn three averages into three sums.'],
  '2022-17': ['Number theory · units digits', 'Find where the terms stop mattering.'],
  '2022-18': ['Geometry · midpoints and area', 'Join the midpoints and see a rhombus.'],
  '2022-19': ['Statistics · median positions', 'Watch the 10th and 11th scores.'],
  '2022-20': ['Algebra · equal sums in a grid', 'Use the complete row and one inequality.'],
  '2022-21': ['Ratios · weighted averages', 'Two halves of different sizes do not average equally.'],
  '2022-22': ['Rate and time · timetables', 'Write both arrival times before comparing.'],
  '2022-23': ['Counting · casework', 'A diagonal is a line with different rules.'],
  '2022-24': ['Geometry · nets and volume', 'A flat total hides a real edge.'],
  '2022-25': ['Probability · recursion', 'One number, updated hop by hop.'],
};

// Map every topic string to a parent category for the breakdown chart.
const parentCategory = {
  'Arithmetic': 'Arithmetic',
  'Geometry': 'Geometry',
  'Number arrays': 'Arithmetic',
  'Percentages': 'Arithmetic',
  'Speed & time': 'Rates & Speed',
  'Arithmetic · organized counting': 'Arithmetic',
  'Arithmetic · successive percent changes': 'Arithmetic',
  'Arithmetic · budgeting': 'Arithmetic',
  'Geometry · perimeter and area': 'Geometry',
  'Geometry · area from a diagram': 'Geometry',
  'Geometry · rhombus area': 'Geometry',
  'Geometry · cylinder volume': 'Geometry',
  'Rates · distance, driving time, and unit conversion': 'Rates & Speed',
  'Rate-Speed-Distance': 'Rates & Speed',
  'Number theory · comparing fractions': 'Number Theory',
  'Number theory · pairing and constant sums': 'Number Theory',
  'Arithmetic · fractions in a flow diagram': 'Arithmetic',
  'Geometry · circles and inscribed squares': 'Geometry',
  'Patterns · infinite geometric series': 'Patterns',
  'Number theory · palindromes': 'Number Theory',
  'Logic · graph interpretation': 'Logic',
  'Logic · calendar reasoning': 'Logic',
  'Algebra · averages': 'Algebra',
  'Algebra · percentages': 'Algebra',
  'Algebra-Quadratics': 'Algebra',
  'Probability · symmetry': 'Probability',
  'Probability · conditional probability': 'Probability',
  'Counting-Probability': 'Counting',
  'Combinatorics': 'Counting',
  'Statistics · mean & median': 'Statistics',
  'Set theory · Venn diagram': 'Set Theory',
  'Spatial reasoning · cube net': 'Spatial',
  'Patterns-Telescoping': 'Patterns',
  'Arithmetic · organized counting': 'Arithmetic',
  'Geometry · perimeter and area': 'Geometry',
  'Arithmetic · successive percent changes': 'Arithmetic',
  'Rates · distance, driving time, and unit conversion': 'Rates & Speed',
  'Geometry-Coordinate': 'Geometry',
  'Algebra-Percents': 'Algebra',
  'Number Theory-Fractions': 'Number Theory',
  'Geometry-Area Ratios': 'Geometry',
  'Combinatorics-Stars and Bars': 'Counting',
  'Ratios · proportions': 'Arithmetic',
  'Arithmetic · averaging': 'Arithmetic',
  'Arithmetic · area and rates': 'Arithmetic',
  'Patterns · sequences': 'Patterns',
  'Fractions · percents': 'Arithmetic',
  'Logic · arrangement': 'Logic',
  'Counting · combinations': 'Counting',
  'Algebra · linear expressions': 'Algebra',
  'Geometry · 3D cube counting': 'Geometry',
  'Counting · permutations': 'Counting',
  'Rate · graph interpretation': 'Rates & Speed',
  'Algebra · factorials': 'Algebra',
  'Probability · algebra': 'Probability',
  'Data analysis · average': 'Statistics',
  'Percentages · algebra': 'Algebra',
  'Logic · algebra': 'Logic',
  'Number theory · factors': 'Number Theory',
  'Geometry · Pythagorean theorem': 'Geometry',
  'Number theory · divisibility': 'Number Theory',
  'Logic · averages': 'Logic',
  'Combinatorics · Pascal\'s triangle': 'Counting',
  'Number theory · working backwards': 'Number Theory',
  'Combinatorics · counting cases': 'Counting',
  'Algebra · area ratio': 'Algebra',
  'Algebra · system of equations': 'Algebra',
  'Geometry · area · percentages': 'Geometry',
  'Number representation · place value': 'Number Theory',
  'Arithmetic · division': 'Arithmetic',
  'Arithmetic sequences': 'Patterns',
  'Geometry · grid paths · Manhattan distance': 'Geometry',
  'Number theory · multiples · remainders': 'Number Theory',
  'Statistics · sets · Venn-like reasoning': 'Statistics',
  'Geometry · surface area · volume': 'Geometry',
  'Statistics · averages · clock arithmetic': 'Statistics',
  'Geometry · area · rotation': 'Geometry',
  'Geometry · tiling · spatial reasoning': 'Geometry',
  'Geometry · circles · Pythagorean Theorem': 'Geometry',
  'Number theory · modular arithmetic · patterns': 'Number Theory',
  'Statistics · mean · median · algebra': 'Statistics',
  'Combinatorics · optimization · pairing': 'Counting',
  'Logic · graph reasoning · forced values': 'Logic',
  'Number theory · divisors · equal spacing': 'Number Theory',
  'Number theory · perfect squares · primes': 'Number Theory',
  'Geometry · isosceles trapezoid · 30-60-90 triangles': 'Geometry',
  'Counting · symmetry · lattice paths': 'Counting',
  'Number theory · units digits': 'Number Theory',
  'Arithmetic · fractions and decimals': 'Arithmetic',
  'Geometry · nested squares · area': 'Geometry',
  'Number theory · perfect squares · working backwards': 'Number Theory',
  'Probability · dice · checking cases': 'Probability',
  'Counting · invariants': 'Counting',
  'Probability · squares': 'Probability',
  'Algebra · counting a range': 'Algebra',
  'Combinatorics · restricted arrangements': 'Counting',
  'Data · rate and slope': 'Statistics',
  'Algebra · averages as sums': 'Algebra',
  'Number theory · units digits': 'Number Theory',
  'Geometry · midpoints and area': 'Geometry',
  'Statistics · median positions': 'Statistics',
  'Algebra · equal sums in a grid': 'Algebra',
  'Ratios · weighted averages': 'Algebra',
  'Rate and time · timetables': 'Algebra',
  'Counting · casework': 'Counting',
  'Geometry · nets and volume': 'Geometry',
  'Probability · recursion': 'Probability'
};

const categoryColors = {
  'Arithmetic': '#6366f1',
  'Geometry': '#22c55e',
  'Algebra': '#f59e0b',
  'Number Theory': '#ec4899',
  'Logic': '#14b8a6',
  'Probability': '#a855f7',
  'Rates & Speed': '#f97316',
  'Counting': '#3b82f6',
  'Statistics': '#06b6d4',
  'Set Theory': '#8b5cf6',
  'Spatial': '#e11d48',
  'Patterns': '#84cc16'
};

const categoryOrder = ['Arithmetic','Geometry','Algebra','Number Theory','Logic','Probability','Rates & Speed','Counting','Statistics','Set Theory','Spatial','Patterns'];

// The table above matches whole topic strings, so a newly written problem with
// a slightly different phrasing silently fell into "Other" (20 of 125 at one
// point, including ten of 2026's twenty-five). Fall back to the leading word of
// the topic, which is how every topic string is written, so a new problem is
// categorised by the same rule its author already followed.
const leadingCategory = {
  'arithmetic': 'Arithmetic', 'fractions': 'Arithmetic', 'fraction': 'Arithmetic',
  'percentages': 'Arithmetic', 'percentage': 'Arithmetic', 'ratios': 'Arithmetic',
  'ratio': 'Arithmetic', 'number representation': 'Number Theory', 'decimals': 'Arithmetic',
  'geometry': 'Geometry', 'spatial': 'Spatial', 'spatial reasoning': 'Spatial',
  'algebra': 'Algebra', 'number theory': 'Number Theory', 'number': 'Number Theory',
  'rates': 'Rates & Speed', 'rate': 'Rates & Speed', 'rate-speed-distance': 'Rates & Speed',
  'speed & time': 'Rates & Speed', 'logic': 'Logic',
  'probability': 'Probability', 'counting': 'Counting', 'combinatorics': 'Counting',
  'statistics': 'Statistics', 'data analysis': 'Statistics',
  'set theory': 'Set Theory', 'patterns': 'Patterns'
};
function inferCategory(raw) {
  if (!raw) return 'Other';
  const head = String(raw).split('·')[0].trim().toLowerCase();
  return leadingCategory[head] || 'Other';
}
export function categoryFor(raw) {
  return parentCategory[raw] || inferCategory(raw);
}

export function topicBreakdown(problems) {
  const counts = {};
  for (const id of Object.keys(problems)) {
    const raw = homeTopics[id]?.[0] || problems[id].topic;
    const cat = categoryFor(raw);
    counts[cat] = (counts[cat] || 0) + 1;
  }
  const total = Object.keys(problems).length;
  return categoryOrder
    .filter(c => counts[c])
    .map(c => ({
      category: c,
      count: counts[c],
      pct: Math.round(counts[c] / total * 100),
      color: categoryColors[c] || '#94a3b8'
    }))
    .sort((a,b) => b.count - a.count || categoryOrder.indexOf(a.category) - categoryOrder.indexOf(b.category));
}

export function getProblemCategory(id, problems) {
  const raw = homeTopics[id]?.[0] || problems[id].topic;
  return categoryFor(raw);
}

export function topicBreakdownByYear(problems, year) {
  const yearIds = Object.keys(problems).filter(id => problems[id].year === year);
  if (!yearIds.length) return [];
  const counts = {};
  for (const id of yearIds) {
    const cat = getProblemCategory(id, problems);
    counts[cat] = (counts[cat] || 0) + 1;
  }
  const total = yearIds.length;
  return Object.keys(counts)
    .map(c => ({
      category: c,
      count: counts[c],
      pct: Math.round(counts[c] / total * 100),
      color: categoryColors[c] || '#94a3b8'
    }))
    .sort((a,b) => b.count - a.count || categoryOrder.indexOf(a.category) - categoryOrder.indexOf(b.category));
}
export function hasUnfinishedWork(attempt) {
  return Boolean(attempt && !attempt.submitted && !attempt.revealed &&
    (attempt.selectedAnswer !== null || attempt.hints || attempt.wrong || attempt.coached || attempt.video));
}
export function homePlan(problems, records, attempts = new Map(), activeId = null) {
  const ids = Object.keys(problems);
  const summary = summarizeProgress(records);
  const items = ids.map(id => {
    const record = summary.latest.get(id), current = attempts.get(id);
    const continuing = hasUnfinishedWork(current);
    const independent = record?.result === 'correct' && record.independent === true;
    const status = continuing ? 'continuing' : !record ? 'new' : independent ? 'independent' : record.result === 'correct' ? 'supported' : 'exploring';
    const label = {continuing:'In progress',new:'Not yet tried',independent:'On my own',supported:'With support',exploring:'Exploring'}[status];
    const detail = continuing ? 'Your current attempt is still here, including any choices and help already used.'
      : !record ? 'A new idea to explore. Take the time you need; help is here when you want it.'
      : independent ? 'You answered on your own in your latest recorded attempt. A later revisit can help you check your thinking again.'
      : record.result === 'correct' ? 'Your latest answer was correct with support. Come back to the idea when you feel ready to try again.'
      : record.result === 'incorrect' ? 'Your last checked answer did not match yet. There is room to keep exploring the idea.'
      : ({hint:'You opened a hint',coach:'You opened the guided coach checks',video:'You opened a walkthrough',revealed:'You reviewed the solution'}[record.result] || 'You started exploring this idea') + '. You can return to the problem when you feel ready.';
    return {id,number:problems[id].number,topic:homeTopics[id]?.[0] || problems[id].topic,
      title:homeTopics[id]?.[1] || problems[id].title,record,continuing,status,label,detail,
      action:(continuing ? 'Continue Problem ' : record ? 'Try Problem ' : 'Start Problem ') + problems[id].number + (record && !continuing ? ' again' : '')};
  });
  const oldestFirst = list => [...list].sort((a,b) => Date.parse(a.record.at) - Date.parse(b.record.at));
  const review = oldestFirst(items.filter(item => item.record && !(item.record.result === 'correct' && item.record.independent === true)));
  const continuing = items.find(item => item.id === activeId && item.continuing) || items.find(item => item.continuing);
  const next = continuing || items.find(item => !item.record) || review[0] || oldestFirst(items)[0];
  const reason = continuing ? 'Pick up where you left off in this session.'
    : !summary.explored ? 'Begin with one small step, or choose any problem on your map.'
    : !next.record ? 'This is the next available problem you have not explored yet.'
    : review.length ? 'You have explored every available problem. Here is an idea to return to gently.'
    : 'You have tried every available problem on your own. Revisit an idea whenever you feel ready.';
  return {...summary,items,next,reason,review};
}
