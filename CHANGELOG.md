## 2026-12-17 — 2019 problems 6-10: ten in, and a bare number that was not a key

`2019-6` through `2019-10` now have `teachDiagram`, `teachCaption` and a 9-12
step `easyRead`. Five new figures in `assets/teach-2019-6..10.png`: the 9 × 9
dot grid with its four symmetry lines, the 405-point bar, the shrinking
100 → 80 → 72 → 54 bar, the two cylinders, and the before/after sorted lists.

- **Two figure defects fixed.** In `2019-9` the `h = 12` / `h = 6` labels were
  written with `x="110-16"`, which is an arithmetic expression, not a coordinate
  — SVG used `x = 110` and `anchor="end"`, pushing both labels off the left edge
  where they were clipped away entirely. The `r = 3` / `r = 6` labels had the
  same bug on the other side. Both now use real computed coordinates. In
  `2019-8` the note said the trap answer was 55; 55 is the wrong *deduction*,
  while the wrong *final answer* offered is 45, so the line now names 45.
- **A key type worth knowing about.** `2019-4` stores `answer: 'D'` (a letter)
  while `2019-1/-2` store `9` and `150` (numbers). A new assertion of mine
  assumed numbers and failed; the test now checks the letter for 4 and 5.
  Do not assume the answer field is numeric — check it per problem.
- `2019-10`'s problem diagram is still the only remote URL in the whole data set
  (`https://latex.artofproblemsolving.com/...`); every other diagram is local.
  Left as is for now, flagged rather than changed.

## 2026-12-17 — 2019 problems 1-5: the reading pass starts on the oldest paper

Skipping 2024 for now (its problem 1-24 are still the only 2024 gap) and moving
backwards: 2019 gets the same "read it simply" treatment, five at a time.

- `2019-1` through `2019-5` each have a `teachDiagram`, a `teachCaption` and a
  9-12 step `easyRead`. `2019-5` (the race graph) is written as a checklist of
  three tests, because the answer is a graph and the skill is elimination.
- **Five new teaching figures** in `assets/teach-2019-1..5.png`: the $30 bar
  split 6 × $4.50 + 3 × $1, the 15 × 10 arrangement of three 10 × 5 rectangles,
  the "1 + 4/11" decomposition with remainder bars, the rhombus with its
  5-12-13 quarter-triangle, and the distance-time graph with the nap flat.
- **Two figure defects caught by reading them back.** The rhombus first had
  `B` on the left and `A` at the bottom, which made the drawn diagonals BC and
  AD — contradicting the text that AC = 24. Labels are now A left, B bottom, C
  right, D top so the horizontal diagonal really is AC, and "AC = 24" moved
  beside that diagonal instead of under B. The "trap" line in the `2019-3`
  figure ran past the canvas edge and was shortened.
- `verify.mjs` and `ui-check.mjs` each gained a 2019 1-5 block. The two suites
  were run green, plus `audit-hints.mjs` (0 issues).
- Note for future sessions: the working tree had lost seven more tracked files
  (`access-guard.js`, three diagrams) and `node_modules/jsdom` was missing
  `xhr-sync-worker.js`; restored from HEAD and re-installed before testing.

## 2026-12-17 — 2023 problems 16-25: the rest of the paper now reads simply

Finished the "read it simply" pass for 2023: problems 16-25 each have a
`teachDiagram`, a `teachCaption` and an 11-16 step `easyRead` walkthrough that
ends with the traps and a "what to notice" lesson. The whole 2023 paper (25/25)
now has the slower reading pass.

- `2023-16` grew to 16 steps because the table needs the row-type split
  (7+7+6 rows) spelled out; `2023-18` has 14 because the modular argument needs
  its own step before the search table.
- **Things the figures forced me to correct in my own first draft.**
  `2023-24`'s first drawing placed both cuts at a fraction of 250 (a guess at the
  canvas height) instead of a fraction of `h`, so the trapezoid came out nearly
  the full triangle — not what the text says. Redrawn from a single `h` with the
  cuts at `11/h` and at `(h−5)/h`, and the dimension labels reattached to the
  correct segments (pink 11 apex-to-cut, grey 3.6 below; pink 5 cut-to-base,
  grey h−5 above).
  `2023-19`'s subtitle said to give the outer triangle area 1 while the panel
  beside it used area 9; the subtitle now says 9 so both halves agree.
  `2023-20` had "after: range 50, so 53 − 3" — a dangling fragment; now
  "after: 53 − 3 = 50, the range doubles". `2023-25`'s note said both bounds
  "round to the same integer", which is wrong (17.79 rounds to 18); it now says
  round the lower bound up and the upper bound down, so 17 and 17 meet — and the
  matching easyRead step was reworded the same way.
- **Ten new teaching figures** in `assets/teach-2023-16..25.png`: the 20-cell row
  strip with six cycles and two leftovers, the fold-into-two-pyramids net, the
  zoomed number line from 2000-2040 with the four-back-jumps arrow, the
  area-units stack 9/4/5/5-3, the 25-to-50 range and the x ≤ 7 squeeze, the two
  15-sum groupings, the exponent chain to x³y⁵, the four interior diamond
  centres, the two-panel similar-triangle comparison, and the d-squeeze plus
  15-term line.
- `verify.mjs` now loops over 2023 problems 1-25 and `ui-check.mjs` opens
  11-25 to prove the panel stays hidden before the reveal and shows the figure
  afterwards. Working tree had lost 55 tracked files (diagrams, `.nojekyll`,
  `SOURCES-2026.md`); they were restored from HEAD before running the suites.

## 2026-12-16 — 2023 problems 11-15: a slower reading pass, figures, and two wrong answers caught

Added the "read it simply" pass to 2023 problems 11-15: a `teachDiagram` figure,
a `teachCaption`, and a 10-12 step `easyRead` walkthrough that ends with the trap
and a "what to notice" lesson. Answers were already recomputed in `verify.mjs`
(60000, 11/36, 48, 55, 4.2); nothing about the keys changed.

