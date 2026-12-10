---
tags: [project, handoff]
updated: 2026-12-07
---
# HANDOFF: Newborn Exam Explorer

**For the next Claude session (desktop, laptop or cloud): read this whole file first.** It is the complete record of what was asked, decided and built in the first session (Dec 7, 2026). Repo: https://github.com/arcarroll95/NewbornExam (public).

## Paste this to start the next session
> Read `HANDOFF - Newborn Exam Explorer.md` in this repo and continue the Newborn Exam Explorer. Steps 1, 3 and the organ + embryology additions are done; presenter mode was dropped by the owner. Ask the owner what's next (see step 5 and the ⭐ check list). Run `git pull` first, and push when done.

---

## 1. What the owner asked for (in their words, condensed)
- "A super good review of multisystem conditions and how they connect": click a part of the physical exam → click a finding (normal vs abnormal) → see the conditions it could point to → click a condition → **it shows on the baby everything that could be wrong** with that condition.
- Anatomically correct, rooted in the actual scientific literature, covering a **full newborn exam**: "basically everything that could go wrong in a newborn, who what where when why how."
- A basic standalone website, like a local HTML file. Any code is fine. **Art can be bare-bones; the information is the point.**
- **"Centralized tables… the building analogy… not a bunch of overlapping slop code."**
- Also a **gestational age system like the Ballard scale**: full neuromuscular and physical maturity, *why* we see each sign, and the reflexes shown.
- Wants to **upload the images from the New Ballard maturity rating and the intrauterine growth chart** to compare and reference them.
- **Public link** (GitHub or similar). Hard linking to Obsidian or Anki matters less; the tables just need to be viewable (a button to see all tables).
- **Deadline: ready by Wed Dec 9, 2026 for a faculty presentation.** The talk is showing off the tool: go through the newborn exam fully, explaining each abnormal finding (what we're looking for, what conditions, the pathophysiology that ties in), all the way to the best next step for diagnostics and treatment.
- Asked that the **content skeleton be finished first and very thorough** ("head to toe… COMPLETE"), then build the app around it. **That skeleton is done.**

## 2. How the owner likes to work
Medical student. Concise and exam-oriented; learns by mechanism and discrimination; likes comparison tables. No padding, no in-chat quiz questions. Wants honest corrections. Make the edits, then report briefly what changed and what they need to decide. Flag uncertain facts instead of stating them as settled.

## 3. Decisions made
1. **Building analogy.**
   - **Foundation:** all medical content lives only in `data/*.js` tables, one row per fact.
   - **Frame:** the page code only reads and draws the tables; it never contains medical facts.
   - **Rooms:** the views.
   - **Paint:** CSS.
   - Adding a condition = adding a row.
2. **Data are `.js`, not `.json`.** Browsers block `fetch` of JSON from a double-clicked local file; `<script src>` of `.js` works with no server.
3. **Connections live in one place:** each finding's `links` list. A condition's "on the baby" list is computed from those links at load, never stored twice. Multisystem syndromes light up all regions automatically.
4. **Public repo:**
   - No qbank (UWorld, NBME, AMBOSS) content.
   - No personal details.
   - No hard dependency on Obsidian or Anki.
   - Vault and Anki buttons are planned as a private `my-study.js`, git-ignored and loaded if present. When it's missing, the buttons don't render.
5. **Images:**
   - The New Ballard Score figure (Ballard 1991) and the Lubchenco/Battaglia growth curve are copyrighted.
   - The owner's copies go in `images/`, which is git-ignored and local only. They are shown in the local presenting copy with a citation on screen.
   - The public version uses our own simple SVG redraws.
   - Fenton 2013 chart licensing: unchecked.
6. **Art:** our own simple SVG newborn with correct proportions (head about 1/4 of body length, flexed limbs). A stock image the owner pasted was watermarked and copyrighted, so it isn't used.
7. **Scope cut agreed for Wednesday:** the content is complete. The app needs the baby, the panels, presenter mode and the Ballard tab; polish comes later.

## 4. What exists now
| File | What |
|---|---|
| `data/_core.js` | Defines `window.NB = {regions, findings, conditions, sources}` and `NB.add(table, rows)`. Load first. |
| `data/regions.js` | 18 exam regions + the `sources` table (17 refs: Nelson, StatPearls, AAP bilirubin 2022, AAP CCHD 2020, AAP DDH 2016, AAP EOS 2018, AAP hypoglycemia 2011, JCIH 2019, AAP red reflex, CDC STI 2021, Red Book, AAP hemangioma 2019, AAP NAS 2020, AUA cryptorchidism 2014, AAP HIE 2014, DSD 2016, Ballard 1991). |
| `data/findings-1-head.js` | Findings for general, skin, head, face, eyes, ears, nose, mouth, neck. |
| `data/findings-2-body.js` | Findings for chest, heart, abdomen, genitalia, anus, back, hips, limbs, neuro. |
| `data/conditions-1.js` | Conditions: genetic and syndromes, growth and maternal, infection. |
| `data/conditions-2.js` | Conditions: blood and bilirubin, birth injury, brain and nerves, metabolic and endocrine. |
| `data/conditions-3.js` | Conditions: lungs and airway, heart, gut and abdominal wall, kidney, bladder and genitals, eyes and ears, bones, skin and soft tissue. |
| `index.html` | **The app (built Dec 7, desktop session).** SVG newborn (front view + small back view for back and anus; buttons under it for the whole-baby regions general, skin, neuro). Click a region → how / normal / findings grouped by kind with condition counts, prev/next region. Click a finding → see / why / next / linked condition chips. Click a condition → its card + every linked region pulses on the baby, with the findings listed per region. Hash routing (`#r-`, `#f-`, `#c-`, `#ballard`, `#sources`) so the back button and shared links work. Search box (regions, findings, conditions). ← → arrow keys step through regions in exam order. Functions: `drawBaby`, `showRegion`, `showFinding`, `showCondition`, `highlight`, `select`, `route`. No medical text in the code. |
| `data/embryology.js` | **Built Dec 7 (desktop).** `embryoPeriods` (pre-embryonic / embryonic / fetal + teratogen meaning), `embryo` (22 milestones: `id, wk, wkEnd` in weeks after fertilization (page adds 2 for GA), `system, name, normal, wrong, regions[], conds[], star?`), `teratogens` (8 rows). Shown on the **Embryology** tab (`#embryo`, `#e-<id>`): click a milestone → its regions light up on the baby; condition cards automatically list "Where it starts in development" from `conds`. 80/20 only, by owner request. |
| `data/ballard.js` | **Built Dec 7 (desktop).** Tables `ballardItems` (6 neuromuscular + 6 physical, genitals split male/female; each score with a description, plus how / why / star), `ballardWeeks` (score → weeks), `ballardNotes`, `sizeClasses` (SGA/AGA/LGA with why, risks, next step, link to a condition), `gaClasses` (preterm → post-term with `min` weeks), `growthSchematic` (rounded teaching percentiles, NOT a clinical chart), `reflexes` (10 rows with appears/gone text + `appearsMo`/`goneMo` for the timeline), `refImages`. `_core.js` now lets `NB.add` create new tables. |
| `tables.html` | Review page. Tabs: Head-to-toe exam (a table per region), Conditions (by category, each with clickable "on the baby" chips), Sources. Filter box. Built-in data checks banner. This becomes the app's "All tables" tab. |
| `tools/serve.ps1` | Tiny PowerShell static server for previewing in the Claude browser pane. |
| `README.md` | Public description. |
| `.gitignore` | `images/`, `my-study.js`, OS clutter. |

**Counts (Dec 7):** 18 regions, 158 findings, 130 conditions, 372 finding → condition links. The page's checks report every link resolving, every abnormal or emergency finding linked, and every condition reached by at least one finding.

### Schema (strict JSON rows: double-quoted keys, no double quotes inside text)
- **Region:** `id, n (exam order), name, how (technique), normal (what normal looks like)`. Region ids:
  - `general`, `skin`, `head`, `face`, `eyes`, `ears`, `nose`, `mouth`, `neck`
  - `chest`, `heart`, `abdomen`, `genitalia`, `anus`, `back`, `hips`, `limbs`, `neuro`
- **Finding:** `id, region, name, kind, see, why, next, links`.
  - `kind` is `normal`, `variant`, `abnormal` or `emergency`.
  - `see` = what you see; `why` = mechanism; `next` = next step.
  - `links` = `[{"c": "<condition id>", "why": "<one line>"}]`.
- **Condition:** `id, name, cat, who, patho, dx, tx, mimic, src, star (optional)`.
  - `patho` = the normal → disruption → finding chain; `dx` = best next test; `tx` = management; `mimic` = look-alike and how to tell them apart.
  - `src` = an array of source ids. `star` = a ⭐ check note shown on the page.
- **Source:** `id, ref`.

## 5. How to open and preview
- **Owner:** double-click `tables.html` (default browser). No server needed.
- **Server default page is now `index.html`** (`tools/serve.ps1`). The desktop vault's `.claude/launch.json` also has a `newborn-exam` entry (port 8766).
- **Claude browser pane:** it opens local files as a `data:` snapshot that skips the data scripts, so it shows empty tables. Serve the folder instead:
  - `powershell -NoProfile -ExecutionPolicy Bypass -File tools/serve.ps1 -Root "<this folder>" -Port 8766`
  - Or add it to `.claude/launch.json` and use `preview_start`. The laptop's vault already has a `newborn-exam` entry.
- **Quick data check:** the banner at the top of `tables.html` (or run `NB` checks in the console).

## 6. Environment notes (laptop, Windows)
- **Git:**
  - Git for Windows 2.56 was installed Dec 7 (`C:\Program Files\Git\cmd\git.exe`; may not be on PATH in old shells).
  - Repo-local identity: `arcarroll95` / `arcarroll95@users.noreply.github.com`. Keep the noreply address; never put a personal email in commits.
  - GitHub credentials are cached via Git Credential Manager. A first push from a non-interactive shell fails ("terminal prompts disabled"); run it in an interactive terminal once.
- **Python:** wasn't reachable from the Claude shell, so validation lives in the page itself.
- **Two copies of this project:**
  - The laptop copy sits inside an Obsidian vault at `0 Medicine/3 Practice/4 Pediatrics & Neonatology/1 Newborn & NICU/Newborn Exam Explorer/` (that folder is the repo).
  - The desktop clone sits at the same vault path (the folder was made a git clone on Dec 7).
  - **Always `git pull` before working and push after**, so they don't diverge.
  - Obsidian Sync skips `.js` and `.html` unless "Sync all other types" is on, which is why files didn't sync to the desktop. Use git, not Obsidian Sync, for this project.
- **Vault rules** (if working inside the laptop's vault, its `CLAUDE.md` applies): don't touch `.obsidian/`; back up before editing vault notes; never put qbank material on anything public.

## 7. Next steps (in order; deadline Wed Dec 9)
1. ✅ **Done Dec 7 (desktop).** App shell, `index.html` (loads the same `data/*.js`). Art is bare-bones; the arm shapes could be nicer later. Original spec:
   - Left: an SVG newborn with one clickable `<path>`/`<g>` per region, its `id` equal to the region id. General and neuro become a "whole baby" button or outline.
   - Right: a panel. Click a region → its `how` and `normal`, then findings grouped by kind (color-coded like `tables.html`). Click a finding → see, why, next and linked condition chips. Click a condition → its card, with **every linked region highlighted on the baby** (from `condFindings`).
   - Header tabs: Exam | Ballard & growth | All tables (`tables.html`) | Sources. Search box.
   - Keep the code in small functions: `drawBaby`, `showRegion`, `showFinding`, `showCondition`, `highlight(regionIds)`. No medical text in code.
2. ❌ **Dropped Dec 7 by the owner** ("don't really care for it"); the ← → keys already walk the regions. Original idea: **Presenter mode:** a toggle (or `?present`). Arrow keys step through regions in `n` order and, within each region, its abnormal and emergency findings. Each step shows the finding → linked conditions → mechanism → next step. Large font; the baby stays visible with the current region lit.
3. ✅ **Done Dec 7 (desktop): Ballard & growth tab** (`#ballard`, full-width; the baby hides on this tab). Interactive scorer (click a box per row, male/female toggle, running total → estimated weeks + GA category), score → weeks strip, birth-weight box that places a dot on a schematic percentile chart and labels SGA/AGA/LGA, size cards, reflex timeline + table, and a reference-figures section that only appears if `images/ballard.png` / `images/growth-chart.png` exist (git-ignored; owner drops his copies there). Physical-item wording was checked against the clerkship's Karlsen gestational-age slides; neuromuscular angles and reflex ages are from memory and starred. Original spec:
   - New `data/ballard.js`:
     - 6 neuromuscular items: posture, square window, arm recoil, popliteal angle, scarf sign, heel to ear.
     - 6 physical items: skin, lanugo, plantar surface, breast, eye/ear, genitals (male and female).
     - Each item has scores from −1 to 5, each with a description and the *why* (for example: flexor tone matures from the legs up; ear cartilage stiffens with gestation).
   - A total score → weeks table (score −10 = 20 weeks up to 50 = 44 weeks, 2 weeks per 5 points). Verify against Ballard 1991 before publishing.
   - An interactive scorer (click a box per item → total → estimated gestational age).
   - SGA / AGA / LGA explainer (10th and 90th percentiles) with a schematic chart.
   - Primitive reflex timeline: when each appears and disappears, and what persistence means. Moro, root and palmar grasp fade by about 4–6 months; plantar grasp by 9–12 months; Babinski by 12–24 months; parachute appears around 8–9 months. ⭐ verify.
   - Image slots that read from `images/` when present: the owner's local Ballard and growth-chart pictures, side by side with the items, with a citation.
4. **Publish for Wednesday:** enable GitHub Pages (repo Settings → Pages → deploy from `main`, root) so `https://arcarroll95.github.io/NewbornExam/` works; the owner toggles that setting. Make sure `index.html` is the entry page. Keep a local copy as an offline backup for the talk.
5. **Later:**
   - the private `my-study.js` layer (Obsidian `obsidian://` links and copyable Anki searches per condition)
   - CSV download of each table
   - mobile layout polish

### Added Dec 7 (desktop), owner request
- **Organs as their own regions:** `liver` (13), `spleen` (14), `kidneys` (15, "Kidneys, bladder & urine", drawn on the back view); later regions renumbered (genitalia 16 … neuro 21). The old `hepatosplenomegaly` finding was split into `hepatomegaly` (liver) and `splenomegaly` (spleen); `abdominal-mass` moved to kidneys; new findings `liver-normal`, `liver-left` (situs → PCD), `spleen-normal`, `kidneys-normal`, `no-void`, `distended-bladder`. Counts now: 21 regions, 165 findings, 130 conditions, 386 links; tables.html checks all pass.
- **Shared dysmorphic signs (lean 80/20, Dec 7):** single-sign findings `epicanthal-folds`, `slanted-fissures` (up = Down, down = Noonan), `short-fissures`, `hypertelorism`, `brushfield`, each linked to every condition that has it; `single-crease` now also links t13 and t18. The bundled findings (`down-eyes`, `fas-facies`, `down-facies`) were kept. Condition cards show a computed **Shares signs with** list (other conditions sharing linked findings, by count, hover = which signs). Counts: 170 findings, 400 links; checks pass. Full atomization of every bundled finding is deferred; freely licensed images and quiz mode deferred.
- **Embryology timeline (Dec 7):** Gantt-style lanes by system above the milestone cards (weeks 1-10 stretched to 62% of the width), a week slider and Play button that move a marker, list what is forming and light the baby; click a bar to open its card. Langman and Moore added to sources. Layout: baby column capped at 34% so the panel has room; period cards wrap.
- **Pictures (Dec 7):** `data/media.js`, 24 openly licensed images (public domain, CC0, CC BY, CC BY-SA) hotlinked from Wikimedia Commons, each with author, license link and source page (licenses read from each file page Dec 7). Shown on the finding page, as a Pictures strip on condition cards, a 📷 mark in region lists, and an Image credits list on the Sources tab. Rows with `local:true` and `src:"images/<file>"` are for the owner's slide or textbook images: they show only when the file exists locally, so they never appear on the public site. Batch 2 (same day): 17 more Commons images (milia, miliaria, TNPM, café-au-lait, ash-leaf, aplasia cutis, pallor across skin tones, HSV vesicles, SSSS, bullous impetigo, epicanthal fold, setting-sun eyes, congenital syphilis, ankyloglossia, brachial plexus, overlapping fingers, OI x-ray) plus our own `art/eye-anatomy.svg` (canthi, palpebral fissure, up/down slant, short fissure, epicanthal fold, hypertelorism). 42 media rows. Not found on Commons with a usable license: natal teeth, rocker-bottom feet, normal molding, Klumpke claw-hand photo, hypospadias drawing. Those five are now our own SVG diagrams in `art/` (molding, natal-teeth, rocker-bottom, claw-hand, hypospadias); SVG diagrams render full width on finding pages. 47 media rows.
- **Back / Home bar (Dec 7):** every page except home has ← Back (stays inside the app; goes home if there is no in-app history) and ⌂ Exam home. Backspace = Back.
- **Embryology tab** (see files table).

### Added Dec 8 (laptop), owner request: Practice tab, Mode 1 "Nursery rounds"
- **What it is:** `#practice` tab. Walks head to toe through high-yield cards; the owner types an answer, reveals (button or Ctrl+Enter), then **self-grades** Got it / Partly / Missed (keys 1/2/3). No auto-grader or spell check, by the owner's choice. The summary screen shows the score, a by-region table, chips for the misses, and lights the regions with misses on the baby. Buttons: Redo these, New round, Resume, Review my misses, Clear history.
- **Card sources (all from data, no medical text in code):**
  - `"hy":1` on 58 findings (prompt = the finding, answer = its linked conditions + why + next step)
  - `"hy":1` on 65 conditions; those linked to 4 or more regions become "put it together" cards (22), which light every affected region
  - **`data/nursery.js`** (new table `nursery`, 19 rows: prophylaxis, screens, feeding/output, discharge), with 10 new sources. Fields: id, topic, q, a, why, src, star.
- Options: findings, put-it-together, nursery basics, shuffle, one region only. 99 cards in all.
- **Storage:** grades go in localStorage `nbx-practice-v1` as {key: {g, t}}. Keys: `f:<finding>`, `c:<condition>`, `b:<nursery>`. They stay on that browser only.
- Region lists now show an **HY** badge on flagged findings.
- **Mode 2 ("mystery baby": a vignette built from several findings, guess the condition) is deferred** by the owner; don't build it unless asked.
- `tables.html` does not load `nursery.js` yet (optional: add a Nursery table there).

### Changed Dec 8 (evening), owner feedback: "the questions feel weird / not helpful"
- The owner said the first cards (show the finding, then "name it, what it points to, next step") asked three things at once and felt circular. **Practice now runs on authored cards in `data/practice.js`** (table `practice`, 117 cards: 99 exam cards placed by region + 18 nursery basics). Each card has **one question, one short answer, and an answer-type hint**, Anki-shaped so they can become Anki cards later. Fields: `id`, `ref` (`f:`/`c:`/`b:` row it is taught from), `region` (only for c:/b: cards placed in the exam walk), `q`, `a`, `hint`, `why` (one-line hinge; look-alike pairs name the sorting feature). The reveal shows the answer + why, with the referenced table row folded under "More from the table".
- The `hy` flags and auto-built "put it together" cards are no longer used by Practice (the flags still drive the HY badges).
- **Per-card feedback:** under each answer, toggle tags (Good card, Question vague, Answer unclear or too long, Too easy, Not high-yield, Wrong? Check it) plus a comment box. Stored in localStorage `nbx-feedback-v1`; grades now in `nbx-practice-v2` keyed by card id. **Save for Claude** (Practice home and round summary) downloads `newborn-practice-feedback-<date>.json` (`format: nbx-practice-feedback/1`, cards with q, a, grade, tags, note). Next session: read that file, then rewrite, cut or add cards in `data/practice.js` (learning loop, like the Anki Workshop).
- **Anki later (after the talk, owner's call):** the plan is cards → Anki per the vault's Anki Handbook (`_review/Claude Code/Anki/1 Anki Handbook.md`), and app reviews → Anki. Findings so far: an .apkg import only carries review history for cards new to the collection ("Import any learning progress"); existing cards keep their scheduling. Live sync would need the AnkiConnect add-on (`answerCards`, ease 1-4); owner deferred installing it. His Again step is 12 h, so the idea is to send only each card's first grade of the day and keep in-app redos app-only.

### Accuracy pass (Dec 8, before the talk)
Every row of findings (170), conditions (130), nursery (19), Ballard, reflexes and the embryology weeks was re-read against standard references. Changes:
- Trisomy 13 `who` said "less common than 13 and 18"; now "third most common autosomal trisomy at birth (after 21 and 18)".
- Hep B (`nursery: hepb`): added the policy note: ACIP voted in Dec 2025 to drop the universal birth dose for HBsAg-negative mothers; AAP still recommends it; federal status is in flux. Starred.
- RSV (`nursery: rsv`): clesrovimab added as an equal option to nirsevimab (ACIP June 2025); second-season nirsevimab note. Checked against the CDC page (reviewed Nov 2026).
- New sources: `aap-hepb`, `cdc-clesrovimab`.
- Nothing else needed changing. The from-memory items in section 8 matched standard values (AAP 2020 pulse-ox algorithm, New Ballard angles and score table, reflex ages, ROP 31 weeks PMA or 4 weeks, DDH ultrasound at 6 weeks, cataract surgery by 6-8 weeks); their stars stay until checked against the primary documents.


### Added Dec 8 (late), owner request: decks, Quick rounds, Peds ID
- **Decks** (`NB.add("decks", …)` at the end of `data/practice.js`). The Practice home shows one button per deck (card count, rough minutes, how many done). A deck either lists card ids (`cards`, curated) or takes every card whose `deck` field equals its id (cards with no `deck` field belong to `exam`). `groupBy` is `region` (exam order, nursery basics last) or `age` (`NB.idAges`). The section dropdown, Review my misses and the summary table all follow the chosen deck. Grades and feedback stay keyed by card id in `nbx-practice-v2` / `nbx-feedback-v1`, so the owner's ~100 graded cards carry over.
  - `quick` **Quick rounds**: 33 hand-picked cards, head to toe, ~12-15 min. The core a neonatologist stresses.
  - `exam` **Full newborn exam**: all 121 exam + nursery cards.
  - `id` **Peds infectious disease**: 41 cards in `data/practice-id.js` (`deck:"id"`, `age` band), newborn → teen. Newborn-band cards point at the existing newborn rows (`c:eos`, `b:gbs`, `c:hsv`, TORCH, `c:gc-conj`), so revealing them lights the exam regions: that is the "how the newborn exam ties into ID" link. The ID deck home shows a bugs + empiric-treatment-by-age table.
- **`data/conditions-id.js`** (new): 27 conditions (cat "Infection: infant to teen", each with an `age` field) written from AAP/IDSA/AHA/PIDS guidance in our own words, plus `NB.add("idAges", …)` (5 bands: name, bugs, empiric) and 9 new sources (AAP febrile infant 2021, AAP UTI, AHA Kawasaki, AAP AOM, IDSA GAS, AAP bronchiolitis, PIDS/IDSA CAP, PIDS osteo, IDSA Lyme). Loaded by `index.html` (before the practice files) and `tables.html`. Counts now: 155 conditions, 162 practice cards. Starred: febrile-infant cutoffs, mono return-to-sport timing.
- **Card edits from the owner's feedback JSON:** `sga-pattern` (asymmetric = third trimester), `hypogly-first` (names the at-risk group: infant of a diabetic mother), `hypothermia` why gives normal axillary temp, new `vitals-temp` / `vitals-hr` / `vitals-rr`, `pge1` why lists ductal-dependent lesions vs the closing drugs, new `pda-close`. The comment box already shows before reveal (owner wanted to comment while answering).
- **Lecture-note template** in the vault: `_templates/Lecture Notes COPY PASTABLE.md` (big picture, raw notes, pearls, disagreements, cards wanted, questions for Claude). Private vault file, not in this repo.
- **Next, after the talk (owner chose this): a private "Study Rounds" app in the vault.** Same engine, loads per-course "packs" (one data folder per course: conditions, practice cards, decks), reuses this repo's engine and data by relative path instead of copying, and keeps private/qbank-derived content out of the public repo. Plan the engine split (frame code → shared file) before adding a second course. Anki export/sync after that (AnkiConnect install needs the owner's OK).


### Added Dec 8 (night), owner request: Rounds tab + live site
- **Live:** GitHub Pages is on (main, root) at https://arcarroll95.github.io/NewbornExam/. Added `.nojekyll`: without it Jekyll drops `data/_core.js` (underscore files) and the app breaks.
- **Rounds tab** (`#rounds`, `#rounds-<n>`): the presentation walkthrough, 17 slides in `data/rounds.js` (`NB.add("rounds", …)`: id, title, big = one-line takeaway, points, refs = `f:`/`c:`/`b:` chips). Each slide lights its refs' regions on the baby; chips are coloured by kind, hover = next step (findings) or workup (conditions), click = full row, Back returns. ← → step slides on this tab. Order: intro, first-day normals, reassure (skin, head/face/mouth, body), cyanosis/heart, breathing, jaundice, gut, brain, eyes, GU/hips/spine, infection, glucose/IDM/screen, syndromes, nursery basics, and an auto-built **act-now list** (every `emergency` finding by region). The last slide links to Practice → Quick rounds. Slide numbers were checked against the rows they summarize.


### Added Dec 8 (late night), owner feedback on Rounds
- **Compare view** `#cmp-<a>~<b>`: two conditions side by side (how common, who, mechanism, test, management), then every exam region either touches with each one's findings; ★ = shared sign. Two dropdowns + swap; pictures per side. Condition pages have a **Compare to** box (dropdown + the top 4 sign-sharing conditions). Syndromes slide has quick compare links (`compare` field) and shows every picture tied to its conditions (`pics:"all"`).
- **How common** (`data/frequency.js`, table `freq`: c, n, band common/uncommon/rare/very-rare) on condition pages and in Compare. ~100 conditions; ⭐ approximate, from memory.
- **Nursery basics pages** `#b-<id>`: the `b:` chips on Rounds now open a page (answer, why, sources, practice cards). Fixed the dead links on the infection, glucose and nursery slides.
- Rounds slides support `tables` (title/head/rows), `star`, `compare`, `pics`. New tables: breastfeeding vs breast milk jaundice; red reflex workup + cataract vs retinoblastoma; CAH enzymes; scrotal swelling (hydrocele, hernia, torsion, hematoma).
- New diagrams: `art/jaundice-curves.svg` (schematic curves, not a nomogram), `art/bilirubin-split.svg` (unconjugated vs conjugated → causes). New source `naspghan-chole`.


### Changed Dec 8 (after midnight), owner feedback: pictures by the baby, click-to-filter
- **Focus mode** (Rounds slides and condition pages): pictures move to `#sidepics` under the baby, grouped by exam region. Clicking a lit region filters the page to that region's items and pictures; clicking it again (or **Show everything**) restores the full page. The filter bar also links to that region's exam page. Other pages: the baby click still opens the region page. Code: `setFocus(fn)`, `clearFocus()` (called at the top of `route()`), `sidePics(list)`, `focusBar`, `drawSlide(reg)`, `drawCondition(id, reg)`.
- Rounds: **On the exam** chips now sit right under the takeaway (above the tables).
- Condition pages: open on the condition alone; **⇄ Compare with another condition** reveals the compare picker. "Shares signs with" chips each have a **vs** button.
- 7 more Commons pictures: Turner webbed neck, cystic hygroma, Beckwith-Wiedemann (annotated + infant), Pierre Robin, cri-du-chat, prune belly. 65 media rows.

## ⭐ Checked Dec 9 (early morning): tonight's claims verified against sources
- New table `NB.srclinks` (top of `data/frequency.js`) holds every source URL. Rounds slides and "how common" rows have a `src` list that points at it. The app shows them as "Source: ..." links under the slide and next to the "how common" line; unsourced rows say "approximate, not yet sourced".
- **Corrected** (CDC 2016-2020 national estimates, MedlinePlus Genetics, NIDDK):
  - Trisomies: T18 1 in 5,000 → 3,300; T13 1 in 10-16k → 7,000.
  - Syndromes: Turner 1 in 2,500 → 2,000; BWS → 10,500-13,700; PWS → 10-30k; achondroplasia → 15-40k; OI → 10-20k; CHARGE → 8,500-10k.
  - Heart: TOF → 2,100; TGA → 3,300; coarctation → 1,700; AVSD → 1,700; truncus → 16,000; TAPVR 15,000 → 7,500; Ebstein → 13,000.
  - Other: clubfoot 1 in 1,000 → 540; biliary atresia → 12,000; imperforate anus → anorectal category 1 in 2,200; 11β-hydroxylase 5% → 5-8%; infant hydrocele "1 year" → 12-18 months.
  - TAPVR wording: "does not respond to PGE1" → "PGE1 cannot relieve the obstruction; emergency surgery". No source said it outright.
- **Confirmed:**
  - Heart and murmurs: hyperoxia 150/100 cutoffs; PPS murmur gone by about 6 months.
  - Jaundice: direct bilirubin above 1.0 abnormal (NASPGHAN 2017); breast milk jaundice timing.
  - Eyes: cataract surgery about 6 weeks unilateral / 6-8 bilateral; retinoblastoma median age about 18 months.
  - Body and spine: umbilical hernia observe to 4-5 years, no strapping; simple dimple criteria; hair tuft → split cord, lipoma → lipomyelomeningocele.
  - Skin and HSV: RICH/NICH/PICH, GLUT1-negative; scalp electrode as an HSV risk.
  - Numbers: CMV 1 in 200; syphilis about 1 in 950; NAS about 7 per 1,000; CAH 1 in 15,000; Noonan, NF1, TSC, 22q, Hirschsprung, SMA, Pierre Robin, VACTERL.
- ⭐ **Second pass (Dec 9, later):** 77 of 102 "how common" rows now have source links.
  - **Corrected:** hypospadias 1 in 200 → 1 in 150 (CDC); pyloric stenosis 2-3 → 2-5 per 1,000; MAS "1 in 8" → 1 in 6 term births with 2-10% developing MAS; cryptorchidism wording (3% term); choanal atresia (registries closer to 1 in 10,000); glaucoma upper bound 18,000; PUV 1 in 4,000-8,000; neuroblastoma (dropped the unverified 1 in 7,000); HIE reworded (1-4 per 1,000 is all neonatal encephalopathy); parachute appears 6-9 months, not 8-9.
  - **Reflexes:** Moro, ATNR, Galant and palmar grasp ages confirmed.
- **Still unsourced (`check`):**
  - Reflex ages: stepping (2 months) and plantar grasp (9-12 months).
  - Rate rows: Potter, IDM, rubella, both conjunctivitis rows, omphalitis, isoimmune, kernicterus, polycythemia, NAIT, subgaleal, Erb, Klumpke, HIE, hypoglycemia, PPHN, laryngomalacia, PDA, meconium ileus, hydronephrosis, MCDK, bladder exstrophy, ROP, thyroglossal.
  - Wording only: FGR (SGA = 10% is true by definition).

## Changed Dec 9 (morning): polish and saving
- Left column: `html,body{overflow-x:hidden}` was silently breaking `position:sticky`. It is now `overflow-x:clip`, and the column sits under the real header height (JS sets `--hh`) and scrolls inside, so all side pictures can be reached.
- Practice: the round in progress (deck, card number, this round's grades, typed answer) is saved to localStorage `nbx-round-v1` and restored on load ("Pick up where you left off").
  - Deck cards show a ✓ / ~ / ✗ bar from saved grades.
  - New option "Only cards I haven't done yet"; sections show done/total.
  - Each card shows "Last time: …".
  - Saving is per browser and per site address: localhost and the live site keep separate progress.
- All tables: a "← Back to the app" link. The 25 infection-deck conditions with no exam finding now count as information, not as red "problems".
- A POLISH CSS block at the end of both `<style>`s: segmented tabs, a search icon, soft card shadows, rounded tables, hover states.
- Practice → 💾 Backup: **Save progress file** downloads `newborn-progress-<date>.json` (format `nbx-progress/1`: grades, comments, round in progress). **Load progress file** merges it back in: the newer grade per card wins, and the file's round is taken if it is newer. This carries progress across browsers, links and computers. Card ids must stay stable across data updates.

## 8. Facts written from memory to double-check (⭐ check before the talk)
None of these were looked up row by row; the rest is standard Nelson / AAP / CDC content:
- Pulse-ox screen cutoffs (AAP 2020)
- ⭐ Nursery basics (Dec 8): HBIG timing when the mother's HBsAg status is unknown (ACIP 2018), newborn weight-loss cutoffs (7-10%, regain by 10-14 days), current RSV guidance (maternal vaccine vs nirsevimab), vitamin K dose range
- Renal ultrasound for an isolated single umbilical artery or preauricular tag (practice varies)
- Dense congenital cataract surgery timing
- ROP screening start
- DDH ultrasound timing
- The reflex-timeline ages above
- Embryology week numbers in `data/embryology.js` and the spleen-size cutoff in the spleen region
- The Ballard score → weeks table and the neuromuscular angles in `data/ballard.js`
- The schematic growth percentiles (rounded teaching values; label says so)

## 9. Open questions for the owner
- How long is the talk; any required format?
- Readings from another chat may be relevant. Add a summary below with sources so they can be folded into the tables.

## 10. Notes from other sessions / readings
<!-- Paste or summarize relevant readings here, with the source, so the next session can use them. -->

## Added Dec 10: Exam run tab (`#run`)
- Bedside walkthrough for the nursery exam check-off. Steps + checklist in `data/examrun.js` (tables `examrun`, `rubric`), written in our own words (not the handout's text).
- Blind mode (default): "What do you do first / next?" + a textbox + click the baby part you'd go to → Reveal (Ctrl+Enter) shows how / what to look for / what to say / trap, and the checklist lines that step covers → self-grade 3/2/1 (keys 1-3).
- Summary scores each checklist line by its worst step grade, lights the regions to redo, "Redo the steps I didn't nail". Saved in `nbx-examrun-v1` and included in the progress backup file.
