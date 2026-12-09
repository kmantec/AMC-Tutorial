# AMC-Tutorial · Pingping’s Math Lab

An English mathematics practice app for Pingping, designed around iPad learning and real AMC problems.

**[Open the app](https://kmantec.github.io/AMC-Tutorial/)** · **[Parent preview — nothing saved](https://kmantec.github.io/AMC-Tutorial/?preview=1)** · **[Project context and continuation guide](PROJECT_CONTEXT.md)** · **[Change history](CHANGELOG.md)**

## Start here in a new Project

Read [PROJECT_CONTEXT.md](PROJECT_CONTEXT.md) and [AGENTS.md](AGENTS.md) before changing the app. They preserve the parent’s goals, decisions, reviewed-source evidence, technical structure, and remaining work. The original chat is not required.

## Available now

**Eighty reviewed guides.** All 25 problems of **2019 AMC 8** and **2020 AMC 8**, 2026 AMC 8 Problems 1–5, and all 25 problems of **2025 AMC 8**.

[Preview Problem 5 without saving records](https://kmantec.github.io/AMC-Tutorial/?preview=1&problem=2026-5).

| Problem | Practice focus | Suggested pace once familiar | Video segment and review status |
| --- | --- | --- | --- |
| 1 | Grouping a repeating arithmetic expression | Within 1 min | 0:00–0:29 |
| 2 | Organized counting in a number array | Within 1 min 30 sec | 0:29–1:03 |
| 3 | Perimeter, square area, and a right triangle | Within 2 min | 1:03–2:22 |
| 4 | Successive percent changes and the changing base | Within 1 min 30 sec | 2:21–3:06 · Parent-selected; coach review pending |
| 5 | Driving versus total time; hours and minutes | Within 1 min 30 sec | Full-video fallback · Parent permitted reuse; Q5 review/timestamps pending |

Each problem displays a gentle pace suggestion. These are authored coaching estimates for practice after understanding the method, not official MAA per-question limits or measured learner times. Take the time needed when learning. There is no start button, automatic timer, time limit, or elapsed-time recording.

Each guide preserves five original answer choices, three staged hints, checked answer feedback, a recommended written solution, an explained subjective teaching rating, an alternative approach, and **“GPT 6 Astra Ultra — Tips & Tricks.”** Its **Coach’s Corner** now has two short reasoning checks, each with only two choices and feedback explaining either answer. Targeted checks appear after the learner asks for guidance; opening them before completing the original counts as support.

After completing or reviewing the original, the learner may try **one changed-number problem**, then one two-choice reasoning check. These five adaptations are labeled **“Adapted practice — not an official AMC question”** and are separate from original-exam progress. They test grouping and signs (Q1), counting values in an array (Q2), perimeter (Q3), successive percent changes (Q4), and driving time with unit conversion (Q5). A two-choice response is a learning check, not proof of mastery.

All five guides can open the same Daily Dose of Math video; Q1–Q4 use question segments, while Q5 currently offers the full video. Q1–Q3 retain their reviewed coach recommendations. For Q4, the parent supplied **2:21–3:06**; its card says **Parent’s selection** and makes clear that coach review is pending. This is not presented as a reviewed recommendation. The embedded player is configured with start 141 and end 186 seconds, and the fallback YouTube link starts at 2:21 (it may continue past the question). Returning or switching questions removes the player. Any walkthrough opened before completion counts as support. For Q5, the parent explicitly permitted reusing the existing video. Its **Parent’s selection** card says **Full video · Problems 1–20** and asks the learner to locate Problem 5. It starts at 0:00 and uses the public full duration of 23:53 (1433 seconds), not a claimed Q5 boundary. Coach review and precise Q5 timestamps remain pending; no segment was inferred from Q4’s endpoint.

Question 1 retains its original short wording. Questions 2–5 use clearly labeled concise restatements; the mathematical data and A–E choices remain unchanged. Every guide links to the original question and source solutions. Q4 and Q5 additionally link to the LIVE by Po-Shen Loh sources actually checked ([Q4](https://live.poshenloh.com/past-contests/amc8/2026/problem/4), [Q5](https://live.poshenloh.com/past-contests/amc8/2026/problem/5)); direct AoPS access was unavailable for these batches. Expressions stay on one mathematical line, with horizontal scrolling on narrow screens; longer prose and text choices wrap.

Selections, hints, and coaching checks stay with their question while switching or closing/reopening the practice dialog in the same page session. **Try again** resets only that question. Repeating an adaptation after feedback does not earn first-response credit again while that history is retained.

## Your next small win

The home page combines a coach suggestion and a tappable learning map in place of the fixed Problem 1 card and separate progress ring. It suggests unfinished work from the current page session first, then the first unexplored original. Once all available originals have activity, it suggests an idea to revisit, preferring a latest attempt that was not independent and then the oldest latest record. These are transparent rules using this browser’s actual records, not live AI or a skill diagnosis.

Tap any map tile to inspect that problem’s topic and recorded status; the main button opens it. **Continue** preserves choices, wrong-answer history, and help in an unfinished attempt. **Try again** starts a fresh attempt after a completed or revealed solution, without deleting history. A reload retains saved records but does not restore unfinished answers. Suggestions and map selections themselves create no learning records or speech.

The map distinguishes **Not yet tried**, **In progress** (current session), **Exploring** (recorded activity without a correct result), **With support**, and **On my own**. “Explored” includes requesting help or checking an answer; these are latest-work descriptions, not mastery scores. Adaptations and binary checks stay outside original progress. Preview uses only its temporary activity, clearly marked **Nothing saved**, and never reads saved history into the map. [Try the new home in Parent preview](https://kmantec.github.io/AMC-Tutorial/?preview=1#home).

The home update passed rule/state and synthetic DOM checks, including map selection, resumed assistance, fresh revisits, reload, mode changes, and cross-tab clearing. Rendered layout and physical iPad validation remain pending: no Browser connection was available, and desktop Chrome launch approval timed out.

## Visual guide

The interface uses muted blue for primary actions, white outlined secondary buttons, and a sage-green Coach’s Corner with separate white voice and reasoning cards. Navigation has an active indicator, while headings and information labels use neutral surfaces. Disabled controls have a muted fill. External source links are underlined.

Controls have visible keyboard focus and touch targets of at least 44 px in the refreshed areas. Coach actions use two columns, reducing to one on narrow phones. The original question remains on a white paper-like surface. This visual update changes no problem content, pacing, grading, speech behavior, or learner records.

The stylesheet parsed successfully; selected normal-text color pairs exceed 4.5:1 contrast and the refreshed control borders exceed 3:1 against white. Existing verification and DOM interaction checks passed. These checks do not render layout; browser connection failed, so actual screenshots and physical iPad validation remain pending.

## Coach voice

Coach’s Corner can speak using the browser’s **Web Speech API**. Choose a voice from **Coach voice**; Automatic English voice prefers an available English voice. The list updates when the browser finishes loading its voices. Available names and pronunciation depend on the device and browser.

- Tap **Guide me** to hear the current question and its two choices. Choosing an answer reads the displayed feedback; **Next small step** reads the next check.
- Requested hints, revealed solutions, and adapted practice can also be read. Hidden answers and unchosen feedback are never included. **Listen to these steps** reads an original solution only after it is revealed.
- **Listen again** repeats the current coach message; **Stop speaking** stops it. **Mute coach**, in the practice header, stops speech and keeps later coaching silent until **Unmute coach** is pressed.
- Loading the page or opening an original problem is silent. Changing problems, retrying, closing practice, switching learning modes, starting a video, or leaving the page stops earlier speech. Returning or unmuting does not automatically replay it.

Voice and mute choices last for the current page session, including when switching problems. They are not saved to storage and never add learning records. There is no microphone use, speech recognition, or paid TTS service added. The browser’s voices may require a connection; offline playback is not guaranteed. Unsupported or failed speech leaves the text activities usable and displays a notice. On a device that blocks playback, tap **Listen again** or select another available voice.

## Parent testing and Pingping’s first session

The app starts in **Parent preview** until saved learning is explicitly enabled. Preview interactions stay in page memory: they are never saved or copied into Pingping’s notebook. The [parent preview link](https://kmantec.github.io/AMC-Tutorial/?preview=1) also works after learning has been enabled and preserves saved learner history.

On Pingping’s iPad, choose **Start learning → Start fresh for Pingping**. If older records exist, the confirmation says **Start fresh · Clear saved practice** and explains that it clears only this app’s saved practice in that browser. This removes earlier test records before her first lesson. **Continue saved learning** preserves existing learner records instead; Cancel makes no changes. Publication does not silently delete anyone’s history.

After starting learning, subsequent visits to the normal app link save and restore learning on that browser. Reloading starts fresh attempts while retaining history. Storage failures are labeled as session-only learning. Firebase accounts and cross-device sync are not available yet.

## Scope and unfinished work

The target is **175 real questions** from seven editions: **2026, 2025, 2024, 2023, 2022, 2020, 2019**. Archive links are available for all seven, **125 guides are integrated**: all of 2019 (25), all of 2020 (25), all of 2025 (25), all of 2024 (25), and all of 2026 (25). **50 real questions remain**: all of 2023 and 2022. Each original has one labeled adaptation kept outside the real-question count.

The parent wants short, reviewable batches and will explicitly authorize a full-year run later. Firebase authentication and cross-device progress, complete in-app papers, timed practice, and the 175-question topic/strategy report are not implemented. No fabricated mastery, streaks, or completed analyses are displayed.

The latest completed batch adds **2026 Problems 16–20**: the share of four-digit even-digit numbers divisible by 4 (3/5), four students rearranged so no one sits beside an old neighbour (2), runs of consecutive odd integers that sum to 60 (2 ways), Miguel and Luna's ball-and-return walk (1/3), and stacks of 1 mm and 3 mm coins reaching 8 mm (13). Problems 17 and 19 carry their figures under `assets/`; each was read back with vision against the problem text. Every guide has three hints, a written solution, two binary checks, one labeled adaptation, and a reviewed Daily Dose of Math segment whose bounds come from the creator's published chapter list and whose content was read in YouTube's English captions.

The previous batch added **2026 Problems 11–15**: the quarter-circle curve over five squares (6π), the six-circle digit ring (5), the tilted square on a staggered grid (10), Jami's three equally spaced integers (75), and Elijah's cubes with two gray faces (4). Problems 11, 12, 13, and 15 carry their figures under `assets/`; each was read back with vision against the problem text.

The batch before that added **2024 Problems 21–25**, which completed 2024: the frog army whose green-to-yellow ratio goes from 3 : 1 to 4 : 1 (24), the roll of 0.015-inch tape whose unrolled length rounds to 600 inches, Rodrigo's segment from (2000,3000) to (5000,8000) (7000 cells), Jean's two overlapping stained-glass mountains with area 183 square feet (h = 5), and the airplane with 4 rows of 3 seats and 8 passengers (20/33). Problems 22, 23, 24, and 25 carry their figures under `assets/`; each was read back with vision against the problem text. Every guide has three hints, a written solution, a subjective teaching rating, two binary checks, one labeled adaptation, and a reviewed Interstigation segment whose bounds come from the creator's published chapter list and whose content was read in YouTube's English captions.

The previous batch added **2024 Problems 11–15**: the coordinate triangle whose area fixes y (11), Rohan's four guppy tanks (26), Buzz Bunny's six hops back to the ground (5), the shortest one-way route from A to Z (28), and the largest FLYFLY with eight times it equal to BUGBUG (1107). Problems 11, 13, and 14 carry their figures under `assets/`; each was read back with vision against the problem text. 2024 is now complete, and every later batch requires a new request.

The previous batch added **2024 Problems 6–10**: the four skating paths, the minimum 1 × 1 tiling of a 3 × 7 rectangle, Taye's Thursday amounts, Maria's marble total, and the 2030 carbon dioxide reading. Each has three hints, a written solution, a subjective teaching rating, two binary checks, one labeled adaptation, and a reviewed Interstigation segment. Every batch after Problems 16–20 requires a new request.

The previous batch added **2025 Problems 21–25**: the seven-pod grade assignment (with the original walkway diagram), Paulina's coat hooks (with the original drawing), the four-digit numbers ending in 99, the whole-number isosceles trapezoids (with the original figure), and the diamond path-area sum (with the original two-panel figure). Each has three hints, written solutions, a subjective teaching rating, two binary checks, one labeled adaptation, and a reviewed SpreadTheMathLove segment whose bounds come from the creator's description timestamps and whose content was read in YouTube's English auto-captions. That completed 2025. The next sequential question is **2024 Problem 16**, and every later batch requires a new request.

The current priority is personal learning for Pingping. Paid subscriptions and native-store apps were discussed only as future possibilities and are outside the current scope.

## Run and verify

No package installation, build step, or backend is required. From the repository root, use a recent Node.js version:

    node serve.cjs

Open http://127.0.0.1:8791/. Stop with Ctrl+C. An optional port can be supplied, for example:

    node serve.cjs 8792

Run the checks:

    node verify.mjs
    node --check app.js
    node --check serve.cjs
    node audit-hints.mjs

`audit-hints.mjs` reports on the three-rung hint ladder for every problem (rung 1 names the object, rung 2 the structural move, rung 3 the specific move). It never fails the build — it prints an issue count that must be zero for new content.

Verification checks assets and UI targets, original and adapted mathematics, video metadata, independent/assisted grading, question isolation, coaching transitions, duplicate-answer protection, legacy records, preview isolation, explicit resets, and storage failure handling. Speech tests check voice loading and selection, mathematical symbols, queue replacement, mute, errors, and stale callbacks. All tests use synthetic records and simulated speech only.

For the optional DOM interaction check, install the development-only dependency and run:

    npm install --no-save --package-lock=false --ignore-scripts --no-audit --no-fund jsdom@26.1.0
    node ui-check.mjs

This exercises actual app markup and handlers, including choices, feedback, mode changes, reload, cross-tab reset, and speech controls. Voice interaction checks use a simulated engine to verify spoiler gates, no record changes from audio controls, and cancellation on navigation, video, backgrounding, and reset. Problem 4 coverage also checks its original choices, prose-only layout state, parent-selected video bounds and honest review labels, percent narration, direct preview link, wrong/correct and assisted attempts, adaptation retries, and retained Q1–Q3 history. Problem 5 coverage adds exact original choices, independently checked travel-time calculations, both coach checks, adapted practice and retained exposure on reload, audio reveal gates, full-video fallback behavior and honest review labels, and preservation of Q1–Q4 records. These checks do not render layout, produce real audio, or play video. The browser connection was unavailable for this batch, so visual layout, actual voice quality, and physical iPad playback remain unverified. The app itself still requires no package installation or build step.

## Hosting and data

- Repository: [kmantec/AMC-Tutorial](https://github.com/kmantec/AMC-Tutorial).
- GitHub Pages: main branch, repository root, HTTPS. Keep asset URLs relative.
- Original records: `pingping-amc8-practice-v1`; up to 200 compatible learning records.
- Separate coaching/adapted records: `pingping-amc8-coaching-v1`; up to 200 events. Saved-learning opt-in: `pingping-amc8-mode-v1`.
- Parent preview performs no storage writes; explicit Start fresh clears only the two record lists in this browser.
- No server credentials or API keys are bundled. The optional access gate beside the
  app loads the hub's public Firebase config from `/pingping/data/auth.js`; see below.
- Existing metadata does not imply offline caching: no service worker is implemented.

Only source code and public documentation belong in Git. Keep private learner records and credentials out of the repository. Actual deployment history is available in [GitHub Actions](https://github.com/kmantec/AMC-Tutorial/actions) and the commit history.

## Access gate

The app is a static site, so knowing the URL is enough to open it. `access-guard.js`
covers it with a sign-in panel unless a valid family session is already present.

- It never touches `app.js`: the app loads underneath and the panel stands in front,
  so existing behaviour and tests are unchanged.
- The session is the hub's — same Firebase project, same UID allowlist, loaded from
  `/pingping/data/auth.js` and `/pingping/js/auth-shared.js`. One sign-in covers the
  hub, the studio, the gate page and the app itself.
- It **fails open**: if the hub or Firebase cannot be reached, the panel offers
  "Continue to the problems" rather than locking Pingping out of her own work.
- `?preview=1` (and `?nogate`) still bypasses it, for parent preview and local tests.
- Opening the app from a copy without `/pingping/` beside it leaves it ungated — the
  guard is a family convenience, not a security boundary against someone who hosts
  their own copy.

Verified in Chrome: with no session the panel appears over the loaded app with a
working `/pingping/login.html?next=%2FAMC-Tutorial%2F` link; with `?preview=1` it does
not appear; no console errors either way.

## Sources

- [AMC 8 archive](https://artofproblemsolving.com/wiki/index.php?title=AMC_8_Problems_and_Solutions)
- [2026 Problem 1](https://artofproblemsolving.com/wiki/index.php?title=2026_AMC_8_Problems/Problem_1)
- [2026 Problem 2](https://artofproblemsolving.com/wiki/index.php?title=2026_AMC_8_Problems/Problem_2)
- [2026 Problem 3](https://artofproblemsolving.com/wiki/index.php?title=2026_AMC_8_Problems/Problem_3)
- [2026 Problem 4 — AoPS archive](https://artofproblemsolving.com/wiki/index.php?title=2026_AMC_8_Problems/Problem_4)
- [2026 Problem 4 — checked problem, choices, and written method](https://live.poshenloh.com/past-contests/amc8/2026/problem/4)
- [2026 Problem 5 — AoPS archive](https://artofproblemsolving.com/wiki/index.php?title=2026_AMC_8_Problems/Problem_5)
- [2026 Problem 5 — checked problem, choices, and written method](https://live.poshenloh.com/past-contests/amc8/2026/problem/5)
- [Daily Dose of Math walkthrough](https://www.youtube.com/watch?v=gzXlOkLl24U)
- [Browser voice discovery (MDN)](https://developer.mozilla.org/en-US/docs/Web/API/SpeechSynthesis/getVoices)
- [Speech cancellation (MDN)](https://developer.mozilla.org/en-US/docs/Web/API/SpeechSynthesis/cancel)

Original AMC material belongs to MAA; AoPS contains community solutions. Coaching here is separately authored and attributed. This independent practice resource is not endorsed by MAA, AoPS, or the video creator. Commercial reuse rights have not been established. See the project context for source discrepancies and video review limitations.