- **Two factual errors in the existing written solutions were fixed.**
  `2023-13`'s tip said the 3/7 mistake gives a race of 42 miles; 3/7 − 1/3 = 2/21,
  and 2 ÷ 2/21 = 21 miles, so it now says 21. `2023-14`'s step claimed only that
  three stamps cannot reach 90 — true but incomplete, since the real bound is
  that **four** stamps also fail: the largest four-stamp total is 100 and the
  next possible value drops straight to 85 (there is no 15-cent stamp), so 90 is
  skipped. The step now states that, and a new step says why five works.
- **Five new teaching figures** in `assets/teach-2023-11..15.png`, drawn for this
  batch: a unit-conversion chain with the division, a radius-to-area table beside
  the shaded disc with its two holes, two number lines showing 8 gaps versus 3,
  the 800¢→710¢ bar with the 3/4/5-stamp removal table, and the 10-block strip
  with block 6 expanded into three.
- **Every figure was rendered and read back with vision, not assumed.** Four
  defects were found this way and fixed before use: the 15 figure's detour inset
  was drawn on top of its own subtitle; the 13 figure's "2 miles" label collided
  with the "1st repair = 1/3" label (now a bracket spanning the two rings with
  the label outside it, and the repair label moved below the line); the 12
  table's area entries were clipped at the right edge; and text in 11 and 15 ran
  past the canvas. Text extents were then measured in a real browser
  (`getBBox`) rather than estimated.
- **Checks:** `verify.mjs` gains an `easyRead` loop for 2023 problems 1-15 (step
  count, minimum step length, opening sentence, figure and caption presence, and
  a length cap so it still reads on a phone). `ui-check.mjs` opens each of
  11-15, asserts the panel is hidden before the reveal, then asserts the steps,
  the figure's `src`, the caption and the figure wrapper after it. Both pass, as
  does `audit-hints.mjs` at 0 issues over 175 problems.
- **Not yet done:** the 2019, 2020, 2023 (16-25), 2024 (1-24), 2025 and 2026
  papers still have no reading pass.

## 2026-12-06 — 2023 problems 6-10, and fractions that read as fractions

Added the next five 2023 AMC 8 problems (6-10) with figures taken from the source
page's own SVGs, coach guides, and caption-timed walkthrough segments. Answers
were recomputed inside `verify.mjs`: 9, 1, 010011, 8 and 1/3.

- **Problem 6** ships its printed expression as a figure, because the expression
  is four empty boxes the learner fills; a text approximation would have changed
  the question. **Problem 7, 8 and 9** use the coordinate figure, the win-loss
  table and the elevation graph respectively.
- **`mathLine()` in `app.js`** now stacks any `a/b` in an `expression` as a real
  fraction, with a spoken `aria-label`. Problem 10's working had been rendering as
  `1 - 1/4, then x 2/3`, which is hard to read as maths. The problem prose and the
  answer choices still show `1/4`, because those are quoted wording.
- **`coaching-state.test.mjs` no longer pins adaptations at two choices.** It now
  accepts two to five, requires them to be distinct, and still requires exactly
  one correct reflection option. The `2023-6` adaptation needs four.

# Change history

## 2026-11-04 — 2026 AMC 8 Problems 21–25 (Hermes Agent) — 2026 complete

- Added the last five 2026 originals with copied wording and A–E choices: Charlotte's three-move walk on a five-pointed-star web (B, 1/4), the least possible median of five group medians from 1–25 (A, 9), the elastic band around five coins of diameter 4 cm in two rows (C, 4π + 20), the number of 7s in the superfactorial of 51 (E, 171), and the count of equiangular hexagons inscribed in an equilateral triangle (E, 8).
- Every answer matched the Standard-paper key in `SOURCES-2026.md` (21 B, 22 A, 23 C, 24 E, 25 E) and was re-derived independently before the check: the walk as a two-state chain (1, 0, 1/2, 1/4), the median bound by counting the eight numbers that must lie below M plus an explicit achieving grouping, the band as a centre trapezoid plus one full turn, the sevens by multiplying out every k! from 1 to 51 in code, and the hexagons by exhausting all unordered triples. `verify.mjs` now recomputes all five from scratch rather than restating the key.
- Added three figures, each rendered from the contest's own geometry and read back with vision before use: `diagram-2026-21.png` (the pentagram web, with 5 outer points of degree 2 and 5 inner points of degree 4), `diagram-2026-23.png` (2 coins over 3, tangent, with the band), and `diagram-2026-25.png` (the side-6 triangle with the 2, 3, 1, 3, 2, 2 hexagon and its three equilateral corner cuts). Problems 22 and 24 have no figure in the original, so none was invented.
- Every guide has three hints on the ladder, a recommended method, written solution steps, the tip block credited to Hermes Agent, a common error, a reflection prompt, and an alternative route. Two binary Coach checks and one labeled adaptation with a two-choice reasoning follow-up per problem: a fourth move on the web (3/8), the *greatest* possible median-of-medians (17, by the x → 26 − x mirror), the same band on diameter-6 coins (6π + 30), superfactorial 26's factors of 5 (62), and the side-5 triangle (5 hexagons). Every adaptation answer was confirmed by brute force.
- Added distractor diagnoses for all 20 wrong choices, each naming a real mistake: the 1/2 that stops at move two, the 13 that comes from five consecutive blocks, the 2π + 20 that drops two corners, the 168 that forgets 49 = 7 · 7, and the 7 that discards a legal triple.
- Added one reviewed segment per problem from Ava R. Zhou's `3GmtxMC-W1I`, with bounds taken from the creator's published chapter list (2474–2691, 2691–2827, 2827–3015, 3015–3200, 3200–3558) and each explanation read in the video's English captions. The P25 end bound is the end of the video, whose 59:19 duration was read from the page metadata. **The P21 review note records a real flaw rather than a clean read:** the creator divides 8 favourable routes by 32, which produces the right answer for a route-count that does not justify it, and he has since pinned a correction saying so. The note says this plainly, and our written solution supplies the probability chain his route count skips.
- Minor wording corrections before commit: 2026-21's `alternative` had a wrong recurrence (it set i(n + 1) = i(n)/2, which loses the outer points arriving at inner ones, and so could not produce the 3/4 sequence its own adaptation uses); 2026-23's `solution` and `alternative` described the centre figure as "five 4 cm edges" when it is a trapezoid with bases 8 and 4 and two slanted sides of 4; 2026-24's `solution` listed contributions (45, 38, 31, 24, 17, 10) that sum to 165 while the next step used 147, so it was rewritten as the per-factorial block count that matches both the arithmetic and the adaptation.
- Retargeted the five topic strings onto existing `home-plan.js` categories (`Probability · symmetry`, `Statistics · mean & median`, `Geometry · perimeter and area`, `Algebra · factorials`, `Combinatorics · counting cases`). `home-plan.js` was not modified.
- Updated `README.md` (125 integrated, 50 remaining, 2026 complete), `SOURCES.md` (2026 at 25/25, target progress 125) and the default `available-count` in `index.html`.
- `node verify.mjs` prints its final Verified line, `node audit-hints.mjs` reports 0 issues across 125 problems, and the five standalone test files pass. **Not verified this run:** no browser was driven against the built page and no iPad audio or playback was tested.

