# Sources and the seven-year target

Standing instruction from the parent (2026-11-01):

> Compare the **problems** against AoPS when they disagree. Choose the
> **solutions and techniques** myself. Teach so Pingping becomes strong the same
> way — real techniques, real shortcuts, all of it allowed.

That splits into two jobs that must not be confused.

## 1. The problems: AoPS is the authority

AoPS holds what was actually printed. If our text disagrees with AoPS on a
number, a unit, a figure relationship, or an answer choice, **AoPS wins and we
fix ours** — unless AoPS is visibly wrong, in which case say so in the commit
message and keep the evidence.

Check the statement, all five options in order, and any figure relationships.
Never paraphrase numerical data. Restated wording is labelled
`wording: 'restated'`; copied wording is `wording: 'original'`.

- All problems: `https://artofproblemsolving.com/wiki/index.php?title=YYYY_AMC_8_Problems`
- Answer key: `https://artofproblemsolving.com/wiki/index.php/YYYY_AMC_8_Answer_Key`
- One problem: `https://artofproblemsolving.com/wiki/index.php?title=YYYY_AMC_8_Problems/Problem_N`

AoPS intermittently returns 403 to plain fetches. `web_extract` usually works; if
not, drive a real browser. Do not silently substitute a second-hand copy.

### The key is a check, not a source

Verify against the key, then **solve the problem independently**. A disagreement
is the most valuable event in the batch: report it. Never let the key overwrite a
solution that does not actually prove the answer.

## 2. The solutions and techniques: mine

The key gives one letter; it does not teach. Our job is the part it cannot do:

- **The shortest honest route.** Parity, symmetry, bounding, working backwards —
  if one of them cracks it, use it instead of grinding arithmetic to look rigorous.
- **The trap, named.** Every distractor came from a specific mistake. Name it in
  `distractors` where you are confident; leave it out where you are not.
- **One transferable idea per problem.** `tipTitle` + `tip` is the sentence
  Pingping carries to another problem. "Multiply the factors, don't add them" is a
  technique; "remember 1.2" is not.
- **The check she can run alone.** Halve it, estimate it, test the units, try the
  smallest case.
- **A real alternative route**, when a second method is genuinely shorter or more
  general — not a decorative second solution.

Recurring techniques worth teaching across years: grouping and telescoping,
difference of squares, complementary counting, stars-and-bars vs. casework,
parity and invariants, working backwards, bounding, symmetry, unit analysis,
"solve the smaller version first".

## 3. What "seven years back" means

AoPS holds AMC 8 papers from 2000 to 2026, but **there was no 2021 paper**: the
contest moved to January, so that school year sat in January 2022. Counting back
seven *papers* from 2026:

| Year | In the library | Notes |
|------|----------------|-------|
| 2026 | 25 / 25 | complete; Standard paper only |
| 2025 | 25 / 25 | complete |
| 2024 | 25 / 25 | complete |
| 2023 | 0 / 25 | **next** |
| 2022 | 0 / 25 | after 2023 |
| 2020 | 25 / 25 | complete |
| 2019 | 25 / 25 | complete |

Target 175; currently 125. 2018 and earlier are out of scope unless asked.

## 4. Verified answer keys on file

### 2026 — Standard paper
A, C, D, E, B, E, C, D, B, A, B, D, A, B, A, D, A, B, D, D, B, A, C, E, E

A separate **2026 Regional** paper exists with different problems and a different
key. Only the Standard paper matches this library. See `SOURCES-2026.md`.

### 2023
D, E, B, D, B, C, B, A, B, D, C, B, D, E, B, C, A, D, C, D, C, D, C, A, A

### 2022
A, D, E, E, C, C, B, B, B, E, D, B, D, D, C, B, B, C, C, D, C, A, D, C, E

Keys for 2025, 2024, 2020 and 2019 were verified when those years were completed;
their problems are in `problems.js` and pass `verify.mjs`.

