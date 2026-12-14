// Distractor map: why each wrong option is attractive.
//
// AMC 8 wrong answers are engineered, not random. If a learner picks one, the
// option itself names the mistake. Keep every entry short (under ~90 chars) so
// it reads as a diagnosis, not a lecture.
//
// Only problems with a confident, specific cause get an entry. A missing entry
// is honest: the coach says so rather than inventing a story.

export const distractorsByProblem = {
  '2026-1': {
    '21': 'You dropped the −3 and added 1 + 2 + 4 + 5 − 6 + … instead. The sign belongs to the 3.',
    '24': 'You read −3 as +3 once. Flipping one negative term adds 6 to the total (18 → 24).',
    '27': 'You dropped the −9. Losing one negative term always raises the sum by that term’s size.',
    '30': 'You flipped −6 to +6. Every sign slip adds 2 × |term| to the true total.',
  },
  '2026-4': {
    '80': 'You applied the 50% growth to the original amount instead of to July’s balance. Growth is on the new whole.',
    '90': 'You subtracted 20 then added 50 as if the base never changed: −20 + 50 = +30 is not what happened.',
    '100': 'You assumed a 20% drop and a 50% rise cancel. They never do — 0.8 × 1.5 = 1.2.',
    '110': 'You used one step of the chain: 0.8 × 1.5 is 1.2, not 1.1. Multiply the factors, do not add them.',
  },
  '2026-5': {
    '15': 'You probably found 100 ÷ 40 = 2.5 hours and then subtracted 2h45m. Check the unit you subtracted.',
    '40': 'You read the average speed (40 mph) as the length of the stop. The question asks for minutes of lunch.',
    '45': 'You subtracted 2h15m of driving instead of 2h30m — a 15-minute slip in the driving time.',
    '60': 'You used 2 hours of driving rather than 2.5. 100 miles at 40 mph takes longer than you think.',
  },
  '2026-6': {
    '1/4': 'You counted only the two long strips (10 × 1 each, so 20) and forgot the two short end strips.',
  },
  '2026-7': {
    '48': 'A slip that leaves the used fraction at 5/6 instead of 4/5: 40 ÷ 5/6 = 48.',
  },
  '2026-8': {
    '100': 'You kept the percent over 100 and never reduced it, so 50 never looked large enough.',
  },
  '2026-9': {
    '4/9': 'You took √16 over √81 = 4/9 and ignored both inner square roots.',
    '1': 'You assumed the mirrored numerator and denominator cancel. The two inner products are 144 and 324.',
    '3/2': 'You put the larger inner product on top: √324 over √144 is 18/12, the reciprocal of 2/3.',
    '9/4': 'You took √81 over √16 = 9/4, treating the expression as the two outer numbers only.',
  },
  '2026-10': {
    'B': 'You counted one place short and stopped at Melina, who is third. Luke is one place behind her.',
  },
  '2026-11': {
    '13/2 π': 'Your radius sum came out 13 with the right π/2 factor, so one radius was counted twice.',
    '13π': 'You summed the radii to 13 and charged π per radius, which prices a half circle instead of a quarter.',
  },
  '2026-12': {
    '2': 'With 2 at the top the 9-box needs 7, and 7 is not one of the digits 1 to 6.',
    '3': 'With 3 at the top the 6-box needs another 3, and each digit may be used only once.',
    '4': 'With 4 at the top the 9-box needs 5 and the 6-box needs 2, so the 10-box would need a second 5.',
    'impossible': 'You stopped as soon as one box had two possible pairs. One ambiguous box does not make the whole ring impossible.',
  },
  '2026-14': {
    '90': 'You used the 20 gap between the sums as the common step, which forces a middle of 30 and a total of 90.',
    '85': 'You found the middle number 25 and then added it to 60 instead of taking three copies of it.',
  },
  '2026-15': {
    '8': 'You assumed each cube needs more neighbours than it does. Two gray faces need only two neighbours, and four cubes supply them.',
    '27': 'You assumed a solid 3 × 3 × 3 block was needed to hide every face, which asks for far more than the problem does.',
  },
  '2026-3': {
    A: 'You checked the triangle and stopped. The 36 cm² square has side 6, so it also uses exactly 24 cm.',
    B: 'You added the hexagon because 5 cm sounds small — but six sides of 5 cm is 30 cm, over budget.',
    C: 'You allowed the hexagon again. Perimeter is side × 6, so 30 cm cannot fit in 24 cm of wire.',
    E: 'You assumed all three shapes fit. Only the two whose perimeters equal 24 cm can be made.',
  },
  "2026-16": {
    "2/5": "You accepted only 0 and 4 as the ones digit; 8 works too, since 8 is a multiple of 4, and that missing digit costs a fifth of the endings."
  },
  "2026-17": {
    "12": "You started from 24 and removed only the arrangements that keep two old pairs, leaving rows where one old pair still sits together.",
    "24": "You counted every arrangement of the four students and never applied the rule."
  },
  "2026-18": {
    "1": "You found 29 + 31 and stopped; 5 + 7 + 9 + 11 + 13 + 15 also adds to 60.",
    "3": "You counted 60 on its own as a sum, but the problem asks for two or more terms.",
    "4": "You kept one even-start run such as 18 + 20 + 22 or 12 + 14 + 16 + 18; the terms must be odd.",
    "5": "You added 60 on its own to the two real runs and the two even-start runs, so the parity filter never ran."
  },
  "2026-19": {
    "1/5": "You read the speed ratio 5 to 1 as the answer. It splits the distance they cover together, and that total is 2d, not d.",
    "1/6": "You split the 2d total correctly and then halved Miguel’s share, or divided d by 6 instead of by 3.",
    "2/5": "You doubled 1/5 after noticing the round trip — the extra distance on the return belongs to Luna, not to Miguel."
  },
  "2026-20": {
    "3": "You stopped at the three cases (0, 1 or 2 silver coins) without counting the orders inside them.",
    "7": "You added the no-silver and one-silver cases and stopped: 1 + 6 = 7 leaves out the two-silver stacks."
  },
  "2026-21":   {
    "1/5": "You used the number of outer points, or one of the five choices, as the probability. Five-fold symmetry does not make each point equally likely on the third move.",
    "2/5": "You took the chance of an outer point at move two, 1/2, and treated it as an answer to the three-move question, then nudged it. The third move starts from an inner point half the time only.",
    "1/2": "You stopped at the chance after the second move. That is the probability of being outside after two moves, not after three.",
    "3/5": "You added the outer chance at move two to something, or counted three of the five outer points. The moves compound by multiplication, not addition."
  },
  "2026-22":   {
    "10": "You placed the middle median a little above 9 without checking that six numbers below it plus the two smaller medians are all distinct.",
    "12": "You allowed the smaller medians to reuse the low numbers from the other groups, so the count below M came out too small.",
    "13": "You split 1–25 into five consecutive blocks of five, read 3, 8, 13, 18, 23, and took the middle. Legal, but not the smallest M that can be arranged.",
    "14": "You counted the two smaller medians as needing only one low number each, so the bound came out one group too high."
  },
  "2026-23":   {
    "2π + 20": "You counted only the two curved halves at the ends and left the four inner corners out.",
    "5/2 π + 20": "You kept the arcs at the two outer coins and gave each inner corner a quarter, so the total turning came up short.",
    "9/2 π + 20": "You added one extra quarter circle, usually by counting one corner twice where the two rows meet.",
    "5π + 20": "You counted the straight parts correctly and then added a full circumference for each of the five coins, or one per corner plus change."
  },
  "2026-24":   {
    "147": "You added the plain multiples of 7 once each — 7 + 14 + 21 + 28 + 35 + 42 — and never counted the factorials above 49.",
    "150": "You added a single extra seven for the 49 rather than one for each of the three factorials that contain it.",
    "156": "You counted the sevens up to 42 correctly, then added only the multiples of 7 among 49, 50 and 51.",
    "168": "You finished the band at 49 and added the three factorials at level seven, but never gave 49 its second seven."
  },
  "2026-25":   {
    "4": "You listed only the triples with all three cuts equal or nearly so, dropping every case with two different sizes.",
    "5": "You stopped after the triples with smallest cut 1, or forgot that (2,2,2) is inside the pair-sum limit.",
    "6": "You counted only the six triples whose smallest cut is 1 and missed the two starting with 2.",
    "7": "You found the eight triples and then discarded one that is actually legal, usually (1,1,4) or (2,2,3)."
  },
  "2022-1": {
    "12": "You counted whole and half grid cells arm by arm and double-counted the corners where two arms touch.",
    "13": "You read each arm as a 2 by 2 block minus one small triangle; the arm is a full tilted square, area 2.",
    "14": "You used the outline's bounding frame or its twelve edges instead of the five tilted squares that fill it.",
    "15": "You multiplied a side length by a count somewhere; half the product of diagonals is the rule for these arms."
  },
  "2022-2": {
    "220": "You squared 16 and 6 separately and subtracted, 256 − 36. The star squares the difference, not each number.",
    "16": "You stopped after the inner diamond operation and never applied the star to 16 and 6.",
    "4": "You squared the wrong pair, usually 6 − 4, instead of taking the difference of 16 and 6.",
    "-20": "You subtracted the squares in the wrong order somewhere and let the result stay negative before squaring."
  },
  "2022-3": {
    "0": "You required all three numbers to be different primes or consecutive, so nothing survived the product condition.",
    "1": "You found only the triple with smallest number 1 and largest 50, missing the other three factor pairs.",
    "2": "You stopped after a = 1 or after a = 2, leaving half the triples unlisted.",
    "3": "You listed only the three triples whose smallest number is 1, dropping (2, 5, 10)."
  },
  "2022-4": {
    "A": "That figure is the single reflection in q, before p is applied at all.",
    "B": "That is the other sideways M — one reflection, not the composition of both mirrors.",
    "C": "You flipped the letter but left it standing upright, which neither mirror preserves.",
    "D": "That is the upright M turned upside down, a 180° turn, not a 90° turn composed from the two mirrors."
  },
  "2022-5": {
    "1": "You subtracted one age from the total instead of both, so the remaining gap came out one year short.",
    "2": "You gave the kitten 6 years instead of 5, which shifts Anna down by one and the gap down with it.",
    "4": "You counted the kitten as newborn today, adding a spare year to the total.",
    "5": "You answered with the kitten's age, which is not what the question asks for."
  },
  "2022-6": {
    "5": "You solved 5x = 15 and took x = 3, then treated 3 as the smallest and added one gap instead of four.",
    "4": "You kept the smallest at 4 and let the largest be 15, which makes 15 the biggest of the three.",
    "7": "You forced the gaps to be 8 by assuming the largest is 15 + 8 twice, ignoring the factor of 4.",
    "8": "You halved 15 and then split it unevenly, so the top number stopped being four times the smallest."
  },
  "2022-7": {
    "0.6": "You divided 4.2 by 7 or by 56 and kept the answer in megabytes per second, never converting the units.",
    "1800": "You multiplied the size by the speed instead of dividing, then divided by 60 to get minutes.",
    "7200": "You treated 4.2 megabytes as 4200 kilobits rather than 4.2 × 8000, so the whole answer shrank by a factor.",
    "36000": "You divided 4.2 by 56 seconds and then multiplied by 60 twice, adding a stray factor of 60."
  },
  "2022-8": {
    "1/462": "You cancelled the middle block correctly but forgot to reduce 2/462 by the common factor of 2.",
    "1/132": "You cancelled 21 as well and were left with 2/264, which drops a factor the product still has.",
    "2/213": "You paired the wrong ends, keeping 2 and 21 on top instead of 1 and 2.",
    "1/22": "You kept only the single largest denominator and dropped the other three surviving factors."
  },
  "2022-9": {
    "77": "You halved the gap three times but subtracted the result from the room instead of adding it.",
    "92": "You halved the gap only twice, so the water had one more five-minute step to cool.",
    "98": "You subtracted a constant 38 degrees per step rather than halving the gap each time.",
    "104": "You halved 212 itself once and subtracted that from the boiling point, cooling far too little."
  },
  "2022-10": {
    "A": "The plateau is right at 90 miles but the descent takes two hours, as if she drove home at 45 miles per hour.",
    "B": "You read the 45 as the distance rather than the speed, so the plateau sits at half its true height.",
    "C": "You used 45 as the distance and also shortened the return, so both the height and the slope are wrong.",
    "D": "You used 60 as the outward speed instead of the return speed, putting the plateau at 120 miles."
  },
  "2022-11": {
    "47": "Counts ten bites instead of nine, so 10 × 3 + 17 = 47. The first piece needed no bite to exist.",
    "41": "Would need 24 inches removed — eight bites for ten pieces, one bite short."
  },
  "2022-12": {
    "1/16": "Sees only 64 as a square in range and forgets 81, so counts 1 of 16.",
    "1/4": "Treats the two squares as half the outcomes, as if each square had two ways to occur."
  },
  "2022-13": {
    "10": "Allows x = 10, where the blank becomes 28 − 30 = −2 — negative, so not a valid positive integer.",
    "6": "Stops at x = 6 by assuming the blank must be at least 10, which the problem never says."
  },
  "2022-14": {
    "120": "Reads the five E's as one fixed block and arranges only the four other letters with repetition allowed.",
    "12": "Forgets that the four distinct letters can be permuted in the gaps, keeping only the pattern count."
  },
  "2022-15": {
    "1": "Reads the lowest total price as the best value, but a 1-ounce pack at 1.20 is 1.20 per ounce.",
    "5": "Assumes bulk is always cheaper, but 4.50 ÷ 5 = 0.90 is above the 3-ounce rate of 0.83."
  },
  "2022-16": {
    "24": "Averages the three given numbers unevenly — for instance trusting the 21 and the 30 but discounting the middle pair, which is the one that must be removed.",
    "26": "Takes the middle average 26 as the answer, since the middle pair sits between the ends. The ends average 25, not 26.",
    "27": "Adds the three averages and divides badly, or assumes the ends must be one step beyond 26."
  },
  "2022-17": {
    "0": "Assumes every term from 6!! on ends in 0 because the numbers get large. Only 10!! and later carry a factor of 10.",
    "6": "Makes a slip in 6!! = 48, treating it as ending in 6, which shifts the running total.",
    "8": "Stops after 6!!, adding 2 + 8 + 48 = 58 and ignoring 8!! = 384, which ends in 4."
  },
  "2022-18": {
    "25": "Squares the rhombus's side 5, treating the midpoint shape as if it were the rectangle.",
    "50": "Uses the product of the rhombus's diagonals without halving, as if a rhombus's area were d1 × d2.",
    "80": "Doubles the rectangle instead of halving — applying the half-area fact in the wrong direction."
  },
  "2022-19": {
    "2": "Hopes the two 80s at positions 10 and 11 can both be pushed to 85 with two corrections, forgetting that each correction moves a score by only 5 and the positions shift.",
    "3": "Counts three of the five 80s, leaving the 10th score at 80, so the median becomes only 82.5.",
    "5": "Corrects all five 80s — more than needed, since four already lift both middle positions to 85."
  },
  "2022-20": {
    "-1": "Reads the grid as already complete and takes the smallest printed number, ignoring the equal-sum condition.",
    "5": "Uses only the bottom row, forgetting that a is 14 − x and grows as x shrinks.",
    "6": "Checks x > c and stops, missing that x must also exceed a = 14 − x."
  },
  "2022-21": {
      "7": "Subtracts the two half-differences, or assumes Candace made 9 in the first half and 16 in the second.",
      "8": "Takes the first-half total itself as the answer, since 8 is what she made before the break.",
      "10": "Assumes the split is symmetric, 12.5 and 12.5 baskets, and reports the gap between the halves' sizes.",
      "11": "Adds five to the correct 9, from treating the first half as 7 baskets and the second as 18."
    },
  "2022-22": {
      "19": "Adds the bus's one-minute wait twice, once at stop 2 and again at stop 3.",
      "20": "Assumes Zia walks one more stop before deciding, which puts her at stop 4 when the bus arrives.",
      "21": "Compares positions continuously instead of only at her arrival minutes and concludes she waits one stop later.",
      "23": "Starts the bus two stops behind rather than three, so every later time shifts by three minutes."
    },
  "2022-23": {
      "39": "Counts only the 3-triangle case and its mirror, then adds a wrong amount for the middle cases.",
      "42": "Counts only the 4-triangle and 5-triangle cases, forgetting that 3 and 6 triangles also work.",
      "78": "Uses 6 × 6 = 36 in all four cases and then subtracts the six diagonal arrangements twice.",
      "96": "Treats the two diagonals like rows and columns, adding 2 × 6 = 12 grids that do not actually qualify."
    },
  "2022-24": {
      "112": "Multiplies 14 by 8, using the flat 14 as the depth of the prism.",
      "128": "Uses a base area of 16, halving 14 and 8 incorrectly, then multiplies by 8.",
      "240": "Uses 15 as one leg, from adding 8 and 7 instead of subtracting.",
      "288": "Uses 18 as one leg — treating GH as 14 + 4 — which gives a base area of 36."
    },
  "2022-25": {
      "2/9": "Stops one hop early: this is the chance of being home after three hops, not four.",
      "19/80": "Subtracts the return chance from 1 at the wrong step and simplifies a fraction that never appears.",
      "20/81": "Adds the 1/4 and 2/9 chances instead of combining them step by step.",
      "1/4": "Assumes all four leaves are equally likely after four hops, ignoring that the cricket cannot be home at odd hops."
    }
};

// Per-problem guard for the problems above: the answer is never a distractor.
export function checkDistractorMap(problems) {
  const errors = [];
  for (const [id, map] of Object.entries(distractorsByProblem)) {
    const problem = problems[id];
    if (!problem) { errors.push(id + ' is not in the problem library'); continue; }
    for (const value of Object.keys(map)) {
      if (String(problem.answer) === value) errors.push(id + ': the correct answer is listed as a distractor');
      if (!problem.options.some((option) => String(option.value) === value)) errors.push(id + ': ' + value + ' is not an option');
      if (typeof map[value] !== 'string' || map[value].length < 20) errors.push(id + ' ' + value + ': note is too short to be useful');
    }
  }
  return errors;
}