## 2026-11-04 — 2026 AMC 8 Problems 16–20 (Hermes Agent)

- Added five 2026 originals with copied wording and A–E choices: the fraction of four-digit numbers built from even digits that 4 divides (D, 3/5), four students rearranged so nobody sits beside an old neighbour (A, 2), how many runs of two or more consecutive odd integers sum to 60 (B, 2), the fraction of the park-to-tree distance Miguel covers before Luna brings the ball back (D, 1/3), and stacks of 1 mm gold and 3 mm silver coins reaching 8 mm with order counted (D, 13).
- Every answer matched the Standard-paper key in `SOURCES-2026.md` (16 D, 17 A, 18 B, 19 D, 20 D), and each was re-derived independently before the check — the seating problem by writing all 24 orderings, the odd runs by solving for the start at each length, the dog problem by stepping the motion in time slices. `node verify.mjs` recomputes all five from scratch: a 1000–9999 sweep for P16 (500 numbers, 300 divisible), an enumeration of the 24 rows for P17, a length sweep for P18, a 10⁻⁵-step simulation for P19, and a recursion over the two coin thicknesses for P20.
- Added two figures, both taken from AoPS and read back with vision before use: `diagram-2026-17.png` (the four students in a row, downloaded from `File:2026_amc_8_q17.png` through an authenticated browser session because the wiki returned 403 to curl) and `diagram-2026-19.png` (the park entrance, the tree, and Miguel's and Luna's paths, from `File:Amc_8_2026_q19.png`). Problems 16, 18, and 20 have no figure in the original, so no image was invented for them.
- Every guide has three hints on the ladder, a recommended method, written solution steps, the tip block credited to Hermes Agent, a common error, a reflection prompt, and an alternative route. Two binary Coach checks and one labeled adaptation with a two-choice reasoning follow-up per problem: three-digit numbers from 0, 2, 4, 6 (1/2), two desks of two with no desk-mate neighbour (8), 96 as runs of odds (4 ways), Rex at seven times Nadia's speed (1/4), and 9 mm from 1 mm and 4 mm coins (10). Every adaptation answer was confirmed by brute force before it was written down.
- Added distractor diagnoses for 11 of the 20 wrong choices, naming a real mistake for each: 2/5 forgetting that 8 is a multiple of 4, 12 and 24 for P17, the four parity failures for P18, 1/5, 1/6 and 2/5 for P19, and 3 and 7 for P20. `verify.mjs` now runs `checkDistractorMap`, so a distractor can never name the key or a nonexistent option.
- Added one reviewed Daily Dose of Math segment per problem from `gzXlOkLl24U`, with bounds taken from the creator's published chapter list (782–880, 880–1078, 1078–1253, 1253–1298, 1298–1433) and each explanation read in the video's English auto-captions. The P20 end bound is the public video duration, 1433 seconds, checked in the player metadata. Review notes record what was actually found — captions dropping the spoken 2 at the end of P17, lost coefficients in P18 and P20 — rather than claiming a clean read.
- Retargeted the five topic strings onto categories that already exist in `home-plan.js` (`Number theory · divisibility`, `Counting · permutations`, `Arithmetic sequences`, `Rate-Speed-Distance`, `Combinatorics · counting cases`), so all five land in a real breakdown bucket instead of "Other". `home-plan.js` itself was not modified.
- Replaced the fixed library-count assertion in `coaching-state.test.mjs` with `problems.length === coachGuides.length`, so a future batch cannot pass with a missing guide. `available-count` is now 120. `node verify.mjs`, `node audit-hints.mjs` (0 issues, 120 problems), `node ui-check-new.mjs`, and the five standalone test files all pass.
- **Also published this run:** the batch this job wrote on 2026-11-03 (2026 Problems 11–15) had never been pushed, because that run ended on an HTTP 429 quota error after doing the work. Its tests were re-run and its figures re-read with vision before it was committed and pushed first, so 11–15 and 16–20 now arrive in two separate commits.

## 2026-11-01 — 2024 AMC 8 Problems 21–25 (Hermes Agent) — 2024 complete