## 2023 paper

Problems 1-5 were taken from the Po-Shen Loh LIVE past-contest pages, because the
matching AoPS wiki pages returned 403 or dropped most of their content on the day
they were fetched. Both sites print the same official MAA wording.

- Wording: Po-Shen Loh LIVE, `live.poshenloh.com/past-contests/amc8/2023/problem/1` to `/5`
- Cross-check: `artofproblemsolving.com/wiki/index.php?title=2023_AMC_8_Problems/Problem_N`
- Answer key, problems 1-5: D, E, B, D, B
- Figures: the original SVGs from the Loh pages (`problem/2` statement, `2a`-`2e`
  answer choices, `problem/4` grid), rasterised locally. No figure was redrawn by hand.
- Problem 2 carries a single composite image: the statement strip above the five
  labelled answer choices, because both the question and every option are pictures.
- Walkthrough video: `DBqko2xATxs` ("2023 AMC 8 Full Solutions", Interstigation).
  Segment boundaries were read from the video's own captions, which announce each
  question number.

### 2023 status: complete (25/25)

Problems 1-25 are in the library and pass `verify.mjs`. Every answer was recomputed
independently before it was written, and the independent value is what `verify.mjs`
asserts — the key below is only a cross-check.

| Range | Key | Independent check used |
|---|---|---|
| 1-5 | D E B D B | direct arithmetic, folding, grid diagram |
| 6-10 | C B A B D | prime factorisation, line intersections, table scan |
| 11-15 | C B D E B | unit conversion, area count, stamp search, rate algebra |
| 16-20 | C A D C D | 20x20 enumeration, net folding, Diophantine search, ratio, exhaustive pairs |
| 21-25 | C D C A A | partition enumeration, sequence search, 4^9 tiling enumeration, similarity equation, sequence search |

Notes for future batches:

- Problem 16's figure fixes the layout: the corner cell is Q, the letters advance
  R, P along a row and P, R down a column. Any recount must use that layout, not an
  assumed one — an off-by-one in the starting corner swaps which letter gets 134.
- Problem 17's answer follows from faces 2, 3, 4, 5 forming one half of the
  octahedron and 1, 6, 7, Q the other; LIVE by Po-Shen Loh's written solution uses
  the same split.
- Problem 23's figure is a composite of two source SVGs (`23a` the tiles, `23b` the
  example tiling) stacked with a gap, because the problem needs both to be solvable.
- Problem 24's figure is one source SVG holding both configurations side by side.

## 2022

Problems 1-5 were taken from the Po-Shen Loh LIVE past-contest pages
(`live.poshenloh.com/past-contests/amc8/2022/problem/1` to `/5`), with AoPS as the
cross-check. Answer key for 1-5: A, D, E, E, C.

- Figures: the original SVGs from the Loh pages, rasterised locally. Problem 1 uses
  `1.svg` (the logo on its grid); problem 4 uses `4.svg` plus the five option files
  `4a`-`4e`, stacked into one composite image because the question and every option
  are pictures. No figure was redrawn by hand.
- Problem 1: the area was recomputed twice — shoelace on the twelve corner points,
  and Pick's theorem on the same lattice polygon (12 boundary points, 5 interior) —
  and both give 10.
- Problem 4: the five options carry explicit transform matrices. Composing the two
  reflections in the drawing's own frame gives the quarter-turn `[0 1; -1 0]`, which
  B and E share; applying the composite to the original M's anchor point puts it at
  (0.737, 0.551) in frame-relative coordinates, and E's anchor lands at (0.745, 0.549)
  while B's is 0.5 away. `verify.mjs` asserts both the matrix and that ranking.
- Walkthrough video: `oUEa7AjMF2A` ("AMC 8 2022 Full solutions", MATH-X). Segment
  boundaries are the creator's own chapter list, one chapter per problem, read from
  the public YouTube metadata rather than guessed from captions.