- Added the last five 2024 originals with preserved data and A–E choices, each a labeled restatement with a source link: the frog army whose green-to-yellow ratio moves from 3 : 1 to 4 : 1 (E, 24), the roll of 0.015-inch tape whose unrolled length rounds to 600 inches (B, 600), Rodrigo's segment from (2000,3000) to (5000,8000) on graph paper (C, 7000), Jean's two overlapping stained-glass mountains with area 183 square feet (B, 5), and the airplane with 4 rows of 3 seats and 8 passengers already boarded (C, 20/33).
- Stored four new figures under `assets/` and read each one back with vision before adding it: `diagram-2024-22.png` (the gray annulus labelled 4 in. across the outside and 2 in. across the hole), `diagram-2024-23.png` (the unit grid with the thick segment from (0,4) to (2,0) and the two shaded cells), `diagram-2024-24.png` (the gray two-peak silhouette with 8 and 12 height lines, both 45° base angles, right-angle marks at the peaks, and the dashed h to the valley), and `diagram-2024-25.png` (the 4 × 3 grid of rounded seat icons). Problem 21 has no figure in the original, so no image was added there.
- Every guide has three hints, a recommended method, written solution steps, a subjective teaching rating with a reason, the tip block credited to Hermes Agent, a common error, a reflection prompt, and an alternative method. The library now holds **105 originals**, so **70 real questions remain**. **2024 is complete at 25 of 25.**
- Added two binary Coach checks and one labeled adaptation with a two-choice reasoning follow-up per problem: a 2 : 1 army with 5 and 7 frogs moving (12), the same roll at 0.01-inch thickness (900 inches), a segment from (0,0) to (1500,1000) (2000 cells), peaks of 10 and 14 feet with total area 260 (h = 6), and the same plane with only 7 passengers boarded (9/11). The 2024-25 adaptation was first written as 19/55; brute-force enumeration of all 792 five-free-seat arrangements returned 648 with an adjacent pair = 9/11, so the entry, its solution, and its test were corrected before commit.
- Added one reviewed Interstigation segment per problem. Bounds come from the creator's published chapter list (2562–2679, 2679–2847, 2847–3126, 3126–3297, 3297–3696) and every explanation was read in the video's English captions before recommending it. The Problem 25 end bound is the public player duration, checked as 3696 seconds. Review notes record what was actually found: P21 says "dogs" where it means frogs, P22 halves the labelled diameters explicitly and stumbles verbally while dividing by 0.015, P23 freehands the 3-by-5 piece and counts 7 cells, P24 separates the slant H√2 from the height H, and P25 corrects one spoken arithmetic slip out loud in the 2-1-1-0 case before reaching 300/495.
- Topic strings reuse keys already present in `home-plan.js` (`Ratios · proportions`, `Geometry · area from a diagram`, `Geometry · grid paths · Manhattan distance`, `Geometry · Pythagorean theorem`, `Counting-Probability`), so all five land in a real chart category. `home-plan.js` was not modified.
- Updated the ordered key list, the adaptation and library-count assertions, and `available-count` to 105. `node verify.mjs` recomputes every new answer independently: a sweep of y over 1–500 for P21 that returns exactly one army (30 green, 10 yellow), 3π ÷ 0.015 for P22, an exhaustive cell-interior test for P23 plus its formula check and the statement's own 4-cell sample, 144 + 64 − 183 for P24, and a 4096-mask enumeration of every 4-free-seat and 5-free-seat seating for P25 and its adaptation. `node --check` passed on all three changed data modules, and the four other test files passed. `node ui-check.mjs` still cannot run because `jsdom` is not installed in this clone.
- **Known gap, unchanged:** `home-plan.js` still has no `parentCategory` entry for the 2024 topic strings of Problems 6–15, so those ten problems continue to appear under "Other" in the topic breakdown chart. That file was outside this batch's authorized list.

## 2026-10-31 — 2024 AMC 8 Problems 16–20 (Hermes Agent)

- Added five 2024 originals with preserved data and A–E choices, each a labeled restatement with a source link: the 9 × 9 grid of 1–81 whose rows and columns have a product divisible by 3 (D, 11), the non-attacking white and black kings on a 3 × 3 grid (E, 32), the three concentric circles with equal shaded and unshaded area (A, 108), the least possible fraction of red high-top sneakers (C, 4/15), and the equilateral triangles on cube PQRSTUVW containing P (D, 3).
- Stored three new figures under `assets/`: `diagram-2024-17.png` (3 × 3 grid with a king on the centre and eight arrows), `diagram-2024-18.png` (three concentric circles with the inner ring shaded and the ∠BOC sector of the outer ring shaded), and `diagram-2024-20.png` (the labelled cube). Each was read back with vision and checked against the problem text: the P17 figure shows all eight arrows and the single K, the P18 figure shades exactly the inner ring plus the right-hand outer sector between OB and OC, and the P20 cube carries all eight vertex labels with P at the top front-left. The P17 file initially returned 403 and needed a referring-page header before it downloaded.
- Every guide has three hints, a recommended method, written solution steps, a subjective teaching rating with a reason, the tip block credited to Hermes Agent, a common error, a reflection prompt, and an alternative method. The library now holds **100 originals**, so **75 real questions remain**.
- Added two binary Coach checks and one labeled adaptation with a two-choice reasoning follow-up per problem: a 10 × 10 grid holding 1–100 (12), non-attacking kings on a 4 × 3 board (74), radii 1-2-4 with the same shaded rule (150°), 20 pairs with three quarters red and half high-top (5 red high-tops), and the equilateral-triangle count over all eight cube vertices (8).
- Added one reviewed Interstigation segment per problem. Bounds come from the creator's published description chapters (1709–1922, 1922–2045, 2045–2211, 2211–2353, 2353–2562) and each explanation was read in the video's English captions before recommending it. Review notes record what was actually found: P16 tests 5 × 6 and says 5 × 5 = 25 is too few, P17 draws the five and three safe squares while counting, P18 divides the slice by 5π rather than 9π, P19 explains the corner cannot drop further because a neighbouring entry would go negative, and P20 warns twice that two correct triangles do not look equilateral.
- Topic strings for the five new problems reuse category keys already present in `home-plan.js` (`Number theory · divisibility`, `Combinatorics · counting cases`, `Geometry · area from a diagram`, `Combinatorics · optimization · pairing`, `Geometry · 3D cube counting`), so all five land in a real chart category instead of "Other". `home-plan.js` itself was not modified.
- Updated the ordered key list, the adaptation and library-count assertions, and `available-count` to 100. `node verify.mjs` recomputes every new answer independently: an exhaustive a × b search for P16 and its adaptation, an ordered-pair walk over the 3 × 3 and 4 × 3 boards for P17, an exact integer sweep of every angle 0–360 for P18, a feasibility sweep of the two-way table for P19, and a full three-vertex enumeration of the cube for P20 that returns 3 triangles containing a fixed corner and 8 in total. `node --check` passed on all three changed data modules, and the four other test files passed. `node ui-check.mjs` still cannot run because `jsdom` is not installed in this clone.
- **Known gap, unchanged:** `home-plan.js` still has no `parentCategory` entry for the 2024 topic strings of Problems 6–15, so those ten problems continue to appear under "Other" in the topic breakdown chart. That file was outside this batch's authorized list.
- **Published:** the push to `main` succeeded this run, so the live site should show 100 problems after the GitHub Pages rebuild.

## 2026-10-31 — 2024 AMC 8 Problems 11–15 (Hermes Agent)

- Added five 2024 originals with preserved data and A–E choices, each a labeled restatement with a source link: the coordinate triangle whose area fixes y (D, 11), Rohan's four guppy tanks (E, 26), Buzz Bunny's six hops back to the ground (B, 5), the shortest one-way route from A to Z (A, 28), and the largest FLYFLY with eight times it equal to BUGBUG (C, 1107).
- Stored three new figures under `assets/`: `diagram-2024-11.png` (triangle with A(5, 7), B(11, 7), C(3, y)), `diagram-2024-13.png` (bunny and staircase), and `diagram-2024-14.png` (the six-town one-way network). Each was read back with vision and checked against the problem text: the network's ten arrows resolve as A → X 5, A → M 8, X → M 2, X → Y 10, M → Y 6, M → C 14, M → Z 25, Y → C 5, Y → Z 17, C → Z 10, which is exactly the graph the solution uses. The P13 figure is the original decorative drawing — it carries no numbers, so the text does the work.
- Every guide has three hints, a recommended method, written solution steps, a subjective teaching rating with a reason, the tip block credited to Hermes Agent, a common error, a reflection prompt, and an alternative method. The library now holds **95 originals**, so **80 real questions remain**.
- Added two binary Coach checks and one labeled adaptation with a two-choice reasoning follow-up per problem: a triangle with P(4, 9), Q(12, 9), R(2, y) and area 16 (13), a 110-goldfish four-tank variant (31), an eight-hop frog path count (14), a version of the network with M → Z at 12 and Y → Z at 30 (19), and the same digit puzzle with a multiplier of 7 (1088).
- Added one reviewed Interstigation segment per problem. Bounds come from the creator's published description chapters (1063–1144, 1144–1238, 1238–1405, 1405–1585, 1585–1709) and each explanation was read in YouTube's English captions before recommending it. Review notes record what was actually found: P11 explains what y > 7 means geometrically, P12 says the 2 is added to the second tank rather than the first, P13 builds the ups-and-downs grid and shows how to extend it to eight hops, P14 labels every town and warns the diagram is not to scale, and P15 rules out 124 out loud because 992 repeats a digit.
- Updated the ordered key list, the adaptation and library-count assertions. `node verify.mjs` independently recomputes all five answers: a filter over every choice for P11, a tank-sum check for P12, an exhaustive hop walk for P13 (five sequences listed by name, and 14 for eight hops), a shortest-path search on the actual network for P14, and a full 100–999 search for P15 that returns exactly 103, 104, 107, 109, 123 with 123 ⇒ 984. `node --check` passed on all three changed data modules, and the four other test files passed. `node ui-check.mjs` still cannot run because `jsdom` is not installed in this clone.
- **Known gap, not fixed here:** `home-plan.js` has no `parentCategory` entry for the 2024 topic strings of Problems 6–15, so the topic breakdown chart files those ten problems under "Other" (Problems 1–5 map correctly). The gap for Problems 6–10 predates this batch, and `home-plan.js` was outside this batch's authorized file list, so it was left unchanged. Adding those ten topic strings to that map would clear it.
- **Not published:** `C:\Users\aishare\.hermes\.env` still has no `GITHUB_TOKEN`, so the push fails with "Invalid username or token" and this batch is committed locally only.

## 2026-10-31 — 2024 AMC 8 Problems 1–10 (Hermes Agent)

- Added ten 2024 originals with preserved data and A–E choices, each a labeled restatement with a source link. This batch covers Problems 1–5 (ones digit of a long subtraction, three fractions in decimal form, visible gray in four nested squares, the number Yunji left out, and dice products divisible by 6) and Problems 6–10 (shortest skating path, fewest 1 × 1 tiles, Taye's Thursday amounts, Maria's marbles, and the 2030 carbon dioxide reading).
- Added two figures. `assets/diagram-2024-6.png` is the four-panel skating-path figure, obtained from the Internet Archive copy of the AoPS file because every direct request to `artofproblemsolving.com/wiki/images/...` returned 403. `assets/diagram-2024-7.png` is a redrawn tiling key (2 × 2, 1 × 1, 1 × 4 beside a 3 × 7 grid), because the published file for that question resolves to a 498 × 111 thumbnail that is not legible at page size.
- Every guide has three hints, a recommended method, written solution steps, a subjective teaching rating with a reason, the tip block credited to Hermes Agent, a common error, a reflection prompt, and an alternative method. The library now holds **90 originals**, so **85 real questions remain**; all of 2019, 2020, 2025 and 2024 Problems 1–10 are integrated.
- Added two binary Coach checks and one labeled adaptation with a two-choice reasoning follow-up for each: a 3-4-5 shortcut comparison (B is 2 shorter), a 3 × 5 tiling (3), a $4-gain Mr Taye variant (5 amounts), a blue-three-times-green marble set (36), and a 2050 carbon dioxide reading (444).
- Added one reviewed Interstigation segment per problem. Bounds come from the creator's published chapter timestamps (386–578, 578–791, 791–890, 890–938, 938–1063) and each explanation was read in YouTube's English auto-captions. Review notes record what was actually found: he says "triangle" for "rectangle" in P7, calls the paths by on-screen colours in P6, and rounds the yearly rate before adding it in P10.
- Updated the ordered key list, adaptation and library-count assertions, and `available-count` to 90. `node verify.mjs` recomputes every new answer and adaptation, including a day-by-day reachable-amount search for P8 (6 and 5 amounts), a dark/light column argument for P7, and float-safe rate arithmetic for P10. `node ui-check.mjs` passes with synthetic records.
- **Not published yet:** the two earlier 2025 batches (Problems 16–20 and 21–25) and this batch are committed locally only. `C:\Users\aishare\.hermes\.env` still has no `GITHUB_TOKEN`, `gh` is not installed, and the Windows credential store has no GitHub entry, so the push fails with "Invalid username or token". Backups are under `C:\Users\aishare\amc-pending\`.

## 2026-10-27 — 2025 AMC 8 Problems 21–25 (Hermes Agent)

- Added the last five 2025 originals with preserved data and A–E choices, each a labeled restatement with a source link: the seven-pod grade assignment (A, 12), Paulina's coat hooks (D, 7), four-digit numbers ending in 99 (B, 1), whole-number isosceles trapezoids (E, 4), and the diamond path-area sum (B, 3150).
- Stored three original AoPS figures locally (`assets/diagram-2025-21.png`, `-24.png`, `-25.png`) plus the coat-hook drawing (`-22.png`) and checked each with vision against the rendered page: C, E, and F shaded with twelve drawn walkways and degrees A 4, B 3, C 5, D 2, E 3, F 5, G 2; the trapezoid with 60° at B and C and tick marks on AB and DC; and the two 5 × 5 diamond panels labelled area = 11 and area = 13.
- Every guide has three hints, a recommended method, written solution steps, a subjective teaching rating with a reason, the requested tip block credited to Hermes Agent, a common error, a reflection prompt, and an alternative method. The library now holds 80 originals, so 95 real questions remain; the next sequential question is 2020 AMC 8 Problem 1.
- Added two binary Coach checks and one labeled adaptation with a two-choice reasoning follow-up per problem: grades 2–8 on the same pods (15), a 23-hook row (6), the same last-two-digit condition without the prime rule (6), a perimeter-36 trapezoid (5), and a 4 × 4 diamond (560).
- Added one reviewed SpreadTheMathLove segment per problem. Bounds come from the creator's published description timestamps and the explanations were read in YouTube's English auto-captions. The review notes record what was actually found: P21 is solved by trial and error and runs 4 min 53 sec; P22 misstates factor pairs aloud; P24 uses different lettering from this app; P25 trips over the multiplication and corrects himself. No frame-by-frame visual review is claimed.
- Added the five new topic strings to the home breakdown so "Other" stays at zero for all 80 problems, and updated the library-count and adaptation-count assertions.
- Passed `node verify.mjs` with new assertions that recompute every answer and adaptation — an exhaustive search confirming exactly two valid labellings for P21, both giving 12; divisor and equation checks for P22 and P24; factorisations of all six candidates for P23; and a brute-force 2 × 2 diamond check for the quoted average of 2. `node --check` passed on the changed modules. Layout, physical iPad rendering, and actual video playback remain unverified.
- **Not published:** the previous batch (2025 Problems 16–20, commit `c902dcf`) and this one are committed locally only. The GitHub token is still missing from `C:\Users\aishare\.hermes\.env`, so no push to `origin/main` was possible. Both batches are backed up under `C:\Users\aishare\amc-pending\`.
- **Published 2026-10-31:** both commits (`c902dcf`, `88f4a17`) were pushed to `origin/main` and GitHub Pages rebuilt; the live site now shows 25 problems for 2025.

## 2026-10-26 — 2025 AMC 8 Problems 16–20 (Hermes Agent)

- Added five 2025 originals with preserved data and A–E choices, each a labeled restatement with a source link: the constant-sum pairing problem (C, 105), the Markovia flow diagram (D, 115), the inscribed-square ring (B, 2), the two-car meeting problem (D, 8.5), and the cheese geometric series (A, 4/7).
- Stored the three original AoPS diagrams locally (`assets/diagram-2025-17.png`, `-18.png`, `-19.png`) and checked each one against the rendered page: the six labeled arrows with 1/4, 1/3, 1/5, 1/8, 1/6, and 1/10; the 25/40/20 mph stretches with three 5-mile braces; and the shaded ring beside the quarter-shaded ring labeled 1 and R.
- Each guide has three hints, a recommended method, written solution steps, a subjective teaching rating with a reason, the requested GPT 6 Astra Ultra-style tip block credited to Hermes Agent, a common error, a reflection prompt, and an alternative method. The library now holds 75 originals, so 100 real questions remain; the next sequential question is 2025 Problem 21.
- Added two binary Coach checks and one labeled changed-number adaptation per problem with a two-choice reasoning follow-up: an 8-pair sum (60), a three-town flow map (136), a radius-2 ring (4), a 12-mile road at 20/40/16 mph (7), and a two-person cheese split (2/3).
- Added one reviewed SpreadTheMathLove segment per problem. Segment bounds come from the creator's published description timestamps, and the explanations were read in YouTube's English auto-captions. The review notes state the basis in those words and record the specific discrepancies found: P16 shows only one sample selection, P17 misstates one population while narrating, P18 says π − 2 ≈ 1, and P19's narration is rough. No frame-by-frame visual review is claimed.
- Mapped every topic string used in the library into the home breakdown, including the four new 2025 topics, so no problem falls into "Other" any more (previously 49 uncategorized problems, all now placed by their stated topic).
- Passed `node verify.mjs` with new assertions that recompute every original answer and adaptation (including four independent legal selections for P16 and both cars' travel times for P19), `node --check` on the changed modules, and `node ui-check.mjs` against synthetic records. Layout, physical iPad rendering, and actual video playback remain unverified.

## 2026-10-19 — 2019 AMC 8 Problem 1 (Hermes Agent)

- Added first 2019 AMC 8 problem: Ike & Mike sandwich shop ($30 budget, $4.50 sandwiches, $1 drinks → 9 items)
- Full coaching: 3 hints, method/solution, rating, tips, common error, reflection, alternative method
- Coach's Corner: 2 binary checks (max sandwiches, remaining spend) + adapted practice ($40, $7.50 sandwiches) with reflection
- Video: Daily Dose of Math Problem 1 Breakdown (jo7ME7qg4Sg, 0:00-0:38)
- Papers page now dynamically shows practice buttons per-year; "In preparation" for years without guides
- Updated verify.mjs and coaching-state.test.mjs for 6-problem coverage
- Updated AGENTS.md for multi-AI coordination
- Published to GitHub Pages

## 2026-09-29 — Your next small win: coach and learning map

- Replaced the fixed Problem 1 home card, separate progress ring, and duplicate problem chooser with one responsive home section: a contextual next step, a coach note grounded in actual activity, and five selectable topic/status tiles.
- Prefer unfinished work in this page session, then an unexplored original, then a gentle revisit. Use separate labels for new, in-progress, exploring, correct with support, and correct independently; retain the established meaning of explored counts and exclude adaptations from original progress. No mastery score or mock history was added.
- Map selection only changes the suggestion panel. Continue preserves choices and assistance; an explicit fresh try after completion/reveal uses the existing retry flow without clearing history. Preview, mode changes, reload, and cross-tab clearing keep their record boundaries.
- Preserved the approved colors, original/adapted content, informational pacing, voice/video behavior, and storage keys. Added no new original, timer, paid service, or Firebase integration.
- Passed `node verify.mjs` (including home-plan rules), relevant JavaScript syntax, `node ui-check.mjs` (including home interactions), and whitespace checks with synthetic records. No Browser connection was available and desktop Chrome launch approval timed out; rendered layout and physical iPad validation remain pending.
- Updated README, project context, and continuation instructions for this authorized home redesign.

## 2026-09-28 — Problem 5 full-video fallback

- At the parent’s explicit allowance to reuse the existing video, added it to Q5 as **Parent’s selection**, labeled **Full video · Problems 1–20**. The card asks the learner to find Problem 5 and clearly states that coach review is pending.
- Configured start 0 and end 1433 using the public full-video duration of 23:53, with embedded playback and a direct YouTube fallback. These are not claimed Q5 boundaries. Q1–Q4 segments are unchanged; Q5’s reviewed recommendation list remains empty.
- Browser review was unavailable. Public metadata was readable, but caption responses were empty and there were no chapter markers. Also identified a separate 58-second Q5 candidate from YourFuturePrep; it was not reviewed or selected. No actual Q5 explanation or playback review is claimed.
- Verified full-video bounds, truthful labels, support before completion, unchanged credit after completion, player cleanup, retained earlier records, and zero-write preview using synthetic DOM checks. Mathematics/state checks, relevant JavaScript syntax, and whitespace checks passed. Actual video playback, rendered layout, and physical iPad audio remain unverified.
- Updated README and continuation documentation. Preserved approved colors, written/voice coaching, original and adapted content, and storage rules. No new problem or timer was added.

## 2026-09-27 — 2026 Problem 5: driving time and a lunch stop

- Added the requested fifth original guide with a labeled faithful restatement, unchanged 100-mile/3-hour/40-mile-per-hour data and A–E choices, three hints, written methods, a subjective 9/10 teaching rating, and an informational 1 min 30 sec pace.
- Checked source data and answer B/30 against LIVE by Po-Shen Loh. Credited its driving-time subtraction method; added independently authored unit-labeling guidance and a distance-equivalent alternative. Direct AoPS access failed, so both the archive and checked source are linked.
- Added two binary Coach checks on driving-only speed and decimal hours, plus one labeled changed-number practice: 150 miles at 60 miles per hour in a 3-hour-15-minute trip gives a 45-minute lunch break. Its True/False reflection tests whether 0.75 hour means 75 minutes.
- Expanded navigation and library counts to five originals and five separate adaptations, leaving 170 real questions to integrate. Preserved the approved colors, earlier content/video metadata, speech behavior, records, preview isolation, and timing policy.
- Q5 video review remains pending after browser setup failed. Its empty list has a visible written/voice guidance note; Q4’s supplied endpoint was not used to invent Q5 timestamps.
- Passed mathematical/state verification, JavaScript syntax, synthetic DOM checks including Q5 speech gates and adaptation exposure across reload, preserved Q1–Q4 history, zero-write preview, and whitespace checks. Actual Q5 video playback, new rendered layout, and physical iPad audio remain unverified.
- Updated README, project context, and continuation instructions. Problem 6 onward requires another request.

## 2026-09-27 — Calmer colors and clearer controls

- Introduced a consistent visual hierarchy: muted blue primary actions, white outlined secondary buttons, active menu indicators, neutral information labels, and underlined source links.
- Gave Coach’s Corner its own sage-green container, white voice/check/solution cards, and a matching green coaching action color. Arranged its help buttons in two columns with a single column on narrow phones.
- Improved control boundaries, disabled states, keyboard focus, and touch targets while preserving the white exam surface and the existing responsive layout.
- Changed only the app’s CSS. All questions, hints, binary checks, videos, pace text, speech behavior, grading, and stored records are preserved.
- Passed node verify.mjs, app syntax, the existing jsdom UI checks, stylesheet parsing, selected text/control contrast calculations, and whitespace checks. Browser connection failed again; rendered screenshots and physical iPad visual validation remain pending.
- Updated README, project context, and design continuation guidance.

## 2026-09-27 — Parent-selected Problem 4 video

- Added the parent-provided 2:21–3:06 segment of Daily Dose of Math’s existing video for Q4. Configured the embedded player with start 141/end 186 and a direct YouTube fallback at 141 seconds; the fallback can continue beyond the question.
- Kept parent-selected metadata separate from reviewed recommendations. The Q4 card clearly states Parent’s selection and pending coach review before playback. Q1–Q3 recommendations and timestamps are unchanged; no unperformed Q4 review is claimed.
- Preserved support grading, post-answer independent credit, speech cancellation, return/navigation cleanup, and zero-write preview. No learner data is cleared and no new question, timer, or storage format is added.
- Passed node verification, synthetic DOM flows, relevant JavaScript syntax checks, and whitespace checks. The browser connection still failed; actual Q4 playback, content review, visual layout, and physical iPad validation remain pending.
- Updated README, project context, and continuation instructions for this narrow follow-up.

## 2026-09-27 — 2026 Problem 4: successive percentages

- Added only the requested fourth original guide, with a labeled faithful restatement, unchanged numbers and A–E choices, three hints, authored explanations, a subjective 9/10 teaching rating, source attribution, and informational 1 min 30 sec pace.
- Checked the problem, choices, answer E/120, and choose-100 method against LIVE by Po-Shen Loh. Direct AoPS access failed; the app retains the archive link and adds the actual checked source. Distinguished 120% of the original from a 20% increase.
- Added two binary Coach checks and one labeled adapted practice: a 25% decrease followed by a 20% increase gives 90% of the original. Included feedback for both choices and a True/False reasoning check.
- Supported prose-only problem/adaptation displays, percent pronunciation, a direct `?preview=1&problem=2026-4` review link, and four-guide counts/layout. Original history and grading remain intact; adaptations stay outside the 175-real-question count. There are now 4 originals, with 171 still to integrate.
- Kept Q4’s video list empty with a visible written/voice guidance notice because actual segment review was blocked by the unavailable browser connection. Existing Q1–Q3 segments and fallbacks are unchanged; Q4 video review remains outstanding.
- Passed mathematical/state verification, original choices and retained history checks, Q4 DOM flows, voice simulation, syntax, and whitespace checks. No physical iPad, actual new audio, visual layout, or Q4 video playback validation is claimed. Updated README, project context, and continuation instructions.

## 2026-09-27 — Browser voice for Coach’s Corner

- Added a voice picker populated from the browser/device, an automatic English default, Listen again, Stop speaking, and Mute/Unmute coach in the practice header.
- Spoken coaching follows learner actions: guided questions with two choices, selected feedback, requested hints/solutions, and adapted practice. Hidden solutions and unchosen feedback are excluded; revealed original steps have an explicit Listen button.
- Added spoken forms for mathematical symbols and measurements while preserving displayed content. Short queued utterances are replaced on the next request; stale completion/error callbacks cannot affect newer speech.
- Stop/mute, question changes, retry, close, mode changes, cross-tab reset, video, backgrounding, and page exit cancel narration. Page loading, voice-list updates, unmute, and returning to the page do not start audio.
- Kept voice settings in page memory with no storage writes or learning events. Existing records, grading, and Parent preview behavior are unchanged. No microphone, paid TTS service, or new runtime dependency was added.
- Passed state/speech verification and actual DOM interaction checks using a simulated browser speech engine, plus relevant syntax and whitespace checks. Browser connection was unavailable; actual audio, visual layout, and physical iPad/Safari playback remain unverified. Updated README, project context, and continuation instructions.

## 2026-09-27 — Coach’s Corner, three adaptations, and clean learner handoff

- Replaced the generic practice footer with problem-specific Coach’s Corner for 2026 Q1–Q3. Each has two short, two-choice reasoning checks and feedback explaining either response. Targeted guidance is requested explicitly and counts as support before completion.
- Added one checked changed-number practice and one two-choice reasoning check per original. Adaptations appear after completing or reviewing the original, carry a clear non-official label and source credits, and are excluded from original AMC progress and the 175-question target. No timers were added.
- Kept check/adaptation state separate per problem and protected first responses from duplicate submissions. Repeating an adaptation after feedback is recorded as a revisit while history is retained.
- Added Parent preview, including `?preview=1`, which writes no learner records. Added explicit Start learning, Start fresh, and Continue saved learning controls. Fresh start clears only the two app record lists in this browser; older records are preserved until that choice. Preview interactions never transfer to learning.
- Preserved the original storage key and added a separate coaching history. Covered reload, cross-tab reset, unavailable storage, duplicate answers, and legacy compatibility with synthetic-data tests. No real learner records or credentials are included.
- Verified original and adapted math, pure state/storage tests through `node verify.mjs`, actual DOM interactions through `node ui-check.mjs`, relevant syntax, and whitespace. The DOM test uses optional development-only jsdom; no app build step or runtime dependency was introduced. Browser connection was unavailable, so visual layout and physical iPad/video playback remain unverified.
- Updated README, project context, and AGENTS instructions for this authorized batch. GitHub Pages deployment history identifies the published revision.

## 2026-09-14 — Gentle pace suggestions for the existing three guides

- Added informational pace suggestions for 2026 Q1 (within 1 min), Q2 (within 1 min 30 sec), and Q3 (within 2 min), with reassurance to take the time needed while learning.
- Identified these values as authored coaching suggestions once familiar with the method, not official MAA per-question limits or measured learner times.
- Kept the feature to text only: no start button, automatic timer, deadline, elapsed-time recording, or time-based grading.
- Recorded the parent's interest in future practice with changed numbers and considering timing then. Adaptations remain future work; they must be labeled, separated from original AMC questions, and excluded from the 175-real-question target.
- Updated README, project context, and continuation instructions to preserve the current scope and decision.
- Passed `node verify.mjs`, JavaScript syntax checks for the changed modules and local server, and `git diff --check`. Confirmed the pre-update live HTML, app module, and problem data matched main. No browser was connected for a visual or iPad check; publication status is available in GitHub Pages workflow history.

## 2026-09-11 — Reviewed batch: 2026 Problems 2 and 3

- Added the number-array and wire/perimeter questions with preserved mathematical data and choices, labeled restatements, source links, and independently checked answers.
- Added three hints per question, recommended explanations, subjective teaching ratings with reasons, alternative methods, common mistakes, and explanation prompts.
- Added reviewed video segments for Q2 (0:29–1:03) and Q3 (1:03–2:22), each with in-app playback and timestamped external fallback.
- Generalized practice into a three-question data model. Navigation and the notebook now work per question; switching preserves selections, hints, and assisted-attempt state.
- Removed the active video when returning, changing question, retrying, or closing the dialog. Post-answer video review does not rewrite a completed independent result.
- Preserved old Q1 learning records and corrected progress aggregation to use each question’s latest record.
- Added repository-contained run/verification scripts and comprehensive continuation documentation for moving to a new Project.
- Verified mathematical data, assets, state isolation, invalid/duplicate submissions, older records, and local browser-agent actions. Physical iPad playback has not been verified.

## 2026-09-10 — First guide and GitHub publication

- Built the English iPad-oriented homepage, past-paper archive links, coaching notes, and a device-local notebook.
- Integrated verified 2026 Problem 1, staged hints, source-attributed grouping explanation, and labeled AI tips.
- Changed the repository name from pingping-amc8 to the user’s chosen AMC-Tutorial.
- Preserved the original Q1 expression on one line and added its first reviewed embedded video segment (0:00–0:29) with a YouTube fallback.
- Published the initial app to GitHub Pages. Firebase and paid-store features remained unimplemented.
